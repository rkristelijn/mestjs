// catalogue D08-117, bad form. INTENTIONAL (CWE-200): experimental block without taint.
import type { NextConfig } from 'next';
const config: NextConfig = {
  experimental: { serverActions: { bodySizeLimit: '1mb' } },
};
export default config;
