// components/admin/DashboardHeader.tsx

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useState } from 'react'; // 引入 useState 處理手機菜單開關

// 定義導航連結結構 (保持不變)
const navItems = [
 { name: '總覽', href: '/admin'},
 { name: '技能管理', href: '/admin/skills'},
 { name: '資訊卡管理', href: '/admin/info_cards'}, // 統一 URL 慣例
 { name: '文章/作品集管理', href: '/admin/articles'},
 { name: '標籤管理', href: '/admin/tags'},
];

// 💥 新增元件：NavLinks，用於渲染連結列表
interface NavLinksProps {
    className: string;
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const NavLinks: React.FC<NavLinksProps> = ({ className, setIsOpen }) => (
    <div className={className}>
        {navItems.map((item) => (
            <Link 
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)} // 點擊後關閉菜單
                className={`
                    flex items-center px-2 py-2 text-base font-medium transition-colors 
                    hover:bg-gray-100 hover:text-indigo-700 rounded-md
                    text-gray-900 sm:text-sm sm:h-full sm:p-0 sm:hover:bg-transparent
                `}
            >
                {item.name}
            </Link>
        ))}
    </div>
);


const DashboardHeader: React.FC = () => {
 const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false); // 手機菜單狀態
    const toggleMenu = () => setIsOpen(!isOpen);

 // 處理登出功能 (保持不變)
 const handleLogout = async () => {
  if (!window.confirm("確定要登出管理系統嗎？")) return;
  
  const API_URL = `${process.env.NEXT_PUBLIC_HOST}:${process.env.NEXT_PUBLIC_PORT}/api/v1/auth/logout/`;

  try {
   const response = await fetch(`${API_URL}`, { // 修正為 http://
    method: 'POST',
    credentials: 'include', 
   });

   if (response.status === 204) {
    alert("登出成功！將導向登入頁面。");
    window.location.href = '/login'; 
   } else {
    alert("登出失敗，請重試或檢查網路。");
   }
  } catch (error) {
   console.error('Logout error:', error);
   alert("網路錯誤，登出失敗。");
  }
 };

 return (
  <header className="sticky top-0 z-40 w-full bg-white shadow-md border-b border-gray-100">
   <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between space-x-4">
    
    {/* 網站 Logo / 標題 */}
    <div className="flex-shrink-0">
     <Link href="/admin" className="text-xl font-extrabold text-indigo-600 hover:text-indigo-800 transition-colors">
      個人網站 - 管理後台
     </Link>
    </div>

    {/* 導航選單 (Menu) */}
    <nav className="flex items-center space-x-2 sm:space-x-4 h-full">
            {/* 1. 電腦端導航 (sm:flex 顯示) */}
      <NavLinks className="hidden sm:flex space-x-4 h-full" setIsOpen={setIsOpen} />
    </nav>

        {/* 2. 手機端漢堡菜單按鈕 & 登出按鈕 */}
        <div className="flex items-center space-x-3">
            {/* 漢堡菜單按鈕 (sm:hidden 隱藏) */}
            <button 
                className="sm:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                onClick={toggleMenu}
                aria-label="Toggle menu"
            >
                {isOpen ? (
                    // 關閉圖示 (X)
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                ) : (
                    // 漢堡圖示 (三條線)
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
                )}
            </button>

            {/* 登出按鈕 (保持不變) */}
            <button
       onClick={handleLogout}
       className="px-3 py-1 text-sm bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors"
      >
        登出
      </button>
    </div>
   </div>

        {/* 3. 手機端彈出式菜單 */}
        {isOpen && (
            <div className="sm:hidden absolute top-16 left-0 w-full bg-white shadow-xl border-t border-gray-100 p-4">
                <NavLinks className="flex flex-col space-y-1" setIsOpen={setIsOpen} />
            </div>
        )}
  </header>
 );
};

export default DashboardHeader;