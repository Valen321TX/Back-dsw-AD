"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sanitizeUserInput = sanitizeUserInput;
const bcrypt_1 = __importDefault(require("bcrypt"));
async function sanitizeUserInput(req, res, next) {
    const saltRounds = 10;
    let hashedPassword = undefined;
    if (req.body.password) {
        hashedPassword = await bcrypt_1.default.hash(req.body.password, saltRounds);
    }
    req.body.sanitizedInput = {
        nombre: req.body.nombre,
        apellido: req.body.apellido,
        email: req.body.email,
        password: hashedPassword,
        telefono: req.body.telefono,
        nombreUsuario: req.body.nombreUsuario,
        solicitud: req.body.solicitud,
        rol: req.body.rol,
        img: req.body.img,
        ...(hashedPassword && { password: hashedPassword })
    };
    Object.keys(req.body.sanitizedInput).forEach((key) => {
        if (req.body.sanitizedInput[key] === undefined) {
            delete req.body.sanitizedInput[key];
        }
    });
    next();
}
//# sourceMappingURL=sanitizateUser.js.map