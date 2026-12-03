import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

// Same policy as the original <meta http-equiv="Content-Security-Policy">.
// Dev mode additionally needs 'unsafe-eval' for React refresh.
const csp = [
  "default-src 'self'",
  "img-src 'self' data:",
  "style-src 'self' 'unsafe-inline'",
  `script-src 'self' 'unsafe-inline'${isProd ? "" : " 'unsafe-eval'"}`,
  `connect-src 'self' https://formsubmit.co${isProd ? "" : " ws:"}`,
  "font-src 'self'",
  "base-uri 'self'",
  "form-action 'self' https://formsubmit.co",
].join("; ");

const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,
  output: "standalone",

  // Old static-site URLs -> new locale routes (they are in the old sitemap / search index).
  async redirects() {
    return [
      { source: "/index.html", destination: "/en", permanent: true },
      { source: "/about.html", destination: "/en/about", permanent: true },
      { source: "/services.html", destination: "/en/services", permanent: true },
      { source: "/partners.html", destination: "/en/partners", permanent: true },
      { source: "/contact.html", destination: "/en/contact", permanent: true },
      // There is no /technology index page: the partners page is the technology overview.
      { source: "/:locale(en|ar)/technology", destination: "/:locale/partners", permanent: false },
    ];
  },

  async headers() {
    return [
      {
        source: "/assets/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/(.*)",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
        ],
      },
    ];
  },
};

export default nextConfig;
