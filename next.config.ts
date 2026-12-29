import withBundleAnalyzer from "@next/bundle-analyzer"
import { type NextConfig } from "next"

import { env } from "./env.mjs"

const config: NextConfig = {
  reactStrictMode: true,
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
  // These pages listed webinars and videos that were never made, so send visitors to the real guides and tools.
  redirects: async () => [
    { source: "/webinars", destination: "/resources", permanent: true },
    { source: "/webinars/:path*", destination: "/resources", permanent: true },
    { source: "/videos", destination: "/resources", permanent: true },
    { source: "/videos/:path*", destination: "/resources", permanent: true },
  ],
  rewrites: async () => [
    { source: "/healthz", destination: "/api/health" },
    { source: "/api/healthz", destination: "/api/health" },
    { source: "/health", destination: "/api/health" },
    { source: "/ping", destination: "/api/health" },
  ],
}

export default env.ANALYZE ? withBundleAnalyzer({ enabled: env.ANALYZE })(config) : config
