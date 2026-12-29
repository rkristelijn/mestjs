// catalogue D05-092, safe form: graphiql off, depth limit plugin.
import { createYoga } from 'graphql-yoga';
import { useDepthLimit } from '@envelop/depth-limit';
export const yoga = createYoga({ schema, graphiql: false, plugins: [useDepthLimit({ maxDepth: 7 })] });
