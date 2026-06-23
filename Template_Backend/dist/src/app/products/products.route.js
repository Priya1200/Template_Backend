"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const products_controller_1 = require("./products.controller");
const validate_middleware_1 = require("../../middlewares/validate.middleware");
const create_products_dto_1 = require("./dto/create-products.dto");
const router = (0, express_1.Router)();
router.route('/')
    .post((0, validate_middleware_1.validate)(create_products_dto_1.createProductSchema), products_controller_1.createProduct)
    .get(products_controller_1.getProducts);
router.route('/:id')
    .get(products_controller_1.getProductById)
    .put((0, validate_middleware_1.validate)(create_products_dto_1.updateProductSchema), products_controller_1.updateProduct)
    .delete(products_controller_1.deleteProduct);
exports.default = router;
