// src/modules/copyItemKey.ts

function getSelectedItems(): any[] {
  try {
    const pane = (Zotero as any).getActiveZoteroPane?.();
    return pane?.getSelectedItems?.() || [];
  } catch (_) { return []; }
}

function copyKeysOfSelection() {
  try {
    const items = getSelectedItems();
    if (!items.length) return;

    // Bare keys; if you want select links, replace the map:
    // const text = items.map((it:any)=>`zotero://select/library/items/${it.key}`).join("\n");
    const text = items.map((it: any) => it.key).join("\n");

    (Zotero as any).Utilities.Internal.copyTextToClipboard(text);
    (Zotero as any)?.debug?.(`[copy-item-key] Copied ${items.length} key(s): ${text}`);
  } catch (e) {
    try { (Zotero as any)?.debug?.("[copy-item-key] copy error: " + e); } catch (_) {}
  }
}

function makeMenuitem(doc: Document, id: string, label: string, onCmd: () => void) {
  const mi =
    (doc as any).createXULElement
      ? (doc as any).createXULElement("menuitem")
      : doc.createElement("menuitem");
  mi.setAttribute("id", id);
  mi.setAttribute("label", label);
  mi.addEventListener("command", onCmd);
  return mi;
}

function installToolsMenu(win: Window) {
  try {
    const doc = win.document;
    const ids = ["menu_ToolsPopup", "zotero-menu-tools-popup"];
    let tools: HTMLElement | null = null;
    for (const id of ids) {
      tools = doc.getElementById(id) as HTMLElement | null;
      if (tools) break;
    }
    if (!tools || doc.getElementById("copy-item-key-tools")) return;
    tools.appendChild(makeMenuitem(doc, "copy-item-key-tools", "Copy Item Key", copyKeysOfSelection));
    (Zotero as any)?.debug?.("[copy-item-key] Tools menu installed");
  } catch (e) {
    try { (Zotero as any)?.debug?.("[copy-item-key] Tools menu error: " + e); } catch (_) {}
  }
}

function installItemContextMenu(win: Window) {
  try {
    const doc = win.document;
    const tryInstall = () => {
      const ids = ["zotero-itemmenu", "zotero-items-menu", "zotero-item-menu"];
      for (const id of ids) {
        const menu = doc.getElementById(id);
        if (!menu) continue;
        if (!doc.getElementById("copy-item-key-context")) {
          const mi = makeMenuitem(doc, "copy-item-key-context", "Copy Item Key", copyKeysOfSelection);
          const after = doc.getElementById("zotero-itemmenu-copy");
          if (after && after.parentNode) after.parentNode.insertBefore(mi, after.nextSibling);
          else menu.appendChild(mi);
          (Zotero as any)?.debug?.("[copy-item-key] Context menu installed at id=" + id);
        }
        return;
      }
    };

    // Install now if possible, and also whenever a popup is shown.
    tryInstall();
    doc.addEventListener?.("popupshowing", tryInstall as any, false);
  } catch (e) {
    try { (Zotero as any)?.debug?.("[copy-item-key] Context menu error: " + e); } catch (_) {}
  }
}

export function registerMenu() {
  try {
    const win = (Zotero as any).getMainWindow?.();
    if (!win) {
      (Zotero as any)?.debug?.("[copy-item-key] No main window yet");
      return;
    }
    installToolsMenu(win);
    installItemContextMenu(win);
  } catch (e) {
    try { (Zotero as any)?.debug?.("[copy-item-key] registerMenu error: " + e); } catch (_) {}
  }
}
