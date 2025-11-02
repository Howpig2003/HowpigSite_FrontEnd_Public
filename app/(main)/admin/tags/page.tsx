// app/admin/tags/page.tsx
'use client';

import React, { useState, useEffect, useCallback } from 'react';
import TagForm from '@/components/admin/TagForm';
import TagList from '@/components/admin/TagList';

// --- 類型定義 (與後端 Schema 匹配) ---
type TagItem = {
    id: number;
    name: string;
    description: string | null;
};

// 表單初始狀態 (用於創建或重置)
const initialFormData = {
    name: '',
    description: '',
};

const TagAdminPage: React.FC = () => {
    // 狀態管理
    const [tags, setTags] = useState<TagItem[]>([]);
    const [formData, setFormData] = useState(initialFormData);
    const [isEditing, setIsEditing] = useState<number | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isListLoading, setIsListLoading] = useState(true);
    const [isDeleting, setIsDeleting] = useState<number | null>(null);

    // API 基礎 URL (假設您的 Next.js 環境變數已設置)
    const API_URL = `${process.env.NEXT_PUBLIC_HOST}:${process.env.NEXT_PUBLIC_PORT}/api/v1/tags`;

    // 獲取所有標籤列表
    const fetchTags = useCallback(async () => {
        setIsListLoading(true);
        try {
            const response = await fetch(`${API_URL}/`);
            if (!response.ok) throw new Error('Failed to fetch tags');
            const data: TagItem[] = await response.json();
            setTags(data);
        } catch (error) {
            console.error('Error fetching tags:', error);
        } finally {
            setIsListLoading(false);
        }
    }, [API_URL]);

    useEffect(() => {
        fetchTags();
    }, [fetchTags]);

    // 處理表單提交 (創建或更新)
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        
        // 處理空值轉換為 null
        const payload = {
            name: formData.name,
            description: formData.description || null,
        };

        try {
            let response: Response;
            if (isEditing) {
                // 更新 (PUT)
                response = await fetch(`${API_URL}/${isEditing}/`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload),
                    credentials: 'include', // 傳送 Cookie 進行認證
                });
            } else {
                // 創建 (POST)
                response = await fetch(`${API_URL}/`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload),
                    credentials: 'include', // 傳送 Cookie 進行認證
                });
            }

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.detail || '操作失敗');
            }

            // 操作成功後刷新列表並重置表單
            await fetchTags();
            setFormData(initialFormData);
            setIsEditing(null);
        } catch (error: any) {
            alert(`標籤操作錯誤: ${error.message}`);
            console.error('Tag operation error:', error);
        } finally {
            setIsLoading(false);
        }
    };

    // 進入編輯模式
    const handleEdit = (tag: TagItem) => {
        setIsEditing(tag.id);
        setFormData({
            name: tag.name,
            description: tag.description ?? '', // 將 null 轉換為空字串以便表單顯示
        });
    };

    // 退出編輯模式
    const handleCancelEdit = () => {
        setIsEditing(null);
        setFormData(initialFormData);
    };

    // 處理刪除
    const handleDelete = async (id: number) => {
        if (!window.confirm(`確定要刪除 ID 為 ${id} 的標籤嗎？`)) return;

        setIsDeleting(id);
        try {
            const response = await fetch(`${API_URL}/${id}/`, {
                method: 'DELETE',
                credentials: 'include', // 傳送 Cookie 進行認證
            });

            if (response.status !== 204) { // 成功刪除應返回 204 No Content
                throw new Error('刪除失敗');
            }

            // 成功刪除後刷新列表
            await fetchTags();
        } catch (error: any) {
            alert(`標籤刪除錯誤: ${error.message}`);
            console.error('Tag delete error:', error);
        } finally {
            setIsDeleting(null);
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <h1 className="text-4xl font-black text-gray-900 mb-6">標籤管理</h1>

            {/* 1. 創建/編輯表單 */}
            <TagForm
                formData={formData}
                setFormData={setFormData}
                handleSubmit={handleSubmit}
                isLoading={isLoading}
                isEditing={!!isEditing}
                handleCancelEdit={handleCancelEdit}
            />

            {/* 2. 標籤列表 */}
            <TagList
                tags={tags}
                isListLoading={isListLoading}
                isDeleting={isDeleting}
                handleEdit={handleEdit}
                handleDelete={handleDelete}
            />
        </div>
    );
};

export default TagAdminPage;