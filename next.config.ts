import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // There is no front page: the domain opens on the projects.
      { source: "/", destination: "/verkefni", permanent: false },
      // Every other project lives under /verkefni; this one has an English address for sharing.
      { source: "/verkefni/last-club-standing", destination: "/last-club-standing", permanent: false },
    ];
  },
  async rewrites() {
    // A password-locked, unlisted page: public/jolagjof holds only an encrypted file and the form that opens it.
    return [{ source: "/jolagjof", destination: "/jolagjof/index.html" }];
  },
};

export default nextConfig;
