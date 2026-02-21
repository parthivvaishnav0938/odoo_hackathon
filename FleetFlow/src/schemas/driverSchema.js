"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateDriverSchema = exports.createDriverSchema = void 0;
const zod_1 = require("zod");
exports.createDriverSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().min(2),
        license_number: zod_1.z.string().min(2),
        license_expiry: zod_1.z.string().min(10), // Date string format
        category: zod_1.z.string().min(1),
    }),
});
exports.updateDriverSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().min(2).optional(),
        license_expiry: zod_1.z.string().min(10).optional(),
        category: zod_1.z.string().min(1).optional(),
        status: zod_1.z.enum(['ON_DUTY', 'OFF_DUTY', 'SUSPENDED', 'ON_TRIP']).optional(),
        safety_score: zod_1.z.number().min(0).max(100).optional(),
    }),
});
