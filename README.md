# Mindy Chang — 作品集網站

從原始 [mindychang.webflow.io](https://mindychang.webflow.io/) 搬過來的靜態版本,保留原本 Webflow 產生的版面與樣式(class 名稱沿用,確保視覺一致),改用純 HTML / CSS / JavaScript,不依賴 Webflow 平台,也不需要任何建置工具。

## 結構

```
index.html            首頁:個展版型「在邏輯與感官之間」(策展論述 / 展品輪播 / 年表 / 生活態度 / 參觀資訊)
about.html            關於我頁面(佔位版,見下方「待辦」)
assets/css/webflow.css 從 Webflow 匯出的版面樣式(保留原始 class,未改名)
assets/css/exhibition.css 首頁個展版型樣式(含手機版 RWD)
assets/js/exhibition.js   首頁展品輪播:滑到展區才從第一件開始,每 3 秒換一幅,滑過暫停
assets/js/main.js      其他頁面的行動選單開合、頁尾年份(取代原本的 jQuery + webflow.js)
assets/img/            網站圖片(logo、首頁大圖、三個作品縮圖),已壓縮成 JPEG/PNG
```

## 跟原站的差異

- 拿掉了 jQuery 與 Webflow 的執行期 JS(`webflow.js`),用一段 vanilla JS 取代行動版選單開合,視覺行為一致
- 拿掉了 Google Fonts 內嵌的巨大 CSS(原本 1MB+ 的 base64 字型檔),改用標準 Google Fonts `<link>` 载入 Playfair Display / Noto Sans TC
- 圖片從原始 1–2MB 的 PNG 壓縮成 JPEG(品質 82),總重量從約 5.5MB 降到約 330KB
- 拿掉「Made in Webflow」徽章與 Webflow 編輯器專用的 `data-wf-*`、`w-node-*` 屬性

## 待辦

- **`about.html` 是佔位頁**:存檔時只抓到首頁,原站 `/about` 頁面的內容沒有一起搬過來,請把該頁內容補給我(或用瀏覽器「網頁,完整」再存一次那個頁面)
- `assets/css/webflow.css` 保留了完整的原始 Webflow CSS(含一些實際沒用到的元件樣式,如 slider、dropdown、lightbox),之後如果想精簡可以再處理,目前保留是為了確保樣式不跑掉

## 本機預覽

不需要安裝任何套件,直接用瀏覽器開啟 `index.html`,或用簡易伺服器:

```bash
python3 -m http.server 8000
# 開啟 http://localhost:8000
```

## 部署到 GitHub Pages

1. 到 repo 的 **Settings → Pages**
2. Source 選擇欲發布的分支(例如 `main`)與根目錄 `/`
3. 儲存後,網站會發布在 `https://<你的帳號>.github.io/<repo 名稱>/`

如需自訂網域,可在 Pages 設定中加入 Custom domain,並在 DNS 設定對應的 CNAME 記錄。
