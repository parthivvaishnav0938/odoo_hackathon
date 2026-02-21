"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.suspendDriver = exports.updateDriver = exports.getDriverById = exports.getDrivers = exports.createDriver = void 0;
const db_1 = require("../config/db");
const AppError_1 = require("../utils/AppError");
const crypto_1 = __importDefault(require("crypto"));
const createDriver = async (data) => {
    const existing = await db_1.db.query('SELECT * FROM "Driver" WHERE license_number = $1', [data.license_number]);
    if (existing.rows.length > 0)
        throw new AppError_1.AppError('License number already exists', 400);
    if (new Date(data.license_expiry) < new Date()) {
        throw new AppError_1.AppError('Cannot create driver with expired license', 400);
    }
    const id = crypto_1.default.randomUUID();
    const result = await db_1.db.query('INSERT INTO "Driver" (id, name, license_number, license_expiry, category, status, safety_score) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *', [id, data.name, data.license_number, new Date(data.license_expiry), data.category, 'ON_DUTY', 100]);
    return result.rows[0];
};
exports.createDriver = createDriver;
const getDrivers = async (page, limit, status) => {
    const offset = (page - 1) * limit;
    let driversQuery, countQuery, params = [];
    if (status) {
        driversQuery = 'SELECT * FROM "Driver" WHERE status = $1 LIMIT $2 OFFSET $3';
        countQuery = 'SELECT COUNT(*) FROM "Driver" WHERE status = $1';
        params = [status, limit, offset];
    }
    else {
        driversQuery = 'SELECT * FROM "Driver" LIMIT $1 OFFSET $2';
        countQuery = 'SELECT COUNT(*) FROM "Driver"';
        params = [limit, offset];
    }
    const driversResult = await db_1.db.query(driversQuery, params);
    const countResult = await db_1.db.query(countQuery, status ? [status] : []);
    const total = parseInt(countResult.rows[0].count, 10);
    return { drivers: driversResult.rows, total, page, limit };
};
exports.getDrivers = getDrivers;
const getDriverById = async (id) => {
    const result = await db_1.db.query('SELECT * FROM "Driver" WHERE id = $1', [id]);
    const driver = result.rows[0];
    if (!driver)
        throw new AppError_1.AppError('Driver not found', 404);
    return driver;
};
exports.getDriverById = getDriverById;
const updateDriver = async (id, data) => {
    if (data.license_expiry && new Date(data.license_expiry) < new Date()) {
        throw new AppError_1.AppError('License expiry cannot be in the past', 400);
    }
    const check = await db_1.db.query('SELECT * FROM "Driver" WHERE id = $1', [id]);
    if (check.rows.length === 0)
        throw new AppError_1.AppError('Driver not found', 404);
    const keys = Object.keys(data);
    if (keys.length === 0)
        return check.rows[0];
    const setClause = keys.map((key, index) => {
        // Need special case formatting for date inputs vs standard text inputs
        if (key === 'license_expiry') {
            data[key] = new Date(data[key]);
        }
        return `"${key}" = $${index + 2}`;
    }).join(', ');
    const values = [id, ...keys.map(key => data[key])];
    const result = await db_1.db.query(`UPDATE "Driver" SET ${setClause} WHERE id = $1 RETURNING *`, values);
    return result.rows[0];
};
exports.updateDriver = updateDriver;
const suspendDriver = async (id) => {
    const check = await db_1.db.query('SELECT * FROM "Driver" WHERE id = $1', [id]);
    const driver = check.rows[0];
    if (!driver)
        throw new AppError_1.AppError('Driver not found', 404);
    if (driver.status === 'ON_TRIP') {
        throw new AppError_1.AppError('Cannot suspend a driver while they are on a trip', 400);
    }
    const result = await db_1.db.query(`UPDATE "Driver" SET status = 'SUSPENDED' WHERE id = $1 RETURNING *`, [id]);
    return result.rows[0];
};
exports.suspendDriver = suspendDriver;
