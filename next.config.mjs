/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // أضف هنا نطاقات الصور الخارجية إن استضفت البوسترات خارج المشروع.
    remotePatterns: [],
  },
};

export default nextConfig;
