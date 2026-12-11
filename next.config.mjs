/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [
      { source: "/beliefs", destination: "/values", permanent: true },
      { source: "/:path*", has: [{ type: "host", value: "ravindergoel.com" }], destination: "https://www.ravindergoel.com/:path*", permanent: true },
    ];
  },
};

export default nextConfig;
