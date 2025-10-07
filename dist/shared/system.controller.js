"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.apiInfo = exports.createSchema = exports.seedDatabase = exports.healthCheck = void 0;
const orm_1 = require("./db/orm");
const seeder_1 = require("./db/seeder");
const config_1 = require("./config");
// Health check endpoint
const healthCheck = async (req, res) => {
    try {
        let databaseStatus = {
            host: config_1.config.DB_HOST,
            name: config_1.config.DB_NAME,
            connected: false,
        };
        try {
            databaseStatus.connected = await (0, orm_1.getORM)().isConnected();
        }
        catch (error) {
            // ORM not initialized yet
            databaseStatus.connected = false;
        }
        return res.json({
            status: 'OK',
            timestamp: new Date().toISOString(),
            environment: config_1.config.NODE_ENV,
            version: '1.0.0',
            database: databaseStatus,
        });
    }
    catch (error) {
        return res.status(500).json({
            status: 'ERROR',
            timestamp: new Date().toISOString(),
            error: error instanceof Error ? error.message : 'Error desconocido',
        });
    }
};
exports.healthCheck = healthCheck;
// Database seeding endpoint
const seedDatabase = async (req, res) => {
    try {
        const { authorization } = req.headers;
        // En producción, requerir autorización
        if (config_1.config.NODE_ENV === 'production' &&
            authorization !== `Bearer ${config_1.config.TOKEN_SECRET}`) {
            return res.status(401).json({ error: 'No autorizado' });
        }
        console.log('🌱 Iniciando seeding desde endpoint...');
        await (0, seeder_1.seedDatabase)((0, orm_1.getORM)().em.fork());
        return res.json({
            message: 'Base de datos poblada exitosamente',
            timestamp: new Date().toISOString(),
            environment: config_1.config.NODE_ENV,
        });
    }
    catch (error) {
        console.error('❌ Error en seeding:', error);
        return res.status(500).json({
            error: 'Error al poblar la base de datos',
            message: error instanceof Error ? error.message : 'Error desconocido',
        });
    }
};
exports.seedDatabase = seedDatabase;
// Database schema creation endpoint
const createSchema = async (req, res) => {
    try {
        const { authorization } = req.headers;
        // En producción, requerir autorización
        if (config_1.config.NODE_ENV === 'production' &&
            authorization !== `Bearer ${config_1.config.TOKEN_SECRET}`) {
            return res.status(401).json({ error: 'No autorizado' });
        }
        console.log('🏗️ Creando esquema de base de datos desde endpoint...');
        const generator = (0, orm_1.getORM)().getSchemaGenerator();
        // Crear todas las tablas
        await generator.createSchema();
        console.log('✅ Esquema creado exitosamente');
        return res.json({
            message: 'Esquema de base de datos creado exitosamente',
            timestamp: new Date().toISOString(),
            environment: config_1.config.NODE_ENV,
        });
    }
    catch (error) {
        console.error('❌ Error al crear esquema:', error);
        return res.status(500).json({
            error: 'Error al crear esquema de base de datos',
            message: error instanceof Error ? error.message : 'Error desconocido',
        });
    }
};
exports.createSchema = createSchema;
// API info endpoint
const apiInfo = async (req, res) => {
    try {
        return res.json({
            name: 'TP-DSW Backend API',
            version: '1.0.0',
            environment: config_1.config.NODE_ENV,
            endpoints: {
                health: '/health',
                createSchema: '/create-schema (POST)',
                seed: '/seed (POST)',
                info: '/info',
                usuarios: '/api/usuario',
                zonas: '/api/zona',
                barras: '/api/barra',
                djs: '/api/dj',
                gastronomicos: '/api/gastronomico',
                salones: '/api/salon',
                solicitudes: '/api/solicitud',
            },
            timestamp: new Date().toISOString(),
        });
    }
    catch (error) {
        return res.status(500).json({
            error: 'Error al obtener información de la API',
            message: error instanceof Error ? error.message : 'Error desconocido',
        });
    }
};
exports.apiInfo = apiInfo;
//# sourceMappingURL=system.controller.js.map