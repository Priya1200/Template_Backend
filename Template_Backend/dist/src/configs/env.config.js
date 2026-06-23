"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.envConfig = void 0;
const dotenv_1 = require("dotenv");
(0, dotenv_1.config)();
exports.envConfig = {
    port: process.env.PORT || 3000,
    databaseUrl: process.env.DATABASE_URL || '',
};
