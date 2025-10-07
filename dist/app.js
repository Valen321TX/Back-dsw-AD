"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// index.js or app.js
require("reflect-metadata");
const express_1 = __importDefault(require("express"));
const usuario_routes_1 = require("./Usuario/usuario.routes");
const orm_1 = require("./shared/db/orm");
const core_1 = require("@mikro-orm/core");
const barra_routes_1 = require("./Barra/barra.routes");
const solicitud_routes_1 = require("./Solicitud/solicitud.routes");
const dj_routes_1 = require("./Dj/dj.routes");
const gastronomico_routes_1 = require("./Gastronomico/gastronomico.routes");
const salon_routes_1 = require("./Salon/salon.routes");
const zona_routes_1 = require("./Zona/zona.routes");
const system_routes_1 = require("./shared/system.routes");
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const config_1 = require("./shared/config");
// Cargar variables de entorno
dotenv_1.default.config();
const app = (0, express_1.default)();
const { PORT, FRONTEND_URL, NODE_ENV, UPLOAD_PATH } = config_1.config;
app.use((0, cors_1.default)({
    origin: FRONTEND_URL,
    credentials: true,
}));
app.use(express_1.default.json()); // Middleware para parsear JSON
app.use((0, cookie_parser_1.default)()); // Middleware para parsear cookies
// Servir archivos estáticos (imágenes)
app.use('/uploads', express_1.default.static(UPLOAD_PATH));
// Create MikroORM RequestContext for each request - will be set up after ORM initialization
// API Routes
app.use('/api/zona', zona_routes_1.ZonaRouter);
app.use('/api/dj', dj_routes_1.DjRouter);
app.use('/api/usuario', usuario_routes_1.UsuarioRouter);
app.use('/api/barra', barra_routes_1.BarraRouter);
app.use('/api/gastronomico', gastronomico_routes_1.GastroRouter);
app.use('/api/salon', salon_routes_1.SalonRouter);
app.use('/api/solicitud', solicitud_routes_1.SolicitudRouter);
// System routes (health, seed, info)
app.use('/', system_routes_1.SystemRouter);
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
        await (0, orm_1.initializeORM)(); // Initialize ORM first
        // Now that ORM is initialized, set up the RequestContext middleware
        app.use((req, res, next) => {
            core_1.RequestContext.create((0, orm_1.getORM)().em, next);
        });
        await (0, orm_1.syncSchema)(); // Sync database schema
        app.listen(PORT, () => {
            console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
            console.log(`📊 Entorno: ${NODE_ENV}`);
            console.log(`🌐 Frontend URL: ${FRONTEND_URL}`);
        });
    }
    catch (error) {
        console.error('❌ Error al iniciar el servidor:', error);
    }
}
startServer();
//# sourceMappingURL=app.js.map