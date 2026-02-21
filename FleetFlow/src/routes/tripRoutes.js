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
exports.tripRoutes = void 0;
const express_1 = require("express");
const tripController = __importStar(require("../controllers/tripController"));
const validate_1 = require("../middlewares/validate");
const tripSchema_1 = require("../schemas/tripSchema");
const authMiddleware_1 = require("../middlewares/authMiddleware");
const rbacMiddleware_1 = require("../middlewares/rbacMiddleware");
const Role_1 = require("../utils/Role");
exports.tripRoutes = (0, express_1.Router)();
exports.tripRoutes.use(authMiddleware_1.authenticate);
exports.tripRoutes.post('/', (0, rbacMiddleware_1.requireRoles)(Role_1.Role.FLEET_MANAGER, Role_1.Role.DISPATCHER), (0, validate_1.validate)(tripSchema_1.createTripSchema), tripController.createTrip);
exports.tripRoutes.get('/', tripController.getTrips);
exports.tripRoutes.post('/:id/complete', (0, rbacMiddleware_1.requireRoles)(Role_1.Role.FLEET_MANAGER, Role_1.Role.DISPATCHER), (0, validate_1.validate)(tripSchema_1.completeTripSchema), tripController.completeTrip);
