# 開發與驗證

## 本機建置

建議用 Node.js 24（見 `.nvmrc`）與 npm。從儲存庫根目錄執行下列指令。

```sh
# 使用 nvm 時先執行 nvm use
npm ci
npm run package
```

| 指令 | 用途 |
| --- | --- |
| `npm run dev` | 開發時監看檔案，產生含 inline source map 的根目錄 main.js |
| `npm run format` | 格式化程式、測試、腳本和樣式 |
| `npm test` | 執行 Vitest 解析測試及 jsdom 渲染測試 |
| `npm run check` | ESLint、格式檢查、測試、TypeScript 型別檢查、正式建置 |
| `npm run package` | 執行全部檢查，再將安裝檔及 ZIP 輸出至 dist/ |

`npm run lint` 以 [Obsidian 官方推薦規則](https://github.com/obsidianmd/eslint-plugin) 檢查 `src/`、`manifest.json`、`package.json` 和 `LICENSE`，測試檔使用 TypeScript ESLint。CI 的 `npm run package` 包含此檢查。使用 ESLint 10 時，官方套件 0.6.0 的部分間接相依套件仍宣告 ESLint 9，npm 預設安裝會出現 peer dependency 警告，啟用 strict-peer-deps 可能無法安裝。

開發監看與正式建置會寫到同一個 main.js，打包前請停止監看。套件不自動部署。請把建置好的三個檔案複製到獨立測試 Vault 的設定目錄下 `plugins/note-charts/`，重新載入外掛。測試用筆記可複製 [practice.md](../examples/practice.md)。

## 設計

- `src/model.ts` 純函式解析表格、驗證結構和數值。資料不符合規約時傳回 null，避免以零替代缺值。
- `src/scale.ts` 計算共用刻度、時間及百分比格式。用 [gallery.md](../examples/gallery.md) 驗證各排列與標籤，刻度需完整落在 SVG 範圍內。
- `src/render.ts` 用目前視窗的 Document 建立 SVG 與 HTML。標籤透過 textContent 輸出，無需外部繪圖服務。
- `src/callouts.ts` 針對指定 Callout 找到單一表格或清單。圖表完成後才隱藏原表，按鈕可切換。重複呼叫不插入第二張圖，清理時恢復表格。
- `src/main.ts` 驗證動畫設定，註冊 Markdown 後處理器及編輯器擴充。
- `src/editor.ts` 在 Live Preview 初始化、可視範圍變動或新增 Callout 與其清單、表格時，合併至下一幀補查。卸載時中斷觀察、取消排程並還原表格。
- 建置保留 Obsidian 和 CodeMirror 為宿主提供的模組。除由 Obsidian 保存動畫偏好外，外掛不自行寫入檔案。無遙測、網路請求、外部 AI 依賴或金鑰。

整合依賴 Obsidian 渲染後的 `.callout`、`.callout-content`、`data-callout` 與 table 結構。Obsidian 升級時需重新實測。開發型別版本與最低執行版本分開管理。

- `src/components.ts` 沿用清單、核取方塊及表格節點。各區塊負責清除自己的標記、事件與觀察器。設定開關與系統偏好共同控制 CSS 動畫。AI 指引在建置時以文字打包，只在執行指令時寫入剪貼簿。

## AI 整合設定

`src/ai-settings.ts` 使用原生設定群組，設定頁與命令面板共用 [PROMPT.md](PROMPT.md)。各語系均複製英文提示詞與 [VAULT-RULES.md](VAULT-RULES.md)，介面、通知與範例仍依 Obsidian 語言顯示。`src/integration.ts` 提供固定的本機連結指令與範例分段。原始碼只解析隨附的兩份 gallery，透過 Obsidian 的 MarkdownRenderer 在視窗中預覽。更新範例時保持中英文順序和下拉選單一致。

在獨立 Vault 的桌面與手機模式確認四個按鈕、剪貼簿失敗時的手動複製、切換範例、切換到原始碼和關閉視窗。確認複製不修改 Vault，且停用外掛後可正常還原。安裝指令的測試使用暫存 HOME 和虛構的本機原始碼目錄。

## 發布前回歸測試

- 在獨立 Vault 的兩種檢視開啟 [任務與混合幣別](../examples/regression/tasks.md) 及 [刻度與單位](../examples/regression/axes.md)。
- Mixed 和 Standard 都應為 2 / 4，Loose 為 1 / 2。勾選與取消 Mixed 的第一個父任務，確認 50% → 75% → 50%，其他區塊不變。
- Costs 和 Different 維持原表，Same 合計 55。編輯 Same 的 25 為 47 再還原，確認合計 55 → 77 → 55。Near 的刻度須相異且遞增，縱軸起點要與最下方標籤一致。
- 在 Live Preview 編輯後停用與啟用外掛，觀察是否出現重複圖表、隱藏表格或過期數值。結束後比對兩份 Markdown 原文。

## 整合測試清單

1. 在隔離 Vault 先開範例，停用外掛時確認三張表可讀。再啟用外掛，檢查先載入筆記的情境。
2. 反覆切換 Reading View 和 Live Preview，捲動讓各圖進出畫面，確認每種圖剛好一張。切至 Source mode 檢查原始碼。
3. 在 Live Preview 將 W8 口說由 30 改成 65，游標移出後看圖例，再將數值還原為 30。
4. 在兩個檢視中逐一展開、收合原表。停用後檢查沒有隱藏表格或殘留按鈕，再啟用並重開測試庫。
5. 檢查淺色、深色、窄欄與浮動視窗。在 iOS 和 Android 實機驗證點選資料、垂直捲動、旋轉及文字縮放。
6. 對照測試前後的 Markdown，確認外掛未改寫原文。不得將 Vault、個人資料或裝置設定提交到版本庫。

首版的渲染程式在版本重編前，已於 macOS Obsidian 1.15.0 的 ChartLab 完成六輪兩種檢視切換、捲動、數值更新、表格切換、重載及停用後再啟用。測試前後原文一致。參考[閱讀畫面](reading.png)和[編輯畫面](live-preview.png)。Source mode、跨視窗、各種主題與手機實機仍需另驗。CI 只涵蓋自動化檢查和打包。

另用 [components.md](../examples/components.md) 驗證五種文字與進度元件。確認 700 px 橫排、350 px 直排，勾選與還原任務，切換比較表格。關閉動畫後檢查已開啟的視圖、重新載入偏好，並測試系統減少動態效果。滑鼠停留 SVG 時應無工具提示例外。驗證剪貼簿指令時請用測試替身保護使用者剪貼簿。
