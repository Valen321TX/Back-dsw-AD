# Script simple para crear base de datos PostgreSQL
# Ejecutar desde PowerShell en el directorio del proyecto

Write-Host "🐘 Configuración rápida de PostgreSQL para TP-DSW" -ForegroundColor Green

# Configuración predeterminada
$dbName = "tp_dsw_development"
$username = "postgres"
$host = "localhost"
$port = "5432"

Write-Host "📊 Configuración:" -ForegroundColor Cyan
Write-Host "   Base de datos: $dbName"
Write-Host "   Usuario: $username"
Write-Host "   Host: $host:$port"

# Pedir contraseña
$password = Read-Host "🔑 Ingresa la contraseña del usuario postgres" -AsSecureString
$passwordText = [Runtime.InteropServices.Marshal]::PtrToStringAuto([Runtime.InteropServices.Marshal]::SecureStringToBSTR($password))

$env:PGPASSWORD = $passwordText

try {
    Write-Host "🔍 Verificando conexión..." -ForegroundColor Blue
    & psql -h $host -p $port -U $username -d postgres -c "SELECT 'Conexión exitosa' as status;" 2>$null
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Conexión exitosa" -ForegroundColor Green
        
        Write-Host "🗑️  Eliminando base de datos existente (si existe)..." -ForegroundColor Yellow
        & psql -h $host -p $port -U $username -d postgres -c "DROP DATABASE IF EXISTS $dbName;" 2>$null
        
        Write-Host "🏗️  Creando nueva base de datos..." -ForegroundColor Blue
        & psql -h $host -p $port -U $username -d postgres -c "CREATE DATABASE $dbName;" 2>$null
        
        if ($LASTEXITCODE -eq 0) {
            Write-Host "✅ Base de datos '$dbName' creada exitosamente" -ForegroundColor Green
            
            # Actualizar .env con las credenciales
            if (Test-Path ".env") {
                Write-Host "📝 Actualizando archivo .env..." -ForegroundColor Blue
                $envContent = Get-Content ".env" | ForEach-Object {
                    if ($_ -match "^DB_HOST=") { "DB_HOST=$host" }
                    elseif ($_ -match "^DB_PORT=") { "DB_PORT=$port" }
                    elseif ($_ -match "^DB_USER=") { "DB_USER=$username" }
                    elseif ($_ -match "^DB_PASSWORD=") { "DB_PASSWORD=$passwordText" }
                    elseif ($_ -match "^DB_NAME=") { "DB_NAME=$dbName" }
                    else { $_ }
                }
                $envContent | Out-File ".env" -Encoding UTF8
                Write-Host "✅ Archivo .env actualizado" -ForegroundColor Green
            }
            
            Write-Host "`n🎉 ¡Base de datos configurada!" -ForegroundColor Green
            Write-Host "📋 Próximos pasos:" -ForegroundColor Yellow
            Write-Host "1. Ejecuta: pnpm dev" -ForegroundColor White
            Write-Host "2. Ejecuta: pnpm seed (para datos de prueba)" -ForegroundColor White
        } else {
            Write-Host "❌ Error al crear la base de datos" -ForegroundColor Red
        }
    } else {
        Write-Host "❌ No se pudo conectar a PostgreSQL" -ForegroundColor Red
        Write-Host "💡 Verifica que PostgreSQL esté ejecutándose y las credenciales sean correctas" -ForegroundColor Yellow
    }
} finally {
    $env:PGPASSWORD = $null
}
