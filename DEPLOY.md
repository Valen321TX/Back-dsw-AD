# 🚀 Guía de Despliegue en Render

Esta guía te ayudará a desplegar tu backend en Render con una base de datos PostgreSQL.

## 📋 Pasos para Desplegar

### 1. Preparar el Repositorio

1. **Asegúrate de que el código esté en GitHub**
   ```bash
   git add .
   git commit -m "Preparar para despliegue en Render"
   git push origin main
   ```

### 2. Crear Base de Datos en Render

1. Ve a [Render Dashboard](https://dashboard.render.com/)
2. Haz clic en "New +" → "PostgreSQL"
3. Configura la base de datos:
   - **Name**: `tp-dsw-database`
   - **Database**: `tp_dsw_production`
   - **User**: `tp_dsw_user`
   - **Region**: Elige la más cercana a tu ubicación
   - **Plan**: Free (para desarrollo)
4. Haz clic en "Create Database"
5. **Importante**: Guarda las credenciales que aparecen:
   - Host
   - Port
   - Database
   - Username
   - Password
   - Internal Database URL
   - External Database URL

### 3. Crear Web Service en Render

1. En Render Dashboard, haz clic en "New +" → "Web Service"
2. Conecta tu repositorio de GitHub
3. Configura el servicio:
   - **Name**: `tp-dsw-backend`
   - **Region**: La misma que la base de datos
   - **Branch**: `main`
   - **Build Command**: `pnpm install && pnpm build`
   - **Start Command**: `pnpm start`
   - **Plan**: Free

### 4. Configurar Variables de Entorno

En la sección "Environment Variables" del Web Service, agrega:

| Variable        | Valor                                         |
| --------------- | --------------------------------------------- |
| `NODE_ENV`      | `production`                                  |
| `PORT`          | `10000`                                       |
| `DB_HOST`       | (Host de tu base de datos Render)             |
| `DB_PORT`       | `5432`                                        |
| `DB_USER`       | (Usuario de tu base de datos)                 |
| `DB_PASSWORD`   | (Contraseña de tu base de datos)              |
| `DB_NAME`       | (Nombre de tu base de datos)                  |
| `TOKEN_SECRET`  | (Generar una clave de al menos 32 caracteres) |
| `FRONTEND_URL`  | `https://tu-frontend.render.com`              |
| `BASE_URL`      | `https://tp-dsw-backend.onrender.com`         |
| `UPLOAD_PATH`   | `public/uploads`                              |
| `MAX_FILE_SIZE` | `5242880`                                     |

### 5. Generar TOKEN_SECRET Seguro

Puedes generar una clave segura usando:

```bash
# En Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# O usar un generador online (asegúrate de que sea confiable)
```

### 6. Deploy

1. Haz clic en "Create Web Service"
2. Render comenzará el proceso de build y deploy
3. Espera a que el deploy termine (puede tomar algunos minutos)

### 7. Poblar la Base de Datos

Una vez que el servicio esté funcionando:

1. Ve a la URL de tu API: `https://tp-dsw-backend.onrender.com`
2. Ejecuta el seeder accediendo a: `https://tp-dsw-backend.onrender.com/api/seed`
   (Puedes crear una ruta específica para esto o usar un script)

## 🔧 Configuración Adicional

### Custom Build Command (Opcional)

Si necesitas más control sobre el proceso de build:

```bash
# Build Command personalizado
pnpm install && pnpm render:build
```

### Salud del Servicio

Render verificará automáticamente que tu servicio esté funcionando en el puerto especificado.

### Logs

Puedes ver los logs en tiempo real desde el dashboard de Render en la pestaña "Logs".

## 🌐 URLs Finales

- **API Backend**: `https://tp-dsw-backend.onrender.com`
- **Base de Datos**: Accesible solo desde tu aplicación

## 🔒 Seguridad

- ✅ Todas las credenciales están en variables de entorno
- ✅ TOKEN_SECRET seguro para producción
- ✅ CORS configurado para tu frontend
- ✅ Conexión segura a la base de datos

## 🐛 Troubleshooting

### Error: "Application failed to respond"

- Verifica que el puerto sea `10000`
- Revisa los logs para ver errores específicos

### Error de conexión a base de datos

- Verifica las credenciales de la base de datos
- Asegúrate de que la base de datos esté en la misma región

### Error 500 en producción

- Revisa las variables de entorno
- Verifica que `TOKEN_SECRET` tenga al menos 32 caracteres

## 📱 Conectar Frontend

En tu frontend, configura la URL de la API:

```javascript
// En tu frontend
const API_URL = 'https://tp-dsw-backend.onrender.com/api';
```

## 💡 Tips

1. **Free Tier**: Los servicios gratuitos de Render se "duermen" después de inactividad
2. **Cold Starts**: El primer request puede ser lento debido al "despertar"
3. **Logs**: Siempre revisa los logs si algo no funciona
4. **Variables**: Puedes actualizar variables de entorno sin hacer redeploy
5. **SSL**: Render proporciona HTTPS automáticamente

## 🔄 Actualizaciones

Para actualizar tu aplicación:

1. Haz push a tu repositorio
2. Render automáticamente detectará los cambios y hará redeploy
