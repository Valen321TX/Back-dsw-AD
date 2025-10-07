"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.syncSchema = exports.orm = exports.getORM = exports.initializeORM = void 0;
exports.createEntityManager = createEntityManager;
// src/shared/db/orm.ts
const postgresql_1 = require("@mikro-orm/postgresql"); // ✅ esto importa el driver implícitamente
const sql_highlighter_1 = require("@mikro-orm/sql-highlighter");
const dotenv_1 = __importDefault(require("dotenv"));
// Asegurar que las variables de entorno estén cargadas
dotenv_1.default.config();
// Validar variables de entorno requeridas
const requiredEnvVars = [
    'DB_HOST',
    'DB_PORT',
    'DB_USER',
    'DB_PASSWORD',
    'DB_NAME',
];
for (const envVar of requiredEnvVars) {
    if (!process.env[envVar]) {
        throw new Error(`❌ Variable de entorno requerida no encontrada: ${envVar}`);
    }
}
let _orm = null;
const initializeORM = async () => {
    if (!_orm) {
        _orm = await postgresql_1.MikroORM.init({
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            host: process.env.DB_HOST,
            port: parseInt(process.env.DB_PORT),
            dbName: process.env.DB_NAME,
            entities: ['dist/**/*.entity.js'],
            entitiesTs: ['src/**/*.entity.ts'],
            highlighter: new sql_highlighter_1.SqlHighlighter(),
            debug: process.env.NODE_ENV === 'development',
            schemaGenerator: {
                disableForeignKeys: true,
                ignoreSchema: [],
            },
            driverOptions: {
                connection: {
                    ssl: {
                        rejectUnauthorized: false, // 👈 necesario en Render
                    },
                },
            },
        });
    }
    return _orm;
};
exports.initializeORM = initializeORM;
const getORM = () => {
    if (!_orm) {
        console.error('🚨 ERROR: ORM not initialized. Make sure initializeORM() is called first.');
        console.error('🔍 Stack trace:', new Error().stack);
        throw new Error('ORM not initialized. Call initializeORM() first.');
    }
    return _orm;
};
exports.getORM = getORM;
// Compatibilidad con código existente - lazy initialization
class ORMProxy {
    get em() {
        return {
            fork: () => (0, exports.getORM)().em.fork(),
            find: (entity, where, options) => (0, exports.getORM)().em.find(entity, where, options),
            findOne: (entity, where, options) => (0, exports.getORM)().em.findOne(entity, where, options),
            findOneOrFail: (entity, where, options) => (0, exports.getORM)().em.findOneOrFail(entity, where, options),
            create: (entity, data) => (0, exports.getORM)().em.create(entity, data),
            assign: (entity, data) => (0, exports.getORM)().em.assign(entity, data),
            flush: () => (0, exports.getORM)().em.flush(),
            remove: (entity) => (0, exports.getORM)().em.remove(entity),
            removeAndFlush: (entity) => (0, exports.getORM)().em.removeAndFlush(entity),
            getReference: (entity, id) => (0, exports.getORM)().em.getReference(entity, id),
            getRepository: (entity) => (0, exports.getORM)().em.getRepository(entity),
            persistAndFlush: (entity) => (0, exports.getORM)().em.persistAndFlush(entity),
            getConnection: () => (0, exports.getORM)().em.getConnection(),
        };
    }
    get config() {
        return (0, exports.getORM)().config;
    }
    get schema() {
        return (0, exports.getORM)().schema;
    }
    getSchemaGenerator() {
        return (0, exports.getORM)().getSchemaGenerator();
    }
    close() {
        return (0, exports.getORM)().close();
    }
}
exports.orm = new ORMProxy();
// Helper function para crear entity manager lazy
function createEntityManager() {
    return {
        fork: () => (0, exports.getORM)().em.fork(),
        find: (entity, where, options) => (0, exports.getORM)().em.find(entity, where, options),
        findOne: (entity, where, options) => (0, exports.getORM)().em.findOne(entity, where, options),
        findOneOrFail: (entity, where, options) => (0, exports.getORM)().em.findOneOrFail(entity, where, options),
        create: (entity, data) => (0, exports.getORM)().em.create(entity, data),
        assign: (entity, data) => (0, exports.getORM)().em.assign(entity, data),
        flush: () => (0, exports.getORM)().em.flush(),
        remove: (entity) => (0, exports.getORM)().em.remove(entity),
        removeAndFlush: (entity) => (0, exports.getORM)().em.removeAndFlush(entity),
        getReference: (entity, id) => (0, exports.getORM)().em.getReference(entity, id),
        getRepository: (entity) => (0, exports.getORM)().em.getRepository(entity),
        persistAndFlush: (entity) => (0, exports.getORM)().em.persistAndFlush(entity),
        getConnection: () => (0, exports.getORM)().em.getConnection(),
    };
}
const syncSchema = async () => {
    // Asegurarse de que el ORM esté inicializado
    if (!_orm) {
        throw new Error('ORM not initialized. Call initializeORM() first.');
    }
    const ormInstance = _orm;
    const generator = ormInstance.getSchemaGenerator();
    console.log('🏗️ Verificando y creando tablas...');
    try {
        // Verificar si las tablas existen
        const tablesExist = await checkTablesExist();
        if (!tablesExist) {
            console.log('📋 Las tablas no existen, creando esquema completo...');
            await generator.createSchema();
            console.log('✅ Esquema de base de datos creado exitosamente');
        }
        else {
            console.log('🔧 Las tablas existen, actualizando esquema si es necesario...');
            await generator.updateSchema();
            console.log('✅ Esquema de base de datos actualizado');
        }
        // Si necesitas poblar la base de datos con datos iniciales, ejecuta el seeder manualmente
        // console.log('🌱 Insertando datos iniciales si es necesario...');
        // await seedDatabase(ormInstance.em.fork());
        // console.log('✅ Datos iniciales verificados');
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Error desconocido';
        console.error('❌ Error durante la sincronización:', errorMessage);
        throw error;
    }
};
exports.syncSchema = syncSchema;
// Función auxiliar para verificar si las tablas existen
async function checkTablesExist() {
    try {
        if (!_orm) {
            return false;
        }
        // Intentar hacer una consulta simple a una tabla que sabemos que debe existir
        await _orm.em.getConnection().execute('SELECT 1 FROM zona LIMIT 1');
        return true;
    }
    catch (error) {
        // Si la consulta falla, probablemente las tablas no existen
        return false;
    }
}
//# sourceMappingURL=orm.js.map