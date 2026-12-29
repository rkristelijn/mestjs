# catalogue D05-062, safe form: only the build output, one port, no test data.
FROM node:20-alpine
WORKDIR /app
COPY dist ./dist
COPY package.json package-lock.json ./
EXPOSE 3000
CMD ["node", "dist/main.js"]
