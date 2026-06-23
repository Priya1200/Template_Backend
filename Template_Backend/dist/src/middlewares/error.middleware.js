"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const ApiError_1 = require("../utils/ApiError");
const ApiErrorResponse_1 = require("../utils/ApiErrorResponse");
const logger_1 = require("../logger/logger");
const errorHandler = (err, req, res, next) => {
    logger_1.logger.error(err);
    if (err instanceof ApiError_1.ApiError) {
        return res.status(err.statusCode).json(new ApiErrorResponse_1.ApiErrorResponse(err.message, err.errors));
    }
    return res.status(500).json(new ApiErrorResponse_1.ApiErrorResponse('Internal Server Error', [err.message]));
};
exports.errorHandler = errorHandler;
