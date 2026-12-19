import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Wedding programme for Emmanuel and Grace (19 Dec 2026), opened by a
  // printed QR code. The page is a static file in public/wedding/.
  async rewrites() {
    return [
      { source: "/wedding/emmanuel-grace", destination: "/wedding/emmanuel-grace.html" },
    ];
  },
};

export default nextConfig;
