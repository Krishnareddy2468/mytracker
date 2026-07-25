import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  turbopack: {
    root: path.join(__dirname),
  },
  // Dev-only overlay button; move it off the sidebar nav (it does not appear
  // in the production/static export at all).
  devIndicators: {
    position: "bottom-right",
  },
};

export default nextConfig;
