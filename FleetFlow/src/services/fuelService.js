"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getFuelLogs = exports.createFuelLog = void 0;
const db_1 = require("../config/db");
const AppError_1 = require("../utils/AppError");
const crypto_1 = __importDefault(require("crypto"));
const createFuelLog = async (data) => {
    const vehicleRes = await db_1.db.query('SELECT * FROM "Vehicle" WHERE id = $1', [data.vehicle_id]);
    const vehicle = vehicleRes.rows[0];
    if (!vehicle)
        throw new AppError_1.AppError('Vehicle not found', 404);
    const id = crypto_1.default.randomUUID();
    const logRes = await db_1.db.query('INSERT INTO "FuelLog" (id, vehicle_id, liters, cost, date) VALUES ($1, $2, $3, $4, CURRENT_TIMESTAMP) RETURNING *', [id, data.vehicle_id, data.liters, data.cost]);
    return logRes.rows[0];
};
exports.createFuelLog = createFuelLog;
const getFuelLogs = async (vehicle_id) => {
    if (vehicle_id) {
        const result = await db_1.db.query('SELECT * FROM "FuelLog" WHERE vehicle_id = $1 ORDER BY date DESC', [vehicle_id]);
        return result.rows;
    }
    else {
        const result = await db_1.db.query('SELECT * FROM "FuelLog" ORDER BY date DESC');
        return result.rows;
    }
};
exports.getFuelLogs = getFuelLogs;
