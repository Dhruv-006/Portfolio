import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  async rewrites() {
    return [
      {
        source: "/resume/Dhruv-Tapaniya-Resume.pdf",
        destination: "/resume/Dhruv's%20Resume.pdf",
      },
      {
        source: "/resume/Dhruv's%20Resume.pdf",
        destination: "/resume/Dhruv-Tapaniya-Resume.pdf",
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/resume",
        destination: "/resume/Dhruv-Tapaniya-Resume.pdf",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
