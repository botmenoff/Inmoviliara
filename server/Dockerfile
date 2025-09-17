FROM node:18-bookworm-slim

# Establecer el directorio de trabajo
WORKDIR /app

# Copiar las dependencias primero
COPY package*.json ./

# Instalar limpiamente las dependencias
RUN npm ci

# Instala las dependencias de desarrollo (tipos)
RUN npm install --save-dev @types/multer @types/fs-extra

# Copiar todo el código del proyecto
COPY . .

# Iniciar el servidor
CMD ["npm", "run", "dev"]