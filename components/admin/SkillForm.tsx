// components/admin/SkillForm.tsx

'use client';

import React, { useState, useEffect } from 'react';

// --- 根據需求擴展後的類型定義 ---
type SkillItem = {
  id: number;
  name: string;
  description: string | null;
  category_name: string | null; // 新增欄位
};

// 創建/更新時發送的 Payload
type SkillPayload = {
  name: string;
  description: string | null;
  category_name: string | null; // 新增欄位
};

type SkillFormProps = {
  initialData?: SkillItem | null; 
  onSuccess: () => void; 
  onCancel: () => void; 
};

// --- 環境變數配置 (最佳實踐) ---
const HOST = process.env.NEXT_PUBLIC_HOST || 'localhost';
const PORT = process.env.NEXT_PUBLIC_PORT || '8000';
const API_BASE_URL = `${HOST}:${PORT}/api/v1/skills`;


const SkillForm: React.FC<SkillFormProps> = ({ initialData, onSuccess, onCancel }) => {
  const isEditMode = !!initialData;
  const [formData, setFormData] = useState<SkillPayload>({
    name: initialData?.name || '',
    description: initialData?.description ?? null, 
    category_name: initialData?.category_name ?? null, // 初始化 category_name
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 確保編輯模式下數據同步
  useEffect(() => {
    if (isEditMode && initialData) {
      setFormData({
        name: initialData.name,
        description: initialData.description ?? null,
        category_name: initialData.category_name ?? null,
      });
    }
  }, [isEditMode, initialData]);


  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    const url = isEditMode ? `${API_BASE_URL}/${initialData!.id}` : `${API_BASE_URL}/`;
    const method = isEditMode ? 'PUT' : 'POST'; 
    
    // 安全與優化: 準備 Payload
    const payload: SkillPayload = {
        name: formData.name,
        // 將空字串明確轉換為 null
        description: formData.description === '' || formData.description === null 
          ? null : formData.description,
        category_name: formData.category_name === '' || formData.category_name === null
          ? null : formData.category_name, // 處理 category_name
    };

    try {
      const response = await fetch(url, {
        method: method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload),
        credentials: 'include', 
      });

      // 嚴謹錯誤檢查
      if (response.status === 401 || response.status === 403) {
          throw new Error('操作失敗：請檢查登入狀態或權限不足（Session 過期）。');
      }

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ detail: '無法解析錯誤訊息。' }));
        const errorMessage = errorData.detail 
          ? (Array.isArray(errorData.detail) ? errorData.detail[0].msg : errorData.detail) 
          : `操作失敗，狀態碼: ${response.status}`;
        throw new Error(errorMessage);
      }

      onSuccess(); 
    } catch (err: any) {
      setError(err.message || '發生網路錯誤或 API 連接錯誤');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-4 border-b">
      <h3 className="text-xl font-bold mb-4">{isEditMode ? '編輯技能' : '新增技能'}</h3>
      {error && <div className="bg-red-100 text-red-700 p-2 rounded mb-4">{error}</div>}
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* 名稱 Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700">名稱 <span className="text-red-500">*</span></label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required 
            className="w-full border-gray-300 rounded-md shadow-sm p-2 text-gray-900" 
          />
        </div>
        
        {/* 類別名稱 Category Name (新欄位) */}
        <div>
          <label className="block text-sm font-medium text-gray-700">分類名稱 (Category Name, 選填)</label>
          <input
            type="text"
            name="category_name"
            value={formData.category_name || ''} 
            onChange={handleChange}
            className="w-full border-gray-300 rounded-md shadow-sm p-2 text-gray-900" 
            placeholder="例如: 前端核心, 後端框架, DevOps"
          />
        </div>
        
        {/* 描述 Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700">描述 (可選)</label>
          <textarea
            name="description"
            value={formData.description || ''} 
            onChange={handleChange}
            rows={3}
            className="w-full border-gray-300 rounded-md shadow-sm p-2 text-gray-900" 
          />
        </div>

        {/* 操作按鈕 */}
        <div className="flex justify-end space-x-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
          >
            取消
          </button>
          <button
            type="submit"
            disabled={isLoading}
            className={`px-4 py-2 text-white rounded-md transition-colors 
              ${isLoading ? 'bg-indigo-300' : 'bg-indigo-600 hover:bg-indigo-700'}`}
          >
            {isLoading ? '處理中...' : isEditMode ? '儲存變更' : '新增技能'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default SkillForm;