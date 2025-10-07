"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.config = void 0;
exports.validateEnvironment = validateEnvironment;
const dotenv_1 = __importDefault(require("dotenv"));
// Cargar variables de entorno
dotenv_1.default.config();
const requiredEnvVars = [
    'NODE_ENV',
    'PORT',
    'DB_HOST',
    'DB_PORT',
    'DB_USER',
    'DB_PASSWORD',
    'DB_NAME',
    'TOKEN_SECRET',
    'FRONTEND_URL',
    'BASE_URL',
];
function validateEnvironment() {
    const missingVars = [];
    const isProduction = process.env.NODE_ENV === 'production';
    for (const envVar of requiredEnvVars) {
        if (!process.env[envVar]) {
            missingVars.push(envVar);
        }
    }
    if (missingVars.length > 0) {
        const errorMessage = `❌ Variables de entorno faltantes: ${missingVars.join(', ')}`;
        if (isProduction) {
            console.error(errorMessage);
            console.error('💡 Configura las variables de entorno en tu plataforma de despliegue (Render, Heroku, etc.)');
        }
        else {
            console.error(errorMessage);
            console.error('💡 Asegúrate de tener un archivo .env con todas las variables requeridas.');
            console.error('📝 Puedes usar .env.example como referencia.');
        }
        throw new Error(errorMessage);
    }
    // Validaciones específicas
    const nodeEnv = process.env.NODE_ENV;
    if (!['development', 'production', 'test'].includes(nodeEnv)) {
        throw new Error(`❌ NODE_ENV debe ser 'development', 'production' o 'test'. Valor actual: ${nodeEnv}`);
    }
    const port = parseInt(process.env.PORT);
    if (isNaN(port) || port < 1 || port > 65535) {
        throw new Error(`❌ PORT debe ser un número válido entre 1 y 65535. Valor actual: ${process.env.PORT}`);
    }
    const dbPort = parseInt(process.env.DB_PORT);
    if (isNaN(dbPort) || dbPort < 1 || dbPort > 65535) {
        throw new Error(`❌ DB_PORT debe ser un número válido entre 1 y 65535. Valor actual: ${process.env.DB_PORT}`);
    }
    const tokenSecret = process.env.TOKEN_SECRET;
    if (nodeEnv === 'production' && tokenSecret.length < 32) {
        throw new Error(`❌ En producción, TOKEN_SECRET debe tener al menos 32 caracteres. Longitud actual: ${tokenSecret.length}`);
    }
    console.log(`✅ Variables de entorno validadas correctamente para ${nodeEnv}`);
    return {
        NODE_ENV: nodeEnv,
        PORT: port,
        DB_HOST: process.env.DB_HOST,
        DB_PORT: dbPort,
        DB_USER: process.env.DB_USER,
        DB_PASSWORD: process.env.DB_PASSWORD,
        DB_NAME: process.env.DB_NAME,
        TOKEN_SECRET: tokenSecret,
        FRONTEND_URL: process.env.FRONTEND_URL,
        BASE_URL: process.env.BASE_URL,
        UPLOAD_PATH: process.env.UPLOAD_PATH || 'public/uploads',
        MAX_FILE_SIZE: parseInt(process.env.MAX_FILE_SIZE || '5242880'),
    };
}
exports.config = validateEnvironment();
//# sourceMappingURL=config.js.map