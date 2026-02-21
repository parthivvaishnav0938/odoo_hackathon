"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validate = void 0;
const zod_1 = require("zod");
const AppError_1 = require("../utils/AppError");
const validate = (schema) => (req, res, next) => {
    try {
        schema.parse({
            body: req.body,
            query: req.query,
            params: req.params,
        });
        next();
    }
    catch (e) {
        if (e instanceof zod_1.ZodError) {
            const message = e.errors.map((err) => `${err.path.join('.')}: ${err.message}`).join(', ');
            return next(new AppError_1.AppError(message, 400));
        }
        return next(e);
    }
};
exports.validate = validate;
