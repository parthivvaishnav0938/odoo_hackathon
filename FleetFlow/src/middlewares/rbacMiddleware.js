"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireRoles = void 0;
const AppError_1 = require("../utils/AppError");
const requireRoles = (...roles) => {
    return (req, res, next) => {
        if (!req.user) {
            return next(new AppError_1.AppError('Not authenticated', 401));
        }
        if (!roles.includes(req.user.role)) {
            return next(new AppError_1.AppError('Forbidden: You do not have the required role to perform this action', 403));
        }
        next();
    };
};
exports.requireRoles = requireRoles;
