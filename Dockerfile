# === Stage 1: Builder ===
# 使用
# 使用特定版本的 Node.js Alpine 映像檔作為基礎
FROM node:20.9.0-alpine AS builder
WORKDIR /app

# 必要的系統套件（有些 native 套件在建置時需要）
RUN apk add --no-cache python3 make g++ git

# 複製 package files 並安裝依賴（使用 npm ci 以確保一致性）
COPY package.json package-lock.json ./
RUN npm ci --silent

# 複製完整原始碼並建置 Next.js（請在 next.config.ts 中啟用 output: 'standalone'）
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

# === Stage 2: Runner ===
# 從一個乾淨、最小的 Alpine 映像檔開始
FROM node:20.9.0-alpine AS runner
WORKDIR /app

# 生產環境變數
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000

# 建立非 root 使用者提高安全性
RUN addgroup -S nextjs && adduser -S nextjs -G nextjs

# ---------------------------------------------------------------------
# 從 'builder' 階段複製優化後的檔案
# ---------------------------------------------------------------------

# 1. 複製 'standalone' 目錄
#    這包含了 server.js 和最小化的 node_modules
#    並同時設定檔案擁有者為我們剛建立的 non-root user
COPY --from=builder --chown=nextjs:nextjs /app/.next/standalone ./

# 2. 複製靜態資源
COPY --from=builder --chown=nextjs:nextjs /app/.next/static ./.next/static

# 3. 複製 public 資料夾中的資源 (例如 images, fonts)
COPY --from=builder --chown=nextjs:nextjs /app/public ./public

# [安全性] 切換到 non-root user
USER nextjs

# 向 Docker 宣告容器將監聽的埠號
# (注意：這只是 metadata，實際的埠號映射在 'docker run' 時決定)
EXPOSE 3000

# 啟動 Next.js 獨立伺服器
# (CMD ["node", "server.js"] 位於 .next/standalone 中)
CMD ["node", "server.js"]