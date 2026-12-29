# catalogue D09-083, safe form: every stage pinned, copy from named stage.
FROM node:20-alpine@sha256:0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef AS build
WORKDIR /app
RUN npm ci
FROM node:20-alpine@sha256:0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef
COPY --from=build /app /app
CMD ["node", "/app/server.js"]
