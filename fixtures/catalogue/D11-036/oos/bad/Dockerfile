FROM node:24-slim
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm install
COPY . .
USER node
CMD ["node", "dist/main.js"]
