// app/admin/info-cards/page.tsx
'use client';

import React, { useState, useEffect, useCallback } from 'react';
import InfoCardForm from "@/components/admin/InfoCardForm"; 
import InfoCardList from "@/components/admin/InfoCardList"; 

// --- 類型定義 ---
// 這裡使用 InfoCardList 中定義的 InfoCardItem
type SkillInline = { id: number; name: string; };
type InfoCardItem = {
  id: number;
  title: string;
  description: string;
  link: string | null;
  is_active: boolean;
  skills: SkillInline[]; 
};


const InfoCardAdminPage = () => {
    // 狀態管理
  const [infoCards, setInfoCards] = useState<InfoCardItem[]>([]);
  const [isListLoading, setIsListLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [editingCard, setEditingCard] = useState<InfoCardItem | null>(null);
  const [isDeleting, setIsDeleting] = useState<number | null>(null); 

    // API 配置
    const HOST = process.env.NEXT_PUBLIC_HOST || 'localhost';
    const PORT = process.env.NEXT_PUBLIC_PORT || '8000';
    const API_BASE_URL = `${HOST}:${PORT}/api/v1/info-cards`;


  // --- 函數 1: 讀取所有 Info Cards (Read - 實際 Fetch) ---
  const fetchInfoCards = useCallback(async () => {
    setIsListLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE_URL}/`, {
        method: 'GET',
        credentials: 'include', // 確保發送 Cookie
      });
      
      if (response.status === 401 || response.status === 403) {
          throw new Error('未授權，請先登入管理系統。');
      }

      if (!response.ok) {
        throw new Error(`獲取資訊卡列表失敗: ${response.status}`);
      }
      
      const data: InfoCardItem[] = await response.json();
      setInfoCards(data);
    } catch (err: any) {
      setError(err.message || '無法連接 API 獲取資訊卡列表。');
    } finally {
      setIsListLoading(false);
    }
  }, [API_BASE_URL]);

  useEffect(() => {
    fetchInfoCards();
  }, [fetchInfoCards]);

  // --- 函數 2: 刪除 Info Card (Delete - 實際 Fetch) ---
  const handleDelete = async (id: number) => {
    if (!window.confirm(`確定要刪除 ID ${id} 的資訊卡嗎？`)) return;

    setIsDeleting(id);
    setError(null); 

    try {
      const response = await fetch(`${API_BASE_URL}/${id}/`, {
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

      fetchInfoCards();
      alert(`資訊卡 ID ${id} 刪除成功！`);
      
    } catch (err: any) {
      setError(err.message || '刪除操作失敗。');
    } finally {
      setIsDeleting(null);
    }
  };
  
  // --- 函數 3: 處理表單操作成功 ---
  const handleSuccess = () => {
    setIsFormVisible(false);
    setEditingCard(null);
    fetchInfoCards(); 
    alert(editingCard ? "資訊卡更新成功！" : "資訊卡新增成功！");
  };

  const handleEdit = (card: InfoCardItem) => {
    setEditingCard(card);
    setIsFormVisible(true);
  };
  
  if (error) return <div className="text-center text-red-600 py-10">{error}</div>;

  return (
    <div className="py-10 max-w-7xl mx-auto px-4">
      <h1 className="text-4xl font-black text-gray-900 mb-8">資訊卡管理介面</h1>

      {/* 新增/編輯區塊 */}
      <div className="mb-8 flex justify-end">
        <button
          onClick={() => {
            setEditingCard(null); 
            setIsFormVisible(true);
          }}
          className="px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors"
        >
          + 新增資訊卡
        </button>
      </div>
      
      {isFormVisible && (
        <InfoCardForm 
          initialData={editingCard} 
          onSuccess={handleSuccess}
          onCancel={() => setIsFormVisible(false)}
        />
      )}

      {/* 列表展示 (Read) */}
      <InfoCardList
            infoCards={infoCards}
            isListLoading={isListLoading}
            isDeleting={isDeleting}
            handleEdit={handleEdit}
            handleDelete={handleDelete}
        />
    </div>
  );
};

export default InfoCardAdminPage;