# catalogue D09-089, bad form. INTENTIONAL (CWE-798): registry token via ARG and .npmrc kept.
FROM node:22-alpine
ARG NPM_TOKEN
COPY .npmrc /app/.npmrc
RUN cd /app && npm ci
CMD ["node", "/app/server.js"]
