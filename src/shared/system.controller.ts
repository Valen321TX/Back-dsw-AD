import { Request, Response } from 'express';
import { getORM } from './db/orm';
import { seedDatabase as runSeeder } from './db/seeder';
import { config } from './config';

// Health check endpoint
export const healthCheck = async (req: Request, res: Response) => {
  try {
    let databaseStatus = {
      host: config.DB_HOST,
      name: config.DB_NAME,
      connected: false,
    };

    try {
      databaseStatus.connected = await getORM().isConnected();
    } catch (error) {
      // ORM not initialized yet
      databaseStatus.connected = false;
    }

    return res.json({
      status: 'OK',
      timestamp: new Date().toISOString(),
      environment: config.NODE_ENV,
      version: '1.0.0',
      database: databaseStatus,
    });
  } catch (error) {
    return res.status(500).json({
      status: 'ERROR',
      timestamp: new Date().toISOString(),
      error: error instanceof Error ? error.message : 'Error desconocido',
    });
  }
};

// Database seeding endpoint
export const seedDatabase = async (req: Request, res: Response) => {
  try {
    const { authorization } = req.headers;

    // En producción, requerir autorización
    if (
      config.NODE_ENV === 'production' &&
      authorization !== `Bearer ${config.TOKEN_SECRET}`
    ) {
      return res.status(401).json({ error: 'No autorizado' });
    }

    console.log('🌱 Iniciando seeding desde endpoint...');
    await runSeeder(getORM().em.fork());

    return res.json({
      message: 'Base de datos poblada exitosamente',
      timestamp: new Date().toISOString(),
      environment: config.NODE_ENV,
    });
  } catch (error) {
    console.error('❌ Error en seeding:', error);
    return res.status(500).json({
      error: 'Error al poblar la base de datos',
      message: error instanceof Error ? error.message : 'Error desconocido',
    });
  }
};

// Database schema creation endpoint
export const createSchema = async (req: Request, res: Response) => {
  try {
    const { authorization } = req.headers;

    // En producción, requerir autorización
    if (
      config.NODE_ENV === 'production' &&
      authorization !== `Bearer ${config.TOKEN_SECRET}`
    ) {
      return res.status(401).json({ error: 'No autorizado' });
    }

    console.log('🏗️ Creando esquema de base de datos desde endpoint...');
    const generator = getORM().getSchemaGenerator();

    // Crear todas las tablas
    await generator.createSchema();

    console.log('✅ Esquema creado exitosamente');

    return res.json({
      message: 'Esquema de base de datos creado exitosamente',
      timestamp: new Date().toISOString(),
      environment: config.NODE_ENV,
    });
  } catch (error) {
    console.error('❌ Error al crear esquema:', error);
    return res.status(500).json({
      error: 'Error al crear esquema de base de datos',
      message: error instanceof Error ? error.message : 'Error desconocido',
    });
  }
};

// API info endpoint
export const apiInfo = async (req: Request, res: Response) => {
  try {
    return res.json({
      name: 'TP-DSW Backend API',
      version: '1.0.0',
      environment: config.NODE_ENV,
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
  } catch (error) {
    return res.status(500).json({
      error: 'Error al obtener información de la API',
      message: error instanceof Error ? error.message : 'Error desconocido',
    });
  }
};
