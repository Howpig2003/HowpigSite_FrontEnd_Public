// app/skills/page.tsx

import type { Metadata } from "next";
import Skill from "@/components/skills/skills";

// --- Metadata 設定 ---
export const metadata: Metadata = {
  title: "技能樹 - 陳柏豪",
  description: "展示陳柏豪的技術能力、程式語言和工具棧。",
};

/**
 * 技能樹頁面
 */
const SkillsPage = () => {
  return (
    <div className="py-10">
      {/* 頁面主標題 */}
      <h1 className="text-4xl font-black text-gray-900 mb-6 text-center sm:text-left">
        我的技能樹
      </h1>

      {/* 介紹段落 */}
      <section className="mb-10 p-6 bg-blue-50 border-l-4 border-blue-500 rounded-lg shadow-md">
        <p className="text-lg text-gray-700 leading-relaxed">
          歡迎來到我的技能展示頁面。這裡清晰地列出了我目前了解、實際使用過的各項技術。
        </p>
      </section>

      {/* 技能樹元件 (SkillsTree.tsx) */}
      <Skill />

      {/* 提示或結語 (可選) */}
      <div className="mt-12 text-center text-gray-500 italic">
        <p>此列表會隨著我的學習與專案經驗持續更新。</p>
      </div>
    </div>
  );
};

export default SkillsPage;