// components/Footer.tsx

const Footer = () => (
  // mt-auto: 確保 Footer 被推到頁面底部 (這是與 body 上的 flex-col 搭配的關鍵)
  // border-t: 增加一條細細的分隔線
  // bg-white: 白底
  // text-gray-900: 黑色文字
  <footer className="mt-auto border-t border-gray-100 p-4 text-center bg-gray text-gray-900">
    <div className="max-w-7xl mx-auto">
      <p className="text-sm">
        &copy; {new Date().getFullYear()} 此網頁由陳柏豪製作。
      </p>
    </div>
  </footer>
);

export default Footer;

// 注意：如果您將 Footer 程式碼直接放在 RootLayout.tsx 中，請直接修改 RootLayout 底部相應的 <Footer /> 內容。