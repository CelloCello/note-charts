# Note Charts

Render a Markdown table as a line, bar or donut chart in Obsidian. The original table stays in your note and can be expanded under the chart. Works locally without an AI service, network access or changes to your files.

**0.2.0 · 私人測試版**　[安裝與更新](#安裝與更新) · [完整筆記](examples/practice.md) · [AI 寫作規則](docs/AI-WRITING.md) · [開發與驗證](docs/DEVELOPMENT.md) · [發布流程](docs/RELEASE.md)

把數字放在一張 Markdown 表格裡，外面加一層 Callout。外掛只處理指定的三種 Callout。原有的 Markdown、一般表格和 Mermaid 都照常使用。

![Reading View 中的兩條英文練習趨勢線與可展開的原始表格](docs/reading.png)

[查看同一篇筆記在 Live Preview 的畫面](docs/live-preview.png)

## 第一張圖

將下面這段貼到測試筆記，切到 Reading View 或在 Live Preview 把游標移出區塊。範例數據為虛構。

```markdown
第 3 週的口說練習比第 1 週多了 15 分鐘。

> [!line-chart] 口說練習逐週增加
>
> | 週次 | 分鐘 |
> | --- | ---: |
> | W1 | 30 |
> | W2 | 35 |
> | W3 | 45 |
```

折線圖預設選取最後一筆。用滑鼠指向資料點，或聚焦圖表後按左右方向鍵，就能比較各期。按「查看資料表」核對數字。要修改數值，請編輯原始 Markdown 表格。Source mode 顯示原文。

| Callout | 適用問題 | 資料列 | 數值欄 |
| --- | --- | ---: | ---: |
| `[!line-chart]` | 同一單位的數值隨等距時間怎麼變？ | 2–24 | 1–3 |
| `[!bar-chart]` | 哪個類別比較多？ | 1–9 | 1 |
| `[!donut-chart]` | 每一項占整體多少？ | 1–9 | 1 |

每個區塊放一張表。第一欄是非空標籤，其他欄填非負整數或小數，單位寫在表頭。標題、表頭和標籤盡量簡短。折線圖按列順序等距排列，橫軸最多顯示標籤前四個字元。環形圖以第一個數值欄加總後計算百分比，請勿加入合計列。

遇到空白值、負值、百分號、千分位、全零、欄數不符或超出列數限制時，保留表格。最大值需介於 10⁻¹² 與 JavaScript 安全整數上限之間。過長文字和極大數值可能超出圖面，建議先換成適當單位，保留原始資料供核對。

## 安裝與更新

已在 macOS Obsidian 1.15.0 的獨立測試庫驗證。最低版本暫設為 1.15.0。已允許行動版載入，尚未完成手機實機測試。此版未上架，手動安裝不需要開發工具。

1. 解壓縮 `dist/note-charts-0.2.0.zip`，取得 `note-charts` 資料夾。從 Git 取得原始碼時請先依[開發說明](docs/DEVELOPMENT.md)建置。
2. 確認該裝置使用的 Vault 設定資料夾，預設是 `.obsidian`。若有指定其他設定資料夾，請使用實際名稱。關閉該 Vault，把整個 `note-charts` 放進設定資料夾的 `plugins/`。
3. 重開 Obsidian，在「設定 → 社群外掛」允許信任的社群外掛並啟用 **Note Charts**。若有舊版 `note-charts-poc`，請先停用，避免兩版同時處理相同表格。
4. 用上面的範例驗證圖表和原始資料表。桌機和手機使用不同設定目錄時，要各自部署並啟用。若手機看不到隱藏目錄，可以從能存取該目錄的電腦放入，再確認同步工具會傳送設定目錄和 JS、CSS、JSON 檔案。

```text
<Vault>/<該裝置設定目錄>/plugins/note-charts/
├── main.js
├── manifest.json
└── styles.css
```

更新前先停用外掛，備份舊版三個檔案，再用新版覆蓋並重啟。需要回退時換回舊版。移除時停用後只刪除 `plugins/note-charts/`。原筆記仍可用 Obsidian Callout 和表格閱讀，其他 Markdown 閱讀器的表格支援程度可能不同。

## 看不到圖時

- 外掛清單沒有 Note Charts，先確認目前使用的設定目錄、版本和檔案層級。常見原因是多包了一層 `note-charts/`。
- 只看到表格，先檢查 `>` 引用範圍、表頭分隔列、數值格式與列數，再試上方最小範例。
- 只有編輯中看不到，先將游標移出 Callout，確認編輯模式為 Live Preview。若 Reading View 正常，請記錄切換步驟、版本和主題，使用虛構資料重現。

## 開發與授權

使用 Node.js 24（有 nvm 可先執行 `nvm use`），執行 `npm ci`、`npm run package`。[變更紀錄](CHANGELOG.md)列出與 PoC 的差異。目前保留所有權利，公開散布前需確認[授權](LICENSE)。
