import type { NextConfig } from "next";

// STATIC_EXPORT=1 npm run build  → plain static files in /out (Cloudflare Pages, Netlify, any host).
// ARTIFACT=1 npm run build       → static files with relative paths (works from any sub-folder).
// Default build                   → best on Vercel (automatic image optimization).
const isArtifact = process.env.ARTIFACT === "1";
const isStatic = process.env.STATIC_EXPORT === "1" || isArtifact;

const nextConfig: NextConfig = {
  ...(isStatic ? { output: "export" as const } : {}),
  ...(isArtifact ? { assetPrefix: "." } : {}),
  images: { unoptimized: isStatic, formats: ["image/avif", "image/webp"] },
  poweredByHeader: false,
};

export default nextConfig;
