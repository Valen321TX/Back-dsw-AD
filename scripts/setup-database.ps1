# Script de configuración de base de datos PostgreSQL para TP-DSW
# Ejecutar como administrador si es necesario

param(
    [string]$DatabaseName = "tp_dsw_development",
    [string]$Username = "postgres",
    [string]$Password = "postgres",
    [string]$Host = "localhost",
    [int]$Port = 5432
)

Write-Host "🐘 Configurando base de datos PostgreSQL para TP-DSW" -ForegroundColor Green
Write-Host "=================================================" -ForegroundColor Green

# Verificar si PostgreSQL está instalado
$pgPath = Get-Command psql -ErrorAction SilentlyContinue
if (-not $pgPath) {
    Write-Host "❌ PostgreSQL no está instalado o no está en el PATH" -ForegroundColor Red
    Write-Host "💡 Instala PostgreSQL desde: https://www.postgresql.org/download/" -ForegroundColor Yellow
    exit 1
}

Write-Host "✅ PostgreSQL encontrado en: $($pgPath.Source)" -ForegroundColor Green

# Verificar si el servidor PostgreSQL está ejecutándose
$pgService = Get-Service -Name "postgresql*" -ErrorAction SilentlyContinue
if ($pgService -and $pgService.Status -eq "Running") {
    Write-Host "✅ Servicio PostgreSQL está ejecutándose" -ForegroundColor Green
} else {
    Write-Host "⚠️  Servicio PostgreSQL no está ejecutándose" -ForegroundColor Yellow
    Write-Host "💡 Inicia el servicio PostgreSQL desde Servicios de Windows o ejecuta:" -ForegroundColor Yellow
    Write-Host "   net start postgresql-x64-15" -ForegroundColor Cyan
}

# Crear base de datos
Write-Host "`n📊 Creando base de datos '$DatabaseName'..." -ForegroundColor Blue

$env:PGPASSWORD = $Password

# Verificar conexión
$connectionTest = & psql -h $Host -p $Port -U $Username -d postgres -c "SELECT version();" 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ No se puede conectar a PostgreSQL" -ForegroundColor Red
    Write-Host "💡 Verifica que PostgreSQL esté ejecutándose y las credenciales sean correctas" -ForegroundColor Yellow
    Write-Host "   Host: $Host, Puerto: $Port, Usuario: $Username" -ForegroundColor Cyan
    exit 1
}

Write-Host "✅ Conexión a PostgreSQL exitosa" -ForegroundColor Green

# Verificar si la base de datos ya existe
$dbExists = & psql -h $Host -p $Port -U $Username -d postgres -t -c "SELECT 1 FROM pg_database WHERE datname='$DatabaseName';" 2>$null
if ($dbExists -and $dbExists.Trim() -eq "1") {
    Write-Host "⚠️  La base de datos '$DatabaseName' ya existe" -ForegroundColor Yellow
    $response = Read-Host "¿Deseas recrearla? (s/N)"
    if ($response -eq "s" -or $response -eq "S") {
        Write-Host "🗑️  Eliminando base de datos existente..." -ForegroundColor Yellow
        & psql -h $Host -p $Port -U $Username -d postgres -c "DROP DATABASE IF EXISTS `"$DatabaseName`";" 2>$null
        if ($LASTEXITCODE -eq 0) {
            Write-Host "✅ Base de datos eliminada" -ForegroundColor Green
        }
    } else {
        Write-Host "⏭️  Usando base de datos existente" -ForegroundColor Blue
        $dbCreated = $true
    }
}

# Crear la base de datos si no existe
if (-not $dbCreated) {
    Write-Host "🏗️  Creando base de datos '$DatabaseName'..." -ForegroundColor Blue
    & psql -h $Host -p $Port -U $Username -d postgres -c "CREATE DATABASE `"$DatabaseName`";" 2>$null
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Base de datos '$DatabaseName' creada exitosamente" -ForegroundColor Green
    } else {
        Write-Host "❌ Error al crear la base de datos" -ForegroundColor Red
        exit 1
    }
}

# Ejecutar script de configuración
Write-Host "⚙️  Configurando base de datos..." -ForegroundColor Blue
& psql -h $Host -p $Port -U $Username -d $DatabaseName -f "docs/setup-database.sql" 2>$null
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Base de datos configurada correctamente" -ForegroundColor Green
} else {
    Write-Host "⚠️  Advertencia: Algunos comandos de configuración fallaron" -ForegroundColor Yellow
}

# Crear usuario de aplicación (opcional)
$appUser = "tp_dsw_user"
$appPassword = "tp_dsw_password"

Write-Host "`n👤 Creando usuario de aplicación..." -ForegroundColor Blue
& psql -h $Host -p $Port -U $Username -d postgres -c "CREATE USER `"$appUser`" WITH PASSWORD '$appPassword';" 2>$null
& psql -h $Host -p $Port -U $Username -d postgres -c "GRANT ALL PRIVILEGES ON DATABASE `"$DatabaseName`" TO `"$appUser`";" 2>$null
& psql -h $Host -p $Port -U $Username -d $DatabaseName -c "GRANT ALL ON SCHEMA public TO `"$appUser`";" 2>$null

Write-Host "✅ Usuario '$appUser' creado con permisos completos" -ForegroundColor Green

# Generar archivo .env local
Write-Host "`n📝 Creando archivo .env.local..." -ForegroundColor Blue

$envContent = @"
# Variables de entorno para desarrollo local
NODE_ENV=development
PORT=3000

# Base de datos PostgreSQL local
DB_HOST=$Host
DB_PORT=$Port
DB_USER=$appUser
DB_PASSWORD=$appPassword
DB_NAME=$DatabaseName

# JWT - Cambia esta clave por una más segura
TOKEN_SECRET=tu_clave_jwt_muy_segura_para_desarrollo_local_123456789

# CORS
FRONTEND_URL=http://localhost:5173

# Base URL
BASE_URL=http://localhost:3000

# Configuración de archivos
UPLOAD_PATH=public/uploads
MAX_FILE_SIZE=5242880
"@

$envContent | Out-File -FilePath ".env.local" -Encoding UTF8
Write-Host "✅ Archivo .env.local creado" -ForegroundColor Green

# Mostrar resumen
Write-Host "`n🎉 ¡Configuración completada!" -ForegroundColor Green
Write-Host "==============================" -ForegroundColor Green
Write-Host "📊 Base de datos: $DatabaseName" -ForegroundColor Cyan
Write-Host "🏠 Host: $Host:$Port" -ForegroundColor Cyan
Write-Host "👤 Usuario: $appUser" -ForegroundColor Cyan
Write-Host "🔑 Contraseña: $appPassword" -ForegroundColor Cyan
Write-Host "`n📋 Próximos pasos:" -ForegroundColor Yellow
Write-Host "1. Copia .env.local a .env o usa las credenciales en tu archivo .env existente" -ForegroundColor White
Write-Host "2. Ejecuta: pnpm dev" -ForegroundColor White
Write-Host "3. Las tablas se crearán automáticamente con MikroORM" -ForegroundColor White
Write-Host "4. Ejecuta: pnpm seed para poblar la base de datos" -ForegroundColor White

# Limpiar variable de contraseña
$env:PGPASSWORD = $null

Write-Host "`n🔗 Conexión de prueba:" -ForegroundColor Blue
Write-Host "psql -h $Host -p $Port -U $appUser -d $DatabaseName" -ForegroundColor Cyan
