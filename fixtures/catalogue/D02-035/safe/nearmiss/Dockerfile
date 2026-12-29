# catalogue D02-035, safe form: NODE_OPTIONS set, proto flag present next to other flags.
FROM node:22-alpine
WORKDIR /app
COPY . .
ENV NODE_OPTIONS="--max-old-space-size=512 --disable-proto=throw"
ENTRYPOINT ["node", "dist/main.js"]
