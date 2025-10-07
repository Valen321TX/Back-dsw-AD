import { Router } from 'express';
import {
  healthCheck,
  seedDatabase,
  apiInfo,
  createSchema,
} from './system.controller.js';

export const SystemRouter = Router();

// Health check endpoint
SystemRouter.get('/health', healthCheck);

// API info endpoint
SystemRouter.get('/info', apiInfo);

// Database schema creation endpoint
SystemRouter.post('/create-schema', createSchema);

// Database seeding endpoint
SystemRouter.post('/seed', seedDatabase);
