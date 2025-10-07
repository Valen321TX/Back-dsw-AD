#!/bin/bash

echo "🏗️  Configurando aplicación para Render..."

# Instalar pnpm si no está disponible
if ! command -v pnpm >/dev/null 2>&1; then
    echo "📦 Instalando pnpm..."
    npm install -g pnpm
fi

# Instalar dependencias
echo "� Instalando dependencias con pnpm..."
pnpm install --frozen-lockfile

# Compilar TypeScript
echo "🔨 Compilando TypeScript..."
pnpm build

# Crear directorio de uploads si no existe
echo "📁 Creando directorio de uploads..."
mkdir -p public/uploads
mkdir -p public/uploads/usuarios
mkdir -p public/uploads/barras
mkdir -p public/uploads/djs
mkdir -p public/uploads/gastronomicos

echo "✅ Configuración completada para Render"
