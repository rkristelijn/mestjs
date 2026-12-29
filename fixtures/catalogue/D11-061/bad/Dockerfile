# catalogue D11-061, bad form. INTENTIONAL (CWE-829): pnpm add straight from registry.
FROM node:20-alpine
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN pnpm add --frozen-lockfile
COPY . .
