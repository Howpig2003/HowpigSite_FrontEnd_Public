// components/admin/TagList.tsx

import React from 'react';

// --- 類型定義 (保持不變) ---
type TagItem = {
  id: number;
  name: string;
  description: string | null;
};

type TagListProps = {
  tags: TagItem[];
  isListLoading: boolean;
  isDeleting: number | null;
  handleEdit: (tag: TagItem) => void;
  handleDelete: (id: number) => void;
};


const TagList: React.FC<TagListProps> = ({ 
  tags, 
  isListLoading, 
  isDeleting, 
  handleEdit, 
  handleDelete 
}) => {

  if (isListLoading) {
    return (
      <div className="text-center py-10 text-xl font-semibold text-gray-500">
        標籤列表加載中...
      </div>
    );
  }
  
  return (
   <div className="bg-white shadow-lg rounded-xl overflow-hidden mt-8">
    
    {tags.length > 0 ? (
            <div className="divide-y divide-gray-200">
                {/* 1. 表頭 (僅在 sm: 及以上顯示 Grid) */}
                <div className="hidden sm:grid sm:grid-cols-10 text-xs font-medium text-gray-500 uppercase bg-gray-50 p-4">
                    <div className="col-span-1 px-2">ID</div>
                    <div className="col-span-3 px-2">名稱</div>
                    <div className="col-span-4 px-2">描述</div>
                    <div className="col-span-2 text-center">操作</div>
                </div>

                {/* 2. 數據行 (RWD 核心) */}
                {tags.map((tag) => (
                    <div 
                        key={tag.id} 
                        // 手機上是 Flex 堆疊，sm 上是 Grid 佈局
                        className="p-4 border-b border-gray-100 last:border-b-0 hover:bg-gray-50 
                                   grid grid-cols-1 sm:grid-cols-10 sm:gap-2 items-center"
                    >
                        
                        {/* ID - 手機隱藏 */}
                        <div className="sm:col-span-1 hidden sm:block text-sm font-medium text-gray-900 px-2">
                            {tag.id}
                        </div>

                        {/* 名稱 - 手機主要顯示 */}
                        <div className="sm:col-span-3">
                            <span className="text-base font-bold text-gray-900 block">{tag.name}</span>
                            {/* 手機上顯示 ID 作為次要資訊 */}
                            <span className="text-xs text-gray-500 sm:hidden">ID: {tag.id}</span>
                        </div>

                        {/* 描述 - 手機次要顯示 (或隱藏部分) */}
                        <div className="sm:col-span-4 text-sm text-gray-700 px-2 mt-1 sm:mt-0 max-w-full overflow-hidden truncate">
                            {tag.description ?? <span className="text-gray-400 italic">無描述</span>}
                        </div>

                        {/* 操作 (Actions) - 手機上靠右顯示 */}
                        <div className="sm:col-span-2 flex justify-end sm:justify-center space-x-2 pt-2 sm:pt-0">
                            <button onClick={() => handleEdit(tag)} className="text-indigo-600 hover:text-indigo-900 text-sm" disabled={!!isDeleting}>
                                編輯
                            </button>
                            <button 
                                onClick={() => handleDelete(tag.id)} 
                                className="text-red-600 hover:text-red-900 text-sm disabled:opacity-50"
                                disabled={isDeleting === tag.id} 
                            >
                                {isDeleting === tag.id ? '刪除中' : '刪除'}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
    ) : (
     <p className="text-center py-8 text-gray-500">目前沒有標籤數據。</p>
    )}
   </div>
  );
};

export default TagList;