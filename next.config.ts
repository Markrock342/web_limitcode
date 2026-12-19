import type { NextConfig } from "next";

/** LCS ERP + AI demo (hosted on Cloudflare Pages), served at limitcode.shop/demo_erp_ai */
const DEMO_ERP_AI_ORIGIN = process.env.DEMO_ERP_AI_ORIGIN || "https://lcs-erp-demo.pages.dev";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.simpleicons.org",
        pathname: "/**",
      },
    ],
  },
  // The demo app uses trailing-slash URLs; the rest of the site keeps the default (no trailing slash) via redirects() below.
  skipTrailingSlashRedirect: true,
  async redirects() {
    return [
      // Removed case study: send old links and search results to the list.
      { source: "/case-studies/kindgo", destination: "/case-studies", permanent: true },
      {
        source: "/:path((?!demo_erp_ai(?:/|$)).+)/",
        destination: "/:path",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/demo_erp_ai", destination: `${DEMO_ERP_AI_ORIGIN}/demo_erp_ai/` },
        { source: "/demo_erp_ai/:path*", destination: `${DEMO_ERP_AI_ORIGIN}/demo_erp_ai/:path*` },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
