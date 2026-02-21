"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createFuelSchema = void 0;
const zod_1 = require("zod");
exports.createFuelSchema = zod_1.z.object({
    body: zod_1.z.object({
        vehicle_id: zod_1.z.string().min(1),
        liters: zod_1.z.number().positive(),
        cost: zod_1.z.number().nonnegative(),
    }),
});
