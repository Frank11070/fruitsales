# 鮮果驛 FreshPost 🍊

在地水果托運平台原型 — 以 React + Vite 打造的可互動展示。主識別色 `#e96d00`，輔助色 `#4c4948`。

這是一份**前端設計原型**，資料為內建的示範資料 (mock data)，用來展示平台四大頁面與互動流程。正式上線時會對應後端 .NET Core API 與 Angular 前端。

## 功能

- **四大頁面**：消費者選購、我的訂單、業者中心、平台後台排行榜
- **三語切換**：繁體中文 / English / Tiếng Việt
- **需求選果 + AI 推薦**：依甜度、酸度、尺寸、評價以規則式加權配對業者
- **頂部跑馬燈**與**每 20 秒輪播的視窗型廣告**
- **響應式版面**：依視窗寬度自動在橫式 / 直立式間切換；手機版篩選器收合為底部抽屜

## 本機開發

需要 Node.js 18 以上。

```bash
npm install      # 安裝依賴
npm run dev      # 啟動開發伺服器 (預設 http://localhost:5173)
npm run build    # 產生正式版到 dist/
npm run preview  # 預覽 build 後的結果
```

## 發佈到 GitHub Pages

### 步驟 1 — 建立 repository 並上傳

在 GitHub 上建立一個新的 repository（例如命名為 `freshpost`），然後在本機專案資料夾執行：

```bash
git init
git add .
git commit -m "init: FreshPost 原型"
git branch -M main
git remote add origin https://github.com/<你的帳號>/<repo名稱>.git
git push -u origin main
```

### 步驟 2 — 修改 base 路徑（重要）

打開 `vite.config.js`，把 `REPO_NAME` 改成你的 **repository 名稱**：

```js
const REPO_NAME = "freshpost";  // ← 改成你的 repo 名稱
```

> 為什麼要改：GitHub Pages 會把網站放在 `https://<帳號>.github.io/<repo名稱>/` 底下。
> 若 base 設錯，畫面會打不開或樣式 / JS 載入失敗（404）。
> 如果你用的是 `<帳號>.github.io` 這種特殊 repo，或綁定自訂網域部署到根目錄，請把 base 改回 `"/"`。

改完記得再 commit、push 一次。

### 步驟 3 — 開啟 Pages 並指定來源

到 GitHub repository 頁面 → **Settings** → 左側 **Pages** → 在 **Build and deployment** 的 **Source** 選擇 **GitHub Actions**。

### 步驟 4 — 自動部署

完成上述設定後，每次 push 到 `main` 分支，`.github/workflows/deploy.yml` 會自動建置並部署。
到 repository 的 **Actions** 分頁可看到進度；成功後網址為：

```
https://<你的帳號>.github.io/<repo名稱>/
```

首次部署約需 1–2 分鐘。

## 專案結構

```
.
├── .github/workflows/deploy.yml   # GitHub Pages 自動部署
├── public/                        # 靜態資源
├── src/
│   ├── FreshPost.jsx              # 主程式（資料層、四大頁面、所有元件）
│   └── main.jsx                   # React 掛載入口
├── index.html                     # HTML 入口（含中文字型）
├── vite.config.js                 # Vite 設定（base 路徑在此）
└── package.json
```

## 後續規劃

此原型的 AI 推薦為前端規則式評分、資料為 mock。正式版本預計：

- 前端改以 **Angular** 重構，畫面對應元件
- 後端以 **.NET Core** 提供 API（商品、訂單、業者、履歷、排行）
- AI 推薦串接真實模型或推薦服務

## 授權

本專案為內部原型，著作權所有。
