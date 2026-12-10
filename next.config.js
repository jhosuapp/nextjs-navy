/** @type {import('next').NextConfig} */
const { i18n } = require('./next-i18next.config');

const nextConfig = {
  reactStrictMode: true,
  turbopack: {},

  i18n,

  // `serverSideTranslations` lee config y JSON del disco en runtime; sin esto el
  // trace no los incluye y la regeneración ISR en Vercel devuelve 500.
  outputFileTracingIncludes: {
    '/**': ['./next-i18next.config.js', './public/locales/**/*.json'],
  },

  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60 * 60 * 24 * 365,
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      { protocol: 'https', hostname: 'mc-heads.net' },
      { protocol: 'https', hostname: 'render.crafty.gg' },
    ],
  },

  compiler: {
    removeConsole: process.env.NODE_ENV === 'production'
      ? { exclude: ['error', 'warn'] }
      : false,
    reactRemoveProperties: process.env.NODE_ENV === 'production',
  },

  poweredByHeader: false,

  async redirects() {
    return [
      { source: '/admin', destination: '/admin/applications', permanent: false },
      // Partners se sustituyó por Top Testers (2026-09-30).
      { source: '/partners', destination: '/top-testers', permanent: true },
    ];
  },

  async headers() {
    return [
      {
        source: '/_next/static/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
      // Refuerzo del meta noindex: el panel y la API nunca deben indexarse.
      {
        source: '/admin/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
      {
        source: '/api/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
      {
        source: '/:path*',
        headers: [
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          {
            key: 'Content-Security-Policy',
            // Spotify: `open.spotify.com` sirve el cargador de la iFrame API, que a su vez
            // baja el script real de `embed-cdn.spotifycdn.com`; el reproductor es un
            // iframe de `open.spotify.com` y las portadas vienen de `i.scdn.co`.
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://player.vimeo.com https://www.googletagmanager.com https://unpkg.com https://open.spotify.com https://embed-cdn.spotifycdn.com",
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data: https://mc-heads.net https://render.crafty.gg https://minotar.net https://i.vimeocdn.com https://i.scdn.co",
              "font-src 'self'",
              "frame-src https://player.vimeo.com https://open.spotify.com",
              "connect-src 'self' https://www.google-analytics.com https://www.google.com",
            ].join('; '),
          },
        ],
      },
    ];
  },
}

module.exports = nextConfig