// catalogue D05-066, bad form. INTENTIONAL (CWE-749): Allow header lists TRACE and PROPFIND.
import Fastify from 'fastify';
const app = Fastify();
app.options('/api', async (_req, reply) => {
  reply.header('Allow', 'GET, PUT, DELETE, TRACE, PROPFIND').send();
});
app.listen({ port: 3000 });
