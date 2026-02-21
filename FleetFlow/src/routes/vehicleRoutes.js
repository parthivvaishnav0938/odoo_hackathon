"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.vehicleRoutes = void 0;
const express_1 = require("express");
const vehicleController = __importStar(require("../controllers/vehicleController"));
const validate_1 = require("../middlewares/validate");
const vehicleSchema_1 = require("../schemas/vehicleSchema");
const authMiddleware_1 = require("../middlewares/authMiddleware");
const rbacMiddleware_1 = require("../middlewares/rbacMiddleware");
const Role_1 = require("../utils/Role");
exports.vehicleRoutes = (0, express_1.Router)();
// Apply authentication to all vehicle routes
exports.vehicleRoutes.use(authMiddleware_1.authenticate);
exports.vehicleRoutes.post('/', (0, rbacMiddleware_1.requireRoles)(Role_1.Role.FLEET_MANAGER), (0, validate_1.validate)(vehicleSchema_1.createVehicleSchema), vehicleController.createVehicle);
exports.vehicleRoutes.get('/', vehicleController.getVehicles);
exports.vehicleRoutes.get('/:id', vehicleController.getVehicleById);
exports.vehicleRoutes.patch('/:id', (0, rbacMiddleware_1.requireRoles)(Role_1.Role.FLEET_MANAGER, Role_1.Role.DISPATCHER), (0, validate_1.validate)(vehicleSchema_1.updateVehicleSchema), vehicleController.updateVehicle);
exports.vehicleRoutes.delete('/:id', (0, rbacMiddleware_1.requireRoles)(Role_1.Role.FLEET_MANAGER), vehicleController.retireVehicle);
