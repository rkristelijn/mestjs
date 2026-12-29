// catalogue D06-013, safe form: explicit proxy address list.
import Fastify from 'fastify';
const app = Fastify({ trustProxy: ['10.0.0.0/8', 'loopback'] });
app.listen({ port: 3000 });
