# 📊 Opciones de Base de Datos para TP-DSW

## Estado Actual

✅ **Código corregido y funcionando**
✅ **Configuración de variables de entorno lista**
✅ **Scripts de despliegue para Render creados**

## ⚠️ Problema Actual

La aplicación no puede conectarse a PostgreSQL porque no hay una base de datos disponible.

## 🎯 Opciones Disponibles

### 1. 🏠 Base de Datos Local (Desarrollo)

**Requiere instalar PostgreSQL en tu máquina**

```bash
# Después de instalar PostgreSQL
pnpm setup-db:quick  # Script automático
# o
pnpm setup-db        # Script completo
```

**Pros:** Control total, rápido para desarrollo
**Contras:** Requiere instalación y configuración

### 2. ☁️ Base de Datos Remota (Render) - **RECOMENDADO**

**Para desarrollo y producción**

```bash
# 1. Crear DB en Render (gratis 90 días)
# 2. Copiar credenciales al .env
cp .env.remote .env  # Si ya tienes una DB remota
# 3. Ejecutar la aplicación
pnpm dev
```

**Pros:** No requiere instalación local, listo para producción
**Contras:** Requiere internet

### 3. 🐳 Docker (Base de datos en contenedor)

**Ideal si tienes Docker instalado**

```bash
# Usar solo la base de datos del docker-compose
docker-compose up postgres -d
# Luego ejecutar la app localmente
pnpm dev
```

**Pros:** Fácil de usar, consistente
**Contras:** Requiere Docker

## 🚀 Despliegue en Render (Listo para usar)

1. **Todo está configurado para Render:**

   - ✅ Scripts de build (`render-build.sh`)
   - ✅ Variables de entorno (`.env.render`)
   - ✅ Guía completa (`DEPLOY_RENDER.md`)
   - ✅ Endpoints de sistema (`/health`, `/seed`, `/info`)

2. **Pasos para desplegar:**
   - Subir código a GitHub
   - Seguir la guía `DEPLOY_RENDER.md`
   - ¡Listo en 10 minutos!

## 🔧 Para Continuar Desarrollo Local

### Opción A: Usar base de datos remota existente

```bash
# Si ya tienes credenciales de Clever Cloud
cp .env.remote .env
# Editar .env con las credenciales correctas
pnpm dev
```

### Opción B: Crear base de datos en Render

1. Ir a https://render.com
2. Crear cuenta gratuita
3. Crear PostgreSQL database (gratis 90 días)
4. Copiar credenciales al `.env`
5. Ejecutar `pnpm dev`

### Opción C: Instalar PostgreSQL localmente

1. Descargar: https://www.postgresql.org/download/
2. Instalar con contraseña para usuario `postgres`
3. Ejecutar: `pnpm setup-db:quick`
4. Ejecutar: `pnpm dev`

## 📋 Próximos Pasos Recomendados

1. **Para desarrollo rápido**: Usar base de datos remota existente
2. **Para producción**: Seguir guía de Render
3. **Para desarrollo local**: Instalar PostgreSQL

¿Qué opción prefieres usar?
