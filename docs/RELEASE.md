# 發布與上架清單

目前只供本機測試。GitHub Actions 僅執行檢查並保存建置產物，沒有發布權限。使用者可在上架前手動安裝 ZIP。

## 公開前

- 確認作者與年份，並核對 [MIT 授權](../LICENSE)、兩份 README、`package.json` 與 `package-lock.json` 的根套件授權一致。建置時會將完整授權加入 `main.js` 開頭，請一併核對 ZIP 內的檔案。保留 `private: true` 可避免誤發到 npm。
- 重新檢查 [開發者政策](https://docs.obsidian.md/community-directory/developer-policies)、[上架要求](https://docs.obsidian.md/community-directory/submission-requirements-for-plugins) 和 [官方送審流程](https://docs.obsidian.md/plugins/releasing/submit-plugin)。確認名稱與 ID 可用，尚未預留 `note-charts`。若調整 ID，需同步修改腳本、文件與安裝路徑，並提供遷移說明。
- 完成[整合測試](DEVELOPMENT.md)與[行動版檢查](https://docs.obsidian.md/plugins/mobile)。依實測決定最低版本和 `isDesktopOnly`。檢查文件、截圖和 Git 歷史沒有私人資訊，提供公開的支援與問題回報方式。

## 首版素材

- [英文上架文案、圖示與 8 張截圖](listing/README.md)供目錄使用。圖示以 SVG 為來源，另備 PNG。登入後確認圖示欄位支援的格式，依目錄介面選擇分類。上傳前再次檢查尺寸、測試資料和行動版說明。
- [0.1.0 發布說明草稿](releases/0.1.0.md)供 GitHub Release 使用。建立公開儲存庫後，啟用 Issues、確認兩個表單，並依 [SECURITY.md](../SECURITY.md) 啟用 GitHub 私密漏洞通報。
- 確認最終儲存庫網址後，在中英文 README 加入實際的 Release 下載連結。發布時同步更新 CHANGELOG 的日期與未發布標記，並驗證下載和安裝。正式上架後再補上目錄安裝入口。
- 若已有目錄管理頁，可在發布前以 **Review branch** 預先檢查指定分支或提交。詳見[官方審查說明](https://docs.obsidian.md/community-directory/manage-entry)。

## 準備版本

1. 在乾淨工作樹執行 `npm ci`。必要時先修改 `manifest.json` 的最低版本。首版維持 `0.1.0`，跳過升版。後續發布時執行 `npm version patch --no-git-tag-version`，也可將 patch 換成 minor 或 major。版本腳本同步更新 `manifest.json` 與 `versions.json`，不自動建立 commit 或 tag。
2. 更新 CHANGELOG、README 的版本和驗證紀錄，檢查 `package.json`、`package-lock.json`、`manifest.json`、`versions.json`。執行 `npm run package`，手動安裝驗證產物。提交審核過的變更。
3. 獲得公開授權後，將原始碼放到公開 GitHub 儲存庫。預設分支根目錄要有 README.md、LICENSE、manifest.json 和版本對照。確認 CI 成功。
4. 在正確 commit 建立 GitHub Release。標籤必須和 manifest 版本完全一致，例如 `0.1.0`，不可加 `v`。將該版 dist 下的 `main.js`、`manifest.json`、`styles.css` 分別附上。ZIP 可另外提供給手動安裝者。
5. 首次送審時登入 [Obsidian Community](https://community.obsidian.md)，連結 GitHub，依官方流程加入外掛並處理檢查結果。後續更新以符合版本規則的 GitHub Release 提供。發布後另用乾淨測試庫驗證安裝與升級。

若已發布版本有問題，保留舊版安裝檔供手動回退，修正後發布更高版本。勿重寫已公開的版本標籤。
