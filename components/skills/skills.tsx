// components/skills/skills.tsx

'use client'; // 必須標記為客戶端元件，因為使用了 useEffect 和 useState

import React, { useEffect, useState, useCallback } from 'react';

// --- 類型定義 (基於您的設計和後端安全考量) ---
type SkillItem = {
  id: number;
  name: string;
  description: string | null; // 允許 null (Description 欄位在後端 Schema 中是可選的)
  category_name: string | null; // 這是您用於分組的核心欄位
};


const Skill: React.FC = () => {
    const [skills, setSkills] = useState<SkillItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // API 基礎 URL (假設您的環境變數已設置)
    // 公開頁面不需要 credentials: 'include'
    const API_URL = `${process.env.NEXT_PUBLIC_HOST}:${process.env.NEXT_PUBLIC_PORT}/api/v1/skills`;


    // 數據獲取函數
    const fetchSkills = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await fetch(`${API_URL}`, {
                method: 'GET',
            });

            if (!response.ok) {
                throw new Error(`無法獲取技能列表: ${response.status}`);
            }
            
            // 假設後端返回的數據符合 SkillItem 類型，包括 categoryName
            const data: SkillItem[] = await response.json(); 
            setSkills(data);
        } catch (err: any) {
            setError(err.message || '無法連接 API 獲取技能數據。');
            console.error('Fetch skills error:', err);
        } finally {
            setIsLoading(false);
        }
    }, [API_URL]);

    useEffect(() => {
        fetchSkills();
    }, [fetchSkills]);


    // --- 渲染：加載和錯誤狀態 ---

    if (isLoading) {
        return (
            <div className="text-center py-20 text-xl font-semibold text-indigo-500">
                🚀 技能樹加載中...
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-center py-10 text-red-600 bg-red-50 border border-red-200 rounded-lg">
                載入錯誤：{error}
                <p className="mt-2 text-sm text-red-500">請檢查後端 API 服務是否正常運行或數據格式是否正確。</p>
            </div>
        );
    }
    
    if (skills.length === 0) {
        return (
            <div className="text-center py-10 text-gray-500 bg-gray-50 border border-gray-200 rounded-lg">
                目前沒有任何技能資訊可供展示。
            </div>
        );
    }


    // --- 渲染：主要內容 ---

    return (
        <section className="mt-12">
            {/* 由於數據是扁平的，我們直接渲染網格，讓使用者自己識別類別 */}
            
            {/* 響應式網格佈局：手機 1 欄，平板 2 欄，電腦 3 欄 */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {skills.map((skill) => {
                    // 檢查 category_name 是否為有效字串
                    const hasCategoryName = skill.category_name && skill.category_name.trim() !== '';

                    return (
                        <div 
                            key={skill.id}
                            className="bg-white p-6 border-2 border-gray-100 rounded-xl shadow-lg hover:shadow-xl transition duration-300 flex flex-col h-full"
                        >
                            
                            {/* 卡片標題：技能名稱 + 類別圖示 */}
                            <div className="flex justify-between items-center mb-3 border-b border-indigo-100 pb-2">
                                <h3 className="text-xl font-bold text-gray-900 flex items-center">
                                    {skill.name}
                                </h3>
                                
                                {/* 條件渲染：如果 categoryName 存在，才顯示標籤 */}
                                {hasCategoryName && (
                                    <span className="text-sm font-medium text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full flex items-center">
                                        {skill.category_name}
                                    </span>
                                )}
                            </div>
                            
                            {/* 內容：技能描述 */}
                            <p className="break-words text-base text-gray-700 leading-relaxed flex-grow">
                                {skill.description || '（無詳細描述）'}
                            </p>

                        </div>
                    );
                })}
            </div>
        </section>
    );
};

export default Skill;