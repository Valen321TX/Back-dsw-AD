#!/usr/bin/env node

/**
 * Script para validar que todas las variables de entorno estén correctamente configuradas
 * Uso: pnpm validate-env
 */

const dotenv = require('dotenv');
const { existsSync } = require('fs');
const { join } = require('path');

// Cargar variables de entorno
dotenv.config();

const requiredEnvVars = {
  NODE_ENV: {
    required: true,
    values: ['development', 'production', 'test'],
    description: 'Entorno de ejecución',
  },
  PORT: {
    required: true,
    type: 'number',
    min: 1,
    max: 65535,
    description: 'Puerto del servidor',
  },
  DB_HOST: {
    required: true,
    description: 'Host de la base de datos',
  },
  DB_PORT: {
    required: true,
    type: 'number',
    min: 1,
    max: 65535,
    description: 'Puerto de la base de datos',
  },
  DB_USER: {
    required: true,
    description: 'Usuario de la base de datos',
  },
  DB_PASSWORD: {
    required: true,
    description: 'Contraseña de la base de datos',
  },
  DB_NAME: {
    required: true,
    description: 'Nombre de la base de datos',
  },
  TOKEN_SECRET: {
    required: true,
    minLength: 8,
    prodMinLength: 32,
    description: 'Clave secreta para JWT',
  },
  FRONTEND_URL: {
    required: true,
    description: 'URL del frontend para CORS',
  },
  BASE_URL: {
    required: true,
    description: 'URL base de la API',
  },
  UPLOAD_PATH: {
    required: false,
    default: 'public/uploads',
    description: 'Ruta para archivos subidos',
  },
  MAX_FILE_SIZE: {
    required: false,
    type: 'number',
    default: 5242880,
    description: 'Tamaño máximo de archivo en bytes',
  },
};

function validateEnvironment() {
  console.log('🔍 Validando configuración de variables de entorno...\n');

  // En Render, las variables se configuran desde el panel, no desde archivo .env
  const isRender =
    process.env.RENDER === 'true' || process.env.NODE_ENV === 'production';

  // Verificar si existe el archivo .env solo en desarrollo
  if (!isRender && !existsSync('.env')) {
    console.error('❌ No se encontró el archivo .env');
    console.log('💡 Copia .env.example a .env y configura tus variables');
    process.exit(1);
  }
  const errors = [];
  const warnings = [];
  const nodeEnv = process.env.NODE_ENV || 'development';

  for (const [varName, config] of Object.entries(requiredEnvVars)) {
    const value = process.env[varName];

    // Verificar si es requerida
    if (config.required && !value) {
      errors.push(`❌ ${varName}: Variable requerida no encontrada`);
      continue;
    }

    // Si no existe pero tiene valor por defecto
    if (!value && config.default !== undefined) {
      console.log(
        `ℹ️  ${varName}: Usando valor por defecto (${config.default})`
      );
      continue;
    }

    // Si no existe y no es requerida, continuar
    if (!value) continue;

    // Validar valores específicos
    if (config.values && !config.values.includes(value)) {
      errors.push(
        `❌ ${varName}: Valor inválido '${value}'. Valores permitidos: ${config.values.join(
          ', '
        )}`
      );
    }

    // Validar tipo número
    if (config.type === 'number') {
      const numValue = parseInt(value);
      if (isNaN(numValue)) {
        errors.push(
          `❌ ${varName}: Debe ser un número válido. Valor actual: '${value}'`
        );
      } else {
        if (config.min !== undefined && numValue < config.min) {
          errors.push(
            `❌ ${varName}: Debe ser mayor o igual a ${config.min}. Valor actual: ${numValue}`
          );
        }
        if (config.max !== undefined && numValue > config.max) {
          errors.push(
            `❌ ${varName}: Debe ser menor o igual a ${config.max}. Valor actual: ${numValue}`
          );
        }
      }
    }

    // Validar longitud mínima
    if (config.minLength && value.length < config.minLength) {
      errors.push(
        `❌ ${varName}: Debe tener al menos ${config.minLength} caracteres. Longitud actual: ${value.length}`
      );
    }

    // Validación especial para producción
    if (
      config.prodMinLength &&
      nodeEnv === 'production' &&
      value.length < config.prodMinLength
    ) {
      errors.push(
        `❌ ${varName}: En producción debe tener al menos ${config.prodMinLength} caracteres. Longitud actual: ${value.length}`
      );
    }

    console.log(`✅ ${varName}: OK`);
  }

  // Verificar directorio de uploads
  const uploadPath = process.env.UPLOAD_PATH || 'public/uploads';
  if (!existsSync(uploadPath)) {
    warnings.push(`⚠️  Directorio de uploads no existe: ${uploadPath}`);
  }

  console.log('\n📊 Resumen de validación:');
  console.log(`🌍 Entorno: ${nodeEnv}`);
  console.log(`🚀 Puerto: ${process.env.PORT || 'No definido'}`);
  console.log(
    `💾 Base de datos: ${process.env.DB_HOST}:${process.env.DB_PORT}/${process.env.DB_NAME}`
  );
  console.log(`🌐 Frontend: ${process.env.FRONTEND_URL || 'No definido'}`);

  if (warnings.length > 0) {
    console.log('\n⚠️  Advertencias:');
    warnings.forEach((warning) => console.log(warning));
  }

  if (errors.length > 0) {
    console.log('\n❌ Errores encontrados:');
    errors.forEach((error) => console.log(error));
    console.log(
      '\n💡 Revisa tu archivo .env y corrige los errores antes de continuar'
    );
    process.exit(1);
  }

  console.log(
    '\n🎉 ¡Todas las variables de entorno están correctamente configuradas!'
  );
}

// Ejecutar validación
validateEnvironment();
