import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

/**
 * Content Security Policy. Pages stay statically prerendered, so this uses the
 * header-only form (no per-request nonces); see the Next.js "Content Security Policy" guide.
 * - Scripts and styles: this site only ('unsafe-inline' is needed for Next.js's inline
 *   bootstrap scripts and React style attributes; dev also needs 'unsafe-eval').
 * - Images are served through /_next/image from this origin; the hero video streams from Pexels.
 * - No plugins, no framing by other sites, forms only post back to this site.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "media-src 'self' https://videos.pexels.com",
  "font-src 'self'",
  `connect-src 'self'${isDev ? " ws: wss:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  // Browsers only honour this over HTTPS, so it is sent in production only
  ...(isDev ? [] : [{ key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" }]),
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  // Don't advertise the framework in every response
  poweredByHeader: false,
  // Development only: lets the dev server work through a Cloudflare quick tunnel
  // (cloudflared tunnel --url http://localhost:3000), whose address changes on every run
  allowedDevOrigins: ["*.trycloudflare.com"],
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Keep the admin area and its CV downloads out of search engines
      { source: "/admin/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
    ];
  },
  experimental: {
    agentFeedback: true,
    serverActions: {
      // CV uploads on the careers form are capped at 5 MB; leave headroom for the other fields
      bodySizeLimit: "6mb",
    },
  },
  images: {
    // Stock photos from Pexels (see lib/media.ts). Only this exact size/compression query is allowed.
    remotePatterns: [
      { protocol: "https", hostname: "images.pexels.com", pathname: "/photos/**", search: "?auto=compress&cs=tinysrgb&w=1920" },
      { protocol: "https", hostname: "images.pexels.com", pathname: "/videos/**", search: "?auto=compress&cs=tinysrgb&w=1920" },
    ],
    // Fewer widths means fewer resized copies to generate (each one is slow the first time)
    // and a better cache hit rate. The largest photo source is 1920px wide anyway.
    deviceSizes: [640, 828, 1080, 1280, 1920],
    imageSizes: [96, 256, 384],
    // Stock photos never change, so keep optimised copies for 31 days
    minimumCacheTTL: 2678400,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
