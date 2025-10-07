"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BarraRouter = void 0;
const express_1 = require("express");
const barra_controller_js_1 = require("./barra.controller.js");
const verifyToken_js_1 = require("../middleware/verifyToken.js");
const verifyAdmin_js_1 = require("../middleware/verifyAdmin.js");
const upload_js_1 = require("../middleware/upload.js");
exports.BarraRouter = (0, express_1.Router)();
// Rutas de consulta no necesitan sanitización
exports.BarraRouter.get('/', verifyToken_js_1.verifyToken, barra_controller_js_1.findAll);
exports.BarraRouter.get('/:id', verifyToken_js_1.verifyToken, barra_controller_js_1.findById);
// Rutas que modifican datos necesitan sanitización
exports.BarraRouter.post('/', verifyToken_js_1.verifyToken, upload_js_1.uploadBarraOptional, barra_controller_js_1.sanitizedBarraInput, verifyAdmin_js_1.verifyAdmin, barra_controller_js_1.add);
exports.BarraRouter.put('/:id', verifyToken_js_1.verifyToken, barra_controller_js_1.sanitizedBarraInput, verifyAdmin_js_1.verifyAdmin, barra_controller_js_1.modify);
exports.BarraRouter.delete('/:id', verifyToken_js_1.verifyToken, verifyAdmin_js_1.verifyAdmin, barra_controller_js_1.remove);
// Ruta para subir imagen
exports.BarraRouter.post('/:id/upload-image', verifyToken_js_1.verifyToken, verifyAdmin_js_1.verifyAdmin, upload_js_1.uploadBarra, barra_controller_js_1.uploadImage);
//# sourceMappingURL=barra.routes.js.map