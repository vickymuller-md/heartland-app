import crypto from "crypto";
import { readdirSync, readFileSync } from "fs";
import path from "path";
import withSerwistInit from "@serwist/next";
import type { NextConfig } from "next";

// CLI deployments can lack a Git checkout. Hash each document's sources and
// invalidate its references to build-specific Next.js chunks on redeploy.
function documentRevision(...sources: string[]) {
  const hash = crypto.createHash("sha256").update(process.env.VERCEL_DEPLOYMENT_ID || "");
  for (const source of ["app/layout.tsx", "app/globals.css", ...sources]) {
    hash.update(readFileSync(path.join(process.cwd(), source)));
  }
  return hash.digest("hex");
}

// additionalPrecacheEntries replaces Serwist's public/ scan, so the pocket
// cards must be listed explicitly to stay available offline. Revisions are
// content hashes: an updated card is re-fetched, an unchanged one is not.
const figuresDir = path.join(process.cwd(), "public", "figures");
const pocketCardEntries = readdirSync(figuresDir)
  .filter((file) => /\.(jpg|png)$/.test(file))
  .sort()
  .map((file) => ({
    url: `/figures/${file}`,
    revision: crypto
      .createHash("sha1")
      .update(readFileSync(path.join(figuresDir, file)))
      .digest("hex")
      .slice(0, 16),
  }));

// The session proxy and worker share an exact list. Never enumerate public/resources.
const resourcePaths: string[] = JSON.parse(
  readFileSync(path.join(process.cwd(), "lib/implementation/resources.json"), "utf8"),
);
const resourceEntries = resourcePaths.map((url) => ({
  url,
  revision: crypto.createHash("sha256")
    .update(readFileSync(path.join(process.cwd(), "public", url)))
    .digest("hex"),
}));

const withSerwist = withSerwistInit({
  swSrc: "app/sw.ts",
  swDest: "public/sw.js",
  disable: process.env.NODE_ENV === "development",
  reloadOnOnline: false,
  cacheOnNavigation: false,
  additionalPrecacheEntries: [
    // The home URL can redirect authenticated users to private workspaces.
    // Precache only invariant public documents, never role-dependent pages.
    { url: "/~offline", revision: documentRevision("app/~offline/page.tsx", "app/~offline/reload-button.tsx") },
    { url: "/downtime", revision: documentRevision("app/(public)/layout.tsx", "app/(public)/downtime/page.tsx") },
    ...pocketCardEntries,
    ...resourceEntries,
  ],
});

function getSupabaseConnectSources(): string[] {
  const value = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!value) return [];

  try {
    const url = new URL(value);
    const websocketProtocol = url.protocol === "https:" ? "wss:" : "ws:";
    return [url.origin, `${websocketProtocol}//${url.host}`];
  } catch {
    return [];
  }
}

const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  process.env.NODE_ENV === "development"
    ? "script-src 'self' 'unsafe-inline' 'unsafe-eval'" // Webpack's development runtime.
    : "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  `connect-src 'self' ${getSupabaseConnectSources().join(" ")}`.trim(),
  "worker-src 'self'",
  "manifest-src 'self'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "Referrer-Policy", value: "no-referrer" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
  { key: "X-DNS-Prefetch-Control", value: "off" },
  {
    key: "Permissions-Policy",
    value: "camera=(), geolocation=(), microphone=(), payment=(), usb=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: {},
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        source: "/api/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "private, no-store, max-age=0, must-revalidate",
          },
          { key: "Pragma", value: "no-cache" },
        ],
      },
      {
        source: "/sw.js",
        headers: [
          {
            key: "Content-Type",
            value: "application/javascript; charset=utf-8",
          },
          {
            key: "Cache-Control",
            value: "no-cache, no-store, must-revalidate",
          },
          {
            key: "Content-Security-Policy",
            value: "default-src 'self'; script-src 'self'",
          },
        ],
      },
    ];
  },
};

export default withSerwist(nextConfig);
