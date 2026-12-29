// catalogue D05-066, safe form: Allow header lists only GET and HEAD.
import Fastify from 'fastify';
const app = Fastify();
app.options('/api', async (_req, reply) => {
  reply.header('Allow', 'GET, HEAD').send();
});
app.listen({ port: 3000 });
