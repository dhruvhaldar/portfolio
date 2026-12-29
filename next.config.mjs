import withBundleAnalyzer from '@next/bundle-analyzer';
import { execFileSync } from 'node:child_process';

const getLastUpdatedDate = () => {
  if (process.env.NEXT_PUBLIC_SITE_UPDATED_DATE) {
    return process.env.NEXT_PUBLIC_SITE_UPDATED_DATE;
  }

  try {
    return execFileSync('git', ['log', '-1', '--format=%cs'], {
      encoding: 'utf8',
    }).trim();
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
};

const bundleAnalyzer = withBundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  env: {
    NEXT_PUBLIC_SITE_UPDATED_DATE: getLastUpdatedDate(),
  },
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  reactStrictMode: true,
  productionBrowserSourceMaps: false,
  poweredByHeader: false, // 🛡️ Sentinel: Disable X-Powered-By header to prevent information leakage
  experimental: {
    optimizeCss: true,
  },
  images: {
    unoptimized: true,
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60,
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
};

export default bundleAnalyzer(nextConfig);
