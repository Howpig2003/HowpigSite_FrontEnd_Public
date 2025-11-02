// components/admin/TagForm.tsx
import React from 'react';

// --- 類型定義 ---
type FormData = {
    name: string;
    description: string;
};

type TagFormProps = {
    formData: FormData;
    setFormData: React.Dispatch<React.SetStateAction<FormData>>;
    handleSubmit: (e: React.FormEvent) => void;
    isLoading: boolean;
    isEditing: boolean;
    handleCancelEdit: () => void;
};

const TagForm: React.FC<TagFormProps> = ({ 
    formData, 
    setFormData, 
    handleSubmit, 
    isLoading, 
    isEditing,
    handleCancelEdit
}) => {
    // 通用變動處理函數
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="bg-white shadow-lg rounded-xl p-6 border border-indigo-100">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
                {isEditing ? '編輯標籤' : '創建新標籤'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                {/* 標籤名稱 */}
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                        名稱 <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="text"
                        name="name"
                        id="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="text-gray-900 mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                        placeholder="例如：Next.js, 後端, 專案"
                        disabled={isLoading}
                    />
                </div>

                {/* 標籤描述 */}
                <div>
                    <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                        描述 (選填)
                    </label>
                    <textarea
                        name="description"
                        id="description"
                        rows={3}
                        value={formData.description}
                        onChange={handleChange}
                        className="text-gray-900 mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                        placeholder="簡短描述這個標籤的用途或範圍"
                        disabled={isLoading}
                    />
                </div>

                {/* 操作按鈕 */}
                <div className="flex justify-end space-x-3">
                    {isEditing && (
                        <button
                            type="button"
                            onClick={handleCancelEdit}
                            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 transition-colors"
                            disabled={isLoading}
                        >
                            取消編輯
                        </button>
                    )}
                    <button
                        type="submit"
                        className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md shadow-md hover:bg-indigo-700 disabled:opacity-50 transition-colors"
                        disabled={isLoading || !formData.name}
                    >
                        {isLoading ? (isEditing ? '保存中...' : '創建中...') : (isEditing ? '更新標籤' : '創建標籤')}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default TagForm;