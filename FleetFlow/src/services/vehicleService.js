"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.retireVehicle = exports.updateVehicle = exports.getVehicleById = exports.getVehicles = exports.createVehicle = void 0;
const db_1 = require("../config/db");
const AppError_1 = require("../utils/AppError");
const crypto_1 = __importDefault(require("crypto"));
const createVehicle = async (data) => {
    const existing = await db_1.db.query('SELECT * FROM "Vehicle" WHERE license_plate = $1', [data.license_plate]);
    if (existing.rows.length > 0)
        throw new AppError_1.AppError('License plate already exists', 400);
    const id = crypto_1.default.randomUUID();
    const result = await db_1.db.query('INSERT INTO "Vehicle" (id, name, license_plate, max_capacity, acquisition_cost, status, odometer) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *', [id, data.name, data.license_plate, data.max_capacity, data.acquisition_cost, 'AVAILABLE', 0]);
    return result.rows[0];
};
exports.createVehicle = createVehicle;
const getVehicles = async (page, limit, status) => {
    const offset = (page - 1) * limit;
    let vehiclesQuery, countQuery, params = [];
    if (status) {
        vehiclesQuery = 'SELECT * FROM "Vehicle" WHERE status = $1 LIMIT $2 OFFSET $3';
        countQuery = 'SELECT COUNT(*) FROM "Vehicle" WHERE status = $1';
        params = [status, limit, offset];
    }
    else {
        vehiclesQuery = 'SELECT * FROM "Vehicle" LIMIT $1 OFFSET $2';
        countQuery = 'SELECT COUNT(*) FROM "Vehicle"';
        params = [limit, offset];
    }
    const vehiclesResult = await db_1.db.query(vehiclesQuery, params);
    const countResult = await db_1.db.query(countQuery, status ? [status] : []);
    const total = parseInt(countResult.rows[0].count, 10);
    return { vehicles: vehiclesResult.rows, total, page, limit };
};
exports.getVehicles = getVehicles;
const getVehicleById = async (id) => {
    const result = await db_1.db.query('SELECT * FROM "Vehicle" WHERE id = $1', [id]);
    const vehicle = result.rows[0];
    if (!vehicle)
        throw new AppError_1.AppError('Vehicle not found', 404);
    return vehicle;
};
exports.getVehicleById = getVehicleById;
const updateVehicle = async (id, data) => {
    const check = await db_1.db.query('SELECT * FROM "Vehicle" WHERE id = $1', [id]);
    if (check.rows.length === 0)
        throw new AppError_1.AppError('Vehicle not found', 404);
    // Build dynamic update query
    const keys = Object.keys(data);
    if (keys.length === 0)
        return check.rows[0];
    const setClause = keys.map((key, index) => `"${key}" = $${index + 2}`).join(', ');
    const values = [id, ...keys.map(key => data[key])];
    const result = await db_1.db.query(`UPDATE "Vehicle" SET ${setClause} WHERE id = $1 RETURNING *`, values);
    return result.rows[0];
};
exports.updateVehicle = updateVehicle;
const retireVehicle = async (id) => {
    const check = await db_1.db.query('SELECT * FROM "Vehicle" WHERE id = $1', [id]);
    const vehicle = check.rows[0];
    if (!vehicle)
        throw new AppError_1.AppError('Vehicle not found', 404);
    if (vehicle.status === 'ON_TRIP') {
        throw new AppError_1.AppError('Cannot retire a vehicle while on a trip', 400);
    }
    const result = await db_1.db.query(`UPDATE "Vehicle" SET status = 'RETIRED' WHERE id = $1 RETURNING *`, [id]);
    return result.rows[0];
};
exports.retireVehicle = retireVehicle;
