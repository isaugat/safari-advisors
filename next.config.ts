import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone", // self-contained server for cPanel, see scripts/package.sh
  turbopack: { rules: { "*.css": { loaders: ["@tailwindcss/turbopack"] } } },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "plus.unsplash.com" },
    ],
  },
  redirects: async () => [
    { source: "/:path*", has: [{ type: "host", value: "www.safariadvisor.com.np" }], destination: "https://safariadvisor.com.np/:path*", permanent: true },
  ],
  // CV uploads go through a server action; default limit is 1 MB.
  experimental: { serverActions: { bodySizeLimit: "6mb" } },
};

export default nextConfig;
