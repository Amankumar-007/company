import type { NextConfig } from "next";

// Reels are streamed from, and uploaded to, our own Supabase project
const supabaseOrigin = process.env.NEXT_PUBLIC_SUPABASE_URL
  ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).origin
  : '';

const nextConfig: NextConfig = {
  // Gzip/Brotli compression for all responses
  compress: true,

  // Skip TS type checking during build — Next.js 16.2 canary Turbopack bug:
  // routes.js is generated AFTER validator.ts tries to import it.
  // The compilation itself succeeds; this only skips the broken post-compile check.
  typescript: {
    ignoreBuildErrors: true,
  },

  // Silence the workspace root inference warning (pnpm-lock.yaml detected above)
  turbopack: {
    root: __dirname,
  },

  // Remove X-Powered-By header (security + cleanliness)
  poweredByHeader: false,

  experimental: {
    serverActions: {
      // Blog posts are saved through a Server Action; the default limit is 1MB
      bodySizeLimit: '4mb',
      // Sign-in and saving also work if the web server in front doesn't pass on
      // the site's own host name
      allowedOrigins: ['www.twofloww.in', 'twofloww.in'],
    },
  },

  // Image optimization config
  images: {
    formats: ['image/avif', 'image/webp'],
    // Fewer candidate widths than Next's defaults (8 + 8): every width becomes a
    // srcset entry in the HTML for every image, which bloated page size.
    deviceSizes: [640, 828, 1200, 1920, 2560],
    imageSizes: [64, 128, 256, 384],
    minimumCacheTTL: 86400, // 1 day
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
    ],
  },


  // Force www canonical — redirects non-www to www in production.
  // This eliminates Google's "Page with redirect" and duplicate-canonical
  // issues caused by twofloww.in vs www.twofloww.in.
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'twofloww.in' }],
        destination: 'https://www.twofloww.in/:path*',
        permanent: true, // 301 redirect — tells Google definitively which is canonical
      },

      // Consolidate legacy location URLs into `{service}-agency-in-{location}`.
      // These used to render duplicate (or >85% identical) pages competing with
      // the canonical ones — see src/app/(routes)/[slug]/page.jsx.
      ...[
        ['web-development-company-', 'web-development'],
        ['best-web-development-in-', 'web-development'],
        ['best-digital-agency-in-', 'web-development'],
        ['best-web-agency-in-', 'web-design'],
        ['best-seo-services-in-', 'seo-services'],
        ['best-ecommerce-solutions-in-', 'ecommerce-development'],
      ].map(([prefix, service]) => ({
        source: `/${prefix}:location`,
        destination: `/${service}-agency-in-:location`,
        permanent: true,
      })),

      // Old pages that no longer exist but Google still crawls (reported as 404s
      // in Search Console). Send them to the closest current page.
      { source: '/career', destination: '/about', permanent: true },
      { source: '/careers', destination: '/about', permanent: true },
      { source: '/roadmap', destination: '/services', permanent: true },
    ];
  },

  // Rewrite legacy opengraph-image requests directly to send.png
  async rewrites() {
    return [
      {
        source: '/opengraph-image',
        destination: '/send.png',
      },
    ];
  },

  // Security + performance HTTP headers
  async headers() {
    const isProd = process.env.NODE_ENV === 'production';

    const headersList: any[] = [
      {
        source: '/(.*)',
        headers: [
          // Security
          // Browsers remember to use HTTPS only (ignored on plain-HTTP localhost)
          ...(isProd ? [{ key: 'Strict-Transport-Security', value: 'max-age=31536000' }] : []),
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              // Google Analytics (gtag) must be allowed here or it is silently blocked
              // 'unsafe-eval' is only needed by React's development tools
              `script-src 'self' 'unsafe-inline'${isProd ? '' : " 'unsafe-eval'"} https://www.googletagmanager.com`,
              "style-src 'self' 'unsafe-inline'",
              `img-src 'self' data: blob: ${supabaseOrigin} https://res.cloudinary.com https://images.unsplash.com https://api.iconify.design https://www.googletagmanager.com https://*.google-analytics.com`,
              "font-src 'self' data:",
              // blob: lets the admin panel preview a video before it is uploaded
              `media-src 'self' blob: ${supabaseOrigin} https://res.cloudinary.com`,
              `connect-src 'self' ${supabaseOrigin} https://*.supabase.co https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com`,
              "frame-src 'none'",
              "object-src 'none'",
              "frame-ancestors 'none'",
              "base-uri 'self'",
              "form-action 'self'",
            ].join('; '),
          },
        ],
      },
    ];


    if (isProd) {
      // Add caching headers for production only
      headersList.push(
        {
          // Cache static assets aggressively
          source: '/(.*)\\.(ico|png|jpg|jpeg|gif|svg|webp|avif|woff2|woff|ttf)',
          headers: [
            { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
          ],
        },
        {
          // Cache Next.js static chunks
          source: '/_next/static/(.*)',
          headers: [
            { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
          ],
        }
      );
    }

    return headersList;
  },
};

export default nextConfig;
