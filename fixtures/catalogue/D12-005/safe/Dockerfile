# catalogue D12-005, safe form: tarball checked with sha256sum -c before use.
FROM debian:bookworm-slim
ARG NODE_SHA256
RUN curl -fsSL https://example.invalid/node-v20.tar.xz -o /tmp/node.tar.xz \
 && echo "${NODE_SHA256}  /tmp/node.tar.xz" | sha256sum -c - \
 && tar -xJf /tmp/node.tar.xz -C /usr/local --strip-components=1
CMD ["node", "server.js"]
