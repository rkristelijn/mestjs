FROM node:24-slim
USER root
RUN apt-get update && apt-get install -y --no-install-recommends dumb-init && rm -rf /var/lib/apt/lists/*
USER node
WORKDIR /app
COPY --chown=node:node . .
CMD ["dumb-init", "node", "server.js"]
