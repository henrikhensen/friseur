import { fileURLToPath } from "url";
import { dirname } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Projektordner als Tracing-Root festlegen (mehrere Lockfiles im System)
  outputFileTracingRoot: __dirname,
  // Remote-Bilder von Unsplash erlauben (Demo-Bilder). In Produktion durch eigene Domain/CDN ersetzen.
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
