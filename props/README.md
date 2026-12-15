# drive/public/props — 擺件的 GLB 模型

這個資料夾裡的檔案**不要手改**：

| 路徑 | 來源 | 指令 |
|---|---|---|
| `<id>.glb`、`manifest.json` | Blender 做的模型，`C:/game-assets/tranquil-drive/props/`（另一個私人 repo） | `npm run props:drive`（`drive/scripts/sync-props.mjs`） |
| `er/*.glb`、`er/manifest.json` | 從 Explosive Racing 的 `public/models/` 挑出來重複使用的模型 | `npm run erprops:drive`（`drive/scripts/sync-er-props.mjs`） |

遊戲與相簿（`drive/props.html`）開始時呼叫 `loadOverrides()`（`drive/src/world/lib/overrides.ts`）：
`manifest.json` 的 `files` 裡每個 `<id>.glb` 會換掉目錄裡同 id 的程式版擺件；沒有 manifest 或某個檔載不起來就用程式版。

- 模型的規格（命名、LOD、材質、特殊節點）：`drive/docs/blender-asset-list.md`
- 逐個模型的調整（縮放、轉向）、評分、要不要用：`drive/src/world/lib/blender.ts` 的 `BLENDER_SPECS`
- 檢查後「先不用」的模型與退件原因：`drive/scripts/sync-props.mjs` 的 `HOLD`（那些檔不會複製進來）
- 比較程式版與 GLB：相簿的「Blender 對照」頁；`node drive/scripts/sync-props.mjs --all` 會連先不用的也複製進來看（看完不加 `--all` 再跑一次，不要 commit）

模型載進來之後會被**烤成頂點色格式**、跟程式做的擺件共用同一組 5 個材質，所以可以合併成同一批 draw call。
