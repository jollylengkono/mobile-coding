/**
 * Next.js config for static export to GitHub Pages.
 *
 * The site is served from a project page at
 * https://jollylengkono.github.io/mobile-coding/, so we need a basePath
 * and assetPrefix of "/mobile-coding" in production. Locally (next dev)
 * the basePath is empty so everything works at http://localhost:3000/.
 *
 * The GitHub Actions workflow sets NEXT_PUBLIC_BASE_PATH=/mobile-coding.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
  images: {
    // next/image optimization is not available on a static host.
    unoptimized: true,
  },
};

export default nextConfig;
