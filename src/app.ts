// index.js or app.js
import 'reflect-metadata';
import express, { Request, Response, NextFunction } from 'express';
import { UsuarioRouter } from './Usuario/usuario.routes';
import { initializeORM, syncSchema, getORM } from './shared/db/orm';
import { RequestContext } from '@mikro-orm/core';
import { BarraRouter } from './Barra/barra.routes';
import { SolicitudRouter } from './Solicitud/solicitud.routes';
import { DjRouter } from './Dj/dj.routes';
import { GastroRouter } from './Gastronomico/gastronomico.routes';
import { SalonRouter } from './Salon/salon.routes';
import { ZonaRouter } from './Zona/zona.routes';
import { SystemRouter } from './shared/system.routes';
import cors from 'cors';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import { config } from './shared/config';

// Cargar variables de entorno
dotenv.config();

const app = express();
const { PORT, FRONTEND_URL, NODE_ENV, UPLOAD_PATH } = config;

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

// Create MikroORM RequestContext for each request - will be set up after ORM initialization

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
    await initializeORM(); // Initialize ORM first

    // Now that ORM is initialized, set up the RequestContext middleware
    app.use((req: Request, res: Response, next: NextFunction) => {
      RequestContext.create(getORM().em, next);
    });

    await syncSchema(); // Sync database schema
    app.listen(PORT, () => {
      console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
      console.log(`📊 Entorno: ${NODE_ENV}`);
      console.log(`🌐 Frontend URL: ${FRONTEND_URL}`);
    });
  } catch (error) {
    console.error('❌ Error al iniciar el servidor:', error);
  }
}
startServer();
