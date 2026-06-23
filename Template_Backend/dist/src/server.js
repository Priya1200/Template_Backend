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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("./app"));
const env_config_1 = require("./configs/env.config");
const logger_1 = require("./logger/logger");
const db_config_1 = require("./configs/db.config");
const drizzle_orm_1 = require("drizzle-orm");
const startServer = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        // Database connection check
        yield db_config_1.db.execute((0, drizzle_orm_1.sql) `SELECT 1`);
        logger_1.logger.info('Database connected effectively');
        app_1.default.listen(env_config_1.envConfig.port, () => {
            logger_1.logger.info(`Server is running on port ${env_config_1.envConfig.port}`);
        });
    }
    catch (error) {
        logger_1.logger.error('Failed to start server:', error);
        process.exit(1);
    }
});
startServer();
