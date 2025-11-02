// app/about/page.tsx

import type { Metadata } from "next";
// 匯入您剛剛建立的兩個元件
import Skill from "@/components/skills/skills";
import InfoCard from "@/components/info_cards/info_cards";

// --- Metadata 設定 ---
export const metadata: Metadata = {
  title: "關於我 - 陳柏豪",
  description: "陳柏豪的個人簡介、經歷與技能樹。",
};

/**
 * 關於我 - 頁面主體
 */
const AboutPage = () => {
  return (
    <div className="py-10">
      {/* 標題 */}
      <h1 className="text-4xl font-black text-gray-900 mb-10 text-center sm:text-left">
        關於我
      </h1>

      {/* 區塊 1: 關於我 */}
      <section className="bg-white p-8 border border-gray-200 rounded-xl shadow-lg">
        <h2 className="text-3xl font-extrabold text-gray-900 border-b-4 border-teal-500 pb-2 mb-6">
            簡介
        </h2>
        
        <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
          <p>
            我是陳柏豪，目前是宜蘭大學資工系的四年級生。我專注於建立高效能、高可維護性且安全的網頁應用程式。
          </p>
          <p>
            我的主要技能棧圍繞在資料庫、API 的設計。我深信好的架構設計和可靠的程式碼是打造優秀產品的基石。
          </p>
          <p>
            我保持對新技能的求知慾與實踐，並將其應用於實際專案中，以保持競爭力。
          </p>
        </div>
      </section>
      <h2 className="mt-10 text-3xl font-extrabold text-gray-900 border-b-4 border-blue-500 pb-2 mb-8">
          技能樹
        </h2>
      {/* 區塊 2: 技能樹 (匯入元件) */}
      <Skill />
      <h2 className="mt-10 text-3xl font-extrabold text-gray-900 border-b-4 border-red-500 pb-2 mb-8">
          其他資訊
        </h2>
      {/* 區塊 3: 其他資訊 (匯入元件) */}
      <InfoCard />

    </div>
  );
};

export default AboutPage;