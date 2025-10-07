# 🚀 Guía de Despliegue en Render

## Prerrequisitos

- Cuenta en [Render](https://render.com/)
- Repositorio Git con el código (GitHub, GitLab, etc.)

## Paso 1: Crear Base de Datos PostgreSQL

1. **Accede a tu dashboard de Render**
2. **Crea una nueva base de datos PostgreSQL:**

   - Click en "New +"
   - Selecciona "PostgreSQL"
   - Configura:
     - **Name**: `tp-dsw-database`
     - **Database**: `tp_dsw_production`
     - **User**: Se genera automáticamente
     - **Region**: Selecciona la más cercana
     - **Plan**: Free (para desarrollo) o Paid (para producción)

3. **Guarda las credenciales:**
   - Hostname dpg-d2rmuivfte5s738m6akg-a
   - Port (5432) 5432
   - Database tp_dsw_production
   - Username tp_dsw_production_user
   - Password gbUZfE2RGW8mITvaC8z6mz4xxVoflKI3
   - Internal Database URL postgresql://tp_dsw_production_user:gbUZfE2RGW8mITvaC8z6mz4xxVoflKI3@dpg-d2rmuivfte5s738m6akg-a/tp_dsw_production
   - External Database URL PGPASSWORD=gbUZfE2RGW8mITvaC8z6mz4xxVoflKI3 psql -h dpg-d2rmuivfte5s738m6akg-a.frankfurt-postgres.render.com -U tp_dsw_production_user tp_dsw_production

## Paso 2: Configurar Web Service

1. **Crear nuevo Web Service:**

   - Click en "New +"
   - Selecciona "Web Service"
   - Conecta tu repositorio Git

2. **Configuración del servicio:**

   ```
   Name: tp-dsw-backend
   Region: [Misma región que la base de datos]
   Branch: main
   Runtime: Node
   Build Command: pnpm run render:build
   Start Command: pnpm run render:start
   ```

3. **Variables de entorno (⚠️ IMPORTANTE):**
   En la sección "Environment Variables", agrega TODAS estas variables:

   ```bash
   NODE_ENV=production
   PORT=10000

   # Base de datos (usar valores EXACTOS de tu DB PostgreSQL en Render)
   DB_HOST=dpg-d2rmuivfte5s738m6akg-a
   DB_PORT=5432
   DB_USER=tp_dsw_production_user
   DB_PASSWORD=gbUZfE2RGW8mITvaC8z6mz4xxVoflKI3
   DB_NAME=tp_dsw_production

   # JWT - Generar clave segura
   TOKEN_SECRET=[Clave JWT de al menos 32 caracteres]

   # URLs - Actualizar con tu dominio
   FRONTEND_URL=https://tu-frontend-app.onrender.com
   BASE_URL=https://tu-backend-app.onrender.com

   # Archivos
   UPLOAD_PATH=public/uploads
   MAX_FILE_SIZE=5242880
   ```

## ✅ Lista de Verificación Pre-Despliegue

Antes de hacer el deploy, asegúrate de tener:

### ✅ Variables de Entorno Configuradas

Todas estas variables DEBEN estar configuradas en el panel de Render:

- [ ] `NODE_ENV=production`
- [ ] `PORT=10000`
- [ ] `DB_HOST=[Tu hostname de PostgreSQL]`
- [ ] `DB_PORT=5432`
- [ ] `DB_USER=[Tu usuario de PostgreSQL]`
- [ ] `DB_PASSWORD=[Tu contraseña de PostgreSQL]`
- [ ] `DB_NAME=[Tu nombre de base de datos]`
- [ ] `TOKEN_SECRET=[Mínimo 32 caracteres]`
- [ ] `FRONTEND_URL=[URL de tu frontend]`
- [ ] `BASE_URL=[URL de tu API]`
- [ ] `UPLOAD_PATH=public/uploads`
- [ ] `MAX_FILE_SIZE=5242880`

### ✅ Configuración del Servicio

- [ ] Build Command: `pnpm run render:build`
- [ ] Start Command: `pnpm run render:start`
- [ ] Runtime: Node
- [ ] Branch: main

**⚠️ CRÍTICO**: Si falta alguna variable de entorno, el despliegue fallará con el error que mencionaste.

## Paso 3: Desplegar

1. **Deploy automático:**

   - Render desplegará automáticamente al conectar el repositorio
   - Los siguientes commits también harán deploy automático

2. **Verificar deployment:**
   - Ve a tu servicio en el dashboard
   - Revisa los logs en la pestaña "Logs"
   - La aplicación estará disponible en `https://tu-app.onrender.com`

## Paso 4: Inicializar Base de Datos (⚠️ IMPORTANTE)

**Si el despliegue falla con "relation does not exist"**, necesitas crear las tablas manualmente:

### Opción A: Crear tablas via API (RECOMENDADO)

```bash
# 1. Crear las tablas primero
curl -X POST https://tu-app.onrender.com/create-schema \
  -H "Authorization: Bearer TU_TOKEN_SECRET"

# 2. Luego poblar con datos
curl -X POST https://tu-app.onrender.com/seed \
  -H "Authorization: Bearer TU_TOKEN_SECRET"
```

### Opción B: Verificar estado de la base de datos

```bash
# Verificar que la aplicación esté funcionando
curl https://tu-app.onrender.com/health

# Ver información de la API
curl https://tu-app.onrender.com/info
```

### Opción C: Conectarse directamente a PostgreSQL

```bash
# Usar la External Database URL de Render
psql [EXTERNAL_DATABASE_URL]

# Listar tablas existentes
\dt

# Si no hay tablas, crear manualmente ejecutando el script SQL
```

## Paso 5: Poblar Base de Datos

Una vez que las tablas estén creadas:

### Opción A: Usando el endpoint (recomendado)

```bash
curl -X POST https://tu-app.onrender.com/seed \
  -H "Authorization: Bearer TU_TOKEN_SECRET"
```

### Opción B: Conectándote directamente a la DB

```bash
# Usando la External Database URL de Render
psql [EXTERNAL_DATABASE_URL]

# Después ejecutar los scripts SQL manualmente
```

## Paso 5: Configurar Dominio Personalizado (Opcional)

1. En tu servicio, ve a "Settings"
2. En "Custom Domains", agrega tu dominio
3. Configura los DNS según las instrucciones

## Endpoints Disponibles

Después del despliegue:

- **Health Check**: `GET https://tu-app.onrender.com/health`
- **API Info**: `GET https://tu-app.onrender.com/info`
- **Seed Database**: `POST https://tu-app.onrender.com/seed`
- **API Endpoints**: `https://tu-app.onrender.com/api/*`

## Monitoreo

- **Logs**: Dashboard de Render → Tu servicio → Logs
- **Métricas**: Dashboard de Render → Tu servicio → Metrics
- **Base de datos**: Dashboard de Render → Tu base de datos → Metrics

## Solución de Problemas

### Error de Build

Si aparece el error:

```
error: failed to solve: process "/bin/sh -c pnpm build" did not complete successfully: exit code: 1
```

**Soluciones:**

1. **Usar el script de build optimizado (RECOMENDADO):**

   ```
   Build Command: pnpm run render:build
   Start Command: pnpm run render:start
   ```

   Este script instalará pnpm automáticamente y manejará todas las dependencias.

2. **Comando directo alternativo:**

   ```
   Build Command: npm install -g pnpm && pnpm install --frozen-lockfile && pnpm build && mkdir -p public/uploads
   Start Command: pnpm start
   ```

3. **Verificar variables de entorno:**

   - Asegúrate de que todas las variables requeridas estén configuradas en Render
   - Especialmente `TOKEN_SECRET` (mínimo 32 caracteres en producción)
   - Todas las variables de base de datos deben estar correctas

4. **Fallback con npm si pnpm falla:**

   ```
   Build Command: npm install && npm run build && mkdir -p public/uploads
   Start Command: npm start
   ```

5. **Verificar logs:**
   - Ve a tu servicio en Render
   - Revisa los logs detallados en la pestaña "Logs"
   - Busca errores específicos de compilación o variables faltantes

**Notas importantes:**

- El script `render:build` detecta automáticamente si pnpm está disponible
- Si no encuentra pnpm, lo instala automáticamente
- Crea todos los directorios necesarios para uploads
- Es compatible tanto con sistemas Linux (Render) como Windows (desarrollo)

### Error de Conexión a BD

- Verifica las variables de entorno de la base de datos
- Asegúrate de usar el hostname interno si está en la misma región

### Error de Variables de Entorno

- Usa el endpoint `/health` para verificar la configuración
- Revisa que todas las variables estén configuradas en Render

### Timeout en Requests

- Render puede tardar en "despertar" servicios gratuitos
- Considera el plan paid para mejor rendimiento

## Costos Estimados

### Plan Gratuito:

- **Web Service**: Gratis (750 horas/mes)
- **PostgreSQL**: Gratis (90 días, luego $7/mes)
- **Limitaciones**: Se duerme después de inactividad

### Plan Paid:

- **Web Service**: $7/mes (siempre activo)
- **PostgreSQL**: $7/mes
- **Beneficios**: Sin limitaciones de tiempo, mejor rendimiento

## URLs de Referencia

- [Documentación de Render](https://render.com/docs)
- [Render PostgreSQL](https://render.com/docs/databases)
- [Variables de Entorno](https://render.com/docs/environment-variables)
