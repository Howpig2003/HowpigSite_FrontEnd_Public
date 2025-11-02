// app/page.tsx

export default function Home() {
  return (
    // 容器只負責居中和內邊距，不設定背景色和高度，讓 RootLayout 負責
    <div className="py-12 md:py-20 bg-white min-h-screen">
      
      {/* 內容區：max-w-3xl 限制寬度，mx-auto 居中 */}
      <div className="max-w-3xl mx-auto space-y-8 px-4 sm:px-6 lg:px-8">
        
        {/* 標題區 */}
        <header className="space-y-4">
          <h1 className="text-5xl font-extrabold tracking-tight text-gray-900">
            陳柏豪的個人網站
          </h1>
          <p className="text-xl text-emerald-700 font-medium">
            {/* 使用您之前設定的深綠色作為 Accent Color */}
            技術、成長與分享的空間
          </p>
        </header>

        {/* 網站簡介區 */}
        <section className="prose max-w-none text-lg text-gray-700">
          <p>
            歡迎來到我的個人專案與技能展示網站。這個平台不僅是用來整理我的技術筆記、分享程式開發心得的部落格，也是我作為一名軟體開發者技能樹的即時體現。
          </p>
          <p>
            本網站基於 Next.js(前端)、FastAPI(後端) 與 PostgreSQL(資料庫) 搭建。
          </p>
          <p>
            您可以透過上方的導航欄，探索我的 <strong className="text-gray-900">個人介紹</strong>、查閱詳細的 <strong className="text-gray-900">技能樹</strong>，或者瀏覽最新的 <strong className="text-gray-900">部落格</strong> 文章。
          </p>
        </section>

        {/* 快速行動呼籲 (CTA) */}
        <div className="pt-4">
          <a
            href="/blog" // 點擊進入部落格頁面
            className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-emerald-700 hover:bg-emerald-800 transition-colors duration-200"
          >
            探索我的最新文章 →
          </a>
        </div>
        
      </div>
    </div>
  );
}