FROM node:24-slim
WORKDIR /app
COPY . .
RUN npm ci --omit=dev
USER root
CMD ["node", "server.js"]
