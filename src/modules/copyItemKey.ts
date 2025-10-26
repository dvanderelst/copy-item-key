// src/modules/copyItemKey.ts
// Adds “Copy Item Key” to the item right-click menu in Zotero 7.
// Requires the official zotero-plugin-template (which bundles zotero-plugin-toolkit).

import { ztoolkit } from "zotero-plugin-toolkit";

function copyKeysOfSelection() {
  const pane = Zotero.getActiveZoteroPane();
  if (!pane) return;

  const items = pane.getSelectedItems?.() || [];
  if (!items.length) return;

  // Collect keys (one per line). Switch to zotero:// links if preferred (see README).
  const keys = items.map((it: any) => it.key).join("\n");

  // Copy to clipboard and log
  Zotero.Utilities.Internal.copyTextToClipboard(keys);
  Zotero.debug(`[copy-item-key] Copied ${items.length} key(s):\n${keys}`);

  // Best-effort toast (won't crash if ProgressWindow unavailable)
  try {
    new ztoolkit.ProgressWindow("Copy Item Key")
      .createLine({ text: `Copied ${items.length} key(s)` })
      .show();
    // Close quickly
    setTimeout(() => {
      try { (ztoolkit as any).getGlobal("progressWindow")?.close?.(); } catch (_) {}
    }, 900);
  } catch (_) {
    // ignore
  }
}

export function registerMenu() {
  // Register into the item right-click menu in Zotero 7.
  ztoolkit.MenuManager.register(
    "zotero-itemmenu", // item context menu id
    {
      tag: "menuitem",
      id: "copy-item-key-menuitem",
      label: "Copy Item Key",
      onCommand: copyKeysOfSelection,
      insertAfter: "zotero-itemmenu-copy", // place near existing Copy actions
    }
  );

  // Optional: global shortcut (Ctrl/Cmd+Shift+K)
  ztoolkit.ShortcutManager.register([
    {
      id: "copy-item-key-shortcut",
      key: "Accel-Shift-K",
      onCommand: copyKeysOfSelection,
      scope: "main",
    },
  ]);
}
