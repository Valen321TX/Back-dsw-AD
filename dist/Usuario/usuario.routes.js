"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsuarioRouter = void 0;
const express_1 = require("express");
const usuario_controller_js_1 = require("./usuario.controller.js");
const verifyToken_js_1 = require("../middleware/verifyToken.js");
const sanitizateUser_js_1 = require("../middleware/sanitizateUser.js");
const upload_js_1 = require("../middleware/upload.js");
exports.UsuarioRouter = (0, express_1.Router)();
// Rutas de consulta no necesitan sanitización
exports.UsuarioRouter.get('/', usuario_controller_js_1.findAll);
exports.UsuarioRouter.get('/:id', verifyToken_js_1.verifyToken, usuario_controller_js_1.findById);
exports.UsuarioRouter.post('/login', usuario_controller_js_1.verifyUser);
exports.UsuarioRouter.post('/verify', verifyToken_js_1.verifyToken, usuario_controller_js_1.verifyAndGetProfile);
exports.UsuarioRouter.post('/logout', usuario_controller_js_1.logout);
// Rutas que modifican datos necesitan sanitización
exports.UsuarioRouter.post('/register', sanitizateUser_js_1.sanitizeUserInput, usuario_controller_js_1.add);
exports.UsuarioRouter.put('/:id', sanitizateUser_js_1.sanitizeUserInput, usuario_controller_js_1.modify);
exports.UsuarioRouter.delete('/:id', usuario_controller_js_1.remove);
// Ruta para subir imagen
exports.UsuarioRouter.post('/:id/upload-image', verifyToken_js_1.verifyToken, upload_js_1.uploadUsuario, usuario_controller_js_1.uploadImage);
//# sourceMappingURL=usuario.routes.js.map