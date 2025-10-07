"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GastroRouter = void 0;
const express_1 = require("express");
const gastronomico_controller_js_1 = require("./gastronomico.controller.js");
const upload_js_1 = require("../middleware/upload.js");
const verifyToken_js_1 = require("../middleware/verifyToken.js");
const verifyAdmin_js_1 = require("../middleware/verifyAdmin.js");
exports.GastroRouter = (0, express_1.Router)();
exports.GastroRouter.get('/', verifyToken_js_1.verifyToken, gastronomico_controller_js_1.findAll);
exports.GastroRouter.get('/:id', verifyToken_js_1.verifyToken, gastronomico_controller_js_1.findById);
exports.GastroRouter.post('/', verifyToken_js_1.verifyToken, upload_js_1.uploadGastronomicoOptional, gastronomico_controller_js_1.sanitizedGastronomicoInput, verifyAdmin_js_1.verifyAdmin, gastronomico_controller_js_1.add);
exports.GastroRouter.put('/:id', verifyToken_js_1.verifyToken, gastronomico_controller_js_1.sanitizedGastronomicoInput, verifyAdmin_js_1.verifyAdmin, gastronomico_controller_js_1.modify);
exports.GastroRouter.delete('/:id', verifyToken_js_1.verifyToken, verifyAdmin_js_1.verifyAdmin, gastronomico_controller_js_1.remove);
// Ruta para subir imagen
exports.GastroRouter.post('/:id/upload-image', verifyToken_js_1.verifyToken, verifyAdmin_js_1.verifyAdmin, upload_js_1.uploadGastronomico, gastronomico_controller_js_1.uploadImage);
//# sourceMappingURL=gastronomico.routes.js.map