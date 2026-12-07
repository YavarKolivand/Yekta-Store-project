import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'artemis-eshop.com',
      },
      {
        protocol: 'https',
        hostname: 'encrypted-tbn0.gstatic.com',
      },
      {
        protocol: 'https',
        hostname: 'laptopdid.ir',
      },
      {
        protocol: 'https',
        hostname: 'noavarco.com',
      },
      {
        protocol: 'https',
        hostname: 'sedastore.com',
      },
      {
        protocol: 'https',
        hostname: 'cdn.tarhpik.com',
      },
      {
        protocol: 'https',
        hostname: 'www.technolife.com',
      },
      {
        protocol: 'https',
        hostname: 'nazdikeh.com',
      },
      {
        protocol: 'https',
        hostname: 'technojonob.ir',
      },
      {
        protocol: 'https',
        hostname: 'janebi.com',
      },
      {
        protocol: 'https',
        hostname: 'www.samsungchi.com',
      },
    ],
  },
  experimental: {
    agentFeedback: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
