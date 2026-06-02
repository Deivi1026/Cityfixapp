FROM node:20-alpine

# Preparar el espacio de trabajo
WORKDIR /app

# Copiar manifiestos primero para aprovechar la caché de capas de Docker
COPY package*.json ./

# Instalar dependencias del proyecto
RUN npm install

# Copiar el resto del código fuente
COPY . .

# Comando por defecto (en este caso para desarrollo o pruebas)
CMD ["npm", "test"]