import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    distDir: 'build',
    agentRules: false,
    experimental: {
        agentUpgrade: false,
    },
};

export default nextConfig;
