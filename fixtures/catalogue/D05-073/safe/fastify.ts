// catalogue D05-073, safe form: only the internal load balancer range.
import Fastify from 'fastify';
export const server = Fastify({ logger: true, trustProxy: '10.0.0.0/8' });
