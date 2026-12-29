# catalogue D11-038, bad form. INTENTIONAL (CWE-494): update and global install in image.
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm update && npm install -g pm2
COPY . .
