const { app } = require("electron");
const fs = require("fs");
const path = require("path");

const settingsPath = path.join(app.getPath("userData"), "settings.json");

/** @type {{ theme: "system"|"light"|"dark" }} */
const defaultSettings = {
  theme: "system"
};

const ensureSettingsFile = () => {
  if (!fs.existsSync(settingsPath)) {
    fs.writeFileSync(settingsPath, JSON.stringify(defaultSettings, null, 2));
  }
};

/** @returns {{ theme: "system"|"light"|"dark" }} */
const loadSettings = () => {
  ensureSettingsFile();
  const data = fs.readFileSync(settingsPath);
  return JSON.parse(data);
};

/** @param {{ theme?: "system"|"light"|"dark" }} newSettings */
const saveSettings = (newSettings) => {
  fs.writeFileSync(settingsPath, JSON.stringify(newSettings, null, 2));
};

module.exports = {
  loadSettings,
  saveSettings,
  defaultSettings
};