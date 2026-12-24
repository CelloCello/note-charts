# Note Charts

<p align="center">
  <img src="docs/listing/icon.png" width="100" height="100" alt="Note Charts">
</p>

<p align="center">
  <a href="https://community.obsidian.md/plugins/note-charts"><strong>加入 Obsidian</strong></a> · <a href="#動手試試">動手試試</a> · <a href="examples/gallery.md">15 個範例</a> · <a href="#用-ai-寫筆記">用 AI 寫筆記</a>
</p>

<p align="center">
  <a href="README.md">English</a> · 繁體中文
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/github/license/CelloCello/note-charts?label=license&amp;labelColor=333333&amp;color=555555" alt="MIT 授權"></a>
  <a href="https://github.com/CelloCello/note-charts/releases/latest"><img src="https://img.shields.io/github/v/release/CelloCello/note-charts?label=release&amp;labelColor=333333&amp;color=155249" alt="最新正式版本"></a>
  <a href="https://community.obsidian.md/plugins/note-charts"><img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fobsidianmd%2Fobsidian-releases%2Fmaster%2Fcommunity-plugin-stats.json&amp;query=%24%5B%22note-charts%22%5D.downloads&amp;label=Obsidian%20downloads&amp;labelColor=333333&amp;color=555555" alt="Obsidian 官方下載次數"></a>
  <a href="https://github.com/CelloCello/note-charts/stargazers"><img src="https://img.shields.io/github/stars/CelloCello/note-charts?label=stars&amp;labelColor=333333&amp;color=555555&amp;style=flat" alt="GitHub 星號數"></a>
  <a href="https://github.com/CelloCello/note-charts/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/CelloCello/note-charts/ci.yml?branch=main&amp;label=CI&amp;labelColor=333333" alt="main 分支 CI 狀態"></a>
  <a href="#安裝"><img src="https://img.shields.io/badge/Obsidian-%E2%89%A5%201.15.0-555555?style=flat&amp;labelColor=333333" alt="需要 Obsidian 1.15.0 以上版本"></a>
  <a href="#手機預覽"><img src="https://img.shields.io/badge/platform-desktop%20%7C%20mobile-555555?style=flat&amp;labelColor=333333" alt="支援桌面及手機"></a>
</p>

---

**寫一次表格，隨時看趨勢。** 在 Obsidian 裡，把 Markdown 表格放進 `[!line-chart]` Callout 就會看到折線圖。把任務清單放進 `[!progress]`，勾選任務就會更新進度。

資料都在原本的筆記裡。停用外掛後，表格和清單依然可讀。外掛可離線使用，無需 AI 帳號。

![同一篇筆記，左邊是 Markdown 原文，右邊是 Obsidian 閱讀模式裡的折線圖與任務進度。](docs/screenshots/weekly-practice.zh-TW.png)

[開啟範例筆記](examples/weekly-practice.zh-TW.md) · [深色介面](docs/screenshots/dark.png) · [手機預覽](#手機預覽)

## 動手試試

[安裝外掛](#安裝)後，把下面的 Markdown 貼到新筆記。切換到閱讀模式，或在 Live Preview 將游標移出 Callout。

**從哪一週開始，口說練習時間超過了聽力？**

```markdown
> [!line-chart] 每週練習時間（分鐘）
>
> | 週次 | 口說 | 聽力 |
> | --- | ---: | ---: |
> | W1 | 10 | 45 |
> | W2 | 20 | 40 |
> | W3 | 15 | 50 |
> | W4 | 35 | 45 |
> | W5 | 40 | 50 |
> | W6 | 55 | 45 |

> [!progress] 下次練習
>
> - [x] 選一段短訪談
> - [x] 錄下口頭摘要
> - [ ] 回聽並標記停頓
```

**第六週。** 試著把 `55` 改成 `35`，兩條線就不再交叉。勾選最後一項任務，進度會從 **66.7% 變成 100%**。

點「查看資料表」核對數字，或切換成「橫條圖」逐週比較。切換視圖不會改寫筆記。勾選任務時，Obsidian 會更新原本的核取方塊。

## 挑一種適合的呈現方式

每個 Callout 放一張表或一個清單，其餘內容照平常的 Markdown 寫法就好。標題、表頭和標籤都可以用你慣用的語言。

| 想讓讀者看懂什麼？ | Callout | 內容寫法 |
| --- | --- | --- |
| 趨勢如何變化 | `[!line-chart]` | 2–24 筆等距觀測值，1–3 組數列 |
| 哪個項目最多 | `[!bar-chart]` | 1–9 個類別，每類一個數值 |
| 各項占整體多少 | `[!donut-chart]` | 1–9 個互斥項目，省略合計列 |
| 有哪些重點 | `[!cards]` | 每個項目以 `**標籤** 內容` 開頭 |
| 先做什麼、再做什麼 | `[!steps]` | 從 1 開始的有序清單 |
| 何時發生了什麼 | `[!timeline]` | 依時間排列，每項以 `**日期**` 開頭 |
| 目前完成多少 | `[!progress]` | 任務清單或目標表格 |
| 該選哪個方案 | `[!compare]` | 第一欄寫比較面向，接著放 2–3 個選項 |

![英文介面中的環形圖與堆疊直條圖，左側呈現單週占比，右側比較四週的讀書時間。](docs/listing/desktop/02-charts.png)

[Live Preview](docs/screenshots/live.png) · [目標進度與方案比較](docs/listing/desktop/04-goals.png)

想直接套用範例？到「設定 → Note Charts → AI 整合 → 查看範例」，從 [15 個範例](examples/gallery.md) 選一個，再按「複製 Markdown」。可先[查看預覽](docs/listing/desktop/05-examples.png)或[看原始碼](docs/screenshots/en/source.png)。範例資料皆為虛構。

## 手機預覽

同一份筆記在窄螢幕會自動調整排版。例如[桌面並排的步驟](docs/listing/desktop/03-plan.png)在手機上會改為直排。以下是 Obsidian 手機模擬器的英文畫面。

<p>
  <a href="docs/listing/mobile/01-study-time.png"><img src="docs/listing/mobile/01-study-time.png" width="32%" alt="環形圖與任務進度"></a>
  <a href="docs/listing/mobile/02-steps.png"><img src="docs/listing/mobile/02-steps.png" width="32%" alt="直排步驟與核取方塊"></a>
  <a href="docs/listing/mobile/03-settings.png"><img src="docs/listing/mobile/03-settings.png" width="32%" alt="動畫偏好與 AI 整合設定"></a>
</p>

## 語法與限制

<details>
<summary><strong>橫條圖還是環形圖？</strong> 試著用同一份讀書紀錄回答兩個問題。</summary>

哪個活動最花時間？橫條依表格順序排列，想看排名可以先把數值最大的項目放在第一列。

```markdown
> [!bar-chart] 本週讀書時間
>
> | 活動 | 分鐘 |
> | --- | ---: |
> | 閱讀 | 120 |
> | 筆記 | 50 |
> | 複習 | 30 |
```

閱讀占了多少時間？只要換掉 Callout 類型，環形圖就會算出每個項目的占比。這週讀書 200 分鐘，閱讀用了 120 分鐘，占 **60%**。

```markdown
> [!donut-chart] 本週讀書時間
>
> | 活動 | 分鐘 |
> | --- | ---: |
> | 閱讀 | 120 |
> | 筆記 | 50 |
> | 複習 | 30 |
```

[查看環形圖與目標進度的英文畫面](docs/screenshots/en/donut.png)

</details>

<details>
<summary><strong>圖表選項、單位與資料限制</strong></summary>

- `[!bar-chart|vertical]` 顯示單欄直條圖。用 `[!bar-chart|grouped]` 並排比較同單位的 2–3 組數值。各組互斥且可相加時，可用 `[!bar-chart|stacked]` 堆疊。三種排列都支援 1–9 個類別。
- 折線圖預設從零開始。要觀察細微差異，可用 `[!line-chart|focus]`，圖表會標示非零的縱軸起點。點按、移入滑鼠或聚焦後按左右方向鍵，可以查看折線與直條圖的完整標籤和數值。
- 表頭和第一欄的標籤不可留空。單位寫在數值表頭末端，例如 `前測（秒）`。全形和半形括號都可以，單位區分大小寫。若括號裡的單位衝突，外掛會保留表格，不會自行換算。
- 百分比的每個數值表頭都以 `（%）` 或 `(%)` 結尾，38% 填 `38`。百分比環形圖必須合計 100。使用 `(mm:ss)` 時填入整數秒，例如 `1540` 會顯示為 `25:40`。
- 使用 `12.5` 這類非負數字，省略千分位、貨幣符號和科學記號。最大值需介於 10⁻¹² 與 9,007,199,254,740,991 之間。遇到缺值、負數或全零的資料，會保留表格。
- 要加一句圖說，可以寫在表格上方，前後各留一行只有 `>` 的空白行。

</details>

<details>
<summary><strong>水平步驟、目標進度與窄螢幕</strong></summary>

```markdown
> [!steps|horizontal] 15 分鐘複習
>
> 1. **回想** 用 3 分鐘列出關鍵詞。
> 2. **自測** 用 9 分鐘作答。
> 3. **訂正** 用 3 分鐘補強漏掉的觀念。
```

可用內容寬度小於 520 CSS 像素，或超過四個步驟時，水平步驟會轉為直排。比較表在窄螢幕上會重複標示選項名稱。[窄欄步驟](docs/screenshots/small1.png) · [窄欄比較](docs/screenshots/small2.png)

任務進度會將父任務和子任務各計一次，項目之間可以留空白行。若要記錄量化目標，表格依序填項目、目前值、目標值與選填的單位。目前值須為非負數，目標值須大於零。超標時色條會填滿，百分比仍顯示實際進度。

</details>

## 用 AI 寫筆記

**Note Charts 可以完全離線使用。** 外掛不會連線到 AI 服務或上傳筆記。平常有請 AI 幫忙整理資料的話，可以把同一套寫法交給它。

1. 在「設定 → Note Charts → AI 整合」選「複製提示詞」，或從命令面板執行「Note Charts: 複製 AI 寫作指引」。
2. 把[提示詞](docs/PROMPT.md)和資料貼給 AI。可以試著說「用繁體中文整理這份練習紀錄，用折線圖呈現每週變化，最後列出下一次要做的事。」
3. 將結果貼回 Obsidian，對照原始資料核對數字。

[桌面設定頁](docs/screenshots/setting.png) · [手機設定頁（模擬）](docs/screenshots/setting-mobile.png) · [AI 筆記寫作指南](docs/AI-WRITING.md)

<details>
<summary><strong>讓常用的 AI 助手記住寫作方式</strong></summary>

「複製規則」提供一段 [Vault 寫作規則](docs/VAULT-RULES.md)，檢閱後可手動合併到 `AGENTS.md`。提示詞和規則統一使用英文，並請 AI 依你指定的語言撰寫筆記。中文介面會顯示繁體中文說明與範例，其他語言使用英文。

「複製安裝指令」供選用的 [Codex Skill](skills/note-charts/SKILL.md) 使用。先檢閱指令與 Skill，再於 macOS 或 Linux 的終端機切換到可信任的 Note Charts 原始碼根目錄執行。外掛安裝 ZIP 沒有附上 Skill。

指令會將 `skills/note-charts` 連結到 `~/.agents/skills/note-charts`，供該使用者的 Codex 專案使用。既有安裝會保留。請保留原始碼目錄，之後對 Skill 的修改會透過連結生效。外掛只會複製文字，不會執行指令或改寫 AI 設定。

</details>

## 隱私與安全

Note Charts 在本機呈現筆記，不需要帳號或 API 金鑰，不發送網路請求，也不收集使用資料。

- **剪貼簿**　只有在你按下複製按鈕或執行複製指令時，外掛才會用你選擇的內建文字取代剪貼簿原有內容。外掛不會讀取或監聽剪貼簿。
- **AI 整合**　你可以複製寫作提示詞、Vault 規則或 Markdown 範例。外掛不會把筆記傳給 AI 服務。貼到外部 AI 助手前，請先確認要分享的內容。
- **安裝 Skill**　「複製安裝指令」只會複製 Shell 指令，外掛不會執行它。若要自行執行，請先檢查指令與原始碼目錄。

如需私下通報安全漏洞，請參閱[安全政策](SECURITY.md)。

## 安裝

**[加入 Obsidian](https://community.obsidian.md/plugins/note-charts)** · 需要 Obsidian 1.15.0 以上版本。

也可以直接在 Obsidian 內安裝。

1. 開啟「設定 → 社群外掛」，若出現提示，請先允許使用社群外掛。
2. 選擇「瀏覽」，搜尋 Sero 開發的 **Note Charts**。
3. 點選「安裝」，完成後點選「啟用」。

桌面和手機若使用不同的設定目錄，需要分別安裝。截圖來自 macOS 的 Obsidian 1.15.0 與手機模擬模式。iOS 和 Android 實體裝置仍待驗證。

<details>
<summary><strong>手動安裝</strong></summary>

1. 從 [GitHub 最新版本](https://github.com/CelloCello/note-charts/releases/latest) 下載並解壓縮 `note-charts-<版本號>.zip`，或[自行建置](#自行建置)。
2. 關閉 Vault，把解壓縮後的 `note-charts` 資料夾放進 `.obsidian/plugins/`。若裝置使用其他設定目錄，請改用該目錄。
3. 重新開啟 Vault，在「設定 → 社群外掛」允許使用社群外掛，再啟用 Note Charts。

- 找不到外掛時，確認 `main.js`、`manifest.json`、`styles.css` 直接放在 `plugins/note-charts/`，避免多包一層資料夾。若有安裝舊的 `note-charts-poc`，請先停用。
- 更新時先停用外掛，備份並替換這三個檔案，再重新啟用。保留 `data.json` 即可保留偏好設定。移除時先停用，再刪除外掛自己的資料夾。

</details>

<details>
<summary><strong>更新、偏好設定與疑難排解</strong></summary>

- 透過社群外掛安裝的使用者，可在「設定 → 社群外掛」檢查更新或移除 Note Charts。
- 在「設定 → Note Charts → 啟用動畫」可以關閉動態效果。系統的「減少動態效果」設定優先。
- 只看到表格時，請檢查每行開頭的 `>`、空白行、欄數與單位。Source mode 會顯示原文。使用 Live Preview 時，請將游標移出 Callout。

</details>

## 自行建置

使用 Node.js 24，在專案根目錄執行以下指令。

```sh
npm ci
npm run package
```

指令會執行程式碼與格式檢查、測試、型別檢查及建置，並將 ZIP 和安裝檔輸出至 `dist/`。建置過程不會修改 Vault。

[變更紀錄](CHANGELOG.md) · [開發與測試](docs/DEVELOPMENT.md) · [發布清單](docs/RELEASE.md) · [MIT 授權](LICENSE) © 2026 Sero

[參與開發](CONTRIBUTING.md) · [安全問題通報](SECURITY.md)
