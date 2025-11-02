// components/admin/ArticleList.tsx

import React from 'react';

// --- 類型定義 (保持不變) ---
type Option = { id: number; name: string; };

type ArticleItem = {
 id: number;
 title: string;
 view_count: number;
 tags: Option[];
 skills: Option[];
};

type ArticleListProps = {
  articles: ArticleItem[];
  isListLoading: boolean;
  isDeleting: number | null;
  handleEdit: (article: ArticleItem) => void;
  handleDelete: (id: number) => void;
};


const ArticleList: React.FC<ArticleListProps> = ({ 
  articles, 
  isListLoading, 
  isDeleting, 
  handleEdit, 
  handleDelete 
}) => {

  if (isListLoading) {
    return (
      <div className="text-center py-10 text-xl font-semibold text-gray-500">
        文章列表加載中...
      </div>
    );
  }
  
    // 💥 標頭定義 (用於 RWD Grid)
    const columns = [
        { key: 'title', name: '標題', desktopClasses: 'col-span-4' },
        { key: 'tags', name: '標籤', desktopClasses: 'col-span-2 hidden md:block' },
        { key: 'skills', name: '技能', desktopClasses: 'col-span-2 hidden lg:block' },
        { key: 'view_count', name: '觀看數', desktopClasses: 'col-span-1 hidden sm:block text-center' },
        { key: 'actions', name: '操作', desktopClasses: 'col-span-2 text-right' },
    ];

  return (
   <div className="bg-white shadow-lg rounded-xl overflow-hidden mt-8">
    
    {articles.length > 0 ? (
            <div className="divide-y divide-gray-200">
                {/* 1. 表頭 (僅在電腦/平板上顯示 Grid) */}
                <div className="hidden sm:grid sm:grid-cols-11 text-xs font-medium text-gray-500 uppercase bg-gray-50 p-4">
                    {columns.map(col => (
                        <div key={col.key} className={`${col.desktopClasses} px-2`}>
                            {col.name}
                        </div>
                    ))}
                </div>

                {/* 2. 數據行 (RWD 核心) */}
                {articles.map((article) => (
                    <div 
                        key={article.id} 
                        className="p-4 border-b border-gray-100 last:border-b-0 hover:bg-gray-50 
                                   grid grid-cols-1 sm:grid-cols-11 sm:gap-2 items-start"
                    >
                        
                        {/* 標題 (Title) & ID (手機主要顯示) */}
                        <div className="sm:col-span-4 mb-2 sm:mb-0">
                            <span className="text-sm font-bold text-gray-900 block truncate">{article.title}</span>
                            <span className="text-xs text-gray-500 sm:hidden">ID: {article.id} | Views: {article.view_count}</span>
                        </div>

                        {/* 標籤 (Tags) */}
                        <div className="sm:col-span-2 hidden md:block px-2">
                            <div className="flex flex-wrap gap-1">
                                {article.tags.map(t => (
                                    <span key={t.id} className="text-xs font-medium bg-red-100 text-red-800 px-2 py-0.5 rounded-full whitespace-nowrap">{t.name}</span>
                                ))}
                            </div>
                        </div>

                        {/* 技能 (Skills) */}
                        <div className="sm:col-span-2 hidden lg:block px-2">
                            <div className="flex flex-wrap gap-1">
                                {article.skills.map(s => (
                                    <span key={s.id} className="text-xs font-medium bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded-full whitespace-nowrap">{s.name}</span>
                                ))}
                            </div>
                        </div>

                        {/* 觀看數 (View Count) */}
                        <div className="sm:col-span-1 hidden sm:block text-center text-sm text-gray-600 px-2">
                            {article.view_count}
                        </div>

                        {/* 操作 (Actions) - 總是顯示 */}
                        <div className="sm:col-span-2 flex justify-end sm:justify-center space-x-2 pt-2 sm:pt-0">
                            <button onClick={() => handleEdit(article)} className="text-indigo-600 hover:text-indigo-900 text-sm" disabled={!!isDeleting}>
                                編輯
                            </button>
                            <button 
                                onClick={() => handleDelete(article.id)} 
                                className="text-red-600 hover:text-red-900 text-sm disabled:opacity-50"
                                disabled={isDeleting === article.id} 
                            >
                                {isDeleting === article.id ? '刪除中' : '刪除'}
                            </button>
                        </div>

                    </div>
                ))}
            </div>
    ) : (
     <p className="text-center py-8 text-gray-500">目前沒有文章數據。</p>
    )}
   </div>
  );
};

export default ArticleList;