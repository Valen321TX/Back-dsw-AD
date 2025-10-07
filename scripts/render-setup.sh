#!/bin/bash
# Script de configuración para despliegue en Render

echo "🚀 Configurando aplicación para Render..."

# Verificar que estamos en producción
if [ "$NODE_ENV" != "production" ]; then
  echo "⚠️  Advertencia: NODE_ENV no está configurado como 'production'"
fi

# Crear directorios necesarios
echo "📁 Creando directorios..."
mkdir -p public/uploads/usuarios
mkdir -p public/uploads/barras
mkdir -p public/uploads/djs
mkdir -p public/uploads/gastronomicos

# Configurar permisos
chmod -R 755 public/uploads

echo "✅ Configuración completada"
echo "🌍 Entorno: $NODE_ENV"
echo "🚀 Puerto: $PORT"
echo "💾 Base de datos: $DB_HOST"

# Verificar variables críticas
if [ -z "$TOKEN_SECRET" ]; then
  echo "❌ ERROR: TOKEN_SECRET no está configurado"
  exit 1
fi

if [ ${#TOKEN_SECRET} -lt 32 ]; then
  echo "❌ ERROR: TOKEN_SECRET debe tener al menos 32 caracteres en producción"
  exit 1
fi

echo "🔐 Variables de seguridad verificadas"
