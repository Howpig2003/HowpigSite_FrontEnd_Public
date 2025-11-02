import type { NextConfig } from "next";
// next.config.js
module.exports = {
  reactStrictMode: false, // 設置為 false
  // ...
};

const nextConfig: NextConfig = {
  /* config options here */
  // 啟用 standalone 輸出，讓 `.next/standalone` 在 build 時被產生
  output: 'standalone',
  // 若使用 App Router，確保 appDir 保持預設或啟用
  experimental: {
    appDir: true,
  },
};

export default nextConfig;
