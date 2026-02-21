"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.db = exports.pool = void 0;
const pg_1 = require("pg");
const AppError_1 = require("../utils/AppError");
// Configure PostgreSQL connection pool
exports.pool = new pg_1.Pool({
    connectionString: process.env.DATABASE_URL,
});
// Helper for executing raw SQL queries
exports.db = {
    query: async (text, params) => {
        try {
            const result = await exports.pool.query(text, params);
            return result;
        }
        catch (err) {
            console.error('DB Error:', err);
            throw new AppError_1.AppError('Database Error: ' + err.message, 500);
        }
    },
    // Helper for database transactions
    transaction: async (callback) => {
        const client = await exports.pool.connect();
        try {
            await client.query('BEGIN');
            const result = await callback(client);
            await client.query('COMMIT');
            return result;
        }
        catch (err) {
            await client.query('ROLLBACK');
            console.error('Transaction Error:', err);
            throw new AppError_1.AppError('Transaction Error: ' + err.message, 500);
        }
        finally {
            client.release();
        }
    },
};
