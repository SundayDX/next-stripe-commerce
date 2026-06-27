import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  assetPrefix: "/commerce-assets",
  output: "standalone",
  async headers() {
    return [
      {
        source: "/checkout",
        headers: [
          {
            key: "Cache-Control",
            value: "private, no-cache, no-store, max-age=0, must-revalidate",
          },
          {
            key: "CDN-Cache-Control",
            value: "no-store",
          },
          {
            key: "Cloudflare-CDN-Cache-Control",
            value: "no-store",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
