/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  env: {
    API_URL: process.env.API_URL || "https://buz-system-jp-main-production.up.railway.app/",  // For online (vercel)
    // API_URL: process.env.API_URL || "http://localhost:3001",  // For local
  },
};

module.exports = nextConfig;
