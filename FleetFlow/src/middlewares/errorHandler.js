"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const AppError_1 = require("../utils/AppError");
const errorHandler = (err, req, res, next) => {
    let { statusCode, message } = err;
    if (!(err instanceof AppError_1.AppError)) {
        statusCode = 500;
        message = 'Internal Server Error';
    }
    res.status(statusCode || 500).json({
        status: 'error',
        statusCode: statusCode || 500,
        message,
        ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
    });
};
exports.errorHandler = errorHandler;
