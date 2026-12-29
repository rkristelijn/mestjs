// catalogue NJS-SEC-011, safe form (near miss): '**' only in the path, the hostname is fixed.
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'images.example.test', pathname: '/**' }],
  },
};
export default nextConfig;
