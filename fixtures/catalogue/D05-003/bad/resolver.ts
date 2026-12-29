// catalogue D05-003, bad form. INTENTIONAL (CWE-918): resolver arg used as request URL.
import axios from 'axios';
export const resolvers = {
  Query: {
    async preview(parent, args, context, info) {
      const r = await axios.get(args.url);
      return r.data;
    },
  },
};
