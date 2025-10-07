"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyAdmin = verifyAdmin;
function verifyAdmin(req, res, next) {
    const rol = req.user?.rol;
    try {
        if (rol !== 'administrador') {
            res.status(403).json({ message: 'no autorizado' });
            return;
        }
        next();
    }
    catch (error) {
        res.status(403).json({ message: '', error: error.message });
        return;
    }
}
//# sourceMappingURL=verifyAdmin.js.map