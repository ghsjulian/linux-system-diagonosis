const { app, BrowserWindow } = require("electron");
const path = require("path");

app.disableHardwareAcceleration();

function createWindow() {
  const win = new BrowserWindow({
    width: 720,
    height: 560,
    resizable: false,
    title: "Linux System Monitor",
    // 🎨 Pass custom icon to window frame and taskbar:
    icon: path.join(__dirname, "linux.png"),
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
    },
  });

  win.loadFile("index.html");
}

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
