import type { NextConfig } from "next";

/** Files in `public` keep their name when they change, so browsers reuse them for a day and then refresh them in the background. */
const CACHE = [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=2592000" }];

const nextConfig: NextConfig = {
  devIndicators: false,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2678400,
  },
  experimental: {
    // Styles arrive inside the page, which saves a round trip before the first paint.
    inlineCss: true,
  },
  headers: async () =>
    ["stills", "projects", "models", "textures", "hdri", "images"].map((dir) => ({ source: `/${dir}/:path*`, headers: CACHE })),
};

export default nextConfig;
