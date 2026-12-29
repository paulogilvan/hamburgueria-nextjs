import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      new URL(`${process.env.NEXT_PUBLIC_BASE_URL}/**`),
      // Em formato de objeto porque new URL() recusa endereços com "?parametros"
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" }
    ]
  }
};

export default nextConfig;