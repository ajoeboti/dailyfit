# 每日動一動 DailyFit ⚡

一個輕量、免費、免登入、可直接部署於 GitHub Pages 嘅居家運動與頸肩練習倒數計時 Web App（支援廣東話／繁體中文／簡體中文／English、深色模式及 100% 離線 PWA）。

🔗 **線上使用**：https://ajoeboti.github.io/dailyfit/  
☕ **請我飲杯咖啡**：https://buymeacoffee.com/ajoeboti

## 主要功能

- **引導式倒數計時引擎**：支援 3-2-1 預備倒數、計時（`time`）、計次（`reps`）、停留＋短放鬆（`holds`，含方向／左右提示）、組間休息（`+10 秒`、暫停、上一步／跳過）同完成慶祝畫面。
- **7 個精選組合＋28 個分類動作庫**：涵蓋「頸肩背」、「腰背久坐」、「核心穩定」、「體能燃脂」、「放鬆護眼」5 大分類（附實拍 WebP 動圖、對照圖或離線 SVG 動畫、劑量說明與安全提醒），今日頁亦設有分類篩選。
- **4 語言無損切換**：支援 **廣東話 (`zh-HK`)**、**繁體中文 (`zh-TW`)**、**简体中文 (`zh-CN`)**、**English (`en`)**，自動偵測瀏覽器語言並支援 `?lang=` 網址參數，切換語言時會保留用戶自訂改過嘅組合名稱與提示。
- **防鎖屏＋語音提示＋震動回饋**：運動中自動啟用 Screen Wake Lock 防止手機熄 mon；內置 4 語言 Web Speech API 語音教練、Web Audio 提示音及可開關嘅震動回饋（`navigator.vibrate`，靜音環境都跟到節奏）。
- **週日免斷簽、每月月曆、日曆提醒與備份**：追蹤連續打卡天數（星期日休息自動保護不斷簽）、過去 7 日柱狀圖、互動式每月打卡月曆、一鍵匯出每日 `.ics` 行事曆提醒，以及 JSON 備份還原。
- **一鍵打卡分享＋深色模式＋真離線 PWA**：完成運動可生成 1080×1080 打卡戰績圖並透過原生分享或下載分享；支援跟隨系統／淺色／深色零閃白主題；使用預編譯靜態 Tailwind CSS（[assets/styles.css](assets/styles.css)）與離線 Service Worker（[sw.js](sw.js)）。

## 專案結構

```text
dailyfit/
├── index.html          # 單頁應用程式主體（含 SEO / Open Graph 標籤）
├── i18n.js             # 4 語言字典（介面、安全須知、組合與動作說明）
├── manifest.json       # PWA Web App Manifest
├── sw.js               # 離線快取 Service Worker
├── tailwind.config.js  # Tailwind CSS v3 設定
├── src/
│   └── input.css       # Tailwind 來源樣式、動畫與深色模式規則
├── assets/
│   ├── styles.css      # 預編譯壓縮靜態 CSS
│   ├── icons/          # PWA 圖示與 1200×630 Open Graph 預覽圖
│   └── img/            # 最佳化 WebP 動作示範動圖與 JPEG 對照圖
└── README.md
```

## 本機預覽與樣式重建

```bash
# 1. 本機啟動靜態伺服器（http://localhost 可測試 PWA 與 Service Worker）
python3 -m http.server 8000

# 2. 若修改了 HTML class 或 src/input.css，可重新編譯靜態 CSS：
npx --yes tailwindcss@3 -i ./src/input.css -o ./assets/styles.css --minify
```

## 免責聲明

本網站內嘅頸肩背與運動內容僅作一般居家練習參考，並非醫療診斷或個人化治療建議。如練習期間出現麻痺、放射性痛、無力或頭暈，請立即停止並求醫。