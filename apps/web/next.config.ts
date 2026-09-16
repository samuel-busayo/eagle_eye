import type { NextConfig } from 'next';
import path from 'path';

const nextConfig: NextConfig = {
  // Point Turbopack at the monorepo root so it finds node_modules/next
  turbopack: {
    root: path.resolve(__dirname, '../..'),
  },
  transpilePackages: [],
};

export default nextConfig;
