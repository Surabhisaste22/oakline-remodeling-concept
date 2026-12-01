import type { NextConfig } from "next";

const config: NextConfig = {
  // Fully static: every route is prerendered and Netlify serves /out directly.
  output: "export",
  trailingSlash: true,
  devIndicators: false,
  images: { loader: "custom", loaderFile: "./lib/image-loader.ts" },
};

export default config;
