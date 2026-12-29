// catalogue D05-073, bad form. INTENTIONAL (CWE-348): Fastify trusts every forwarded header.
import Fastify from 'fastify';
export const server = Fastify({ logger: true, trustProxy: true });
