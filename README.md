# 簡易背單字卡（純前端）

這是一個純 HTML / CSS / JavaScript 的小工具（無框架），包含主畫面與管理介面：

- [index.html](index.html)：卡片翻頁畫面，點擊卡片可翻面，左右鍵或按鈕切換單字。
- [manage.html](manage.html)：管理單字頁面，可新增/編輯/刪除單字。

功能要點：
- 單字儲存在 `localStorage`（key=`vocabWords`）。
- 管理頁有「自動填入」按鈕，會呼叫公開的字典 API（dictionaryapi.dev）與 MyMemory 翻譯 API，嘗試填入詞性、例句、字根/來源與中文翻譯。

使用方式：
1. 直接在靜態伺服器上開啟 `index.html`（或在本機以檔案方式開啟）。
2. 點「管理單字」進入 `manage.html`，新增或編輯單字。點「自動填入」可嘗試從線上 API 取得資料。

注意：API 為公開免費服務，可能有 CORS 或速率限制；若自動填入失敗，請稍後重試或手動填寫欄位。
# abcghj
英文單字
