# catalogue D09-089, bad form. INTENTIONAL (CWE-798): secrets baked in through ENV.
FROM node:22-alpine
ENV JWT_SECRET=placeholder-value
ENV DB_PASSWORD=placeholder-value
COPY . /app
CMD ["node", "/app/server.js"]
