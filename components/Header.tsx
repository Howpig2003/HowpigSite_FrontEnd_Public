// components/Header.tsx

'use client'; 

import React, { useState } from 'react';
import Link from 'next/link';

// --- 樣式常量 ---
const TEXT_DARK = 'text-gray-900'; 
const HOVER_EFFECT = 'hover:bg-gray-100 transition-colors duration-150 rounded-md';

// 導航菜單數據
const navItems = [
  { name: '首頁', href: '/' },
  { name: '個人介紹', href: '/profile' },
  { name: '技能樹', href: '/skills' },
  { name: '其他資訊', href: '/info_cards' },
  { name: '部落格', href: '/blog' },
];

// 💥 修正點：NavLinks 必須在 Header 之外定義，成為一個穩定的元件。
// 它現在接收 setIsOpen 作為 prop，用於手機端點擊後關閉菜單。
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
                onClick={() => setIsOpen(false)} // 手機點擊後關閉菜單
                className={`
                    text-lg 
                    font-medium 
                    ${TEXT_DARK}
                    ${HOVER_EFFECT}
                    p-2
                    block 
                    text-center 
                `}
            >
                {item.name}
            </Link>
        ))}
    </div>
);


const Header = () => {
    // 手機菜單開關狀態
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };
    
    return (
        <header className="sticky top-0 z-50 shadow-md p-4 bg-white">
            <nav className="max-w-7xl mx-auto flex justify-between items-center">
                
                {/* 網站名稱/Logo */}
                <Link 
                    href="/" 
                    className={`
                        text-2xl 
                        font-bold 
                        tracking-tight 
                        ${TEXT_DARK} 
                        ${HOVER_EFFECT} 
                        p-2
                    `}
                    onClick={() => setIsOpen(false)}
                >
                    陳柏豪個人網站
                </Link>

                {/* 1. 電腦端導航菜單 (大於 sm 顯示，Flex 佈局) */}
                {/* 💥 修正點：現在正確引用外部元件 */}
                <NavLinks className="hidden sm:flex space-x-2" setIsOpen={setIsOpen} />

                {/* 2. 手機端漢堡菜單按鈕 (小於 sm 顯示) */}
                <button 
                    className="sm:hidden p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-600 hover:text-gray-900" // 💥 修正點：添加 text-顏色 和 hover:text-顏色
                    onClick={toggleMenu}
                    aria-label="Toggle menu"
                >
                    {isOpen ? (
                        // 關閉圖示 (X) - 繼承父級顏色
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    ) : (
                        // 漢堡圖示 (三條線) - 繼承父級顏色
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
                    )}
                </button>
            </nav>

            {/* 3. 手機端彈出式菜單 */}
            {isOpen && (
                <div className="sm:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t border-gray-100 py-4 px-4">
                    {/* 💥 修正點：傳遞 setOpen 函數 */}
                    <NavLinks className="flex flex-col space-y-2" setIsOpen={setIsOpen} />
                    
                    {/* 可選: 在手機菜單中加入管理員登入連結 */}
                    <Link 
                        href="/login" 
                        className="mt-4 block w-full text-center text-sm font-semibold text-indigo-600 border border-indigo-200 p-2 rounded-md hover:bg-indigo-50"
                        onClick={() => setIsOpen(false)}
                    >
                        管理員登入
                    </Link>
                </div>
            )}
        </header>
    );
};

export default Header;