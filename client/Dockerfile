FROM node:18-bookworm-slim

# Establecer el directorio de trabajo
WORKDIR /app

# Copiar package.json y package-lock.json primero
COPY package*.json ./

# Instalar dependencias
RUN npm install

# Copiar todo el código
COPY . .

# Exponer el puerto de desarrollo
EXPOSE 3000

# Construir la app para producción
RUN npm run build

# Usar Chokidar para detectar cambios en el código en tiempo real
ENV CHOKIDAR_USEPOLLING=true

# Ejecutar la app en modo producción
CMD ["npm", "start"]