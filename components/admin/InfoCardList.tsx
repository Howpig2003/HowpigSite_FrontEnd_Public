// components/admin/InfoCardList.tsx

import React from 'react';

// --- 類型定義 (與 InfoCard schemas.py 匹配) ---

type SkillInline = {
  id: number;
  name: string;
};

type InfoCardItem = {
id: number;
title: string;
description: string;
link: string | null;
is_active: boolean;
skills: SkillInline[]; // 顯示關聯技能
};

type InfoCardListProps = {
  infoCards: InfoCardItem[];
  isListLoading: boolean;
  isDeleting: number | null;
  handleEdit: (card: InfoCardItem) => void;
  handleDelete: (id: number) => void;
};


const InfoCardList: React.FC<InfoCardListProps> = ({ 
  infoCards, 
  isListLoading, 
  isDeleting, 
  handleEdit, 
  handleDelete 
}) => {

  if (isListLoading) {
    return (
      <div className="text-center py-10 text-xl font-semibold text-gray-500">
        資訊卡列表加載中...
      </div>
    );
  }
  
  // 將外層容器的樣式移到內部的響應式區塊中
  return (
   <div className="mt-8">
    
    {infoCards.length > 0 ? (
            <>
                {/* --- 桌面端視圖: 表格 (僅在 md 及以上斷點顯示) --- */}
                <div className="hidden md:block bg-white shadow-lg rounded-xl overflow-hidden">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50"><tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">標題</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">連結</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">關聯技能</th>
                            <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">公開</th>
                            <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">操作</th>
                        </tr></thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {infoCards.map((card) => (
                                <tr key={card.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{card.id}</td>
                                    <td className="px-6 py-4 text-sm font-semibold text-gray-900 max-w-xs truncate">{card.title}</td>
                                    <td className="px-6 py-4 text-sm text-gray-700 truncate max-w-xs">
                                        {card.link ? <a href={card.link} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">連結</a> : <span className="text-gray-400 italic">無</span>}
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-700">
                                        {card.skills.length > 0 ? (
                                            <div className="flex flex-wrap gap-1">
                                                {card.skills.map(s => (
                                                    <span key={s.id} className="text-xs font-medium bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded">
                                                        {s.name}
                                                    </span>
                                                ))}
                                            </div>
                                        ) : (
                                            <span className="text-gray-400 italic">無</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-center text-sm">
                                        <span className={`inline-flex px-2 text-xs font-semibold leading-5 rounded-full ${card.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                            {card.is_active ? '是' : '否'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium text-center space-x-2">
                                        <button onClick={() => handleEdit(card)} className="text-indigo-600 hover:text-indigo-900" disabled={!!isDeleting}>
                                            編輯
                                        </button>
                                        <button 
                                            onClick={() => handleDelete(card.id)} 
                                            className="text-red-600 hover:text-red-900 ml-2 disabled:opacity-50"
                                            disabled={isDeleting === card.id} 
                                        >
                                            {isDeleting === card.id ? '刪除中...' : '刪除'}
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* --- 行動端視圖: 卡片列表 (僅在 md 以下斷點顯示) --- */}
                <div className="md:hidden space-y-4">
                    {infoCards.map((card) => (
                        <div key={card.id} className="bg-white shadow-lg rounded-xl p-4 border border-gray-200">
                            
                            {/* 卡片標頭: 標題, ID, 與操作按鈕 */}
                            <div className="flex justify-between items-start mb-3">
                                <div className="pr-2">
                                    <h3 className="text-lg font-semibold text-gray-900 break-words">{card.title}</h3>
                                    <span className="text-sm text-gray-500">ID: {card.id}</span>
                                </div>
                                <div className="flex-shrink-0 flex space-x-2">
                                    <button onClick={() => handleEdit(card)} className="text-indigo-600 hover:text-indigo-900 text-sm font-medium" disabled={!!isDeleting}>
                                        編輯
                                    </button>
                                    <button 
                                        onClick={() => handleDelete(card.id)} 
                                        className="text-red-600 hover:text-red-900 text-sm font-medium disabled:opacity-50"
                                        disabled={isDeleting === card.id} 
                                    >
                                        {isDeleting === card.id ? '...' : '刪除'}
                                    </button>
                                </div>
                            </div>

                            {/* 卡片內容 */}
                            <div className="space-y-3">
                                {/* 連結 */}
                                <div>
                                    <span className="text-xs font-medium text-gray-500 uppercase">連結</span>
                                    <div className="text-sm text-gray-700">
                                        {card.link ? <a href={card.link} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-all">{card.link}</a> : <span className="text-gray-400 italic">無</span>}
                                    </div>
                                </div>

                                {/* 狀態 */}
                                <div>
                                    <span className="text-xs font-medium text-gray-500 uppercase">狀態</span>
                                    <div>
                                        <span className={`inline-flex px-2 text-xs font-semibold leading-5 rounded-full ${card.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                            {card.is_active ? '公開' : '未公開'}
                                        </span>
                                    </div>
                                </div>

                                {/* 關聯技能 */}
                                <div>
                                    <span className="text-xs font-medium text-gray-500 uppercase">關聯技能</span>
                                    <div className="flex flex-wrap gap-1 mt-1">
                                        {card.skills.length > 0 ? (
                                            card.skills.map(s => (
                                                <span key={s.id} className="text-xs font-medium bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded">
                                                    {s.name}
                                                </span>
                                            ))
                                        ) : (
                                            <span className="text-sm text-gray-400 italic">無關聯技能</span>
                                        )}
                                    </div>
                                </div>
                            </div>

                        </div>
                    ))}
                </div>
            </>
    ) : (
     <p className="text-center py-8 text-gray-500">目前沒有資訊卡資訊。</p>
    )}
   </div>
  );
};

export default InfoCardList;