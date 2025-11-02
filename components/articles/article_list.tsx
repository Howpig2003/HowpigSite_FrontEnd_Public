// components/ArticleList.tsx

'use client'; 

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';

// --- 類型定義 ---
type Option = { id: number; name: string; };

type ArticleItem = {
  id: number;
  title: string;
  content: string; 
  // 依照後端 Article 模型，回應中會包含 tags 和 skills 列表
  tags: Option[];
  skills: Option[];
};

// --- API 配置 ---
const HOST = process.env.NEXT_PUBLIC_HOST || 'localhost';
const PORT = process.env.NEXT_PUBLIC_PORT || '8000';
// 修正: API_BASE_URL 僅包含 host:port/path，不含協議
const API_BASE_URL = `${HOST}:${PORT}/api/v1/articles/`; 

/**
 * 輔助函數：生成文章摘要
 */
const getSummary = (text: string, maxLength: number = 75): string => {
  // 移除潛在的 HTML 標籤
  const plainText = text.replace(/<[^>]+>/g, ''); 
  if (plainText.length <= maxLength) return plainText;
  return plainText.substring(0, maxLength) + '...';
};


const ArticleList: React.FC = () => {
    const [articles, setArticles] = useState<ArticleItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchArticles = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await fetch(`${API_BASE_URL}`, { method: 'GET' });

            if (!response.ok) {
                throw new Error(`無法獲取文章列表: ${response.status}`);
            }
            
            const data: ArticleItem[] = await response.json(); 
            setArticles(data);
            
        } catch (err: any) {
            setError(err.message || '無法連接 API 獲取文章數據。');
            console.error('Fetch articles error:', err);
        } finally {
            setIsLoading(false);
        }
    }, [API_BASE_URL]);

    useEffect(() => {
        fetchArticles();
    }, [fetchArticles]);


    // --- 渲染狀態處理 (不變) ---

    if (isLoading) {
        return (
            <div className="text-center py-10 text-xl font-semibold text-emerald-600">
                文章列表加載中...
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-center py-10 text-red-600">
                載入錯誤：{error}
                <p className="mt-2 text-sm text-red-500">請檢查後端 API 服務是否正常運行。</p>
            </div>
        );
    }
    
    if (articles.length === 0) {
        return (
            <div className="text-center py-8 text-gray-500 italic">
                目前沒有任何文章公開。
            </div>
        );
    }
    
    return (
      <section className="mt-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <Link
              key={article.id}
              href={`/blog/${article.id}`}
              className="group block bg-white border border-gray-100 rounded-xl shadow-lg overflow-hidden transition duration-300 hover:shadow-2xl hover:border-emerald-300"
            >
              <div className="p-6 flex flex-col h-full">
                
                {/* 文章標題 */}
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-emerald-600 transition duration-150">
                  {article.title}
                </h3>
                
                {/* 文章摘要 */}
                <p className="break-words text-sm text-gray-600 leading-relaxed flex-grow mb-4">
                  {getSummary(article.content)}
                </p>
                
                {/* 新增: 相關 Tags 和 Skills 徽章區塊 */}
                <div className="flex flex-wrap gap-2 mt-auto pt-2 border-t border-gray-100">
                    {/* Tags (標籤) - 紅色系 */}
                    {article.tags.map(t => (
                        <span key={t.id} className="text-xs font-medium bg-red-100 text-red-700 px-2 py-0.5 rounded-full">
                            {t.name}
                        </span>
                    ))}
                    {/* Skills (技能) - 藍色系 */}
                    {article.skills.map(s => (
                        <span key={s.id} className="text-xs font-medium bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
                            {s.name}
                        </span>
                    ))}
                </div>
                
                {/* 閱讀連結提示 */}
                <div className="mt-4 text-emerald-500 font-semibold flex items-center">
                  閱讀全文
                  <span className="ml-1 transition-transform duration-300 group-hover:translate-x-1">→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    );
};

export default ArticleList;