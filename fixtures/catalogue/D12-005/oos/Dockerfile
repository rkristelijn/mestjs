# catalogue D12-005, bad form. INTENTIONAL (CWE-494): tarball downloaded unverified.
FROM debian:bookworm-slim
RUN curl -fsSL https://example.invalid/node-v20.tar.xz -o /tmp/node.tar.xz \
 && tar -xJf /tmp/node.tar.xz -C /usr/local --strip-components=1
CMD ["node", "server.js"]
