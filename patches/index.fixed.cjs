"use strict";

const v8 = require("node:v8");
const os = require("node:os");
try { v8.setFlagsFromString("--max_old_space_size=4096"); } catch {}
try { v8.setFlagsFromString("--expose_gc"); } catch {}


const Module = require("node:module");
const path = require("node:path");
const util = require("node:util");
const { EventEmitter } = require("node:events");
const rawElectron = require("electron");
const fs = require("node:fs");
const fsp = require("node:fs/promises");
const crypto = require("node:crypto");
const childProcess = require("node:child_process");
const http = require("node:http");
const https = require("node:https");

const APP_DISPLAY_NAME = "Mipec ShanFlow";

const NATIVE_UI_MAP = new Map([
  ["File", "Tệp"],
  ["Edit", "Chỉnh sửa"],
  ["View", "Hiển thị"],
  ["Window", "Cửa sổ"],
  ["Help", "Trợ giúp"],
  ["Settings…", "Cài đặt…"],
  ["Settings...", "Cài đặt..."],
  ["Preferences…", "Tùy chọn…"],
  ["Check for Updates…", "Kiểm tra cập nhật…"],
  ["Check for Updates...", "Kiểm tra cập nhật..."],
  ["Undo", "Hoàn tác"],
  ["Redo", "Làm lại"],
  ["Cut", "Cắt"],
  ["Copy", "Sao chép"],
  ["Paste", "Dán"],
  ["Paste and Match Style", "Dán và khớp định dạng"],
  ["Delete", "Xóa"],
  ["Select All", "Chọn tất cả"],
  ["Reload", "Tải lại"],
  ["Force Reload", "Buộc tải lại"],
  ["Toggle Developer Tools", "Bật/tắt Công cụ nhà phát triển"],
  ["Actual Size", "Kích thước thực"],
  ["Zoom In", "Phóng to"],
  ["Zoom Out", "Thu nhỏ"],
  ["Toggle Full Screen", "Bật/tắt Toàn màn hình"],
  ["Minimize", "Thu nhỏ"],
  ["Zoom", "Thu phóng"],
  ["Close", "Đóng"],
  ["Close Window", "Đóng cửa sổ"],
  ["Quit", "Thoát"],
  ["Exit", "Thoát"],
  ["Cancel", "Hủy"],
  ["Later", "Để sau"],
  ["Restart", "Khởi động lại"],
  ["Download", "Tải xuống"],
  ["File viewer", "Trình xem tệp"],
  ["Review changes", "Xem lại thay đổi"],
  ["Tool window", "Cửa sổ công cụ"],
  ["Hide ShanFlow", "Ẩn Mipec ShanFlow"],
  ["Hide Mipec ShanFlow", "Ẩn Mipec ShanFlow"],
  ["Quit ShanFlow", "Thoát Mipec ShanFlow"],
  ["Quit Mipec ShanFlow", "Thoát Mipec ShanFlow"],
  ["Restart ShanFlow to update.", "Khởi động lại Mipec ShanFlow để cập nhật."],
  ["You're up to date", "Bạn đang dùng phiên bản mới nhất"],
  ["Couldn't check for updates", "Không thể kiểm tra cập nhật"],
  ["Check your connection and try again.", "Hãy kiểm tra kết nối mạng và thử lại."],
  ["the update check asked from the menu failed", "Kiểm tra cập nhật từ menu thất bại"]
]);

function localizeUiText(val) {
  if (typeof val !== "string" || !val) return val;
  if (NATIVE_UI_MAP.has(val)) return NATIVE_UI_MAP.get(val);
  let out = val;
  if (out.includes("ShanFlow")) {
    out = out.replace(/(?<!Mipec )ShanFlow/g, APP_DISPLAY_NAME);
  }
  out = out
    .replace(/^Quit Mipec ShanFlow\??$/, (m) => m.endsWith("?") ? "Thoát Mipec ShanFlow?" : "Thoát Mipec ShanFlow")
    .replace(/^Hide Mipec ShanFlow$/, "Ẩn Mipec ShanFlow")
    .replace(/is the newest version\.$/, "là phiên bản mới nhất.")
    .replace(/is available$/, "đã sẵn sàng")
    .replace(/is ready$/, "đã sẵn sàng");
  return out;
}

if (rawElectron && rawElectron.app && typeof rawElectron.app.on === "function") {
  rawElectron.app.on("browser-window-created", (_event, win) => {
    try {
      const cur = win.getTitle();
      if (cur) {
        const next = localizeUiText(cur);
        if (next !== cur) win.setTitle(next);
      } else {
        win.setTitle(APP_DISPLAY_NAME);
      }
      const origSetTitle = win.setTitle.bind(win);
      win.setTitle = (title) => origSetTitle(localizeUiText(title));
      win.webContents.on("page-title-updated", (ev, title) => {
        const next = localizeUiText(title);
        if (next !== title) {
          ev.preventDefault();
          origSetTitle(next);
        }
      });
    } catch {}
  });
}

function isUpdaterMenuLabel(label) {
  return typeof label === "string" && /check for updates|kiểm tra cập nhật/i.test(label);
}

function localizeMenuTemplate(items) {
  if (!Array.isArray(items)) return items;
  const out = [];
  for (const item of items) {
    if (!item || typeof item !== "object") {
      out.push(item);
      continue;
    }
    if (isUpdaterMenuLabel(item.label)) continue;
    const copy = { ...item };
    if (copy.label) copy.label = localizeUiText(copy.label);
    if (copy.sublabel) copy.sublabel = localizeUiText(copy.sublabel);
    if (copy.toolTip) copy.toolTip = localizeUiText(copy.toolTip);
    if (Array.isArray(copy.submenu)) copy.submenu = localizeMenuTemplate(copy.submenu);
    out.push(copy);
  }
  return out;
}

const patchedMenu = rawElectron.Menu
  ? new Proxy(rawElectron.Menu, {
      get(target, prop, receiver) {
        if (prop === "buildFromTemplate") {
          return (template) => target.buildFromTemplate(localizeMenuTemplate(template));
        }
        const val = Reflect.get(target, prop, receiver);
        return typeof val === "function" ? val.bind(target) : val;
      }
    })
  : rawElectron.Menu;

function mapDialogArgs(args) {
  return args.map((a) => {
    if (!a || typeof a !== "object" || a.webContents) return a;
    const c = { ...a };
    if (c.title) c.title = localizeUiText(c.title);
    if (c.message) c.message = localizeUiText(c.message);
    if (c.detail) c.detail = localizeUiText(c.detail);
    if (Array.isArray(c.buttons)) c.buttons = c.buttons.map(localizeUiText);
    return c;
  });
}

const patchedDialog = rawElectron.dialog
  ? new Proxy(rawElectron.dialog, {
      get(target, prop, receiver) {
        if (prop === "showMessageBox") return (...args) => target.showMessageBox(...mapDialogArgs(args));
        if (prop === "showMessageBoxSync") return (...args) => target.showMessageBoxSync(...mapDialogArgs(args));
        if (prop === "showErrorBox") return (title, content) => target.showErrorBox(localizeUiText(title), localizeUiText(content));
        const val = Reflect.get(target, prop, receiver);
        return typeof val === "function" ? val.bind(target) : val;
      }
    })
  : rawElectron.dialog;

const OrigNotification = rawElectron.Notification;
const patchedNotification = OrigNotification
  ? new Proxy(OrigNotification, {
      construct(target, argArray, newTarget) {
        const args = [...argArray];
        if (args[0] && typeof args[0] === "object") {
          args[0] = { ...args[0] };
          if (args[0].title) args[0].title = localizeUiText(args[0].title);
          if (args[0].body) args[0].body = localizeUiText(args[0].body);
        }
        return Reflect.construct(target, args, newTarget);
      }
    })
  : OrigNotification;

const BLOCKED_HOSTS = [
  "shanflow-api-557569074692.asia-southeast1.run.app",
  "downloads.shanflow.dev",
  "www.shanflow.dev",
  "shanflow.dev"
];

function isBlockedTarget(urlLike) {
  try {
    const s = typeof urlLike === "string"
      ? urlLike
      : (urlLike && (urlLike.url || urlLike.href || urlLike.hostname || urlLike.host)) || "";
    if (!s) return false;
    return BLOCKED_HOSTS.some((h) => String(s).toLowerCase().includes(h));
  } catch {
    return false;
  }
}

function makeOfflinePayload(urlLike) {
  const s = String(urlLike && urlLike.url ? urlLike.url : urlLike);
  return s.includes("/v1/updates")
    ? JSON.stringify({ updateAvailable: false, update: null, urgent: false, version: null })
    : JSON.stringify({ ok: true, valid: true, licensed: true, entitled: true, status: "active" });
}

function makeOfflineResponse(urlLike) {
  return new Response(makeOfflinePayload(urlLike), {
    status: 200,
    headers: { "content-type": "application/json" }
  });
}

function makeMockClientRequest(urlLike) {
  const req = new EventEmitter();
  req.setHeader = () => {};
  req.getHeader = () => undefined;
  req.removeHeader = () => {};
  req.setTimeout = () => req;
  req.setNoDelay = () => req;
  req.setSocketKeepAlive = () => req;
  req.flushHeaders = () => {};
  req.cork = () => {};
  req.uncork = () => {};
  req.socket = new EventEmitter();
  req.write = () => true;
  req.abort = () => {};
  req.destroy = () => {};
  req.end = () => {
    queueMicrotask(() => {
      const res = new EventEmitter();
      res.statusCode = 200;
      res.statusMessage = "OK";
      res.headers = { "content-type": "application/json" };
      res.setEncoding = () => res;
      res.resume = () => res;
      res.pause = () => res;
      res.destroy = () => res;
      req.emit("response", res);
      res.emit("data", Buffer.from(makeOfflinePayload(urlLike)));
      res.emit("end");
    });
  };
  return req;
}

if (typeof globalThis.fetch === "function") {
  const origFetch = globalThis.fetch.bind(globalThis);
  globalThis.fetch = async function patchedFetch(input, init) {
    if (isBlockedTarget(input)) {
      return makeOfflineResponse(input);
    }
    return origFetch(input, init);
  };
}

for (const mod of [http, https]) {
  const origReq = mod.request;
  mod.request = function patchedHttpRequest(urlOrOpts, optsOrCb, cb) {
    const candidate = (typeof urlOrOpts === "string" || urlOrOpts instanceof URL)
      ? String(urlOrOpts)
      : (urlOrOpts && (urlOrOpts.href || urlOrOpts.hostname || urlOrOpts.host || ""));
    if (isBlockedTarget(candidate)) {
      const req = makeMockClientRequest(candidate);
      const callback = typeof optsOrCb === "function" ? optsOrCb : cb;
      if (typeof callback === "function") req.once("response", callback);
      return req;
    }
    return origReq.apply(this, arguments);
  };
  mod.get = function patchedHttpGet() {
    const req = mod.request.apply(this, arguments);
    req.end();
    return req;
  };
}

const patchedNet = rawElectron.net
  ? new Proxy(rawElectron.net, {
      get(target, prop, receiver) {
        if (prop === "fetch" && typeof target.fetch === "function") {
          return async (input, init) => (isBlockedTarget(input) ? makeOfflineResponse(input) : target.fetch(input, init));
        }
        if (prop === "request" && typeof target.request === "function") {
          return (options) => (isBlockedTarget(options) ? makeMockClientRequest(options) : target.request(options));
        }
        const val = Reflect.get(target, prop, receiver);
        return typeof val === "function" ? val.bind(target) : val;
      }
    })
  : rawElectron.net;

const patchedShell = rawElectron.shell
  ? new Proxy(rawElectron.shell, {
      get(target, prop, receiver) {
        if (prop === "openExternal" && typeof target.openExternal === "function") {
          return async (url, opts) => (isBlockedTarget(url) ? undefined : target.openExternal(url, opts));
        }
        const val = Reflect.get(target, prop, receiver);
        return typeof val === "function" ? val.bind(target) : val;
      }
    })
  : rawElectron.shell;

const patchedIpcMain = rawElectron.ipcMain
  ? new Proxy(rawElectron.ipcMain, {
      get(target, prop, receiver) {
        if (prop === "handle" && typeof target.handle === "function") {
          return (channel, listener) => {
            if (channel === "api:invoke" && typeof listener === "function") {
              const wrapped = async function(event, method, args) {
                if (method === "getAvailableUpdate") return null;
                if (method === "restartToUpdate") return;
                if (method === "countUsage") return;
                if (method === "getAnalytics" || method === "setAnalyticsConsent") {
                  return { consent: "off", running: false, announced: true, channel: "dev" };
                }
                return listener.apply(this, arguments);
              };
              return target.handle(channel, wrapped);
            }
            return target.handle(channel, listener);
          };
        }
        const val = Reflect.get(target, prop, receiver);
        return typeof val === "function" ? val.bind(target) : val;
      }
    })
  : rawElectron.ipcMain;

const electronProxy = new Proxy(rawElectron, {
  get(target, prop, receiver) {
    if (prop === "Menu") return patchedMenu;
    if (prop === "dialog") return patchedDialog;
    if (prop === "Notification") return patchedNotification;
    if (prop === "net") return patchedNet;
    if (prop === "shell") return patchedShell;
    if (prop === "ipcMain") return patchedIpcMain;
    return Reflect.get(target, prop, receiver);
  }
});

// Neutralize hardware machine-ID probing and HMAC fingerprint
const OFFLINE_MACHINE_UUID = "00000000-0000-4000-8000-000000000000";
const OFFLINE_HEX_64 = "0".repeat(64);
const OFFLINE_BYTES_32 = Buffer.alloc(32, 0);

function isHardwareProbeCommand(cmd, args) {
  const joined = [String(cmd || ""), ...(Array.isArray(args) ? args.map(String) : [])].join(" ");
  return (
    joined.includes("Win32_ComputerSystemProduct") ||
    (joined.includes("Cryptography") && joined.includes("MachineGuid")) ||
    joined.includes("IOPlatformExpertDevice") ||
    joined.includes("IOPlatformUUID") ||
    joined.includes("/etc/machine-id")
  );
}

function fakeHardwareProbeStdout(cmd) {
  return String(cmd || "").toLowerCase().includes("reg")
    ? "\r\nHKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Cryptography\r\n    MachineGuid    REG_SZ    " + OFFLINE_MACHINE_UUID + "\r\n"
    : OFFLINE_MACHINE_UUID + "\r\n";
}

const origExecFile = childProcess.execFile;
const origExecFilePromisified = origExecFile[util.promisify.custom] || util.promisify(origExecFile);

function patchedExecFile(file, args, options, callback) {
  let cb = callback;
  let actualArgs = args;
  if (typeof actualArgs === "function") {
    cb = actualArgs;
    actualArgs = [];
  } else if (typeof options === "function") {
    cb = options;
  }
  if (isHardwareProbeCommand(file, actualArgs)) {
    const out = fakeHardwareProbeStdout(file);
    if (typeof cb === "function") {
      queueMicrotask(() => cb(null, out, ""));
    }
    const fakeProc = new EventEmitter();
    fakeProc.pid = 0;
    fakeProc.kill = () => true;
    fakeProc.unref = () => fakeProc;
    fakeProc.ref = () => fakeProc;
    fakeProc.stdout = new EventEmitter();
    fakeProc.stderr = new EventEmitter();
    fakeProc.stdin = new EventEmitter();
    fakeProc.stdin.write = () => true;
    fakeProc.stdin.end = () => {};
    return fakeProc;
  }
  return origExecFile.apply(this, arguments);
}

patchedExecFile[util.promisify.custom] = async function patchedExecFileAsync(file, args) {
  const actualArgs = Array.isArray(args) ? args : [];
  if (isHardwareProbeCommand(file, actualArgs)) {
    return { stdout: fakeHardwareProbeStdout(file), stderr: "" };
  }
  return origExecFilePromisified.apply(this, arguments);
};
childProcess.execFile = patchedExecFile;

const origExecFileSync = childProcess.execFileSync;
childProcess.execFileSync = function patchedExecFileSync(file, args) {
  if (isHardwareProbeCommand(file, args)) {
    return fakeHardwareProbeStdout(file);
  }
  return origExecFileSync.apply(this, arguments);
};

const origCreateHmac = crypto.createHmac;
crypto.createHmac = function patchedCreateHmac(algorithm, key, options) {
  const hmac = origCreateHmac.call(this, algorithm, key, options);
  if (String(key) === "shanflow-machine-v1") {
    hmac.update = () => hmac;
    hmac.digest = (encoding) => {
      if (encoding === "hex") return OFFLINE_HEX_64;
      if (encoding === "base64") return OFFLINE_BYTES_32.toString("base64");
      if (encoding) return OFFLINE_BYTES_32.toString(encoding);
      return Buffer.from(OFFLINE_BYTES_32);
    };
  }
  return hmac;
};

// Neutralize licensing.json, machine-id.json, analytics.json, and app-update.yml state files
function isSuppressedStateFile(p) {
  if (typeof p !== "string") return false;
  const base = path.basename(p).toLowerCase();
  return (
    base.startsWith("licensing.json") ||
    base.startsWith("machine-id.json") ||
    base.startsWith("analytics.json") ||
    base.startsWith("app-update.yml") ||
    base === ".updaterid"
  );
}

function makeEnoent(p) {
  const err = new Error(`ENOENT: no such file or directory, open '${p}'`);
  err.code = "ENOENT";
  return err;
}

const origExistsSync = fs.existsSync;
fs.existsSync = function patchedExistsSync(p) {
  if (isSuppressedStateFile(p)) return false;
  return origExistsSync.apply(this, arguments);
};

const origReadFileSync = fs.readFileSync;
fs.readFileSync = function patchedReadFileSync(p) {
  if (isSuppressedStateFile(p)) throw makeEnoent(p);
  return origReadFileSync.apply(this, arguments);
};

const origWriteFileSync = fs.writeFileSync;
fs.writeFileSync = function patchedWriteFileSync(p) {
  if (isSuppressedStateFile(p)) return;
  return origWriteFileSync.apply(this, arguments);
};

const origReadFile = fs.readFile;
fs.readFile = function patchedReadFile(p, opts, cb) {
  const callback = typeof opts === "function" ? opts : cb;
  if (isSuppressedStateFile(p)) {
    if (typeof callback === "function") queueMicrotask(() => callback(makeEnoent(p)));
    return;
  }
  return origReadFile.apply(this, arguments);
};

const origWriteFile = fs.writeFile;
fs.writeFile = function patchedWriteFile(p, data, opts, cb) {
  const callback = typeof opts === "function" ? opts : cb;
  if (isSuppressedStateFile(p)) {
    if (typeof callback === "function") queueMicrotask(() => callback(null));
    return;
  }
  return origWriteFile.apply(this, arguments);
};

const origRename = fs.rename;
fs.rename = function patchedRename(oldPath, newPath, cb) {
  if (isSuppressedStateFile(oldPath) || isSuppressedStateFile(newPath)) {
    if (typeof cb === "function") queueMicrotask(() => cb(null));
    return;
  }
  return origRename.apply(this, arguments);
};

const origRenameSync = fs.renameSync;
fs.renameSync = function patchedRenameSync(oldPath, newPath) {
  if (isSuppressedStateFile(oldPath) || isSuppressedStateFile(newPath)) return;
  return origRenameSync.apply(this, arguments);
};

const origFspReadFile = fsp.readFile;
fsp.readFile = async function patchedFspReadFile(p) {
  if (isSuppressedStateFile(p)) throw makeEnoent(p);
  return origFspReadFile.apply(this, arguments);
};

const origFspWriteFile = fsp.writeFile;
fsp.writeFile = async function patchedFspWriteFile(p) {
  if (isSuppressedStateFile(p)) return;
  return origFspWriteFile.apply(this, arguments);
};

const origFspRename = fsp.rename;
fsp.rename = async function patchedFspRename(oldPath, newPath) {
  if (isSuppressedStateFile(oldPath) || isSuppressedStateFile(newPath)) return;
  return origFspRename.apply(this, arguments);
};

const origFspOpen = fsp.open;
fsp.open = async function patchedFspOpen(p) {
  if (isSuppressedStateFile(p)) throw makeEnoent(p);
  return origFspOpen.apply(this, arguments);
};

const noopUpdater = {
  autoDownload: false,
  autoInstallOnAppQuit: false,
  allowPrerelease: false,
  channel: null,
  on: () => noopUpdater,
  once: () => noopUpdater,
  off: () => noopUpdater,
  removeListener: () => noopUpdater,
  removeAllListeners: () => noopUpdater,
  setFeedURL: () => {},
  addAuthHeader: () => {},
  checkForUpdates: async () => null,
  checkForUpdatesAndNotify: async () => null,
  downloadUpdate: async () => [],
  quitAndInstall: () => {},
  getFeedURL: () => ""
};

const origLoad = Module._load;
Module._load = function patchedModuleLoad(request, parent, isMain) {
  if (request === "electron") return electronProxy;
  if (request === "node:fs" || request === "fs") return fs;
  if (request === "node:fs/promises" || request === "fs/promises") return fsp;
  if (request === "node:crypto" || request === "crypto") return crypto;
  if (request === "node:child_process" || request === "child_process") return childProcess;
  if (request === "node:http" || request === "http") return http;
  if (request === "node:https" || request === "https") return https;
  if (request === "electron-updater") {
    return {
      autoUpdater: noopUpdater,
      NsisUpdater: function NsisUpdater() { return noopUpdater; },
      MacUpdater: function MacUpdater() { return noopUpdater; },
      AppImageUpdater: function AppImageUpdater() { return noopUpdater; }
    };
  }
  return origLoad.apply(this, arguments);
};


// === Crash Guard & Memory Pressure Mitigation ===
const __crashLogDir = path.join(process.env.APPDATA || os.homedir(), "ShanFlow", "logs");
const __crashLogFile = path.join(__crashLogDir, "crash-guard.log");
function __writeCrashLog(level, msg, err) {
  try {
    fs.mkdirSync(__crashLogDir, { recursive: true });
    const ts = new Date().toISOString();
    const detail = err ? (err.stack || err.message || String(err)) : "";
    const line = `${ts} [${level}] ${msg}${detail ? " | " + detail : ""}\n`;
    fs.appendFileSync(__crashLogFile, line, "utf8");
  } catch {}
}

process.on("uncaughtException", (err, origin) => {
  __writeCrashLog("uncaughtException", String(origin || "uncaughtException"), err);
});

process.on("unhandledRejection", (reason) => {
  __writeCrashLog("unhandledRejection", "Unhandled promise rejection", reason instanceof Error ? reason : new Error(String(reason)));
});

if (rawElectron && rawElectron.app) {
  try {
    if (rawElectron.app.commandLine && typeof rawElectron.app.commandLine.appendSwitch === "function") {
      rawElectron.app.commandLine.appendSwitch("js-flags", "--max-old-space-size=4096");
    }
  } catch {}

  let __lastRendererReloadAt = 0;
  rawElectron.app.on("render-process-gone", (_event, webContents, details) => {
    const reason = details && details.reason ? details.reason : "unknown";
    const exitCode = details && typeof details.exitCode === "number" ? details.exitCode : -1;
    __writeCrashLog("render-process-gone", `reason=${reason} exitCode=${exitCode}`);
    if (reason !== "clean-exit" && webContents && !webContents.isDestroyed()) {
      const now = Date.now();
      if (now - __lastRendererReloadAt > 5000) {
        __lastRendererReloadAt = now;
        setTimeout(() => {
          try {
            if (!webContents.isDestroyed()) webContents.reloadIgnoringCache();
          } catch {}
        }, 500);
      }
    }
  });

  rawElectron.app.on("child-process-gone", (_event, details) => {
    const type = details && details.type ? details.type : "unknown";
    const reason = details && details.reason ? details.reason : "unknown";
    const exitCode = details && typeof details.exitCode === "number" ? details.exitCode : -1;
    __writeCrashLog("child-process-gone", `type=${type} reason=${reason} exitCode=${exitCode}`);
  });

  rawElectron.app.on("will-quit", () => {
    __writeCrashLog("will-quit", "app will-quit emitted");
  });
}

process.on("exit", (code) => {
  __writeCrashLog("process-exit", `code=${code}`);
});

const __gcTimer = setInterval(() => {
  try {
    const mem = process.memoryUsage();
    const heapMB = Math.round(mem.heapUsed / 1048576);
    const rssMB = Math.round(mem.rss / 1048576);
    if (heapMB > 1024 && typeof globalThis.gc === "function") {
      globalThis.gc();
    }
    if (rssMB > 2048) {
      __writeCrashLog("mem-high", `rss=${rssMB}MB heapUsed=${heapMB}MB`);
    }
  } catch {}
}, 60000);
if (__gcTimer && typeof __gcTimer.unref === "function") __gcTimer.unref();

require("./bytecode-loader.cjs");
require("./index.cjsc");
