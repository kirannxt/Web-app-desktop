"use strict";

const { app, BrowserWindow, ipcMain, protocol, net, shell } = require("electron");
const { autoUpdater } = require("electron-updater");
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

const APP_SCHEME = "app";
const APP_HOST = "saibooks";
const OUT_DIR = path.resolve(__dirname, "..", "out");

let mainWin = null;
let updateState = {
  status: "idle",
  version: app.getVersion(),
  availableVersion: null,
  percent: 0,
  message: null,
};

function broadcastUpdateState(patch) {
  updateState = { ...updateState, ...patch, version: app.getVersion() };
  if (mainWin && !mainWin.isDestroyed()) {
    mainWin.webContents.send("app:update-status", updateState);
    if (updateState.status === "downloading") {
      mainWin.setProgressBar(Math.max(0.05, Math.min(1, updateState.percent / 100)));
    } else {
      mainWin.setProgressBar(-1);
    }
  }
}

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

function initAutoUpdater() {
  if (!app.isPackaged) return;

  autoUpdater.autoDownload = true;
  autoUpdater.autoInstallOnAppQuit = true;

  autoUpdater.on("checking-for-update", () => {
    broadcastUpdateState({ status: "checking", percent: 0, message: null });
  });

  autoUpdater.on("update-available", (info) => {
    broadcastUpdateState({
      status: "downloading",
      availableVersion: info?.version ?? null,
      percent: 0,
      message: null,
    });
  });

  autoUpdater.on("update-not-available", () => {
    broadcastUpdateState({
      status: "up-to-date",
      availableVersion: null,
      percent: 0,
      message: "You are on the latest version.",
    });
  });

  autoUpdater.on("download-progress", (progress) => {
    broadcastUpdateState({
      status: "downloading",
      percent: Math.round(progress?.percent ?? 0),
    });
  });

  autoUpdater.on("update-downloaded", (info) => {
    broadcastUpdateState({
      status: "downloaded",
      availableVersion: info?.version ?? updateState.availableVersion,
      percent: 100,
      message: "Update ready. Restart to apply silently.",
    });
  });

  autoUpdater.on("error", (err) => {
    console.error("[auto-updater]", err?.message ?? err);
    broadcastUpdateState({
      status: "error",
      percent: 0,
      message: err?.message ?? "Update check failed.",
    });
  });
}

function checkForUpdatesQuietly() {
  if (!app.isPackaged) {
    broadcastUpdateState({
      status: "up-to-date",
      message: "Auto-updates run in the installed desktop app.",
    });
    return Promise.resolve(updateState);
  }
  return autoUpdater
    .checkForUpdates()
    .then(() => updateState)
    .catch((err) => {
      console.error("[auto-updater]", err?.message ?? err);
      broadcastUpdateState({
        status: "error",
        message: err?.message ?? "Unable to check for updates.",
      });
      return updateState;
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

  mainWin = win;

  win.once("ready-to-show", () => {
    win.show();
    if (app.isPackaged) {
      checkForUpdatesQuietly();
    }
  });

  win.on("closed", () => {
    if (mainWin === win) mainWin = null;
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
  initAutoUpdater();

  ipcMain.on("app:clear-history", (event) => {
    event.sender.navigationHistory?.clear?.();
  });

  ipcMain.handle("app:get-update-state", () => updateState);
  ipcMain.handle("app:check-for-updates", () => checkForUpdatesQuietly());
  ipcMain.handle("app:install-update", () => {
    if (app.isPackaged && updateState.status === "downloaded") {
      // isSilent = true (/S), isForceRunAfter = true (--force-run)
      autoUpdater.quitAndInstall(true, true);
    }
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
