import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Gera HTML estático em /out — funciona em qualquer hospedagem (Apache, IIS, Nginx, Netlify, Vercel...)
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
