"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ZonaRouter = void 0;
const express_1 = require("express");
const zona_controller_js_1 = require("./zona.controller.js");
exports.ZonaRouter = (0, express_1.Router)();
exports.ZonaRouter.get('/', zona_controller_js_1.findAll);
exports.ZonaRouter.get('/:id', zona_controller_js_1.findById);
exports.ZonaRouter.post('/', zona_controller_js_1.sanitizedZonaInput, zona_controller_js_1.add);
exports.ZonaRouter.put('/:id', zona_controller_js_1.sanitizedZonaInput, zona_controller_js_1.modify);
exports.ZonaRouter.delete('/:id', zona_controller_js_1.remove);
//# sourceMappingURL=zona.routes.js.map