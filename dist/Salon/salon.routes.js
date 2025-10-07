"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SalonRouter = void 0;
const express_1 = require("express");
const salon_controller_js_1 = require("./salon.controller.js");
const upload_js_1 = require("../middleware/upload.js");
const verifyToken_js_1 = require("../middleware/verifyToken.js");
const verifyAdmin_js_1 = require("../middleware/verifyAdmin.js");
exports.SalonRouter = (0, express_1.Router)();
exports.SalonRouter.get('/', verifyToken_js_1.verifyToken, salon_controller_js_1.findAll);
exports.SalonRouter.get('/:id', verifyToken_js_1.verifyToken, salon_controller_js_1.findById);
exports.SalonRouter.post('/', verifyToken_js_1.verifyToken, upload_js_1.uploadSalonOptional, salon_controller_js_1.sanitizedSalonInput, verifyAdmin_js_1.verifyAdmin, salon_controller_js_1.add);
exports.SalonRouter.put('/:id', verifyToken_js_1.verifyToken, salon_controller_js_1.sanitizedSalonInput, verifyAdmin_js_1.verifyAdmin, salon_controller_js_1.modify);
exports.SalonRouter.delete('/:id', verifyToken_js_1.verifyToken, verifyAdmin_js_1.verifyAdmin, salon_controller_js_1.remove);
// Ruta para subir imagen
exports.SalonRouter.post('/:id/upload-image', verifyToken_js_1.verifyToken, verifyAdmin_js_1.verifyAdmin, upload_js_1.uploadSalon, salon_controller_js_1.uploadImage);
//# sourceMappingURL=salon.routes.js.map