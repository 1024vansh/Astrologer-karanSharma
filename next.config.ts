import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
        remotePatterns: [
      { protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" },
      // Dummy photos — apni photos /public/images mein daalne ke baad ise hata sakte ho
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
