#!/usr/bin/env node

/**
 * Script de build para Render con pnpm
 * Compatible con Windows y Linux
 */

const { execSync } = require('child_process');
const { mkdirSync, existsSync, copyFileSync } = require('fs');
const { join } = require('path');

console.log('🏗️  Configurando aplicación para Render...');

try {
  // Verificar si pnpm está disponible
  let hasPnpm = false;
  try {
    execSync('pnpm --version', { stdio: 'ignore' });
    hasPnpm = true;
    console.log('✅ pnpm encontrado');
  } catch (error) {
    console.log('📦 Instalando pnpm...');
    execSync('npm install -g pnpm', { stdio: 'inherit' });
    hasPnpm = true;
  }

  if (hasPnpm) {
    // Instalar dependencias con pnpm
    console.log('📦 Instalando dependencias con pnpm...');
    execSync('pnpm install --frozen-lockfile', { stdio: 'inherit' });

    // Compilar TypeScript
    console.log('🔨 Compilando TypeScript...');
    execSync('pnpm build', { stdio: 'inherit' });

    // Copiar app-render como app principal para Render
    console.log('📋 Configurando app para Render...');
    if (existsSync('dist/app-render.js')) {
      copyFileSync('dist/app-render.js', 'dist/app.js');
      console.log('✅ App configurada para Render');
    }
  } else {
    // Fallback a npm
    console.log('📦 Usando npm como fallback...');
    execSync('npm install', { stdio: 'inherit' });
    execSync('npm run build', { stdio: 'inherit' });

    // Copiar app-render como app principal para Render
    if (existsSync('dist/app-render.js')) {
      copyFileSync('dist/app-render.js', 'dist/app.js');
    }
  }

  // Crear directorios necesarios
  console.log('📁 Creando directorios de uploads...');
  const uploadDirs = [
    'public/uploads',
    'public/uploads/usuarios',
    'public/uploads/barras',
    'public/uploads/djs',
    'public/uploads/gastronomicos',
  ];

  uploadDirs.forEach((dir) => {
    if (!existsSync(dir)) {
      mkdirSync(dir, { recursive: true });
      console.log(`  ✅ Creado: ${dir}`);
    }
  });

  console.log('🎉 ¡Configuración completada para Render!');
} catch (error) {
  console.error('❌ Error durante el build:', error.message);
  process.exit(1);
}
