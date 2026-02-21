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
exports.suspendDriver = exports.updateDriver = exports.getDriverById = exports.getDrivers = exports.createDriver = void 0;
const driverService = __importStar(require("../services/driverService"));
const createDriver = async (req, res, next) => {
    try {
        const driver = await driverService.createDriver(req.body);
        res.status(201).json({ status: 'success', data: { driver } });
    }
    catch (error) {
        next(error);
    }
};
exports.createDriver = createDriver;
const getDrivers = async (req, res, next) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const status = req.query.status;
        const result = await driverService.getDrivers(page, limit, status);
        res.status(200).json({ status: 'success', data: result });
    }
    catch (error) {
        next(error);
    }
};
exports.getDrivers = getDrivers;
const getDriverById = async (req, res, next) => {
    try {
        const driver = await driverService.getDriverById(req.params.id);
        res.status(200).json({ status: 'success', data: { driver } });
    }
    catch (error) {
        next(error);
    }
};
exports.getDriverById = getDriverById;
const updateDriver = async (req, res, next) => {
    try {
        const driver = await driverService.updateDriver(req.params.id, req.body);
        res.status(200).json({ status: 'success', data: { driver } });
    }
    catch (error) {
        next(error);
    }
};
exports.updateDriver = updateDriver;
const suspendDriver = async (req, res, next) => {
    try {
        const driver = await driverService.suspendDriver(req.params.id);
        res.status(200).json({ status: 'success', data: { driver } });
    }
    catch (error) {
        next(error);
    }
};
exports.suspendDriver = suspendDriver;
