// catalogue D09-106, bad form. INTENTIONAL (CWE-732): public read bucket.
import * as s3 from 'aws-cdk-lib/aws-s3';
import { Stack } from 'aws-cdk-lib';

export function data(stack: Stack) {
  return new s3.Bucket(stack, 'Data', { publicReadAccess: true });
}
