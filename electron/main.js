const { app, BrowserWindow, ipcMain, Menu, nativeTheme } = require("electron");
const path = require("path");
const { loadSettings, saveSettings } = require("./settingsStore");

/** @type {Electron.BrowserWindow | null} */
let mainWindow = null;

/** @param {string} theme */
const applyNativeTheme = (theme) => {
  if (theme === "system") {
    nativeTheme.themeSource = "system";
  } else if (theme === "light") {
    nativeTheme.themeSource = "light";
  } else if (theme === "dark") {
    nativeTheme.themeSource = "dark";
  } else {
    nativeTheme.themeSource = "system";
  }
};

/** @param {"system"|"light"|"dark"} storedTheme @returns {"light"|"dark"} */
const resolveTheme = (storedTheme) => {
  if (storedTheme === "system") {
    return nativeTheme.shouldUseDarkColors ? "dark" : "light";
  }
  return storedTheme;
};

const applyThemeToRenderer = () => {
  if (mainWindow === null) {
    return;
  };
  const settings = loadSettings();
  const resolved = resolveTheme(settings.theme);
  mainWindow.webContents.send("theme:apply", resolved);
};

const createWindow = () => {
  const settings = loadSettings();
  applyNativeTheme(settings.theme);

  mainWindow = new BrowserWindow({
    width: 1000,
    height: 700,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true
    }
  });

  mainWindow.webContents.on("did-finish-load", () => {
    applyThemeToRenderer();
  });

  mainWindow.loadURL("http://localhost:3000");

  Menu.setApplicationMenu(null);
}

app.whenReady().then(() => {
  createWindow();

  nativeTheme.on("updated", () => {
    const settings = loadSettings();
    if (settings.theme === "system") {
      applyThemeToRenderer();
    }
  });

  ipcMain.handle("settings:load", () => loadSettings());

  ipcMain.handle("settings:save", (_, settings) => {
    saveSettings(settings);
    if (settings.theme) {
      applyNativeTheme(settings.theme);
    }
    applyThemeToRenderer();
    return true;
  });

});
