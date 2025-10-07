"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SystemRouter = void 0;
const express_1 = require("express");
const system_controller_js_1 = require("./system.controller.js");
exports.SystemRouter = (0, express_1.Router)();
// Health check endpoint
exports.SystemRouter.get('/health', system_controller_js_1.healthCheck);
// API info endpoint
exports.SystemRouter.get('/info', system_controller_js_1.apiInfo);
// Database schema creation endpoint
exports.SystemRouter.post('/create-schema', system_controller_js_1.createSchema);
// Database seeding endpoint
exports.SystemRouter.post('/seed', system_controller_js_1.seedDatabase);
//# sourceMappingURL=system.routes.js.map