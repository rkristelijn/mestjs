FROM node:16 AS build
WORKDIR /src
COPY . .
RUN npm ci && npm run build

FROM gcr.io/distroless/nodejs24-debian12
COPY --from=build /src/dist /app
CMD ["/app/main.js"]
