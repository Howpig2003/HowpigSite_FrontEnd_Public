// app/blog/[slug]/page.tsx

'use client'; // 💥 關鍵修正：將頁面設為 Client Component

import ArticleDetail from '@/components/articles/ArticleDetail';
import React from 'react';
import { notFound, useParams } from 'next/navigation'; // 從 next/navigation 引入 useParams
import type { Metadata } from 'next';

// ⚠️ 注意：Client Component 不能定義 generateMetadata，我們將其移除，
// 或者如果您堅持使用 generateMetadata，您需要將其放在一個同級的 layout.tsx 或 parent page.tsx 中。

const ArticlePage = () => {
    // 1. 使用 useParams 讀取路由參數 (Client Side)
    const params = useParams();
    const articleSlug = params.slug; 

    if (!articleSlug || typeof articleSlug !== 'string') {
        // 在 Client Component 中，我們通常使用 notFound() 或導航到 404
        // 但這裡我們使用簡單的訊息提示（因為 notFound() 在 CC 中使用較複雜）
        return <div className="text-center py-20 text-3xl font-bold text-red-600">錯誤：無效的文章 slug。</div>;
    }
    
    return (
        <div className="bg-white min-h-screen">
            {/* 傳遞 slug 字符串 */}
            <ArticleDetail articleSlug={articleSlug} />
        </div>
    );
};

export default ArticlePage;

// ⚠️ 如果您需要 SEO (Metadata)，請將 generateMetadata 移至同級的 layout.tsx 中。
// 這裡暫時只保留了 page component 的功能。