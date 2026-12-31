/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint:{
       ignoreDuringBuilds: true
  },
  typescript: {
    ignoreBuildErrors: true, 
  },
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.sanity.io' },
      { protocol: 'https', hostname: 'lltsjxzbqqegbnstllik.supabase.co' },
    ], 
  },
};

module.exports = nextConfig;
