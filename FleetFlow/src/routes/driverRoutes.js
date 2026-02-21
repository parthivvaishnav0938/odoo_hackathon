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
exports.driverRoutes = void 0;
const express_1 = require("express");
const driverController = __importStar(require("../controllers/driverController"));
const validate_1 = require("../middlewares/validate");
const driverSchema_1 = require("../schemas/driverSchema");
const authMiddleware_1 = require("../middlewares/authMiddleware");
const rbacMiddleware_1 = require("../middlewares/rbacMiddleware");
const Role_1 = require("../utils/Role");
exports.driverRoutes = (0, express_1.Router)();
exports.driverRoutes.use(authMiddleware_1.authenticate);
exports.driverRoutes.post('/', (0, rbacMiddleware_1.requireRoles)(Role_1.Role.FLEET_MANAGER, Role_1.Role.SAFETY_OFFICER), (0, validate_1.validate)(driverSchema_1.createDriverSchema), driverController.createDriver);
exports.driverRoutes.get('/', driverController.getDrivers);
exports.driverRoutes.get('/:id', driverController.getDriverById);
exports.driverRoutes.patch('/:id', (0, rbacMiddleware_1.requireRoles)(Role_1.Role.FLEET_MANAGER, Role_1.Role.DISPATCHER, Role_1.Role.SAFETY_OFFICER), (0, validate_1.validate)(driverSchema_1.updateDriverSchema), driverController.updateDriver);
exports.driverRoutes.patch('/:id/suspend', (0, rbacMiddleware_1.requireRoles)(Role_1.Role.FLEET_MANAGER, Role_1.Role.SAFETY_OFFICER), driverController.suspendDriver);
