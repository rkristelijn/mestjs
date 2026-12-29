# catalogue D09-083, bad form. INTENTIONAL (CWE-829): tag without digest, tag copy.
FROM node:20 AS build
WORKDIR /app
RUN npm ci
COPY --from=node:20 /usr/local/bin/node /usr/local/bin/node
CMD ["node", "server.js"]
