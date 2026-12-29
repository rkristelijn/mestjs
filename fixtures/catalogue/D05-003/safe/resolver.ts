// catalogue D05-003, safe form: resolver arg only selects a fixed upstream URL.
import axios from 'axios';
const SOURCES = { news: 'https://example.invalid/news' };
export const resolvers = {
  Query: {
    async preview(parent, args, context, info) {
      const r = await axios.get(SOURCES[args.name] ?? SOURCES.news);
      return r.data;
    },
  },
};
