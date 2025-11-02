// components/admin/SkillList.tsx

import React from 'react';

// --- Type Definition ---
type SkillItem = {
 id: number;
 name: string;
 description: string | null;
 category_name: string | null; // 假設您之後會從 API 取得分類名稱
};

type SkillListProps = {
  skills: SkillItem[];
  isListLoading: boolean;
  isDeleting: number | null;
  handleEdit: (skill: SkillItem) => void;
  handleDelete: (id: number) => void;
};


const SkillList: React.FC<SkillListProps> = ({ 
  skills, 
  isListLoading, 
  isDeleting, 
  handleEdit, 
  handleDelete 
}) => {

  if (isListLoading) {
    return (
      <div className="text-center py-10 text-xl font-semibold text-gray-500">
        數據列表加載中...
      </div>
    );
  }
  
  return (
   <div className="mt-8"> {/* 移除外層容器的樣式 */}
    
    {skills.length > 0 ? (
            <>
                {/* --- 桌面端視圖: 表格 (僅在 md 及以上斷點顯示) --- */}
                <div className="hidden md:block bg-white shadow-lg rounded-xl overflow-hidden">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50"><tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">名稱</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">分類</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">描述</th>
                            <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">操作</th>
                        </tr></thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {skills.map((skill) => (
                                <tr key={skill.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{skill.id}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{skill.name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-indigo-600 font-medium">
                                        {skill.category_name ?? <span className="text-gray-400 italic">無分類</span>}
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-700 max-w-xs truncate">
                                        {skill.description ?? <span className="text-gray-400 italic">無描述</span>}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium text-center space-x-2">
                                        <button 
                                            onClick={() => handleEdit(skill)} 
                                            className="text-indigo-600 hover:text-indigo-900" 
                                            disabled={!!isDeleting}
                                        >
                                            編輯
                                        </button>
                                        <button 
                                            onClick={() => handleDelete(skill.id)} 
                                            className="text-red-600 hover:text-red-900 ml-2 disabled:opacity-50"
                                            disabled={isDeleting === skill.id} 
                                        >
                                            {isDeleting === skill.id ? '刪除中...' : '刪除'}
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* --- 行動端視圖: 卡片列表 (僅在 md 以下斷點顯示) --- */}
                <div className="md:hidden space-y-4">
                    {skills.map((skill) => (
                        <div key={skill.id} className="bg-white shadow-lg rounded-xl p-4 border border-gray-200">
                            
                            {/* 卡片標頭: 名稱, ID, 與操作按鈕 */}
                            <div className="flex justify-between items-start mb-3">
                                <div className="pr-2">
                                    <h3 className="text-lg font-semibold text-gray-900 break-words">{skill.name}</h3>
                                    <span className="text-sm text-gray-500">ID: {skill.id}</span>
                                </div>
                                <div className="flex-shrink-0 flex space-x-2">
                                    <button 
                                        onClick={() => handleEdit(skill)} 
                                        className="text-indigo-600 hover:text-indigo-900 text-sm font-medium" 
                                        disabled={!!isDeleting}
                                    >
                                        編輯
                                    </button>
                                    <button 
                                        onClick={() => handleDelete(skill.id)} 
                                        className="text-red-600 hover:text-red-900 text-sm font-medium disabled:opacity-50"
                                        disabled={isDeleting === skill.id} 
                                    >
                                        {isDeleting === skill.id ? '...' : '刪除'}
                                    </button>
                                </div>
                            </div>

                            {/* 卡片內容 */}
                            <div className="space-y-3">
                                {/* 分類 */}
                                <div>
                                    <span className="text-xs font-medium text-gray-500 uppercase">分類</span>
                                    <div className="text-sm text-indigo-600 font-medium">
                                        {skill.category_name ?? <span className="text-gray-400 italic">無分類</span>}
                                    </div>
                                </div>
                                
                                {/* 描述 */}
                                <div>
                                    <span className="text-xs font-medium text-gray-500 uppercase">描述</span>
                                    <p className="text-sm text-gray-700 break-words">
                                        {skill.description ?? <span className="text-gray-400 italic">無描述</span>}
                                    </p>
                                </div>
                            </div>

                        </div>
                    ))}
                </div>
            </>
    ) : (
     <p className="text-center py-8 text-gray-500">目前沒有技能數據。</p>
    )}
   </div>
  );
};

export default SkillList;