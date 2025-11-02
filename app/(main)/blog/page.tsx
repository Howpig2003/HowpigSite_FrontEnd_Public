// app/blog/page.tsx

import type { Metadata } from 'next';
import ArticleList from '@/components/articles/article_list'; // 確保路徑正確
import React from 'react';

// --- Metadata 設定 ---
export const metadata: Metadata = {
  title: '部落格與專案文章 - 陳柏豪',
  description: '瀏覽陳柏豪撰寫的技術文章、專案分析和開發心得。',
};

/**
 * 部落格文章列表頁面
 * 此頁面對應路由: /blog
 */
const BlogListPage = () => {
  return (
    <div className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* 頁面主標題 */}
      <h1 className="text-4xl font-black text-gray-900 mb-6 border-b-2 pb-2 border-emerald-500">
        所有文章
      </h1>

      {/* ArticleList 元件會從 API 獲取並顯示所有文章卡片 */}
      <ArticleList />

      {/* 提示或結語 (可選) */}
      <div className="mt-12 text-center text-gray-500 italic">
        <p>持續學習，持續分享。感謝您的閱讀！</p>
      </div>
    </div>
  );
};

export default BlogListPage;