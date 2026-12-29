// catalogue D08-117, safe form: taint enabled next to other experimental flags.
import type { NextConfig } from 'next';
const config: NextConfig = {
  experimental: { serverActions: { bodySizeLimit: '1mb' }, taint: true },
};
export default config;
