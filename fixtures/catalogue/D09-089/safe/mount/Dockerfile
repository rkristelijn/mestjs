# catalogue D09-089, safe form: BuildKit secret mount for the npm token.
FROM node:22-alpine
COPY package*.json /app/
RUN --mount=type=secret,id=npmrc,target=/root/.npmrc cd /app && npm ci
CMD ["node", "/app/server.js"]
