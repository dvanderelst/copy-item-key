// src/background.ts
// Minimal startup hook that registers our context-menu item.

import { registerMenu } from "./modules/copyItemKey";

export function onStartup() {
  registerMenu();
}

export function onShutdown() {
  // nothing to clean up
}
