// components/LoginForm.tsx

'use client'; // Next.js App Router 中，客戶端互動需要 'use client'

import React, { useState } from 'react';
import { useRouter } from 'next/navigation'; // 用於頁面跳轉

// 假設您的 API 接口在這裡
const LOGIN_API_URL = `${process.env.NEXT_PUBLIC_HOST}:${process.env.NEXT_PUBLIC_PORT}/api/v1/auth/login/`;

const LoginForm = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const router = useRouter();

  /**
   * 執行登入的異步函數
   */
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault(); // 阻止表單預設提交行為
    
    setError(null);
    setIsLoading(true);

    try {
      const response = await fetch(LOGIN_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        // 將用戶名和密碼發送到後端
        body: JSON.stringify({ username, password }),
      });

      // --- 核心邏輯：接收到 200 狀態碼就跳轉頁面 ---
      if (response.ok) { // response.ok 檢查狀態碼是否為 200-299
        // 假設後端返回的 JWT 或 session 資訊
        const data = await response.json(); 
        
        // 建議：將 token 儲存到 localStorage 或 Cookie 中
        // localStorage.setItem('auth_token', data.access_token);
        
        console.log('登入成功，正在跳轉...', data);
        
        // **跳轉到目標頁面 (例如首頁或個人中心)**
        router.push('/admin'); // 根據實際需求修改路徑
        
      } else {
        // 處理非 200 的狀態碼 (例如 401 Unauthorized)
        const errorData = await response.json();
        setError(errorData.detail || '登入失敗，請檢查用戶名和密碼。');
      }

    } catch (err) {
      console.error('登入請求發生錯誤:', err);
      setError('網路或伺服器連接錯誤，請稍後再試。');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form 
      onSubmit={handleLogin} 
      className="bg-white p-8 rounded-xl shadow-2xl border border-gray-100 max-w-sm w-full mx-auto"
    >
      <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">管理員登入</h2>
      
      {/* 用戶名輸入 */}
      <div className="mb-4">
        <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">用戶名</label>
        <input
          id="username"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 text-gray-900"
        />
      </div>

      {/* 密碼輸入 */}
      <div className="mb-6">
        <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">密碼</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 text-gray-900"
        />
      </div>

      {/* 錯誤訊息 */}
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
          <span className="block sm:inline">{error}</span>
        </div>
      )}

      {/* 提交按鈕 */}
      <button
        type="submit"
        disabled={isLoading}
        className={`
          w-full py-2 px-4 rounded-lg font-semibold transition-colors duration-200
          ${isLoading 
            ? 'bg-indigo-300 cursor-not-allowed' 
            : 'bg-indigo-600 text-white hover:bg-indigo-700'
          }
        `}
      >
        {isLoading ? '登入中...' : '登 入'}
      </button>
      
    </form>
  );
};

export default LoginForm;