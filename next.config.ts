import type { NextConfig } from "next";

const isExport = process.env.NEXT_EXPORT === "1";
// Para GitHub Pages: NEXT_PUBLIC_BASE_PATH=/MarianoWeb
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  ...(isExport ? { output: "export", trailingSlash: true } : {}),
  ...(basePath ? { basePath } : {}),
  images: isExport ? { unoptimized: true } : { formats: ["image/avif", "image/webp"] },
  poweredByHeader: false,
};

export default nextConfig;
