"use strict";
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
exports.deleteProductService = exports.updateProductService = exports.getProductByIdService = exports.getAllProductsService = exports.createProductService = void 0;
const db_config_1 = require("../../configs/db.config");
const products_schema_1 = require("./products.schema");
const drizzle_orm_1 = require("drizzle-orm");
const logger_1 = require("../../logger/logger");
const createProductService = (data) => __awaiter(void 0, void 0, void 0, function* () {
    logger_1.logger.info('createProductService called');
    const result = yield db_config_1.db.insert(products_schema_1.products).values(data).returning();
    return result[0];
});
exports.createProductService = createProductService;
const getAllProductsService = () => __awaiter(void 0, void 0, void 0, function* () {
    logger_1.logger.info('getAllProductsService called');
    return yield db_config_1.db.select().from(products_schema_1.products);
});
exports.getAllProductsService = getAllProductsService;
const getProductByIdService = (id) => __awaiter(void 0, void 0, void 0, function* () {
    logger_1.logger.info(`getProductByIdService called with id: ${id}`);
    const result = yield db_config_1.db.select().from(products_schema_1.products).where((0, drizzle_orm_1.eq)(products_schema_1.products.id, id));
    return result[0];
});
exports.getProductByIdService = getProductByIdService;
const updateProductService = (id, data) => __awaiter(void 0, void 0, void 0, function* () {
    logger_1.logger.info(`updateProductService called with id: ${id}`);
    const result = yield db_config_1.db.update(products_schema_1.products).set(data).where((0, drizzle_orm_1.eq)(products_schema_1.products.id, id)).returning();
    return result[0];
});
exports.updateProductService = updateProductService;
const deleteProductService = (id) => __awaiter(void 0, void 0, void 0, function* () {
    logger_1.logger.info(`deleteProductService called with id: ${id}`);
    const result = yield db_config_1.db.delete(products_schema_1.products).where((0, drizzle_orm_1.eq)(products_schema_1.products.id, id)).returning();
    return result[0];
});
exports.deleteProductService = deleteProductService;
