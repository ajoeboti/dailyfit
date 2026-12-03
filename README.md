# 每日動一動 DailyFit ⚡

一個輕量、免登入、可直接部署於 GitHub Pages 嘅居家運動與頸肩練習倒數計時 Web App（廣東話介面，支援 PWA 離線使用）。

## 主要功能

- **引導式倒數計時引擎**：支援 3-2-1 預備倒數、計時（`time`）、計次（`reps`）、停留＋短放鬆（`holds`，含方向／左右提示）、組間休息（`+10 秒`、暫停、上一步／跳過）同完成慶祝畫面。
- **保守頸肩背居家練習計劃**：內置「每日頸肩」（二四六）及「一三五頸肩背」組合，附動作示範動圖（WebP）、開始／結束對照圖、劑量說明與安全提醒。
- **自訂運動組合**：可新增／切換／刪除組合、調整動作次序、直接編輯現有動作嘅次數／停留秒數／組數／休息秒數／提示，並支援上傳本機示範圖片。
- **防鎖屏＋廣東話語音提示**：運動中自動啟用 Screen Wake Lock 防止手機熄 mon；提供可開關嘅廣東話語音播報（Web Speech API）及 Web Audio 提示音，做俯臥或拉筋時唔使望電話。
- **每週統計、日曆提醒與備份還原**：追蹤連續打卡天數與 7 日完成組數；支援一鍵匯出每日 `.ics` 行事曆提醒，並可匯出／匯入 JSON 備份保護本機紀錄。
- **PWA 支援**：附 `manifest.json`、App Icon 與離線快取 Service Worker（[sw.js](sw.js)），可加到手機主畫面離線使用。

## 專案結構

```text
dailyfit/
├── index.html          # 單頁應用程式主體
├── manifest.json       # PWA Web App Manifest
├── sw.js               # 離線快取 Service Worker
├── assets/
│   ├── icons/          # PWA 圖示 (SVG / 192px / 512px PNG)
│   └── img/            # 最佳化 WebP 動作示範動圖與 JPEG 對照圖
└── README.md
```

## 本機預覽

直接以靜態伺服器開啟即可（使用 `http://localhost` 先可測試 Service Worker 與 PWA）：

```bash
python3 -m http.server 8000
# 開啟 http://localhost:8000
```

## 免責聲明

本網站內嘅頸肩背與運動內容僅作一般居家練習參考，並非醫療診斷或個人化治療建議。如練習期間出現麻痺、放射性痛、無力或頭暈，請立即停止並求醫。