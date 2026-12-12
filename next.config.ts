import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig: NextConfig = {
  output: "standalone",
  experimental: {
    agentFeedback: true,
    agentUpgrade: "security",
  },
  cacheComponents: true,
  partialPrefetching: true,
  transpilePackages: ["next-mdx-remote"],
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/work/akontrol",
        destination: "/work/small-business-apps",
        permanent: true,
      },
      {
        source: "/es/work/akontrol",
        destination: "/es/work/small-business-apps",
        permanent: true,
      },
      {
        source: "/en/work/akontrol",
        destination: "/work/small-business-apps",
        permanent: true,
      },
      {
        source: "/cv/en.pdf",
        destination: "/cv/Santiago-Acevedo-CV-EN.pdf",
        permanent: true,
      },
      {
        source: "/cv/es.pdf",
        destination: "/cv/Santiago-Acevedo-CV-ES.pdf",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
  // Do not pipe *.css through @tailwindcss/turbopack: this project uses plain
  // CSS + CSS Modules, and that loader strips module exports (className → undefined).
};

const withNextIntl = createNextIntlPlugin();

export default withNextIntl(nextConfig);
