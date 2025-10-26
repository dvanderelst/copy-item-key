# Copy Item Key (Zotero 7)

Adds **“Copy Item Key”** to:
- Item right-click menu (copies keys of selected items)
- Tools menu (fallback)

## Build
1. Install Node 22+ (npm included)
2. Install deps: `npm install`
3. Build: `npm run build`
   - XPI appears in `.scaffold/build/`

## Install
Zotero → Tools → Add-ons → gear → **Install Add-on From File…** → select the XPI → restart Zotero.

## Dev notes
- Entry: `src/index.ts` exposes `Zotero.CopyItemKey.hooks = { onStartup, onShutdown }`
- Menu logic: `src/modules/copyItemKey.ts`
- Change output to `zotero://select/...` by editing the `map()` line in `copyItemKey.ts`.

