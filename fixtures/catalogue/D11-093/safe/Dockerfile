# catalogue D11-093, safe form: image uses the same proxy; upstream is registry.npmjs.org.
FROM node:20-alpine
WORKDIR /app
COPY .npmrc package.json package-lock.json ./
RUN npm ci --registry=https://nexus.example.invalid/repository/npm-group/
