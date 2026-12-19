const { app, BrowserWindow, protocol, net, shell } = require("electron");
const path = require("node:path");
const fs = require("node:fs");
const { pathToFileURL } = require("node:url");

protocol.registerSchemesAsPrivileged([
  {
    scheme: "sss",
    privileges: {
      standard: true,
      secure: true,
      supportFetchAPI: true,
      corsEnabled: true,
      stream: true
    }
  }
]);

function getAppFile(urlPath) {
  let pathname;
  try { pathname = decodeURIComponent(urlPath); } catch { pathname = "/"; }
  pathname = pathname.replace(/^\\/+/, "");
  if (!pathname || pathname.endsWith("/")) pathname += "index.html";

  const root = path.resolve(__dirname, "..");
  const target = path.resolve(root, pathname);
  if (target !== root && !target.startsWith(root + path.sep)) return path.join(root, "index.html");
  if (!fs.existsSync(target) || !fs.statSync(target).isFile()) return path.join(root, "index.html");
  return target;
}

async function createWindow() {
  const win = new BrowserWindow({
    width: 1440, height: 900, minWidth: 900, minHeight: 600,
    title: "SSS v2", backgroundColor: "#0b0b12", autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true }
  });

  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith("sss://app/")) return { action: "allow" };
    if (url.startsWith("https://") || url.startsWith("http://")) shell.openExternal(url);
    return { action: "deny" };
  });

  win.webContents.on("will-navigate", (event, url) => {
    if (url.startsWith("sss://app/")) return;
    if (url.startsWith("https://") || url.startsWith("http://")) {
      event.preventDefault();
      shell.openExternal(url);
    }
  });

  await win.loadURL("sss://app/index.html");
}

app.whenReady().then(() => {
  protocol.handle("sss", request => net.fetch(pathToFileURL(getAppFile(new URL(request.url).pathname)).toString()));
  createWindow();
  app.on("activate", () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on("window-all-closed", () => { if (process.platform !== "darwin") app.quit(); });