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
  // 若有其他 experimental 設定，可放在此處，但移除 appDir（會導致型別錯誤）
  // experimental: {
  //   /* other experimental flags if needed */
  // },
};

export default nextConfig;
