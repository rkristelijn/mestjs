// catalogue D09-106, safe form: ACL private.
import { S3Client, PutBucketAclCommand } from '@aws-sdk/client-s3';

const client = new S3Client({});
await client.send(new PutBucketAclCommand({ Bucket: 'app-data', ACL: 'private' }));
