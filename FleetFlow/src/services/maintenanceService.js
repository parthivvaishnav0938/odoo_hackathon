"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMaintenanceLogs = exports.createMaintenanceLog = void 0;
const db_1 = require("../config/db");
const AppError_1 = require("../utils/AppError");
const crypto_1 = __importDefault(require("crypto"));
const createMaintenanceLog = async (data) => {
    return db_1.db.transaction(async (client) => {
        const vehicleRes = await client.query('SELECT * FROM "Vehicle" WHERE id = $1', [data.vehicle_id]);
        const vehicle = vehicleRes.rows[0];
        if (!vehicle)
            throw new AppError_1.AppError('Vehicle not found', 404);
        if (vehicle.status === 'ON_TRIP') {
            throw new AppError_1.AppError('Cannot log maintenance for a vehicle currently on a trip', 400);
        }
        const id = crypto_1.default.randomUUID();
        const logRes = await client.query('INSERT INTO "MaintenanceLog" (id, vehicle_id, description, cost, service_date) VALUES ($1, $2, $3, $4, CURRENT_TIMESTAMP) RETURNING *', [id, data.vehicle_id, data.description, data.cost]);
        await client.query('UPDATE "Vehicle" SET status = $1 WHERE id = $2', ['IN_SHOP', data.vehicle_id]);
        return logRes.rows[0];
    });
};
exports.createMaintenanceLog = createMaintenanceLog;
const getMaintenanceLogs = async (vehicle_id) => {
    if (vehicle_id) {
        const result = await db_1.db.query('SELECT * FROM "MaintenanceLog" WHERE vehicle_id = $1 ORDER BY service_date DESC', [vehicle_id]);
        return result.rows;
    }
    else {
        const result = await db_1.db.query('SELECT * FROM "MaintenanceLog" ORDER BY service_date DESC');
        return result.rows;
    }
};
exports.getMaintenanceLogs = getMaintenanceLogs;
