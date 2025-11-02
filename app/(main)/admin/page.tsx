// app/admin/page.tsx
// 此頁面將會套用 app/admin/layout.tsx 中定義的 DashboardHeader

import React from 'react';

/**
 * Admin Dashboard 總覽頁面
 */
const AdminDashboardPage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-4xl font-black text-gray-900 mb-6">管理系統總覽</h1>
      
      <div className="p-6 bg-white shadow-lg rounded-xl border border-gray-200">
        <p className="text-lg text-gray-700 mb-4">
          歡迎回到個人網站管理後台。請使用上方導航欄管理您的內容：
        </p>
        
        <ul className="list-disc list-inside space-y-2 text-gray-600">
          <li>管理文章和作品集的資訊卡 (Info Cards)。</li>
          <li>維護技術棧列表 (Skills) 和文章分類標籤 (Tags)。</li>
          <li>發布、編輯和刪除文章內容。</li>
        </ul>

        {/* <div className="mt-6 p-4 bg-yellow-50 border-l-4 border-yellow-400 text-yellow-800">
          **提醒：** 您的管理介面目前已具備完整的 CRUD 前端結構，下一步請務必在 FastAPI 後端實作 **登入 (Login)** 功能，以啟用安全性的 Cookie 驗證。
        </div> */}
      </div>
    </div>
  );
};

export default AdminDashboardPage;