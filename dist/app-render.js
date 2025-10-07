"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// Versión de app.js optimizada para Render
require("reflect-metadata");
const express_1 = __importDefault(require("express"));
const usuario_routes_js_1 = require("./Usuario/usuario.routes.js");
const orm_js_1 = require("./shared/db/orm.js");
const core_1 = require("@mikro-orm/core");
const barra_routes_js_1 = require("./Barra/barra.routes.js");
const solicitud_routes_js_1 = require("./Solicitud/solicitud.routes.js");
const dj_routes_js_1 = require("./Dj/dj.routes.js");
const gastronomico_routes_js_1 = require("./Gastronomico/gastronomico.routes.js");
const salon_routes_js_1 = require("./Salon/salon.routes.js");
const zona_routes_js_1 = require("./Zona/zona.routes.js");
const system_routes_js_1 = require("./shared/system.routes.js");
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
// Cargar variables de entorno
dotenv_1.default.config();
const app = (0, express_1.default)();
// Variables de entorno con valores por defecto para Render
const PORT = parseInt(process.env.PORT || '3000');
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';
const NODE_ENV = process.env.NODE_ENV || 'development';
const UPLOAD_PATH = process.env.UPLOAD_PATH || 'public/uploads';
console.log(`🚀 Iniciando servidor en modo ${NODE_ENV}`);
console.log(`📊 Puerto: ${PORT}`);
console.log(`🌐 Frontend URL: ${FRONTEND_URL}`);
app.use((0, cors_1.default)({
    origin: FRONTEND_URL,
    credentials: true,
}));
app.use(express_1.default.json()); // Middleware para parsear JSON
app.use((0, cookie_parser_1.default)()); // Middleware para parsear cookies
// Servir archivos estáticos (imágenes)
app.use('/uploads', express_1.default.static(UPLOAD_PATH));
// Create MikroORM RequestContext for each request
app.use((req, res, next) => {
    core_1.RequestContext.create(orm_js_1.orm.em, next);
});
// API Routes
app.use('/api/zona', zona_routes_js_1.ZonaRouter);
app.use('/api/dj', dj_routes_js_1.DjRouter);
app.use('/api/usuario', usuario_routes_js_1.UsuarioRouter);
app.use('/api/barra', barra_routes_js_1.BarraRouter);
app.use('/api/gastronomico', gastronomico_routes_js_1.GastroRouter);
app.use('/api/salon', salon_routes_js_1.SalonRouter);
app.use('/api/solicitud', solicitud_routes_js_1.SolicitudRouter);
// System routes (health, seed, info)
app.use('/', system_routes_js_1.SystemRouter);
// 404 handler - should be AFTER all other routes
app.use((_, res) => {
    res.status(404).send({ error: 'Ruta no encontrada' });
});
// Error handler - should be the last middleware
app.use((err, req, res, next) => {
    if (NODE_ENV === 'development') {
        console.error(err.stack);
    }
    res.status(500).send({
        error: 'Error del servidor',
        message: NODE_ENV === 'development' ? err.message : 'Error interno del servidor',
    });
});
async function startServer() {
    try {
        console.log('🔗 Conectando a la base de datos...');
        await (0, orm_js_1.initializeORM)(); // Inicializar ORM antes de syncSchema
        await (0, orm_js_1.syncSchema)(); // Sincronizar esquema de base de datos
        app.listen(PORT, () => {
            console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
            console.log(`📊 Entorno: ${NODE_ENV}`);
            console.log(`🌐 Frontend URL: ${FRONTEND_URL}`);
            console.log(`✅ Servidor iniciado exitosamente`);
        });
    }
    catch (error) {
        console.error('❌ Error al iniciar el servidor:', error);
        process.exit(1);
    }
}
startServer();
//# sourceMappingURL=app-render.js.map