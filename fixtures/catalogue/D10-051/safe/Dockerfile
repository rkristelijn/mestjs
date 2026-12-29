# catalogue D10-051, safe form: files owned by node, chmod 755 only, runs as USER node.
FROM node:20-alpine
WORKDIR /app
COPY --chown=node:node . .
RUN npm ci --omit=dev && chmod -R 755 /app/bin
USER node
CMD ["node", "server.js"]
