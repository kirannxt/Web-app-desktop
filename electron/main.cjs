"use strict";

const { app, BrowserWindow, dialog, ipcMain, protocol, net, shell } = require("electron");
const { autoUpdater } = require("electron-updater");
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

const APP_SCHEME = "app";
const APP_HOST = "saibooks";
const OUT_DIR = path.resolve(__dirname, "..", "out");

protocol.registerSchemesAsPrivileged([
  {
    scheme: APP_SCHEME,
    privileges: {
      standard: true,
      secure: true,
      supportFetchAPI: true,
      corsEnabled: true,
    },
  },
]);

function resolveStaticFile(requestUrl) {
  const url = new URL(requestUrl);
  const rawPath = decodeURIComponent(url.pathname || "/");
  const relativePath = rawPath.replace(/^\/+/, "");
  const candidate = path.resolve(OUT_DIR, relativePath);

  if (candidate !== OUT_DIR && !candidate.startsWith(OUT_DIR + path.sep)) {
    return path.join(OUT_DIR, "404.html");
  }

  if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
    return candidate;
  }

  const indexCandidate = path.join(candidate, "index.html");
  if (fs.existsSync(indexCandidate) && fs.statSync(indexCandidate).isFile()) {
    return indexCandidate;
  }

  const htmlCandidate = `${candidate}.html`;
  if (fs.existsSync(htmlCandidate) && fs.statSync(htmlCandidate).isFile()) {
    return htmlCandidate;
  }

  const fallback404 = path.join(OUT_DIR, "404.html");
  if (fs.existsSync(fallback404)) {
    return fallback404;
  }

  return path.join(OUT_DIR, "index.html");
}

function registerStaticProtocol() {
  protocol.handle(APP_SCHEME, (request) => {
    const filePath = resolveStaticFile(request.url);
    return net.fetch(pathToFileURL(filePath).toString());
  });
}

function setupAutoUpdater(win) {
  if (!app.isPackaged) return;

  autoUpdater.autoDownload = true;
  autoUpdater.autoInstallOnAppQuit = true;

  autoUpdater.on("error", (err) => {
    console.error("[auto-updater]", err?.message ?? err);
  });

  autoUpdater.on("update-downloaded", async (info) => {
    if (win.isDestroyed()) return;
    const { response } = await dialog.showMessageBox(win, {
      type: "info",
      title: "Update Ready",
      message: `SaiBooks Pro v${info.version} has been downloaded.`,
      detail: "Restart the app now to load the latest pages and updates?",
      buttons: ["Restart & Update", "Later"],
      defaultId: 0,
      cancelId: 1,
    });
    if (response === 0) {
      autoUpdater.quitAndInstall();
    }
  });

  autoUpdater.checkForUpdates().catch((err) => {
    console.error("[auto-updater]", err?.message ?? err);
  });
}

function createMainWindow() {
  const win = new BrowserWindow({
    title: "SaiBooks Pro",
    width: 1360,
    height: 840,
    minWidth: 1024,
    minHeight: 680,
    show: false,
    autoHideMenuBar: true,
    backgroundColor: "#eff6ff",
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  win.once("ready-to-show", () => {
    win.show();
    setupAutoUpdater(win);
  });

  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith("https://") || url.startsWith("http://")) {
      shell.openExternal(url);
    }
    return { action: "deny" };
  });

  win.on("app-command", (_event, cmd) => {
    if (cmd === "browser-backward" && win.webContents.navigationHistory?.canGoBack()) {
      const currentPath = new URL(win.webContents.getURL()).pathname;
      if (currentPath !== "/") {
        win.webContents.navigationHistory.goBack();
      }
    }
  });

  const devUrl = process.env.ELECTRON_DEV_URL;
  if (devUrl) {
    win.loadURL(devUrl);
  } else {
    win.loadURL(`${APP_SCHEME}://${APP_HOST}/`);
  }
}

app.whenReady().then(() => {
  ipcMain.on("app:clear-history", (event) => {
    event.sender.navigationHistory?.clear?.();
  });

  if (!process.env.ELECTRON_DEV_URL) {
    registerStaticProtocol();
  }
  createMainWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createMainWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
