import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: ["image.tmdb.org"], // 👈 Cho phép tải ảnh từ TMDB
  },
};

export default nextConfig;
