import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // Every other project lives under /verkefni; this one has an English address for sharing.
    return [{ source: "/verkefni/last-club-standing", destination: "/last-club-standing", permanent: false }];
  },
};

export default nextConfig;
