// src/index.ts
import { registerMenu } from "./modules/copyItemKey";

// Hooks expected by the scaffold: onStartup / onShutdown
async function onStartup() {
  try { (Zotero as any).debug?.("[copy-item-key] onStartup called"); } catch {}
  try { await (Zotero as any).uiReadyPromise?.catch?.(() => {}); } catch {}
  try {
    registerMenu();
    (Zotero as any).debug?.("[copy-item-key] registerMenu invoked");
  } catch (e) {
    try { (Zotero as any).debug?.("[copy-item-key] registerMenu error: " + e); } catch {}
  }
}

function onShutdown() {
  try { (Zotero as any).debug?.("[copy-item-key] onShutdown"); } catch {}
}

// Expose the exact global the scaffold looks for:
(Zotero as any).CopyItemKey = (Zotero as any).CopyItemKey || {};
(Zotero as any).CopyItemKey.hooks = { onStartup, onShutdown };

// Also export (not strictly required, but harmless)
export { onStartup, onShutdown };
