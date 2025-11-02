// app/info/page.tsx

import type { Metadata } from "next";
// 確保路徑正確，匯入您在 /components/About/ 中建立的 OtherInfo 元件
// 備註：在您的檔案系統中，這個元件名可能實際是 InfoCard，但我們使用最新的名稱 OtherInfo
import InfoCard from "@/components/info_cards/info_cards";
// --- Metadata 設定 ---
export const metadata: Metadata = {
  title: "其他資訊 - 陳柏豪",
  description: "陳柏豪的興趣、聯絡方式及相關資源連結。",
};

/**
 * 其他資訊頁面
 */
const InfoPage = () => {
  return (
    <div className="py-10">
      {/* 頁面主標題 */}
      <h1 className="text-4xl font-black text-gray-900 mb-6 text-center sm:text-left">
        其他資訊
      </h1>

      {/* 介紹段落 */}
      <section className="mb-10 p-6 bg-red-50 border-l-4 border-red-500 rounded-lg shadow-md">
        <p className="text-lg text-gray-700 leading-relaxed">
          除了專業技能之外，這裡提供了更多關於我的生活、興趣、溝通偏好，以及外部資源的連結。
          透過這些資訊，您可以更全面地了解我的背景。
        </p>
      </section>

      {/* 資訊卡片元件 (OtherInfo.tsx) */}
      <InfoCard />

      {/* 提示或結語 (可選) */}
      <div className="mt-12 text-center text-gray-500 italic">
        <p>歡迎透過上方連結與我聯繫或查看更多作品。</p>
      </div>
    </div>
  );
};

export default InfoPage;