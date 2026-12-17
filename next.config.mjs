import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/** @type {import('next').NextConfig} */

const nextConfig = {
  turbopack: {
    root: __dirname,
  },

  // Skip ESLint during build (run separately in CI)
  eslint: {
    ignoreDuringBuilds: true,
  },

  // Faster builds with package tree-shaking
  experimental: {
    optimizePackageImports: [
      'lucide-react',
      'framer-motion',
      '@tiptap/react',
      '@tiptap/starter-kit',
      'swiper',
    ],
  },

  serverExternalPackages: ['mongoose', 'mongodb'],
  env: {
    VERSION: "1.0.0",
    APP_NAME: "IPS Bussiness School",
    NEXT_PUBLIC_IMG_PATH: "/",

    // ─── URLs ─────────────────────────────────────────────────────
    PUBLIC_SITE_URL: "https://www.ipsedu.in/",
    NEXT_PUBLIC_SITE_URL: "https://www.ipsedu.in",
    DYNAMIC_IMG_BASE_PATH: "https://www.ipsedu.in",
  },

  // Allow images from Cloudinary and site domain
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
      {
        protocol: 'https',
        hostname: 'www.ipsedu.in',
      },

    ],
  },

  // Security headers to improve Best Practices score
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          // Prevent MIME type sniffing
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          // Clickjacking protection — allows same origin iframes only
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          // Stop sending referrer to cross-origin sites
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          // Force HTTPS for 1 year (safe since site is already on HTTPS)
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains',
          },
          // Cross-Origin Opener Policy — isolates browsing context
          {
            key: 'Cross-Origin-Opener-Policy',
            value: 'same-origin-allow-popups',
          },
          // Permissions Policy — disable unused browser features
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(self), interest-cohort=()',
          },
        ],
      },
    ];
  },

  // Redirects from old PHP pages to new pages
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'ipsedu.in',
          },
        ],
        destination: 'https://www.ipsedu.in/:path*',
        permanent: true,
      },
      // About pages
      {
        source: '/about.php',
        destination: '/about-us',
        permanent: true,
        statusCode: 301,
      },
      // Infrastructure
      {
        source: '/infrastructure.php',
        destination: '/infrastructure',
        permanent: true,
        statusCode: 301,
      },
      // Faculty
      {
        source: '/faculty.php',
        destination: '/faculty',
        permanent: true,
        statusCode: 301,
      },
      // Student life
      {
        source: '/student-life.php',
        destination: '/student-life',
        permanent: true,
        statusCode: 301,
      },
      {
        source: '/director-message.php',
        destination: '/director-message',
        permanent: true,
        statusCode: 301,
      },
      {
        source: '/ips-sutra.php',
        destination: '/ips-sutra',
        permanent: true,
        statusCode: 301,
      },
      {
        source: '/mission-vision.php',
        destination: '/mission-vision',
        permanent: true,
        statusCode: 301,
      },
      // Course pages
      {
        source: '/mba.php',
        destination: '/mba',
        permanent: true,
        statusCode: 301,
      },
      {
        source: '/bba.php',
        destination: '/bba',
        permanent: true,
        statusCode: 301,
      },
      {
        source: '/bca.php',
        destination: '/bca',
        permanent: true,
        statusCode: 301,
      },

      // Scholarship
      {
        source: '/scholarship.php',
        destination: '/scholarship',
        permanent: true,
        statusCode: 301,
      },
      // Career
      {
        source: '/career-ips-business-school.php',
        destination: '/career-ips-business-school',
        permanent: true,
        statusCode: 301,
      },

      {
        source: '/documents-required-for-education-loan.php',
        destination: '/documents-required-for-education-loan',
        permanent: true,
        statusCode: 301,
      },
      // Anti-ragging
      {
        source: '/anti-ragging.php',
        destination: '/anti-ragging',
        permanent: true,
        statusCode: 301,
      },

      // Placements
      {
        source: '/placements.php',
        destination: '/placements',
        permanent: true,
        statusCode: 301,
      },

      // Contact
      {
        source: '/contact.php',
        destination: '/contact',
        permanent: true,
        statusCode: 301,
      },

      // Index redirect
      {
        source: '/index.php',
        destination: '/',
        permanent: true,
        statusCode: 301,
      },

      // IPR Seminar legacy URL → new slug-based URL (301 for Google)
      {
        source: '/ipr-seminar',
        destination: '/seminar/ipr-seminar-2026',
        permanent: true,
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
