// catalogue D02-098, bad form. INTENTIONAL (CWE-20): queue message used without schema.
import { SQSHandler } from 'aws-lambda';
export const handler: SQSHandler = async (event) => {
  for (const r of event.Records) {
    const job = JSON.parse(r.body);
    await db.query(`UPDATE jobs SET state = '${job.state}' WHERE id = ${job.id}`);
  }
};
