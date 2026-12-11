import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
    // Uploaded photos are served by /media/<id>
    localPatterns: [{ pathname: "/media/**" }, { pathname: "/**", search: "" }],
  },
  experimental: {
    // Photos are resized in the browser before upload, so 4 MB is plenty (Vercel's request limit is 4.5 MB).
    serverActions: { bodySizeLimit: "4mb" },
    // One styled 404 for addresses that match no page (the site and the admin have separate root layouts).
    globalNotFound: true,
  },
  serverExternalPackages: ["pg", "@prisma/adapter-pg", "sharp"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
