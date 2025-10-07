-- Script de creación de base de datos PostgreSQL para TP-DSW
-- Base de datos para gestión de eventos y servicios
-- Crear base de datos (ejecutar como superusuario)
-- createdb -U postgres tp_dsw_development
-- Conectar a la base de datos
-- \c tp_dsw_development
-- Extensiones útiles
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
-- Crear schema si no existe
CREATE SCHEMA IF NOT EXISTS public;
-- Comentarios de la base de datos
COMMENT ON DATABASE tp_dsw_development IS 'Base de datos para el sistema de gestión de eventos y servicios';
-- Las tablas se crearán automáticamente por MikroORM
-- Este script solo prepara la base de datos con las extensiones necesarias
-- Verificar que todo esté listo
SELECT 'Base de datos configurada correctamente' AS status;