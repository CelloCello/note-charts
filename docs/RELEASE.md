# 發布與上架清單

[CI](../.github/workflows/ci.yml) 在分支推送、Pull Request 和手動執行時檢查並打包，只有讀取權限。新推送的數字版本標籤會觸發 [Release draft](../.github/workflows/release.yml)，重用同一套 CI，再由獨立工作建立來源證明與草稿。正式發布由維護者手動完成。

## 公開前

- 確認作者與年份，並核對 [MIT 授權](../LICENSE)、兩份 README、`package.json` 與 `package-lock.json` 的根套件授權一致。建置時會將完整授權加入 `main.js` 開頭，請一併核對 ZIP 內的檔案。保留 `private: true` 可避免誤發到 npm。
- 重新檢查 [開發者政策](https://docs.obsidian.md/community-directory/developer-policies)、[上架要求](https://docs.obsidian.md/community-directory/submission-requirements-for-plugins) 和 [官方送審流程](https://docs.obsidian.md/plugins/releasing/submit-plugin)。確認名稱與 ID 可用，尚未預留 `note-charts`。若調整 ID，需同步修改腳本、文件與安裝路徑，並提供遷移說明。
- 完成[整合測試](DEVELOPMENT.md)與[行動版檢查](https://docs.obsidian.md/plugins/mobile)。依實測決定最低版本和 `isDesktopOnly`。檢查文件、截圖和 Git 歷史沒有私人資訊，提供公開的支援與問題回報方式。

## 首版素材

- [英文上架文案、圖示與 8 張截圖](listing/README.md)供目錄使用。圖示以 SVG 為來源，另備 PNG。登入後確認圖示欄位支援的格式，依目錄介面選擇分類。上傳前再次檢查尺寸、測試資料和行動版說明。
- [0.1.0 發布說明](releases/0.1.0.md)供 GitHub Release 使用。建立公開儲存庫後，啟用 Issues、確認兩個表單，並依 [SECURITY.md](../SECURITY.md) 啟用 GitHub 私密漏洞通報。
- 確認最終儲存庫網址後，在中英文 README 加入實際的 Release 下載連結。發布時同步更新 CHANGELOG 的日期與未發布標記，並驗證下載和安裝。正式上架後再補上目錄安裝入口。
- 若已有目錄管理頁，可在發布前以 **Review branch** 預先檢查指定分支或提交。詳見[官方審查說明](https://docs.obsidian.md/community-directory/manage-entry)。

## 更新版本

1. 在乾淨工作樹執行 `npm ci`。若要調整最低相容版本，先更新 `manifest.json` 的 `minAppVersion`。執行 `npm version patch --no-git-tag-version`（也可用 minor 或 major），確認 manifest、版本對照、package 和 lockfile 已同步。
2. 更新 CHANGELOG、兩份 README 和測試紀錄。執行 `npm run package`，在隔離 Vault 驗證後提交，推送分支並確認 CI 成功。
3. 確定準備建立草稿時，在已核對的提交使用與 manifest 完全相同的全新 `x.y.z` 標籤，不加 `v`。一次只推送一個版本標籤。不要移動或重推已發布的標籤。
4. 在 Actions 確認 Release draft 成功。流程會檢查版本、同名草稿與正式版、ZIP 檔案清單及各檔內容，並為 `main.js`、`manifest.json`、`styles.css` 和安裝 ZIP 產生 GitHub Artifact Attestations。來源證明會送到 GitHub，草稿仍需手動發布。
5. 登入 GitHub，在 Releases 檢閱草稿，補充自動產生的版本說明。下載四個附件，在下載目錄逐一驗證來源，再將 ZIP 安裝到獨立 Vault，測試 Reading view、Live Preview 與停用還原。

```sh
version=$(jq -r .version manifest.json)
for file in main.js manifest.json styles.css "note-charts-$version.zip"; do
  gh attestation verify "$file" --repo CelloCello/note-charts || exit 1
done
```

6. 確認無誤後，由維護者在 GitHub 手動選 **Publish release**。在 [Obsidian Community](https://community.obsidian.md/) 確認更新與審核狀態，並驗證公開下載。

若執行失敗，先查看 Actions 日誌。同名 Release 或草稿存在時流程會停止。若附件僅部分上傳，請檢查原草稿，僅補上同一次建置且已驗證的缺少檔案。已發布版本若有問題，請保留原標籤並以較高版本修正。
