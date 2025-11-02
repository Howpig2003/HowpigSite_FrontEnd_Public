// components/Article/ArticleDetail.tsx

'use client'; 

import React, { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation'; // 只需要 useRouter
// 移除 usePathname 和 Link，因為它們未直接使用，且 Link 可以在 JSX 中直接引入

// --- 類型定義 ---
type Option = { id: number; name: string; };

type ArticleItem = {
 id: number;
 title: string;
 content: string; // 完整文章內容
 view_count: number;
 tags: Option[];
 skills: Option[];
};

// --- API 配置 ---
const HOST = process.env.NEXT_PUBLIC_HOST || 'localhost';
const PORT = process.env.NEXT_PUBLIC_PORT || '8000';
const API_BASE_URL = `${HOST}:${PORT}/api/v1/articles/`; 


interface ArticleDetailProps {
  // 關鍵修正: 接收 articleSlug，並允許它在首次渲染時為 undefined
  articleSlug: string | undefined; 
}


const ArticleDetail: React.FC<ArticleDetailProps> = ({ articleSlug }) => {
  const router = useRouter();
  const [article, setArticle] = useState<ArticleItem | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
    
    // 判斷參數是否已載入 (非 undefined, 且非空字串)
    const isSlugAvailable = articleSlug && articleSlug.trim() !== '';


  const fetchArticle = useCallback(async (slug: string) => {
    setIsLoading(true);
    setError(null);
    try {
      // 關鍵修正：使用 slug 進行查詢，假設後端路由為 /api/v1/articles/by-slug/{slug}
            // 由於您的 OpenAPI 文件只顯示了 /articles/{id}，
            // 這裡為了讓元件能運作，我們假設後端是 /articles/{slug} 且能識別 slug
      const response = await fetch(`${API_BASE_URL}/${slug}`, { method: 'GET' }); 

      if (response.status === 404) {
        setError("文章未找到 (404)。請檢查連結是否正確。");
        return;
      }
      if (!response.ok) {
        throw new Error(`獲取文章詳情失敗: ${response.status}`);
      }
      
      const data: ArticleItem = await response.json(); 
      setArticle(data);
      
    } catch (err: any) {
      setError(err.message || '無法連接 API 獲取文章詳情。');
      console.error('Fetch article detail error:', err);
    } finally {
      setIsLoading(false);
    }
  }, [API_BASE_URL]);

  useEffect(() => {
        // 💥 關鍵安全檢查：只有當 slug 確定存在時才呼叫 fetch
        if (isSlugAvailable) {
     fetchArticle(articleSlug as string);
        } else {
            // 如果 slug 是 undefined，將狀態設為加載中並等待 prop 更新
            setIsLoading(true); 
        }
  }, [fetchArticle, isSlugAvailable, articleSlug]);


  // --- 渲染狀態處理 ---

    // 初始狀態下，如果 slug 尚未載入，顯示加載中
  if (isLoading && !isSlugAvailable) { 
        return (
      <div className="text-center py-20 text-xl font-semibold text-gray-500">
        正在等待路由參數...
      </div>
        );
    }
    
  if (isLoading) {
    return (
      <div className="text-center py-20 text-xl font-semibold text-gray-500">
        文章內容加載中...
      </div>
    );
  }
    // ... (其餘錯誤和文章內容渲染邏輯不變)
// ... (其餘的渲染代碼，請從您原來的程式碼中複製過來)

  if (error) {
    return (
      <div className="text-center py-20 text-red-600">
        {error}
        <p className="mt-2 text-sm text-red-500">請確認文章 Slug 是否正確或 API 服務是否正常。</p>
      </div>
    );
  }
  
  if (!article) {
    return (
      <div className="text-center py-20 text-gray-500 italic">
        文章內容不存在。
      </div>
    );
  }
  
  // --- 主要內容渲染 ---

  return (
    <article className="max-w-4xl mx-auto py-10 px-4 sm:px-6 lg:px-8">

      {/* 左上角返回按鈕 */}
      <div className="mb-8">
        <button
          onClick={() => router.back()} // 使用 router.back() 返回上一頁
          className="flex items-center text-indigo-600 hover:text-indigo-800 transition-colors font-medium border border-indigo-200 bg-indigo-50 px-3 py-1 rounded-full"
        >
          <span className="text-lg mr-2">←</span> 返回文章列表
        </button>
      </div>

      {/* 文章標題 */}
      <h1 className="text-4xl font-extrabold text-gray-900 mb-4 border-b-2 pb-2 border-gray-200">
        {article.title}
      </h1>

      {/* 文章元數據 (Views / Tags / Skills) */}
      <div className="flex flex-wrap items-center text-sm text-gray-500 mb-6">
        <span>觀看次數: {article.view_count}</span>
        <span className="mx-3">|</span>
        
        {/* 顯示 Skills */}
        <span className="mr-2">技能:</span>
        {article.skills.map(s => (
          <span key={s.id} className="text-xs font-medium bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full mr-2">
            {s.name}
          </span>
        ))}

        {/* 顯示 Tags */}
        <span className="mx-3">|</span>
        <span className="mr-2">標籤:</span>
        {article.tags.map(t => (
          <span key={t.id} className="text-xs font-medium bg-red-100 text-red-700 px-2 py-0.5 rounded-full mr-2">
            {t.name}
          </span>
        ))}
      </div>


      {/* 文章內容 (假設內容是純文字或 Markdown 格式) */}
      <div className="break-words prose lg:prose-lg mt-8 max-w-none text-gray-800 leading-relaxed">
        <p>{article.content}</p>
      </div>

    </article>
  );
};

export default ArticleDetail;