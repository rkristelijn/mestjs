# catalogue D10-051, bad form. INTENTIONAL (CWE-732): chmod 777 and no USER, runs as root.
FROM node:20-alpine
WORKDIR /app
COPY . .
RUN npm ci --omit=dev && chmod -R 777 /app
CMD ["node", "server.js"]
