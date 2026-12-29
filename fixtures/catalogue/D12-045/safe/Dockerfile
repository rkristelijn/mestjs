# catalogue D12-045, safe form: final stage sets ENV NODE_ENV=production.
FROM node:20-slim AS build
ENV NODE_ENV=development
WORKDIR /app
COPY . .
RUN npm ci && npm run build
FROM node:20-slim
ENV NODE_ENV=production
WORKDIR /app
COPY --from=build /app/dist ./dist
CMD ["node", "dist/server.js"]
