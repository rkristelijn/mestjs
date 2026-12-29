# INTENTIONAL (KEUR-IAC-002, CWE-250): floating tag and no non-root USER instruction
FROM node:latest
WORKDIR /app
COPY . .
# INTENTIONAL (OWASP-NPM-2, CWE-829): npm install in an image build, not npm ci
RUN npm install
CMD ["node", "src/server.js"]
