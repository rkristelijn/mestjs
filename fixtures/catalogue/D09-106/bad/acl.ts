// catalogue D09-106, bad form. INTENTIONAL (CWE-732): ACL public-read.
import { S3Client, PutBucketAclCommand } from '@aws-sdk/client-s3';

const client = new S3Client({});
await client.send(new PutBucketAclCommand({ Bucket: 'app-data', ACL: 'public-read' }));
