import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 95],
    minimumCacheTTL: 2678400,
  },
  outputFileTracingIncludes: {
    "/api/contact": ["./lib/email-assets/**/*"],
  },
  outputFileTracingExcludes: {
    "*": ["./public/home/videos/**/*", "./public/initiatives/pehchaan/*.mp4"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      {
        source: "/initiatives/pehchan",
        destination: "/initiatives/pehchaan",
        permanent: true,
      },
      {
        source: "/about-us",
        destination: "/about/hrdyasara",
        permanent: true,
      },
      {
        source: "/our-team",
        destination: "/about/our-team",
        permanent: true,
      },
      {
        source: "/our-projects",
        destination: "/about/our-projects",
        permanent: true,
      },
      {
        source: "/our-objectives",
        destination: "/about/our-objectives",
        permanent: true,
      },
      {
        source: "/contact-us",
        destination: "/connect/contact-us",
        permanent: true,
      },
      {
        source: "/volunteer-with-us",
        destination: "/connect/volunteer-with-us",
        permanent: true,
      },
      {
        source: "/work-with-us",
        destination: "/connect/work-with-us",
        permanent: true,
      },
      {
        source: "/connect/working-with-us",
        destination: "/connect/work-with-us",
        permanent: true,
      },
      {
        source: "/gallery",
        destination: "/resources/gallery",
        permanent: true,
      },
      {
        source: "/awards",
        destination: "/resources/awards",
        permanent: true,
      },
      {
        source: "/resources/annual-reports/2022-23",
        destination: "/resources/annual-reports/hrdyasara-annual-report-2022-23.pdf",
        permanent: true,
      },
      {
        source: "/resources/annual-reports/2023-24",
        destination: "/resources/annual-reports/hrdyasara-annual-report-2023-24.pdf",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/resources/annual-reports/:path*.pdf",
        headers: [
          { key: "Content-Type", value: "application/pdf" },
          { key: "Content-Disposition", value: "inline" },
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
      {
        source: "/home/videos/:path*.mp4",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/initiatives/pehchaan/:path*.mp4",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
