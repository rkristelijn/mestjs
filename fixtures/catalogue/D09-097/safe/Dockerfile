# catalogue D09-097, safe form: permission model with narrow paths.
FROM node:20-alpine
WORKDIR /app
COPY . .
CMD ["node", "--permission", "--allow-fs-read=/app", "--allow-fs-write=/app/tmp", "server.js"]
