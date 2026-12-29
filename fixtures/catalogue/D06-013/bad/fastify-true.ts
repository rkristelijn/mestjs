// catalogue D06-013, bad form. INTENTIONAL (CWE-348): Fastify trustProxy true.
import Fastify from 'fastify';
const app = Fastify({ trustProxy: true });
app.listen({ port: 3000 });
