"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.uploadGastronomicoOptional = exports.uploadSalonOptional = exports.uploadBarraOptional = exports.uploadDjOptional = exports.uploadUsuarioOptional = exports.uploadGastronomico = exports.uploadSalon = exports.uploadBarra = exports.uploadDj = exports.uploadUsuario = exports.upload = void 0;
const multer_1 = __importDefault(require("multer"));
const path_1 = __importDefault(require("path"));
// Configuración de almacenamiento
const storage = multer_1.default.diskStorage({
    destination: (req, file, cb) => {
        // Determinar carpeta según la ruta
        let folder = 'general';
        if (req.originalUrl.includes('/usuario')) {
            folder = 'usuarios';
        }
        else if (req.originalUrl.includes('/dj')) {
            folder = 'djs';
        }
        else if (req.originalUrl.includes('/barra')) {
            folder = 'barras';
        }
        else if (req.originalUrl.includes('/salon')) {
            folder = 'salones';
        }
        else if (req.originalUrl.includes('/gastronomico')) {
            folder = 'gastronomicos';
        }
        cb(null, `public/uploads/${folder}`);
    },
    filename: (req, file, cb) => {
        // Generar nombre único con timestamp
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
        const ext = path_1.default.extname(file.originalname);
        cb(null, file.fieldname + '-' + uniqueSuffix + ext);
    },
});
// Filtro para tipos de archivo permitidos
const fileFilter = (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path_1.default.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    if (mimetype && extname) {
        return cb(null, true);
    }
    else {
        cb(new Error('Solo se permiten archivos de imagen (jpeg, jpg, png, gif, webp)'));
    }
};
// Configuración de multer
exports.upload = (0, multer_1.default)({
    storage: storage,
    limits: {
        fileSize: 5 * 1024 * 1024, // 5MB máximo
    },
    fileFilter: fileFilter,
});
// Middleware específicos para cada entidad
exports.uploadUsuario = exports.upload.single('imagen');
exports.uploadDj = exports.upload.single('imagen');
exports.uploadBarra = exports.upload.single('imagen');
exports.uploadSalon = exports.upload.single('imagen');
exports.uploadGastronomico = exports.upload.single('imagen');
// Middleware opcionales para cada entidad (para creación sin imagen obligatoria)
const uploadUsuarioOptional = (req, res, next) => {
    (0, exports.uploadUsuario)(req, res, (err) => {
        // Si hay un error de archivo inesperado, simplemente continúa sin error
        // Esto permite crear sin imagen
        if (err && err.code === 'LIMIT_UNEXPECTED_FILE') {
            return next();
        }
        // Para otros errores (formato inválido, tamaño, etc.), sí pasa el error
        if (err) {
            return next(err);
        }
        next();
    });
};
exports.uploadUsuarioOptional = uploadUsuarioOptional;
const uploadDjOptional = (req, res, next) => {
    (0, exports.uploadDj)(req, res, (err) => {
        if (err && err.code === 'LIMIT_UNEXPECTED_FILE') {
            return next();
        }
        if (err) {
            return next(err);
        }
        next();
    });
};
exports.uploadDjOptional = uploadDjOptional;
const uploadBarraOptional = (req, res, next) => {
    (0, exports.uploadBarra)(req, res, (err) => {
        if (err && err.code === 'LIMIT_UNEXPECTED_FILE') {
            return next();
        }
        if (err) {
            return next(err);
        }
        next();
    });
};
exports.uploadBarraOptional = uploadBarraOptional;
const uploadSalonOptional = (req, res, next) => {
    (0, exports.uploadSalon)(req, res, (err) => {
        if (err && err.code === 'LIMIT_UNEXPECTED_FILE') {
            return next();
        }
        if (err) {
            return next(err);
        }
        next();
    });
};
exports.uploadSalonOptional = uploadSalonOptional;
const uploadGastronomicoOptional = (req, res, next) => {
    (0, exports.uploadGastronomico)(req, res, (err) => {
        if (err && err.code === 'LIMIT_UNEXPECTED_FILE') {
            return next();
        }
        if (err) {
            return next(err);
        }
        next();
    });
};
exports.uploadGastronomicoOptional = uploadGastronomicoOptional;
//# sourceMappingURL=upload.js.map