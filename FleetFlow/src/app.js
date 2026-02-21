"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const errorHandler_1 = require("./middlewares/errorHandler");
const authRoutes_1 = require("./routes/authRoutes");
const vehicleRoutes_1 = require("./routes/vehicleRoutes");
const driverRoutes_1 = require("./routes/driverRoutes");
const tripRoutes_1 = require("./routes/tripRoutes");
const maintenanceRoutes_1 = require("./routes/maintenanceRoutes");
const fuelRoutes_1 = require("./routes/fuelRoutes");
const analyticsRoutes_1 = require("./routes/analyticsRoutes");
const swagger_ui_express_1 = __importDefault(require("swagger-ui-express"));
const swagger_json_1 = __importDefault(require("./swagger.json"));
const app = (0, express_1.default)();
// Middlewares
app.use((0, helmet_1.default)());
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// Swagger Docs
app.use('/api-docs', swagger_ui_express_1.default.serve, swagger_ui_express_1.default.setup(swagger_json_1.default));
// Routes
app.use('/api/auth', authRoutes_1.authRoutes);
app.use('/api/vehicles', vehicleRoutes_1.vehicleRoutes);
app.use('/api/drivers', driverRoutes_1.driverRoutes);
app.use('/api/trips', tripRoutes_1.tripRoutes);
app.use('/api/maintenance', maintenanceRoutes_1.maintenanceRoutes);
app.use('/api/fuel', fuelRoutes_1.fuelRoutes);
app.use('/api/analytics', analyticsRoutes_1.analyticsRoutes);
// Global Error Handler
app.use(errorHandler_1.errorHandler);
exports.default = app;
