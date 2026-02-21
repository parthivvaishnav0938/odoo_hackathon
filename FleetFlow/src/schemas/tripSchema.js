"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.completeTripSchema = exports.createTripSchema = void 0;
const zod_1 = require("zod");
exports.createTripSchema = zod_1.z.object({
    body: zod_1.z.object({
        vehicle_id: zod_1.z.string().min(1),
        driver_id: zod_1.z.string().min(1),
        cargo_weight: zod_1.z.number().positive(),
        origin: zod_1.z.string().min(2),
        destination: zod_1.z.string().min(2),
    }),
});
exports.completeTripSchema = zod_1.z.object({
    body: zod_1.z.object({
        end_odometer: zod_1.z.number().positive(),
        revenue: zod_1.z.number().positive(),
    }),
});
