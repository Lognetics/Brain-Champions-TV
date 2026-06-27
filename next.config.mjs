/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Local assets only for now; allow large source images to be optimized.
    formats: ['image/avif', 'image/webp'],
  },
};

export default nextConfig;
