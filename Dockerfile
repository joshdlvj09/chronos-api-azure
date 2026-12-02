# Imagen base ligera de Node 20
FROM node:20-alpine

# Carpeta de trabajo dentro del contenedor
WORKDIR /app

# Copiar dependencias primero (aprovecha la caché de Docker)
COPY package*.json ./
RUN npm ci --omit=dev

# Copiar el resto del código
COPY . .

ENV NODE_ENV=production
EXPOSE 5000

CMD ["node", "server.js"]
