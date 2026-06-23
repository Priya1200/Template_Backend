"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const morgan_1 = __importDefault(require("morgan"));
const products_route_1 = __importDefault(require("./app/products/products.route"));
const error_middleware_1 = require("./middlewares/error.middleware");
const ApiSuccessResponse_1 = require("./utils/ApiSuccessResponse");
const app = (0, express_1.default)();
// middlewares
app.use((0, cors_1.default)());
app.use((0, helmet_1.default)());
app.use(express_1.default.json());
app.use((0, cookie_parser_1.default)());
app.use((0, morgan_1.default)('dev'));
// health check
app.get('/health', (req, res) => {
    res.status(200).json(new ApiSuccessResponse_1.ApiSuccessResponse('Server is healthy', {}));
});
// routers
app.use('/api/v1/products', products_route_1.default);
// error handler middleware (must be at the end)
app.use(error_middleware_1.errorHandler);
exports.default = app;
