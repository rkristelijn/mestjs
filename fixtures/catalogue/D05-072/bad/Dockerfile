# catalogue D05-072, bad form. INTENTIONAL (CWE-1104): dev dependencies in final stage.
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
CMD ["node", "dist/main.js"]
