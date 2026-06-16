import withBundleAnalyzer from '@next/bundle-analyzer';

/** @type {import('next').NextConfig} */

const nextConfig = {
  trailingSlash: true,
  images: {
    loader: 'default',
    unoptimized: true,
    qualities: [75, 90],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'd28112upyl5tej.cloudfront.net',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'cms-node-service.assimilate.co.in',
        port: '',
        pathname: '/**',
      },
    ],
  },
  experimental: {
    optimizePackageImports: ['react-icons', 'react-intersection-observer', 'react-multi-carousel', 'aos', '@next/bundle-analyzer', '@szhsin/react-accordion', 'cross-env', 'qs', 'react-countup', 'react-fast-marquee', 'react-scroll', 'sharp', '@next/third-parties', '@tailwindcss/typography', '@radix-ui/react-slot', 'lucide-react', 'clsx', 'tailwind-merge'],
    cssChunking: true,
    webVitalsAttribution: ['CLS', 'LCP'],
  },
  devIndicators: {
    buildActivityPosition: 'bottom-right'
  },
};

const bundleAnalyzer = withBundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});

export default bundleAnalyzer(nextConfig);
