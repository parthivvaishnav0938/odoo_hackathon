"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDashboardMetrics = exports.getVehicleROI = exports.getVehicleFuelEfficiency = void 0;
const db_1 = require("../config/db");
const AppError_1 = require("../utils/AppError");
const getVehicleFuelEfficiency = async (vehicleId) => {
    const vehicleRes = await db_1.db.query('SELECT * FROM "Vehicle" WHERE id = $1', [vehicleId]);
    const vehicle = vehicleRes.rows[0];
    if (!vehicle)
        throw new AppError_1.AppError('Vehicle not found', 404);
    const fuelLogsRes = await db_1.db.query('SELECT liters FROM "FuelLog" WHERE vehicle_id = $1', [vehicleId]);
    const totalLiters = fuelLogsRes.rows.reduce((sum, log) => sum + log.liters, 0);
    // We calculate efficiency as total distance / total liters
    const efficiency = totalLiters > 0 ? vehicle.odometer / totalLiters : 0;
    return { vehicleId, efficiency_km_per_liter: efficiency, totalLiters, totalDistance: vehicle.odometer };
};
exports.getVehicleFuelEfficiency = getVehicleFuelEfficiency;
const getVehicleROI = async (vehicleId) => {
    const vehicleRes = await db_1.db.query('SELECT * FROM "Vehicle" WHERE id = $1', [vehicleId]);
    const vehicle = vehicleRes.rows[0];
    if (!vehicle)
        throw new AppError_1.AppError('Vehicle not found', 404);
    const [fuelLogsRes, maintenanceLogsRes, tripsRes] = await Promise.all([
        db_1.db.query('SELECT cost FROM "FuelLog" WHERE vehicle_id = $1', [vehicleId]),
        db_1.db.query('SELECT cost FROM "MaintenanceLog" WHERE vehicle_id = $1', [vehicleId]),
        db_1.db.query('SELECT revenue FROM "Trip" WHERE vehicle_id = $1 AND status = $2', [vehicleId, 'COMPLETED'])
    ]);
    const totalFuelCost = fuelLogsRes.rows.reduce((sum, log) => sum + log.cost, 0);
    const totalMaintenanceCost = maintenanceLogsRes.rows.reduce((sum, log) => sum + log.cost, 0);
    const totalRevenue = tripsRes.rows.reduce((sum, trip) => sum + (trip.revenue || 0), 0);
    const roi = (totalRevenue - (totalFuelCost + totalMaintenanceCost)) / vehicle.acquisition_cost;
    return {
        vehicleId,
        roi_percentage: parseFloat((roi * 100).toFixed(2)),
        metrics: {
            revenue: totalRevenue,
            fuelCost: totalFuelCost,
            maintenanceCost: totalMaintenanceCost,
            acquisitionCost: vehicle.acquisition_cost,
        }
    };
};
exports.getVehicleROI = getVehicleROI;
const getDashboardMetrics = async () => {
    const [totalVehiclesRes, activeVehiclesRes, inShopVehiclesRes, draftTripsRes, activeTripsRes, completedTripsRes] = await Promise.all([
        db_1.db.query('SELECT COUNT(*) FROM "Vehicle" WHERE status != $1', ['RETIRED']),
        db_1.db.query('SELECT COUNT(*) FROM "Vehicle" WHERE status = $1', ['ON_TRIP']),
        db_1.db.query('SELECT COUNT(*) FROM "Vehicle" WHERE status = $1', ['IN_SHOP']),
        db_1.db.query('SELECT COUNT(*) FROM "Trip" WHERE status = $1', ['DRAFT']),
        db_1.db.query('SELECT COUNT(*) FROM "Trip" WHERE status = $1', ['DISPATCHED']),
        db_1.db.query('SELECT COUNT(*) FROM "Trip" WHERE status = $1', ['COMPLETED']),
    ]);
    const totalVehicles = parseInt(totalVehiclesRes.rows[0].count, 10);
    const activeVehicles = parseInt(activeVehiclesRes.rows[0].count, 10);
    const inShopVehicles = parseInt(inShopVehiclesRes.rows[0].count, 10);
    const draftTrips = parseInt(draftTripsRes.rows[0].count, 10);
    const activeTrips = parseInt(activeTripsRes.rows[0].count, 10);
    const completedTrips = parseInt(completedTripsRes.rows[0].count, 10);
    const utilizationRate = totalVehicles > 0 ? (activeVehicles / totalVehicles) * 100 : 0;
    return {
        fleet: {
            total: totalVehicles,
            active: activeVehicles,
            inShop: inShopVehicles,
            utilizationRatePercentage: parseFloat(utilizationRate.toFixed(2)),
        },
        trips: {
            pending: draftTrips,
            active: activeTrips,
            completed: completedTrips
        }
    };
};
exports.getDashboardMetrics = getDashboardMetrics;
