FROM node:24-slim
WORKDIR /app
COPY package.json yarn.lock ./
RUN yarn install
USER node
CMD ["node", "dist/main.js"]
