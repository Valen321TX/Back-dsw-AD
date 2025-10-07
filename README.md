# BackEnd-tp-dsw

Repositorio backend del proyecto de desarrollo de software

## 🚀 Configuración del Proyecto### 🚀 Despliegue en Producción

#### Render (Recomendado)

Para desplegar en Render, consulta la [guía completa de despliegue](DEPLOY_RENDER.md).

**Pasos rápidos:**

1. Crear base de datos PostgreSQL en Render
2. Crear Web Service conectado a este repositorio
3. Configurar variables de entorno
4. ¡Listo! Deploy automático

```bash
# Configurar para Render
cp .env.render .env.production

# Verificar configuración
pnpm validate-env
```

#### Docker (Alternativo)

#### Desarrollo con Docker Compose### Requisitos Previos

- Node.js (versión 18 o superior)
- PostgreSQL
- pnpm

### Instalación

1. **Clonar el repositorio**

```bash
git clone <url-del-repositorio>
cd Back-AD
```

2. **Instalar dependencias**

```bash
pnpm install
```

3. **Configurar variables de entorno**

```bash
# Copiar el archivo de ejemplo
cp .env.example .env

# Editar .env con tus valores reales
```

### Configuración de Base de Datos

#### Opción 1: Base de Datos Local (Recomendado para desarrollo)

1. **Instalar PostgreSQL**

   - Descarga desde: https://www.postgresql.org/download/
   - Durante la instalación, recuerda la contraseña del usuario `postgres`

2. **Configurar base de datos automáticamente**

```bash
# Opción rápida (recomendada)
pnpm setup-db:quick

# Opción completa con más configuraciones
pnpm setup-db
```

3. **Configuración manual** (si los scripts no funcionan)

```sql
-- Conectar a PostgreSQL como superusuario
psql -U postgres

-- Crear base de datos
CREATE DATABASE tp_dsw_development;

-- Crear usuario (opcional)
CREATE USER tp_dsw_user WITH PASSWORD 'tp_dsw_password';
GRANT ALL PRIVILEGES ON DATABASE tp_dsw_development TO tp_dsw_user;
```

#### Opción 2: Base de Datos Remota

Si prefieres usar la base de datos remota existente:

```bash
# Copiar configuración remota
cp .env.remote .env
```

### Variables de Entorno

El proyecto requiere las siguientes variables de entorno:

| Variable        | Descripción                    | Ejemplo                      |
| --------------- | ------------------------------ | ---------------------------- |
| `NODE_ENV`      | Entorno de ejecución           | `development` o `production` |
| `PORT`          | Puerto del servidor            | `3000`                       |
| `DB_HOST`       | Host de la base de datos       | `localhost`                  |
| `DB_PORT`       | Puerto de la base de datos     | `5432`                       |
| `DB_USER`       | Usuario de la base de datos    | `postgres`                   |
| `DB_PASSWORD`   | Contraseña de la base de datos | `password123`                |
| `DB_NAME`       | Nombre de la base de datos     | `mi_proyecto_db`             |
| `TOKEN_SECRET`  | Clave secreta para JWT         | `mi_clave_muy_segura_123`    |
| `FRONTEND_URL`  | URL del frontend para CORS     | `http://localhost:5173`      |
| `BASE_URL`      | URL base de la API             | `http://localhost:3000`      |
| `UPLOAD_PATH`   | Ruta para archivos subidos     | `public/uploads`             |
| `MAX_FILE_SIZE` | Tamaño máximo de archivo       | `5242880` (5MB)              |

### Scripts Disponibles

```bash
# Desarrollo
pnpm dev          # Ejecutar en modo desarrollo con watch
pnpm dev:watch    # Alias para el comando anterior

# Producción
pnpm build        # Compilar TypeScript
pnpm start        # Ejecutar en producción
pnpm prod         # Compilar y ejecutar en producción

# Base de datos
pnpm seed         # Poblar base de datos
pnpm seed:dev     # Poblar base de datos (desarrollo)
pnpm seed:prod    # Poblar base de datos (producción)
```

### � Ejecución con Docker

#### Desarrollo con Docker Compose

```bash
# Construir y ejecutar con base de datos PostgreSQL incluida
docker-compose up --build

# Ejecutar en segundo plano
docker-compose up -d

# Ver logs
docker-compose logs -f

# Detener
docker-compose down
```

#### Producción con Docker

```bash
# Construir imagen
docker build -t mi-app-backend .

# Ejecutar (requiere base de datos externa)
docker run -p 3000:3000 --env-file .env mi-app-backend
```

### �🚀 Ejecución

#### Desarrollo

```bash
pnpm dev
```

#### Producción

```bash
pnpm build
pnpm start
```

### 📁 Estructura del Proyecto

```
src/
├── app.ts                 # Configuración principal de Express
├── shared/
│   ├── config.ts          # Configuración y validación de variables de entorno
│   ├── jwt.ts             # Utilidades para JWT
│   └── db/
│       ├── orm.ts         # Configuración de MikroORM
│       └── seeder.ts      # Datos iniciales
├── Usuario/               # Módulo de usuarios
├── Barra/                 # Módulo de barras
├── Dj/                    # Módulo de DJs
├── Gastronomico/          # Módulo gastronómico
├── Salon/                 # Módulo de salones
├── Solicitud/             # Módulo de solicitudes
└── Zona/                  # Módulo de zonas
```

### 🌐 Despliegue en Producción

#### Render (Recomendado)

Para desplegar en Render con base de datos PostgreSQL:

1. **Preparación**

```bash
# Verificar que todo esté funcionando localmente
pnpm dev
pnpm build
```

2. **Despliegue rápido**

```bash
# Subir código a GitHub
git add .
git commit -m "Preparar para despliegue"
git push origin main
```

3. **Configuración en Render**
   - Ve a [Render Dashboard](https://dashboard.render.com/)
   - Crea una base de datos PostgreSQL
   - Crea un Web Service conectado a tu repositorio
   - Configura las variables de entorno

📖 **Guía completa**: Ver [DEPLOY.md](./DEPLOY.md) para instrucciones detalladas

#### Docker (Alternativo)

```bash
# Construir y ejecutar con Docker
docker-compose up --build -d
```

### 🔧 Configuración para Producción

1. **Copiar archivo de configuración de producción**

```bash
cp .env.production.example .env
```

2. **Configurar variables críticas para producción:**

   - Usar una `TOKEN_SECRET` de al menos 32 caracteres
   - Configurar la base de datos de producción
   - Establecer `NODE_ENV=production`
   - Configurar URLs de producción para `FRONTEND_URL` y `BASE_URL`

3. **Desplegar:**

```bash
pnpm build
NODE_ENV=production pnpm start
```

### 🔐 Seguridad

- Las credenciales de base de datos están en variables de entorno
- El archivo `.env` está excluido del repositorio
- En producción, usar contraseñas seguras y claves JWT de al menos 32 caracteres
- CORS configurado para permitir solo el frontend autorizado

### 🐛 Debugging

El proyecto incluye logging detallado en desarrollo:

- Errores completos del stack en desarrollo
- Errores genéricos en producción
- Logs de inicio del servidor con configuración

### 📚 API Endpoints

La API está disponible en las siguientes rutas:

- `/api/usuario` - Gestión de usuarios
- `/api/barra` - Gestión de barras
- `/api/dj` - Gestión de DJs
- `/api/gastronomico` - Gestión gastronómica
- `/api/salon` - Gestión de salones
- `/api/solicitud` - Gestión de solicitudes
- `/api/zona` - Gestión de zonas
- `/uploads` - Archivos estáticos (imágenes)

### 🤝 Contribución

1. Fork el proyecto
2. Crear una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir un Pull Request
