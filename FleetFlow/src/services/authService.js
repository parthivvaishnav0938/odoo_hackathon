"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginUser = exports.registerUser = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const db_1 = require("../config/db");
const AppError_1 = require("../utils/AppError");
const crypto_1 = __importDefault(require("crypto"));
const generateToken = (id, role) => {
    return jsonwebtoken_1.default.sign({ id, role }, (process.env.JWT_SECRET || 'secret'), {
        expiresIn: (process.env.JWT_EXPIRES_IN || '1d'),
    });
};
const registerUser = async (data) => {
    const result = await db_1.db.query('SELECT * FROM "User" WHERE email = $1', [data.email]);
    if (result.rows.length > 0) {
        throw new AppError_1.AppError('Email is already registered', 400);
    }
    const salt = await bcryptjs_1.default.genSalt(10);
    const password_hash = await bcryptjs_1.default.hash(data.password, salt);
    const id = crypto_1.default.randomUUID();
    const role = data.role || 'DISPATCHER';
    const insertResult = await db_1.db.query('INSERT INTO "User" (id, name, email, password_hash, role) VALUES ($1, $2, $3, $4, $5) RETURNING *', [id, data.name, data.email, password_hash, role]);
    const user = insertResult.rows[0];
    const token = generateToken(user.id, user.role);
    return {
        user: { id: user.id, name: user.name, email: user.email, role: user.role },
        token,
    };
};
exports.registerUser = registerUser;
const loginUser = async (data) => {
    const result = await db_1.db.query('SELECT * FROM "User" WHERE email = $1', [data.email]);
    const user = result.rows[0];
    if (!user) {
        throw new AppError_1.AppError('Invalid credentials', 401);
    }
    const isMatch = await bcryptjs_1.default.compare(data.password, user.password_hash);
    if (!isMatch) {
        throw new AppError_1.AppError('Invalid credentials', 401);
    }
    const token = generateToken(user.id, user.role);
    return {
        user: { id: user.id, name: user.name, email: user.email, role: user.role },
        token,
    };
};
exports.loginUser = loginUser;
