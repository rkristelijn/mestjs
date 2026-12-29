FROM node:24-slim
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
RUN npm install --ignore-scripts=false --foreground-scripts sharp
USER node
CMD ["node", "dist/main.js"]
