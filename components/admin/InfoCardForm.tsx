// components/admin/InfoCardForm.tsx

'use client';

import React, { useState, useEffect, useCallback } from 'react';

// --- 類型定義 (基於 InfoCard schemas.py) ---

// 技能選項 (用於下拉選單)
type SkillOption = {
    id: number;
    name: string;
};

// InfoCard 物件 (用於 initialData，包含關聯技能的簡化列表)
type InfoCardItem = {
  id: number;
  title: string;
  description: string;
  link: string | null;
  is_active: boolean;
  skills: SkillOption[]; 
};

// 創建/更新時發送的 Payload (對應 InfoCardCreate/InfoCardUpdate)
type InfoCardPayload = {
  title: string;
  description: string;
  link: string | null;
  is_active: boolean;
  skill_ids: number[]; // 關聯的技能 ID 列表
};

type InfoCardFormProps = {
  initialData?: InfoCardItem | null; 
  onSuccess: () => void; 
  onCancel: () => void; 
};

// --- API 配置 ---
const HOST = process.env.NEXT_PUBLIC_HOST || 'localhost';
const PORT = process.env.NEXT_PUBLIC_PORT || '8000';
const API_BASE_URL = `${HOST}:${PORT}/api/v1/info-cards`;
const SKILLS_API_URL = `${HOST}:${PORT}/api/v1/skills/`;


const InfoCardForm: React.FC<InfoCardFormProps> = ({ initialData, onSuccess, onCancel }) => {
  const isEditMode = !!initialData;
  const [allSkills, setAllSkills] = useState<SkillOption[]>([]); // 所有可用技能
  const [isLoadingSkills, setIsLoadingSkills] = useState(true);
  const [formError, setFormError] = useState<string | null>(null);
  
  const [formData, setFormData] = useState<InfoCardPayload>({
    title: initialData?.title || '',
    description: initialData?.description || '',
    link: initialData?.link ?? null,
    is_active: initialData?.is_active ?? true,
    // 從 initialData 的 skills 列表中提取 ID
    skill_ids: initialData?.skills.map(s => s.id) || [], 
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 1. 獲取所有技能列表 (用於下拉選單)
  const fetchSkills = useCallback(async () => {
        try {
            // 由於 Skills 是公開內容，這裡不需要 credentials: 'include'，除非該 API 需認證
            const response = await fetch(`${SKILLS_API_URL}`); 
            if (!response.ok) throw new Error("無法載入技能列表。");
            const data: SkillOption[] = await response.json();
            setAllSkills(data);
        } catch (err: any) {
            setFormError(err.message || "載入技能選項時發生錯誤。");
        } finally {
            setIsLoadingSkills(false);
        }
    }, [SKILLS_API_URL]);

  useEffect(() => {
        fetchSkills();
    if (isEditMode && initialData) {
      setFormData({
        title: initialData.title,
        description: initialData.description,
        link: initialData.link ?? null,
        is_active: initialData.is_active,
        skill_ids: initialData.skills.map(s => s.id),
      });
    }
  }, [isEditMode, initialData, fetchSkills]);


  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    
    setFormData(prev => ({ 
      ...prev, 
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };
    
  // 處理多選技能的變動
  const handleSkillChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    // 將選中的 option value (字串) 轉換為數字 ID
    const selectedOptions = Array.from(e.target.selectedOptions, option => parseInt(option.value, 10));
    setFormData(prev => ({ ...prev, skill_ids: selectedOptions }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormError(null);

    const url = isEditMode ? `${API_BASE_URL}/${initialData!.id}` : `${API_BASE_URL}/`;
    const method = isEditMode ? 'PUT' : 'POST'; 
    
    // 優化 Payload: 將空字串轉換為 null (特別是 link 欄位)
    const payload: InfoCardPayload = {
        title: formData.title,
        description: formData.description,
        is_active: formData.is_active,
        skill_ids: formData.skill_ids,
        // link 和 description 可能為 null/空字串
        link: formData.link === '' ? null : formData.link, 
    }; 
    
    // 💡 忽略 user_ids: 依照專業提示，管理員 ID 應由後端從 JWT 中取得，不需由前端傳入

    try {
      const response = await fetch(url, {
        method: method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload),
        credentials: 'include', // 傳送 Cookie 進行認證
      });

      if (response.status === 401 || response.status === 403) {
          throw new Error('操作失敗，請檢查登入狀態或權限不足。');
      }

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ detail: `操作失敗: 狀態碼 ${response.status}` }));
        throw new Error(errorData.detail || `操作失敗: ${response.status}`);
      }

      onSuccess(); 
    } catch (err: any) {
      setFormError(err.message || '發生網路錯誤或 API 連接錯誤');
    } finally {
      setIsSubmitting(false);
    }
  };
    
  if (isLoadingSkills) return <div className="p-4 text-center text-gray-500">正在載入技能選項...</div>;

  return (
    <div className="p-6 border border-indigo-200 bg-indigo-50 rounded-lg mb-8">
      <h3 className="text-2xl font-bold mb-6 text-indigo-700">{isEditMode ? '編輯資訊卡' : '新增資訊卡'}</h3>
      {formError && <div className="bg-red-100 text-red-700 p-3 rounded mb-4 border border-red-300">{formError}</div>}
      
      <form onSubmit={handleSubmit} className="space-y-4">
        
        {/* 標題 Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700">標題 <span className="text-red-500">*</span></label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            className="w-full border-gray-300 rounded-md shadow-sm p-2 text-gray-900" 
          />
        </div>
        
        {/* 描述 Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700">詳細描述/內容 <span className="text-red-500">*</span></label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            rows={4}
            className="w-full border-gray-300 rounded-md shadow-sm p-2 text-gray-900" 
          />
        </div>

        {/* 連結 Link (可選) */}
        <div>
          <label className="block text-sm font-medium text-gray-700">外部連結 (GitHub, Demo URL)</label>
          <input
            type="url"
            name="link"
            value={formData.link || ''}
            onChange={handleChange}
            className="w-full border-gray-300 rounded-md shadow-sm p-2 text-gray-900" 
            placeholder="例如: https://github.com/..."
          />
        </div>

        {/* 技能關聯 (多選) */}
        <div>
          <label className="block text-sm font-medium text-gray-700">關聯技能 (可多選)</label>
          <select
            name="skill_ids"
            multiple // 啟用多選
            value={formData.skill_ids.map(String)} // value 必須是 string 陣列
            onChange={handleSkillChange}
            className="w-full border-gray-300 rounded-md shadow-sm p-2 text-gray-900 h-32" 
          >
            {allSkills.map(skill => (
              <option key={skill.id} value={skill.id}>
                {skill.name}
              </option>
            ))}
          </select>
          <p className="mt-1 text-xs text-gray-500">按住 Ctrl/Cmd 可選擇多個技能。</p>
        </div>


        {/* 是否公開 Is Active */}
        <div className="flex items-center">
          <input
            type="checkbox"
            name="is_active"
            checked={formData.is_active}
            onChange={handleChange}
            className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500" 
          />
          <label className="ml-2 block text-sm font-medium text-gray-700">
            公開顯示 (勾選則在個人網站前台顯示)
          </label>
        </div>

        {/* 操作按鈕 */}
        <div className="flex justify-end space-x-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-100 transition-colors"
          >
            取消
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className={`px-4 py-2 text-white rounded-md transition-colors 
              ${isSubmitting ? 'bg-indigo-300' : 'bg-indigo-600 hover:bg-indigo-700'}`}
          >
            {isSubmitting ? '處理中...' : isEditMode ? '儲存變更' : '新增資訊卡'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default InfoCardForm;