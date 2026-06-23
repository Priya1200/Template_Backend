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
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteProduct = exports.updateProduct = exports.getProductById = exports.getProducts = exports.createProduct = void 0;
const asyncHandler_1 = require("../../utils/asyncHandler");
const ApiSuccessResponse_1 = require("../../utils/ApiSuccessResponse");
const logger_1 = require("../../logger/logger");
const productsService = __importStar(require("./products.services"));
exports.createProduct = (0, asyncHandler_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    logger_1.logger.info('createProduct controller entered');
    const payload = req.body;
    const newProduct = yield productsService.createProductService(payload);
    res.status(201).json(new ApiSuccessResponse_1.ApiSuccessResponse('Product created successfully', newProduct));
}));
exports.getProducts = (0, asyncHandler_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    logger_1.logger.info('getProducts controller entered');
    const allProducts = yield productsService.getAllProductsService();
    res.status(200).json(new ApiSuccessResponse_1.ApiSuccessResponse('Products fetched successfully', allProducts));
}));
exports.getProductById = (0, asyncHandler_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = parseInt(req.params.id, 10);
    logger_1.logger.info(`getProductById controller entered with id: ${id}`);
    const product = yield productsService.getProductByIdService(id);
    if (!product) {
        res.status(404).json(new ApiSuccessResponse_1.ApiSuccessResponse('Product not found', null));
        return;
    }
    res.status(200).json(new ApiSuccessResponse_1.ApiSuccessResponse('Product fetched successfully', product));
}));
exports.updateProduct = (0, asyncHandler_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = parseInt(req.params.id, 10);
    logger_1.logger.info(`updateProduct controller entered with id: ${id}`);
    const payload = req.body;
    const updatedProduct = yield productsService.updateProductService(id, payload);
    if (!updatedProduct) {
        res.status(404).json(new ApiSuccessResponse_1.ApiSuccessResponse('Product not found', null));
        return;
    }
    res.status(200).json(new ApiSuccessResponse_1.ApiSuccessResponse('Product updated successfully', updatedProduct));
}));
exports.deleteProduct = (0, asyncHandler_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = parseInt(req.params.id, 10);
    logger_1.logger.info(`deleteProduct controller entered with id: ${id}`);
    const deletedProduct = yield productsService.deleteProductService(id);
    if (!deletedProduct) {
        res.status(404).json(new ApiSuccessResponse_1.ApiSuccessResponse('Product not found', null));
        return;
    }
    res.status(200).json(new ApiSuccessResponse_1.ApiSuccessResponse('Product deleted successfully', deletedProduct));
}));
