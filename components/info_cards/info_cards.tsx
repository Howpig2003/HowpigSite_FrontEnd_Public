// components/About/OtherInfo.tsx

'use client'; 

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';

// --- 擴展後的資訊卡片數據類型定義 ---
type SkillInline = {
    id: number;
    name: string;
};

type InfoItem = {
  id: number;             
  title: string;         
  description: string; 
  link: string | null;    
  is_active: boolean;    
  skills: SkillInline[]; // 新增：包含關聯技能
};


// --- API 配置 ---
const HOST = process.env.NEXT_PUBLIC_HOST || 'localhost';
const PORT = process.env.NEXT_PUBLIC_PORT || '8000';
const API_BASE_URL = `${HOST}:${PORT}/api/v1/info-cards/`;


const OtherInfo: React.FC = () => {
    const [infoCards, setInfoCards] = useState<InfoItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchInfoCards = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            // 💡 修正 API URL 協議問題：假設 API_BASE_URL 不含協議
            const response = await fetch(`${API_BASE_URL}`, { 
                method: 'GET',
            });

            if (!response.ok) {
                throw new Error(`無法獲取資訊卡列表: ${response.status}`);
            }
            
            const data: InfoItem[] = await response.json(); 
            
            // 關鍵：過濾掉 is_active 為 false 的卡片
            const activeCards = data.filter(card => card.is_active);
            setInfoCards(activeCards);
            
        } catch (err: any) {
            setError(err.message || '無法連接 API 獲取資訊卡數據。');
            console.error('Fetch info cards error:', err);
        } finally {
            setIsLoading(false);
        }
    }, [API_BASE_URL]);

    useEffect(() => {
        fetchInfoCards();
    }, [fetchInfoCards]);

    
    if (isLoading) {
        return (
            <div className="text-center py-10 text-xl font-semibold text-gray-500">
                資訊加載中...
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-center py-10 text-red-600">
                載入錯誤：{error}
            </div>
        );
    }
    
    if (infoCards.length === 0) {
        return (
            <div className="text-center py-10 text-gray-500 bg-gray-50 border border-gray-200 rounded-lg">
                目前沒有資訊卡可供展示。
            </div>
        );
    }

    // 標題元件邏輯 (保持不變)
    const TitleComponent = ({ children, item }: { children: React.ReactNode, item: InfoItem }) => {
        const isLink = !!item.link;

        if (isLink) {
            return (
                <Link 
                    href={item.link as string} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-xl font-bold text-teal-600 hover:text-teal-800 transition duration-150 flex items-center cursor-pointer p-1 -m-1 rounded-md hover:bg-teal-50"
                >
                    {children}
                </Link>
            );
        }
        return (
            <h3 className="text-xl font-bold text-gray-800 flex items-center">
                {children}
            </h3>
        );
    };


    return (
      <section className="mt-12">
        
        
        {/* 響應式網格佈局：手機 1 欄，電腦 2 欄 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {infoCards.map((item) => { 
            const isLink = !!item.link;

            // 處理技能顯示邏輯
            const skillsToShow = item.skills.slice(0, 5);
            const hasMoreSkills = item.skills.length > 5;

            return (
              <div 
                key={item.id}
                className="bg-white p-6 border-2 border-gray-100 rounded-xl shadow-lg hover:shadow-xl transition duration-300 flex flex-col"
              >
                
                {/* 標題區 */}
                <div className="flex justify-between items-start mb-2">
                    <TitleComponent item={item}>
                        {item.title}
                        {isLink && <span className="ml-2 text-sm text-gray-500">↗</span>} {/* 連結提示 */}
                    </TitleComponent>

                    {/* 相關技能徽章區塊 (右上角) */}
                    {item.skills.length > 0 && (
                        <div className="flex flex-wrap justify-end gap-1 ml-4 pt-1">
                            {skillsToShow.map(skill => (
                                <span 
                                    key={skill.id} 
                                    className="text-xs font-medium bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full whitespace-nowrap"
                                >
                                    {skill.name}
                                </span>
                            ))}
                            {hasMoreSkills && (
                                <span className="text-xs font-medium text-gray-500 px-2 py-0.5 rounded-full">...</span>
                            )}
                        </div>
                    )}
                </div>

                {/* 內容區 (使用 description 欄位) */}
                <div className="mt-4 text-gray-700 flex-grow">
                  <p className="whitespace-pre-wrap leading-relaxed break-words">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    );
};

export default OtherInfo;