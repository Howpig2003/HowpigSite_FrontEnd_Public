// app/not-found.tsx

import Link from 'next/link';
import { notFound } from 'next/navigation'; // 導入 notFound 函數 (App Router 專用)

export default function NotFound() {
  // 由於此檔案名就是 not-found.tsx，當 Next.js 導向此頁面時，
  // 意味著已經觸發了 404 狀態，無需再次呼叫 notFound()，但保留習慣性導入。
  
  return (
    // 使用 Flexbox 將錯誤信息垂直居中，並確保內容清晰
    <div className="flex flex-col items-center justify-center py-24 md:py-32">
      
      {/* 錯誤代碼與標題：黑色加粗 */}
      <h1 className="text-9xl font-extrabold text-gray-900 tracking-widest">
        404
      </h1>
      
      {/* <div className="bg-emerald-700 px-2 text-sm rounded rotate-12 absolute text-white">
        頁面未找到 (Page Not Found)
      </div> */}
      
      {/* 說明文字：較淡的黑色 */}
      <p className="mt-5 text-xl text-gray-700 text-center max-w-1/2">
        抱歉！您正在尋找的頁面似乎已遺失或移動了位置。
      </p>

      {/* 返回首頁按鈕：使用您網站的主題色 (深綠色) */}
      <div className="mt-8">
        <Link 
          href="/"
          className="inline-block px-6 py-3 text-base font-medium rounded-md shadow-lg text-white bg-emerald-700 hover:bg-emerald-800 transition-colors duration-300"
        >
          返回首頁
        </Link>
      </div>
    </div>
  );
}