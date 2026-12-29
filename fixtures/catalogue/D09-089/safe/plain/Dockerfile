# catalogue D09-089, safe form: only non-secret ENV and ARG values.
FROM node:22-alpine
ARG NODE_ENV=production
ENV NODE_ENV=$NODE_ENV
ENV PORT=3000
COPY . /app
CMD ["node", "/app/server.js"]
