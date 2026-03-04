import type { Settings } from "./settings";

declare global {
  interface Window {
    api?: {
      loadSettings: () => Promise<Settings>;
      saveSettings: (settings: Settings) => Promise<boolean>;
    };
  }
}
