// app/login/page.tsx

import type { Metadata } from "next";
// 匯入登入元件
import LoginForm from "@/components/auth/LoginForm";

// 設定 Metadata (SEO)
export const metadata: Metadata = {
  title: "登入 - 管理員認證",
  description: "請輸入您的帳號密碼以登入會員系統。",
};


const LoginPage = () => {
  return (
    // 使用 flex 佈局讓登入框在頁面垂直和水平居中
    <div className="flex items-center justify-center min-h-[calc(100vh-100px)] py-12 px-4 sm:px-6 lg:px-8 bg-white">
      
      {/* 匯入登入元件 */}
      <LoginForm />
      
    </div>
  );
};

export default LoginPage;