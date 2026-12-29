# catalogue D09-097, bad form. INTENTIONAL (CWE-250): wildcard fs allow lists.
FROM node:20-alpine
WORKDIR /app
COPY . .
CMD ["node", "--permission", "--allow-fs-read=*", "--allow-fs-write=*", "server.js"]
