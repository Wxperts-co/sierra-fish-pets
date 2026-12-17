import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["pdfkit"],
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000,
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "*.cloudfront.net",
      },
      {
        protocol: "http",
        hostname: "*.cloudfront.net",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "images.salsify.com",
      },
      {
        protocol: "http",
        hostname: "images.salsify.com",
      },
      {
        protocol: "https",
        hostname: "*.volusion.store",
      },
      {
        protocol: "http",
        hostname: "*.volusion.store",
      },
      {
        protocol: "https",
        hostname: "outriderreptiles.com",
      },
      {
        protocol: "http",
        hostname: "outriderreptiles.com",
      },
      {
        protocol: "https",
        hostname: "*.outriderreptiles.com",
      },
      {
        protocol: "http",
        hostname: "*.outriderreptiles.com",
      },
      {
        protocol: "https",
        hostname: "static.wixstatic.com",
      },
      {
        protocol: "http",
        hostname: "static.wixstatic.com",
      },
      {
        protocol: "https",
        hostname: "*.wixstatic.com",
      },
      {
        protocol: "http",
        hostname: "*.wixstatic.com",
      },
      {
        protocol: "https",
        hostname: "cdn.nexternal.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/faq",
        destination: "/faqs",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
