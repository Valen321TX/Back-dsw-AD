#!/bin/bash

# Script de build directo para Render con pnpm
echo "🏗️ Iniciando build para Render con pnpm..."

# Instalar pnpm globalmente si no está disponible
if ! command -v pnpm >/dev/null 2>&1; then
    echo "📦 Instalando pnpm..."
    npm install -g pnpm
fi

# Instalar dependencias
echo "📦 Instalando dependencias..."
pnpm install --frozen-lockfile

# Compilar TypeScript
echo "🔨 Compilando TypeScript..."
pnpm build

# Crear directorios necesarios
echo "📁 Creando directorios..."
mkdir -p public/uploads

echo "✅ Build completado con pnpm"
