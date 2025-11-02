// app/admin/layout.tsx (確保放在 return 的頂部)

import React from 'react';
import DashboardHeader from '@/components/admin/DashboardHeader';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* 🚀 關鍵修復腳本：阻止負數時間戳錯誤 🚀 */}
      <script
        key="performance-fix" // 建議給予 key
        dangerouslySetInnerHTML={{
          __html: `
            if (typeof window !== 'undefined' && window.performance && window.performance.measure) {
              const originalMeasure = window.performance.measure;
              window.performance.measure = function(name, start, end) {
                // 檢查是否有負數時間戳，如果有則跳過測量，否則執行原始函數
                if (typeof end === 'string' || typeof start === 'string' || end - start >= 0) {
                  originalMeasure.apply(window.performance, arguments);
                } else {
                  // 在控制台輸出警告，但不會拋出 Uncaught TypeError
                  console.warn('Blocked performance measure with negative time stamp:', name, start, end);
                }
              };
            }
          `,
        }}
      />
      {/* 腳本結束 */}

      {/* 您的 DashboardHeader 和主要內容繼續 */}
      <DashboardHeader />
      
      <main className="pt-16 min-h-screen bg-white"> 
        {children}
      </main>
    </>
  );
}
// ⚠️ 實作後，請執行 Ctrl+Shift+R/Cmd+Shift+R 進行硬刷新。