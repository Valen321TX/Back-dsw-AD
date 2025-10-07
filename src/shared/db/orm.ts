// src/shared/db/orm.ts
import { MikroORM } from '@mikro-orm/postgresql'; // ✅ esto importa el driver implícitamente
import { SqlHighlighter } from '@mikro-orm/sql-highlighter';
import { seedDatabase } from './seeder';
import dotenv from 'dotenv';

// Asegurar que las variables de entorno estén cargadas
dotenv.config();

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
    throw new Error(
      `❌ Variable de entorno requerida no encontrada: ${envVar}`
    );
  }
}

let _orm: MikroORM | null = null;

export const initializeORM = async () => {
  if (!_orm) {
    _orm = await MikroORM.init({
      user: process.env.DB_USER!,
      password: process.env.DB_PASSWORD!,
      host: process.env.DB_HOST!,
      port: parseInt(process.env.DB_PORT!),
      dbName: process.env.DB_NAME!,
      entities: ['dist/**/*.entity.js'],
      entitiesTs: ['src/**/*.entity.ts'],
      highlighter: new SqlHighlighter(),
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

export const getORM = () => {
  if (!_orm) {
    console.error(
      '🚨 ERROR: ORM not initialized. Make sure initializeORM() is called first.'
    );
    console.error('🔍 Stack trace:', new Error().stack);
    throw new Error('ORM not initialized. Call initializeORM() first.');
  }
  return _orm;
};

// Compatibilidad con código existente - lazy initialization
class ORMProxy {
  get em() {
    return {
      fork: () => getORM().em.fork(),
      find: (entity: any, where?: any, options?: any) =>
        getORM().em.find(entity, where, options),
      findOne: (entity: any, where?: any, options?: any) =>
        getORM().em.findOne(entity, where, options),
      findOneOrFail: (entity: any, where?: any, options?: any) =>
        getORM().em.findOneOrFail(entity, where, options),
      create: (entity: any, data: any) => getORM().em.create(entity, data),
      assign: (entity: any, data: any) => getORM().em.assign(entity, data),
      flush: () => getORM().em.flush(),
      remove: (entity: any) => getORM().em.remove(entity),
      removeAndFlush: (entity: any) => getORM().em.removeAndFlush(entity),
      getReference: (entity: any, id: any) =>
        getORM().em.getReference(entity, id),
      getRepository: (entity: any) => getORM().em.getRepository(entity),
      persistAndFlush: (entity: any) => getORM().em.persistAndFlush(entity),
      getConnection: () => getORM().em.getConnection(),
    };
  }

  get config() {
    return getORM().config;
  }

  get schema() {
    return getORM().schema;
  }

  getSchemaGenerator() {
    return getORM().getSchemaGenerator();
  }

  close() {
    return getORM().close();
  }
}

export const orm = new ORMProxy() as MikroORM;

// Helper function para crear entity manager lazy
export function createEntityManager() {
  return {
    fork: () => getORM().em.fork(),
    find: (entity: any, where?: any, options?: any) =>
      getORM().em.find(entity, where, options),
    findOne: (entity: any, where?: any, options?: any) =>
      getORM().em.findOne(entity, where, options),
    findOneOrFail: (entity: any, where?: any, options?: any) =>
      getORM().em.findOneOrFail(entity, where, options),
    create: (entity: any, data: any) => getORM().em.create(entity, data),
    assign: (entity: any, data: any) => getORM().em.assign(entity, data),
    flush: () => getORM().em.flush(),
    remove: (entity: any) => getORM().em.remove(entity),
    removeAndFlush: (entity: any) => getORM().em.removeAndFlush(entity),
    getReference: (entity: any, id: any) =>
      getORM().em.getReference(entity, id),
    getRepository: (entity: any) => getORM().em.getRepository(entity),
    persistAndFlush: (entity: any) => getORM().em.persistAndFlush(entity),
    getConnection: () => getORM().em.getConnection(),
  };
}

export const syncSchema = async () => {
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
    } else {
      console.log(
        '🔧 Las tablas existen, actualizando esquema si es necesario...'
      );
      await generator.updateSchema();
      console.log('✅ Esquema de base de datos actualizado');
    }

    // Si necesitas poblar la base de datos con datos iniciales, ejecuta el seeder manualmente
    // console.log('🌱 Insertando datos iniciales si es necesario...');
    // await seedDatabase(ormInstance.em.fork());
    // console.log('✅ Datos iniciales verificados');
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'Error desconocido';
    console.error('❌ Error durante la sincronización:', errorMessage);
    throw error;
  }
};

// Función auxiliar para verificar si las tablas existen
async function checkTablesExist(): Promise<boolean> {
  try {
    if (!_orm) {
      return false;
    }
    // Intentar hacer una consulta simple a una tabla que sabemos que debe existir
    await _orm.em.getConnection().execute('SELECT 1 FROM zona LIMIT 1');
    return true;
  } catch (error) {
    // Si la consulta falla, probablemente las tablas no existen
    return false;
  }
}
