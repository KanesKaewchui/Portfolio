import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* UX/UI is the home page. Links to its old address still work */
  redirects: async () => [
    { source: "/design", destination: "/", permanent: false },
  ],
};

export default nextConfig;
