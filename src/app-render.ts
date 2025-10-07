// Versión de app.js optimizada para Render
import 'reflect-metadata';
import express, { Request, Response, NextFunction } from 'express';
import { UsuarioRouter } from './Usuario/usuario.routes.js';
import { orm, syncSchema, initializeORM } from './shared/db/orm.js';
import { RequestContext } from '@mikro-orm/core';
import { BarraRouter } from './Barra/barra.routes.js';
import { SolicitudRouter } from './Solicitud/solicitud.routes.js';
import { DjRouter } from './Dj/dj.routes.js';
import { GastroRouter } from './Gastronomico/gastronomico.routes.js';
import { SalonRouter } from './Salon/salon.routes.js';
import { ZonaRouter } from './Zona/zona.routes.js';
import { SystemRouter } from './shared/system.routes.js';
import cors from 'cors';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';

// Cargar variables de entorno
dotenv.config();

const app = express();

// Variables de entorno con valores por defecto para Render
const PORT = parseInt(process.env.PORT || '3000');
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';
const NODE_ENV = process.env.NODE_ENV || 'development';
const UPLOAD_PATH = process.env.UPLOAD_PATH || 'public/uploads';

console.log(`🚀 Iniciando servidor en modo ${NODE_ENV}`);
console.log(`📊 Puerto: ${PORT}`);
console.log(`🌐 Frontend URL: ${FRONTEND_URL}`);

app.use(
  cors({
    origin: FRONTEND_URL,
    credentials: true,
  })
);
app.use(express.json()); // Middleware para parsear JSON
app.use(cookieParser() as any); // Middleware para parsear cookies

// Servir archivos estáticos (imágenes)
app.use('/uploads', express.static(UPLOAD_PATH));

// Create MikroORM RequestContext for each request
app.use((req: Request, res: Response, next: NextFunction) => {
  RequestContext.create(orm.em, next);
});

// API Routes
app.use('/api/zona', ZonaRouter);
app.use('/api/dj', DjRouter);
app.use('/api/usuario', UsuarioRouter);
app.use('/api/barra', BarraRouter);
app.use('/api/gastronomico', GastroRouter);
app.use('/api/salon', SalonRouter);
app.use('/api/solicitud', SolicitudRouter);

// System routes (health, seed, info)
app.use('/', SystemRouter);

// 404 handler - should be AFTER all other routes
app.use((_, res: Response) => {
  res.status(404).send({ error: 'Ruta no encontrada' });
});

// Error handler - should be the last middleware
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  if (NODE_ENV === 'development') {
    console.error(err.stack);
  }
  res.status(500).send({
    error: 'Error del servidor',
    message:
      NODE_ENV === 'development' ? err.message : 'Error interno del servidor',
  });
});

async function startServer() {
  try {
    console.log('🔗 Conectando a la base de datos...');
    await initializeORM(); // Inicializar ORM antes de syncSchema
    await syncSchema(); // Sincronizar esquema de base de datos

    app.listen(PORT, () => {
      console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
      console.log(`📊 Entorno: ${NODE_ENV}`);
      console.log(`🌐 Frontend URL: ${FRONTEND_URL}`);
      console.log(`✅ Servidor iniciado exitosamente`);
    });
  } catch (error) {
    console.error('❌ Error al iniciar el servidor:', error);
    process.exit(1);
  }
}

startServer();
