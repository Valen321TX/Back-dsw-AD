"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DjRouter = void 0;
const express_1 = require("express");
const dj_controller_js_1 = require("./dj.controller.js");
const upload_js_1 = require("../middleware/upload.js");
const verifyToken_js_1 = require("../middleware/verifyToken.js");
const verifyAdmin_js_1 = require("../middleware/verifyAdmin.js");
exports.DjRouter = (0, express_1.Router)();
exports.DjRouter.get('/', verifyToken_js_1.verifyToken, dj_controller_js_1.findAll);
exports.DjRouter.get('/:id', verifyToken_js_1.verifyToken, dj_controller_js_1.findById);
exports.DjRouter.post('/', verifyToken_js_1.verifyToken, upload_js_1.uploadDjOptional, dj_controller_js_1.sanitizedDjInput, verifyAdmin_js_1.verifyAdmin, dj_controller_js_1.add);
exports.DjRouter.put('/:id', verifyToken_js_1.verifyToken, dj_controller_js_1.sanitizedDjInput, verifyAdmin_js_1.verifyAdmin, dj_controller_js_1.modify);
exports.DjRouter.delete('/:id', verifyToken_js_1.verifyToken, verifyAdmin_js_1.verifyAdmin, dj_controller_js_1.remove);
// Ruta para subir imagen
exports.DjRouter.post('/:id/upload-image', verifyToken_js_1.verifyToken, verifyAdmin_js_1.verifyAdmin, upload_js_1.uploadDj, dj_controller_js_1.uploadImage);
//# sourceMappingURL=dj.routes.js.map