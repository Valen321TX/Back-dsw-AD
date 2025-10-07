# Dockerfile para producción
FROM node:18-alpine

# Instalar pnpm
RUN npm install -g pnpm

# Crear directorio de trabajo
WORKDIR /app

# Copiar archivos de dependencias
COPY package.json pnpm-lock.yaml ./

# Instalar dependencias
RUN pnpm install --frozen-lockfile --production

# Copiar código fuente
COPY . .

# Compilar TypeScript
RUN pnpm build

# Crear directorio para uploads
RUN mkdir -p public/uploads

# Exponer puerto
EXPOSE 3000

# Variables de entorno por defecto
ENV NODE_ENV=production
ENV PORT=3000

# Comando de inicio
CMD ["pnpm", "start"]
