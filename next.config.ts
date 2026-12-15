import type { NextConfig } from "next";

const isExport = process.env.NEXT_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(isExport ? { output: "export", images: { unoptimized: true }, trailingSlash: true } : {}),
  images: isExport ? { unoptimized: true } : { formats: ["image/avif", "image/webp"] },
  poweredByHeader: false,
};

export default nextConfig;
