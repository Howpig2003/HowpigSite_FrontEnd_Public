import type { Metadata } from "next";
// 確保您已安裝並設定了 Geist 字體
import { Geist, Geist_Mono } from "next/font/google"; 
import "./globals.css";
import Footer from "@/components/Footer"; 
import Header from "@/components/Header";
import type { Viewport } from 'next';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "陳柏豪個人網站",
  description: "陳柏豪的個人介紹、技能樹與技術部落格。",
};

/**
 * 根佈局組件
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hant">
      <body
        className={`
          ${geistSans.variable} 
          ${geistMono.variable} 
          antialiased 
          flex flex-col min-h-screen 
          bg-surface-50 text-surface-900
          w-full
        `}
      >
        {/* Header */}
        <Header />

        {/* Main container: 使用響應式容器並保留 flex-grow 讓 footer 置底 */}
        <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>

        {/* Footer */}
        <Footer />
      </body>
    </html>
  );
}