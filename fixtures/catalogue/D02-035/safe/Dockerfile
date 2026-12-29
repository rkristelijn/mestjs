# catalogue D02-035, safe form: node starts with --disable-proto=delete via NODE_OPTIONS.
FROM node:22-alpine
WORKDIR /app
COPY . .
ENV NODE_OPTIONS="--disable-proto=delete"
CMD ["node", "dist/main.js"]
