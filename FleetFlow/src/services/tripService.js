"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTrips = exports.completeTrip = exports.createTrip = void 0;
const db_1 = require("../config/db");
const AppError_1 = require("../utils/AppError");
const crypto_1 = __importDefault(require("crypto"));
const createTrip = async (data) => {
    return db_1.db.transaction(async (client) => {
        const vehicleRes = await client.query('SELECT * FROM "Vehicle" WHERE id = $1', [data.vehicle_id]);
        const vehicle = vehicleRes.rows[0];
        if (!vehicle)
            throw new AppError_1.AppError('Vehicle not found', 404);
        if (vehicle.status !== 'AVAILABLE')
            throw new AppError_1.AppError('Vehicle is not available', 400);
        if (data.cargo_weight > vehicle.max_capacity) {
            throw new AppError_1.AppError(`Cargo weight exceeds vehicle capacity (${vehicle.max_capacity})`, 400);
        }
        const driverRes = await client.query('SELECT * FROM "Driver" WHERE id = $1', [data.driver_id]);
        const driver = driverRes.rows[0];
        if (!driver)
            throw new AppError_1.AppError('Driver not found', 404);
        if (driver.status !== 'ON_DUTY')
            throw new AppError_1.AppError('Driver is not on duty', 400);
        if (new Date(driver.license_expiry) < new Date()) {
            throw new AppError_1.AppError('Driver license is expired', 400);
        }
        const id = crypto_1.default.randomUUID();
        const tripRes = await client.query('INSERT INTO "Trip" (id, vehicle_id, driver_id, cargo_weight, origin, destination, status, start_odometer) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *', [id, data.vehicle_id, data.driver_id, data.cargo_weight, data.origin, data.destination, 'DISPATCHED', vehicle.odometer]);
        const trip = tripRes.rows[0];
        // Update statuses
        await client.query('UPDATE "Vehicle" SET status = $1 WHERE id = $2', ['ON_TRIP', vehicle.id]);
        await client.query('UPDATE "Driver" SET status = $1 WHERE id = $2', ['ON_TRIP', driver.id]);
        return trip;
    });
};
exports.createTrip = createTrip;
const completeTrip = async (id, customData) => {
    return db_1.db.transaction(async (client) => {
        const tripRes = await client.query('SELECT * FROM "Trip" WHERE id = $1', [id]);
        const trip = tripRes.rows[0];
        if (!trip)
            throw new AppError_1.AppError('Trip not found', 404);
        if (trip.status === 'COMPLETED')
            throw new AppError_1.AppError('Trip is already completed', 400);
        if (customData.end_odometer <= (trip.start_odometer || 0)) {
            throw new AppError_1.AppError('End odometer must be greater than start odometer', 400);
        }
        // Mark trip complete
        const updatedTripRes = await client.query('UPDATE "Trip" SET status = $1, end_odometer = $2, revenue = $3 WHERE id = $4 RETURNING *', ['COMPLETED', customData.end_odometer, customData.revenue, id]);
        // Update vehicle status and odometer
        await client.query('UPDATE "Vehicle" SET status = $1, odometer = $2 WHERE id = $3', ['AVAILABLE', customData.end_odometer, trip.vehicle_id]);
        // Update driver status
        await client.query('UPDATE "Driver" SET status = $1 WHERE id = $2', ['ON_DUTY', trip.driver_id]);
        return updatedTripRes.rows[0];
    });
};
exports.completeTrip = completeTrip;
const getTrips = async (page, limit) => {
    const offset = (page - 1) * limit;
    // We perform manual joins to mimic Prisma's 'include' functionality
    const tripsQuery = `
    SELECT t.*, 
           json_build_object('id', v.id, 'name', v.name, 'license_plate', v.license_plate) as vehicle,
           json_build_object('id', d.id, 'name', d.name, 'license_number', d.license_number) as driver
    FROM "Trip" t
    LEFT JOIN "Vehicle" v ON t.vehicle_id = v.id
    LEFT JOIN "Driver" d ON t.driver_id = d.id
    LIMIT $1 OFFSET $2
  `;
    const countQuery = 'SELECT COUNT(*) FROM "Trip"';
    const tripsResult = await db_1.db.query(tripsQuery, [limit, offset]);
    const countResult = await db_1.db.query(countQuery);
    const total = parseInt(countResult.rows[0].count, 10);
    return { trips: tripsResult.rows, total, page, limit };
};
exports.getTrips = getTrips;
