# 儲蓄大冒險

給國小四至六年級的儲蓄理財遊戲。以 GitHub Pages 網頁呈現，無需安裝即可在桌機或手機瀏覽器遊玩。

## 遊戲操作
- 設定儲蓄目標後，點選地圖上的任一地點自由探索。
- 每天早上領取 $100 零用錢；銀行存款每日結算 1% 利息。
- 商品可自由選擇，家裡另有十種家事賺取 $10～$50。
- 每個地點都有自訂商品輸入欄位，價格需為 $10～$1,000 的 10 元倍數。
- 週末不能進入學校；晚上 10 點後所有地點暫停，按「上床睡覺」前往隔天早上。
- 可用零用錢加上銀行存款達到目標後，顯示達成天數與遊玩時間。

## 發佈
遊戲主頁使用即時 3D 浮空樂園場景，另有六格原創人物走路動畫與地面接觸陰影。人物呈現結構參照 AImoneygame 專案的「3D 場景＋2D sprite 動畫」做法；沒有複製該專案的人物美術。

此專案由 GitHub Actions 將根目錄網站發佈到 GitHub Pages。請在 Repository → Settings → Pages 確認 Build and deployment 的 Source 選擇 GitHub Actions。

`three.module.js` 採 MIT License，原始授權文字見 `THREE-LICENSE.txt`。
