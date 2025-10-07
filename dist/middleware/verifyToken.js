"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyToken = verifyToken;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
function verifyToken(req, res, next) {
    const token = req.cookies.token;
    const TOKEN_SECRET = process.env.TOKEN_SECRET;
    if (!token) {
        res.status(401).json({ message: 'token no proporcionado' });
        return;
    }
    if (!TOKEN_SECRET) {
        throw new Error("TOKEN_SECRET is not defined in env");
    }
    try {
        const decoded = jsonwebtoken_1.default.verify(token, TOKEN_SECRET);
        req.user = decoded;
        next();
    }
    catch (error) {
        res.status(403).json({ message: 'token inválido', error: error.message });
        return;
    }
}
//# sourceMappingURL=verifyToken.js.map