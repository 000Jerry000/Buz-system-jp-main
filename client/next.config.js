/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  env: {
    API_URL: process.env.API_URL || "https://buz-system-jp-main-production.up.railway.app/",  // For online (vercel)
    // API_URL: process.env.API_URL || "http://localhost:3001",  // For local
  },
  // Vercel demo: forward /api/* from this site to the API project, so the login cookie stays on one domain.
  // Does nothing unless BACKEND_URL is set, so local development is unchanged.
  async rewrites() {
    const backend = (process.env.BACKEND_URL || "").replace(/\/+$/, "");
    if (!backend) return [];
    return [{ source: "/api/:path*", destination: `${backend}/api/:path*` }];
  },
};

module.exports = nextConfig;
