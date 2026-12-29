// catalogue D09-106, safe form: all public access blocked.
import * as s3 from 'aws-cdk-lib/aws-s3';
import { Stack } from 'aws-cdk-lib';

export function data(stack: Stack) {
  return new s3.Bucket(stack, 'Data', {
    publicReadAccess: false,
    blockPublicAccess: s3.BlockPublicAccess.BLOCK_ALL,
  });
}
