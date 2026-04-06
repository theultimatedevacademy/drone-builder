import { app, BrowserWindow } from "electron";
import path from "path";
import fs from "fs";
import started from "electron-squirrel-startup";
import { initPrisma } from "../core/db/prisma";
import { registerDroneIPC } from "./ipc/drone";

// Handle Windows install/uninstall shortcuts
if (started) {
  app.quit();
}

let mainWindow: BrowserWindow | null = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1000,
    height: 700,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
    },
  });

  if (MAIN_WINDOW_VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(MAIN_WINDOW_VITE_DEV_SERVER_URL);
    mainWindow.webContents.openDevTools(); // dev only
  } else {
    mainWindow.loadFile(
      path.join(__dirname, `../renderer/${MAIN_WINDOW_VITE_NAME}/index.html`),
    );
  }
}

// ✅ Initialize Prisma safely
function setupDatabase() {
  const isDev = process.env.NODE_ENV === "development";

  let dbPath: string;

  if (isDev) {
    dbPath = "file:./db/drone.db";
  } else {
    const userDataPath = app.getPath("userData");

    // Ensure directory exists
    if (!fs.existsSync(userDataPath)) {
      fs.mkdirSync(userDataPath, { recursive: true });
    }

    dbPath = `file:${path.join(userDataPath, "drone.db")}`;
  }

  console.log("Using DB at:", dbPath);

  initPrisma(dbPath);
}

// ✅ Correct lifecycle usage
app.whenReady().then(() => {
  setupDatabase(); // 🔥 MUST happen before app logic
  registerDroneIPC();
  createWindow();
});

// macOS behavior
app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

// Quit app (except macOS)
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
