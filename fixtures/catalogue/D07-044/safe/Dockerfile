# catalogue D07-044, safe form: key passed at build time from a secret.
FROM node:20-alpine
WORKDIR /app
COPY . .
RUN --mount=type=secret,id=next_actions_key \
    NEXT_SERVER_ACTIONS_ENCRYPTION_KEY="$(cat /run/secrets/next_actions_key)" npm ci && npm run build
CMD ["npm", "start"]
