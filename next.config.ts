import path from 'node:path';
import type { NextConfig } from 'next';

const isDev = process.env.NODE_ENV === 'development';

// No nonces (they would force every page to render per request); see the Next.js CSP guide.
// Everything (scripts, fonts, photos) is served by the app itself.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "font-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ['upgrade-insecure-requests']),
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  // The upload form takes a file; nothing needs the camera picker API, mic or location.
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: '/(.*)', headers: securityHeaders }];
  },
  // A stray lockfile in the user's home directory confuses root detection.
  turbopack: { root: path.join(__dirname) },
  // The quiz list became the course list in the Forester's Field Kit rebrand.
  async redirects() {
    return [{ source: '/quizzes', destination: '/courses', permanent: false }];
  },
};

export default nextConfig;
