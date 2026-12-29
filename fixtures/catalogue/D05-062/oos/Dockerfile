# catalogue D05-062, bad form. INTENTIONAL (CWE-489): test data and extra ports in image.
FROM node:20-alpine
WORKDIR /app
COPY . .
COPY test/fixtures /app/fixtures
COPY seed/admin-users.json /app/seed.json
EXPOSE 3000 9229 8080
CMD ["node", "dist/main.js"]
