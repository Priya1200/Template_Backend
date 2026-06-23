"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiSuccessResponse = void 0;
class ApiSuccessResponse {
    constructor(message, data) {
        this.message = message;
        this.data = data;
        this.success = true;
    }
}
exports.ApiSuccessResponse = ApiSuccessResponse;
