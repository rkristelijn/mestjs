# catalogue D11-038, safe form: npm ci --omit=dev, never npm install.
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
