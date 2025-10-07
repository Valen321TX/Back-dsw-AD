"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createToken = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const createToken = async (payload) => {
    const TOKEN_SECRET = process.env.TOKEN_SECRET;
    if (!TOKEN_SECRET) {
        throw new Error('❌ TOKEN_SECRET no está definido en las variables de entorno');
    }
    return new Promise((resolve, reject) => {
        jsonwebtoken_1.default.sign(payload, TOKEN_SECRET, { expiresIn: '2h' }, (err, token) => {
            if (err)
                reject(err);
            resolve(token);
        });
    });
};
exports.createToken = createToken;
//# sourceMappingURL=jwt.js.map