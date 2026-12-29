// catalogue D02-098, safe form: message parsed with a schema, query parameterised.
import { SQSHandler } from 'aws-lambda';
import { z } from 'zod';
const Job = z.object({ id: z.number().int(), state: z.enum(['open', 'done']) });
export const handler: SQSHandler = async (event) => {
  for (const r of event.Records) {
    const job = Job.parse(JSON.parse(r.body));
    await db.query('UPDATE jobs SET state = $1 WHERE id = $2', [job.state, job.id]);
  }
};
