const { contextBridge, ipcRenderer } = require("electron");

/** @param {"light"|"dark"} theme */
ipcRenderer.on("theme:apply", (_, theme) => {
  document.documentElement.setAttribute("data-theme", theme);
});

contextBridge.exposeInMainWorld("api", {
  loadSettings: () => ipcRenderer.invoke("settings:load"),
  saveSettings: (settings) => ipcRenderer.invoke("settings:save", settings)
});
