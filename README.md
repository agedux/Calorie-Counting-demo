# Calorie Counting Demo

在瀏覽器中體驗手機飲食紀錄 App 的互動原型。介面以模擬 iPhone 畫面呈現，採用 Fresh & Vitality 設計風格，展示從模擬拍照、查看營養分析到加入今日飲食日誌的流程。

## 線上展示

[在 Vercel 開啟互動展示](https://calorie-counting-demo.vercel.app/)

<img src="docs/screenshots/home.jpg" alt="Calorie Counting Demo 首頁，顯示剩餘熱量、每日目標與營養素進度" width="360">

## 本機啟動

需要 Node.js `^20.19.0` 或 `>=22.12.0`，以及 npm。請在專案根目錄安裝套件並啟動開發伺服器。

```sh
npm ci
npm run dev
```

開啟終端機顯示的網址，預設為 `http://localhost:5173`。

## 操作流程

1. 首頁會顯示今日飲食紀錄、已攝取與剩餘熱量，以及每日 2,100 大卡目標的進度。
2. 點選底部相機圖示，再按下快門。約兩秒後會顯示「地中海蔬食沙拉」的示範掃描結果。
3. 將份量調整為 0.5 至 2.0 碗，查看熱量、重量、備餐時間，以及蛋白質、碳水化合物、脂肪和纖維素的數值變化。
4. 點選「加入今日飲食日誌」，首頁會更新餐點清單與熱量進度。從底部的「歷史紀錄」可查看示範週曆與單日飲食摘要。

## 示範資料

相機畫面、食物辨識與 AI 營養建議皆使用預設範例。操作時無須相機權限、後端服務或 API 金鑰。每週歷史紀錄使用固定資料，當次新增的餐點會在重新整理頁面後重置。示範照片、頭像與字型由外部服務載入。

## 開發指令

| 指令 | 用途 |
| --- | --- |
| `npm run dev` | 啟動 Vite 開發伺服器。 |
| `npm run lint` | 使用 ESLint 檢查程式碼。 |
| `npm run build` | 產生正式版檔案至 `dist/`。 |
| `npm run preview` | 在本機預覽已建置的版本，請先執行 `npm run build`。 |

## 技術與目錄

專案使用 React 19、Vite 8、Tailwind CSS 4 和 Lucide React。

| 路徑 | 內容 |
| --- | --- |
| [`src/App.jsx`](src/App.jsx) | 畫面切換、掃描等待狀態與今日餐點資料。 |
| [`src/components/PhoneFrame.jsx`](src/components/PhoneFrame.jsx) | 模擬 iPhone 外框。 |
| [`src/views/`](src/views/) | 首頁、相機、掃描結果與每週歷史紀錄。 |
| [`src/index.css`](src/index.css) | Tailwind 主題與全域樣式。 |
| [`vercel.json`](vercel.json) | Vercel 部署設定。 |
