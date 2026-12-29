# catalogue D12-045, bad form. INTENTIONAL (CWE-16): final stage lacks NODE_ENV.
FROM node:20-slim AS build
WORKDIR /app
COPY . .
RUN npm ci && npm run build
FROM node:20-slim
WORKDIR /app
COPY --from=build /app/dist ./dist
CMD ["node", "dist/server.js"]
