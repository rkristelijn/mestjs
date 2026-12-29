# catalogue D05-068, safe form: only dist copied, .git never enters the image.
FROM node:20-alpine
WORKDIR /app
COPY dist ./dist
CMD ["node", "dist/server.js"]
