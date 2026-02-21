"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createMaintenanceSchema = void 0;
const zod_1 = require("zod");
exports.createMaintenanceSchema = zod_1.z.object({
    body: zod_1.z.object({
        vehicle_id: zod_1.z.string().min(1),
        description: zod_1.z.string().min(2),
        cost: zod_1.z.number().nonnegative(),
    }),
});
