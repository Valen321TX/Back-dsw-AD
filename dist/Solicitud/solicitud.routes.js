"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SolicitudRouter = void 0;
const express_1 = require("express");
const solicitud_controller_js_1 = require("./solicitud.controller.js");
exports.SolicitudRouter = (0, express_1.Router)();
exports.SolicitudRouter.get('/', solicitud_controller_js_1.findAll);
exports.SolicitudRouter.get('/:id', solicitud_controller_js_1.findById);
exports.SolicitudRouter.post('/', solicitud_controller_js_1.sanitizedSolicitudInput, solicitud_controller_js_1.add);
exports.SolicitudRouter.put('/:id', solicitud_controller_js_1.sanitizedSolicitudInput, solicitud_controller_js_1.modify);
exports.SolicitudRouter.delete('/:id', solicitud_controller_js_1.remove);
//# sourceMappingURL=solicitud.routes.js.map