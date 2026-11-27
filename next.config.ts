import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The Figma Make export lives alongside for reference; keep it out of tracing.
  outputFileTracingExcludes: { "*": ["./Anthill Brand and Design System/**"] },
};

export default nextConfig;
