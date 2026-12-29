FROM node:24-alpine
WORKDIR /app
COPY . .
RUN npm ci
USER node
CMD ["node", "server.js"]
