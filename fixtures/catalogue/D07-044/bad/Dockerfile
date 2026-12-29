# catalogue D07-044, bad form. INTENTIONAL (CWE-798): Server Actions key committed in image.
FROM node:20-alpine
WORKDIR /app
COPY . .
ENV NEXT_SERVER_ACTIONS_ENCRYPTION_KEY=AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=
RUN npm ci && npm run build
CMD ["npm", "start"]
