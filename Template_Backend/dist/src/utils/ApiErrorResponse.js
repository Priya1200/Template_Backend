"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiErrorResponse = void 0;
class ApiErrorResponse {
    constructor(message, errors = []) {
        this.message = message;
        this.errors = errors;
        this.success = false;
    }
}
exports.ApiErrorResponse = ApiErrorResponse;
