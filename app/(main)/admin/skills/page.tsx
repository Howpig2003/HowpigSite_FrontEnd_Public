// app/admin/skills/page.tsx

'use client';

import React, { useState, useEffect, useCallback } from 'react';
import SkillForm from "@/components/admin/SkillForm"; 
import SkillList from "@/components/admin/SkillList"; // 引入新的列表元件

// --- 修正後的類型定義 ---
type SkillItem = {
  id: number;
  name: string;
  description: string | null; // 修正: 允許 null
};

// --- 使用環境變數動態生成 API Base URL ---
const HOST = process.env.NEXT_PUBLIC_HOST || 'localhost';
const PORT = process.env.NEXT_PUBLIC_PORT || '8000';
const API_BASE_URL = `${HOST}:${PORT}/api/v1/skills`;


const SkillAdminPage = () => {
  const [skills, setSkills] = useState<SkillItem[]>([]);
  const [isListLoading, setIsListLoading] = useState(true); // 優化: 專門用於列表加載
  const [error, setError] = useState<string | null>(null);
  
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [editingSkill, setEditingSkill] = useState<SkillItem | null>(null);
  const [isDeleting, setIsDeleting] = useState<number | null>(null); // 追蹤正在刪除的 ID

  // --- 函數 1: 讀取所有技能 (Read - 實際 Fetch) ---
  const fetchSkills = useCallback(async () => {
    setIsListLoading(true);
    setError(null);
    try {
      const response = await fetch(API_BASE_URL, {
        method: 'GET',
        credentials: 'include', 
      });
      
      if (response.status === 401 || response.status === 403) {
          throw new Error('未授權，請先登入管理系統。');
      }

      if (!response.ok) {
        throw new Error(`獲取技能列表失敗: ${response.status}`);
      }
      
      // 類型斷言，確保數據結構正確
      const data: SkillItem[] = await response.json(); 
      setSkills(data);
    } catch (err: any) {
      setError(err.message || '無法連接 API 獲取技能列表。');
    } finally {
      setIsListLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSkills();
  }, [fetchSkills]);

  // --- 函數 2: 刪除技能 (Delete - 實際 Fetch) ---
  const handleDelete = async (id: number) => {
    if (!window.confirm(`確定要刪除 ID ${id} 的技能嗎？`)) return;

    setIsDeleting(id);
    setError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'DELETE',
        credentials: 'include', 
      });

      if (response.status === 401 || response.status === 403) {
          throw new Error('刪除失敗，請檢查登入狀態或權限不足。');
      }

      if (response.status !== 204) { // 期望後端返回 204 No Content
        const errorData = await response.json().catch(() => ({ detail: `刪除失敗: 狀態碼 ${response.status}` }));
        throw new Error(errorData.detail || `刪除失敗: ${response.status}`);
      }

      // 刪除成功後，刷新列表
      fetchSkills();
      alert(`技能 ID ${id} 刪除成功！`);
      
    } catch (err: any) {
      setError(err.message || '刪除操作失敗。');
    } finally {
      setIsDeleting(null);
    }
  };
  
  // --- 函數 3: 處理表單操作成功 ---
  const handleSuccess = () => {
    setIsFormVisible(false);
    setEditingSkill(null);
    fetchSkills(); 
    alert("數據操作成功，列表已更新！");
  };

  const handleEdit = (skill: SkillItem) => {
    setEditingSkill(skill);
    setIsFormVisible(true);
  };
  
  if (error) return <div className="text-center text-red-600 py-10">{error}</div>;

  return (
    <div className="py-10 max-w-6xl mx-auto px-4">
      <h1 className="text-4xl font-black text-gray-900 mb-8">技能管理介面</h1>
      <p className="mb-6 p-3 bg-blue-100 border-l-4 border-blue-500 text-blue-800">
        狀態： 數據來自真實 API 請求。所有操作 (新增/編輯/刪除) 都將發送到後端。請確保您已登入並擁有權限。
      </p>

      {/* 新增/編輯按鈕區塊 */}
      <div className="mb-8 flex justify-end">
        <button
          onClick={() => {
            setEditingSkill(null); 
            setIsFormVisible(true);
          }}
          className="px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors"
        >
          + 新增技能
        </button>
      </div>
      
      {/* 表單區塊 (Form) */}
      {isFormVisible && (
        <div className="mb-8">
            <SkillForm 
              initialData={editingSkill} 
              onSuccess={handleSuccess}
              onCancel={() => setIsFormVisible(false)}
            />
        </div>
      )}

      {/* 列表區塊 (List) */}
      <SkillList
        skills={skills}
        isListLoading={isListLoading}
        isDeleting={isDeleting}
        handleEdit={handleEdit}
        handleDelete={handleDelete}
      />
    </div>
  );
};

export default SkillAdminPage;