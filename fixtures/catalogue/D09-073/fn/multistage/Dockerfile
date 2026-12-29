FROM node:24 AS build
WORKDIR /src
COPY . .
RUN npm ci && npm run build
USER node

FROM node:24-slim
COPY --from=build /src/dist /app
CMD ["node", "/app/main.js"]
