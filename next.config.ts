import type { NextConfig } from "next";

// `npm run build:static` sets STATIC_EXPORT=1 to build plain HTML files
// (in the `out` folder) for servers like WAMP/Apache that can't run Next.js.
// A normal `npm run build` (and Vercel) ignores all of this.
const isStatic = process.env.STATIC_EXPORT === "1";
// The sub-folder the static site lives in, e.g. http://localhost/portfolio/
const basePath = isStatic ? (process.env.BASE_PATH ?? "/portfolio") : "";

const nextConfig: NextConfig = {
  // Cache Components needs a live Next.js server, so the static build turns it off.
  cacheComponents: !isStatic,
  partialPrefetching: !isStatic,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  ...(isStatic && {
    output: "export",
    basePath,
    // each page becomes folder/index.html, which Apache serves without extra setup
    trailingSlash: true,
    // image resizing needs a server, so images are used as-is
    images: { unoptimized: true },
  }),
  // lets lib/asset.ts add the sub-folder to image and file paths,
  // and lets the layout know it is a static build
  env: { NEXT_PUBLIC_BASE_PATH: basePath, NEXT_PUBLIC_STATIC_EXPORT: isStatic ? "1" : "" },
};

export default nextConfig;
