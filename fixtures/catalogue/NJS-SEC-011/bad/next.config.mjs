// catalogue NJS-SEC-011, bad form. INTENTIONAL (CWE-918): '**' hostname turns /_next/image into an open proxy.
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [{ protocol: 'https', hostname: '**' }],
  },
};
export default nextConfig;
