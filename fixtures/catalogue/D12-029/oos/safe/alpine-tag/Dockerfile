FROM node:24.4.1-alpine3.20
WORKDIR /app
COPY . .
RUN npm ci
USER node
CMD ["node", "server.js"]
