"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateVehicleSchema = exports.createVehicleSchema = void 0;
const zod_1 = require("zod");
exports.createVehicleSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().min(2),
        license_plate: zod_1.z.string().min(2),
        max_capacity: zod_1.z.number().positive(),
        acquisition_cost: zod_1.z.number().positive(),
    }),
});
exports.updateVehicleSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().min(2).optional(),
        max_capacity: zod_1.z.number().positive().optional(),
        status: zod_1.z.enum(['AVAILABLE', 'ON_TRIP', 'IN_SHOP', 'RETIRED']).optional(),
    }),
});
