// app/admin/articles/page.tsx
'use client';

import React, { useState, useEffect, useCallback } from 'react';
import ArticleForm from "@/components/admin/ArticleForm"; 
import ArticleList from "@/components/admin/ArticleList"; 

// --- 類型定義 ---
type Option = { id: number; name: string; };

type ArticleItem = {
  id: number;
  title: string;
  content: string;
  view_count: number;
  tags: Option[];
  skills: Option[]; 
};


const ArticleAdminPage = () => {
    // 狀態管理
  const [articles, setArticles] = useState<ArticleItem[]>([]);
  const [isListLoading, setIsListLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [editingArticle, setEditingArticle] = useState<ArticleItem | null>(null);
  const [isDeleting, setIsDeleting] = useState<number | null>(null); 

    // API 配置
    const HOST = process.env.NEXT_PUBLIC_HOST || 'localhost';
    const PORT = process.env.NEXT_PUBLIC_PORT || '8000';
    const API_BASE_URL = `${HOST}:${PORT}/api/v1/articles`;


  // --- 函數 1: 讀取所有文章 (Read - 實際 Fetch) ---
  const fetchArticles = useCallback(async () => {
    setIsListLoading(true);
    setError(null);
    try {
      const response = await fetch(API_BASE_URL, {
        method: 'GET',
        credentials: 'include', // 確保發送 Cookie
      });
      
      if (response.status === 401 || response.status === 403) {
          throw new Error('未授權，請先登入管理系統。');
      }

      if (!response.ok) {
        throw new Error(`獲取文章列表失敗: ${response.status}`);
      }
      
      const data: ArticleItem[] = await response.json();
      setArticles(data);
    } catch (err: any) {
      setError(err.message || '無法連接 API 獲取文章列表。');
    } finally {
      setIsListLoading(false);
    }
  }, [API_BASE_URL]);

  useEffect(() => {
    fetchArticles();
  }, [fetchArticles]);

  // --- 函數 2: 刪除文章 (Delete - 實際 Fetch) ---
  const handleDelete = async (id: number) => {
    if (!window.confirm(`確定要刪除 ID ${id} 的文章嗎？`)) return;

    setIsDeleting(id);
    setError(null); 

    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'DELETE',
        credentials: 'include', 
      });

      if (response.status === 401 || response.status === 403) {
          throw new Error('刪除失敗：權限不足或登入過期。');
      }
      
      if (response.status !== 204) { // 期望後端返回 204 No Content
        const errorData = await response.json().catch(() => ({ detail: `刪除失敗: 狀態碼 ${response.status}` }));
        throw new Error(errorData.detail || `刪除失敗: ${response.status}`);
      }

      fetchArticles();
      alert(`文章 ID ${id} 刪除成功！`);
      
    } catch (err: any) {
      setError(err.message || '刪除操作失敗。');
    } finally {
      setIsDeleting(null);
    }
  };
  
  // --- 函數 3: 處理表單操作成功 ---
  const handleSuccess = () => {
    setIsFormVisible(false);
    setEditingArticle(null);
    fetchArticles(); 
    alert(editingArticle ? "文章更新成功！" : "文章發布成功！");
  };

  const handleEdit = (article: ArticleItem) => {
    setEditingArticle(article);
    setIsFormVisible(true);
  };
  
  if (error) return <div className="text-center text-red-600 py-10">{error}</div>;

  return (
    <div className="py-10 max-w-7xl mx-auto px-4">
      <h1 className="text-4xl font-black text-gray-900 mb-8">文章管理</h1>

      {/* 新增/編輯區塊 */}
      <div className="mb-8 flex justify-end">
        <button
          onClick={() => {
            setEditingArticle(null); 
            setIsFormVisible(true);
          }}
          className="px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors"
        >
          + 新增文章/作品集
        </button>
        
      </div>
      
      {isFormVisible && (
        <ArticleForm 
          initialData={editingArticle} 
          onSuccess={handleSuccess}
          onCancel={() => setIsFormVisible(false)}
        />
      )}

      {/* 列表展示 (Read) */}
      <ArticleList
            articles={articles}
            isListLoading={isListLoading}
            isDeleting={isDeleting}
            handleEdit={handleEdit}
            handleDelete={handleDelete}
        />
    </div>
  );
};

export default ArticleAdminPage;