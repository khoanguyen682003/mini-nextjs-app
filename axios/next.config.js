/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: "/api/reqres/:path*",
        destination: "https://reqres.in/api/:path*",
      },
    ];
  },
};

module.exports = nextConfig;
