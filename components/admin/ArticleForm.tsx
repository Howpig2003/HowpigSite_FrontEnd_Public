// components/admin/ArticleForm.tsx

'use client';

import React, { useState, useEffect, useCallback } from 'react';

// --- 類型定義 (基於 Article schemas.py) ---

type Option = { id: number; name: string; };

type ArticleItem = {
  id: number;
  title: string;
  content: string;
  view_count: number;
  tags: Option[];
  skills: Option[]; 
};

type ArticlePayload = {
  title: string;
  content: string;
  skill_ids: number[]; // 關聯的技能 ID 列表
  tag_ids: number[]; // 關聯的標籤 ID 列表
};

type ArticleFormProps = {
  initialData?: ArticleItem | null; 
  onSuccess: () => void; 
  onCancel: () => void; 
};

// --- API 配置 ---
const HOST = process.env.NEXT_PUBLIC_HOST || 'localhost';
const PORT = process.env.NEXT_PUBLIC_PORT || '8000';
const ARTICLE_API_BASE_URL = `${HOST}:${PORT}/api/v1/articles`;
const SKILLS_API_URL = `${HOST}:${PORT}/api/v1/skills/`;
const TAGS_API_URL = `${HOST}:${PORT}/api/v1/tags/`;


const ArticleForm: React.FC<ArticleFormProps> = ({ initialData, onSuccess, onCancel }) => {
    const isEditMode = !!initialData;
    const [allSkills, setAllSkills] = useState<Option[]>([]);
    const [allTags, setAllTags] = useState<Option[]>([]);
    const [isLoadingOptions, setIsLoadingOptions] = useState(true);
    const [formError, setFormError] = useState<string | null>(null);
    
    const [formData, setFormData] = useState<ArticlePayload>({
        title: initialData?.title || '',
        content: initialData?.content || '',
        skill_ids: initialData?.skills.map(s => s.id) || [],
        tag_ids: initialData?.tags.map(t => t.id) || [],
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    // 1. 獲取所有技能和標籤選項
    const fetchOptions = useCallback(async () => {
        try {
            const [skillsRes, tagsRes] = await Promise.all([
                fetch(`${SKILLS_API_URL}`),
                fetch(`${TAGS_API_URL}`)
            ]);

            if (!skillsRes.ok) throw new Error("無法載入技能選項。");
            if (!tagsRes.ok) throw new Error("無法載入標籤選項。");

            setAllSkills(await skillsRes.json());
            setAllTags(await tagsRes.json());
        } catch (err: any) {
            setFormError(err.message || "載入關聯選項時發生錯誤。");
        } finally {
            setIsLoadingOptions(false);
        }
    }, [SKILLS_API_URL, TAGS_API_URL]);

    useEffect(() => {
        fetchOptions();
        if (isEditMode && initialData) {
            setFormData({
                title: initialData.title,
                content: initialData.content,
                skill_ids: initialData.skills.map(s => s.id),
                tag_ids: initialData.tags.map(t => t.id),
            });
        }
    }, [isEditMode, initialData, fetchOptions]);


    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };
        
    const handleMultiSelectChange = (e: React.ChangeEvent<HTMLSelectElement>, field: 'skill_ids' | 'tag_ids') => {
        const selectedOptions = Array.from(e.target.selectedOptions, option => parseInt(option.value, 10));
        setFormData(prev => ({ ...prev, [field]: selectedOptions }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setFormError(null);

        const url = isEditMode ? `${ARTICLE_API_BASE_URL}/${initialData!.id}` : `${ARTICLE_API_BASE_URL}/`;
        const method = isEditMode ? 'PUT' : 'POST'; 
        
        // 準備 Payload (忽略 author_ids, 假設後端從 JWT 取得)
        const payload: ArticlePayload = formData; 

        try {
            const response = await fetch(url, {
                method: method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
                credentials: 'include', 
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
        
    if (isLoadingOptions) return <div className="p-4 text-center text-gray-500">正在載入選項...</div>;

    return (
      <div className="p-6 border border-indigo-200 bg-indigo-50 rounded-lg mb-8">
        <h3 className="text-2xl font-bold mb-6 text-indigo-700">{isEditMode ? '編輯文章' : '新增文章'}</h3>
        {formError && <div className="bg-red-100 text-red-700 p-3 rounded mb-4 border border-red-300">{formError}</div>}
        
        <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* 標題 Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700">文章標題 <span className="text-red-500">*</span></label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                className="w-full border-gray-300 rounded-md shadow-sm p-2 text-gray-900" 
              />
            </div>
            
            {/* 內容 Content (富文本編輯器佔位) */}
            <div>
              <label className="block text-sm font-medium text-gray-700">文章內容 <span className="text-red-500">*</span></label>
              <textarea
                name="content"
                value={formData.content}
                onChange={handleChange}
                required
                rows={10} // 這裡在實際中會被富文本編輯器替換
                className="w-full border-gray-300 rounded-md shadow-sm p-2 text-gray-900 font-mono text-sm" 
                placeholder="在正式環境中，建議使用 Markdown 或富文本編輯器..."
              />
            </div>

            {/* 技能關聯 (多選) / 標籤關聯 (多選) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* 技能 Skills */}
                <div>
                  <label className="block text-sm font-medium text-gray-700">關聯技能 (Skills)</label>
                  <select
                    name="skill_ids"
                    multiple 
                    value={formData.skill_ids.map(String)} 
                    onChange={(e) => handleMultiSelectChange(e, 'skill_ids')}
                    className="w-full border-gray-300 rounded-md shadow-sm p-2 text-gray-900 h-32" 
                  >
                    {allSkills.map(skill => (
                      <option key={skill.id} value={skill.id}>
                        {skill.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* 標籤 Tags */}
                <div>
                  <label className="block text-sm font-medium text-gray-700">關聯標籤 (Tags)</label>
                  <select
                    name="tag_ids"
                    multiple 
                    value={formData.tag_ids.map(String)} 
                    onChange={(e) => handleMultiSelectChange(e, 'tag_ids')}
                    className="w-full border-gray-300 rounded-md shadow-sm p-2 text-gray-900 h-32" 
                  >
                    {allTags.map(tag => (
                      <option key={tag.id} value={tag.id}>
                        {tag.name}
                      </option>
                    ))}
                  </select>
                </div>
            </div>


            {/* 操作按鈕 */}
            <div className="flex justify-end space-x-3 pt-4">
              <button
                type="button"
                onClick={onCancel}
                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-100 transition-colors"
              >
                取消
              </button>
              <button
                type="submit"
                disabled={isSubmitting || !formData.title || !formData.content}
                className={`px-4 py-2 text-white rounded-md transition-colors 
                  ${isSubmitting ? 'bg-indigo-300' : 'bg-indigo-600 hover:bg-indigo-700'}`}
              >
                {isSubmitting ? '處理中...' : isEditMode ? '儲存文章' : '發布文章'}
              </button>
            </div>
        </form>
      </div>
    );
};

export default ArticleForm;