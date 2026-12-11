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

function __resolvePortableUserDataDir() {
  if (process.env.SHANFLOW_USER_DATA && process.env.SHANFLOW_USER_DATA.trim()) {
    return path.resolve(process.env.SHANFLOW_USER_DATA.trim());
  }
  const exeDir = path.dirname(process.execPath);
  const parentDir = path.dirname(exeDir);
  const siblingUserData = path.join(parentDir, "user-data");
  const localUserData = path.join(exeDir, "user-data");
  if (path.basename(exeDir).toLowerCase() === "runtime" || fs.existsSync(siblingUserData)) {
    return siblingUserData;
  }
  if (fs.existsSync(localUserData)) {
    return localUserData;
  }
  return path.join(process.env.APPDATA || os.homedir(), "ShanFlow");
}

const __portableUserDataDir = __resolvePortableUserDataDir();
try { fs.mkdirSync(__portableUserDataDir, { recursive: true }); } catch {}
if (rawElectron && rawElectron.app) {
  try { rawElectron.app.setPath("userData", __portableUserDataDir); } catch {}
  try {
    if (typeof rawElectron.app.setAppLogsPath === "function") {
      rawElectron.app.setAppLogsPath(path.join(__portableUserDataDir, "logs"));
    }
  } catch {}
  try {
    if (rawElectron.app.commandLine && typeof rawElectron.app.commandLine.appendSwitch === "function") {
      rawElectron.app.commandLine.appendSwitch("user-data-dir", __portableUserDataDir);
    }
  } catch {}
}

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


// === Multi-Account AI Manager & Quota Auto-Failover ===
const __multiAccStorePath = path.join(__portableUserDataDir, "ai-accounts.json");
const __appJsonPath = path.join(__portableUserDataDir, "app.json");
const __autoSwitchLastAt = { claude: 0, codex: 0, antigravity: 0 };
const __AGY_CRED_TARGET = "gemini:antigravity";

const __WIN_CRED_CS = `
using System;
using System.Runtime.InteropServices;
public class ShanCredMan {
  [StructLayout(LayoutKind.Sequential, CharSet = CharSet.Unicode)]
  public struct CREDENTIAL {
    public uint Flags;
    public uint Type;
    public string TargetName;
    public string Comment;
    public long LastWritten;
    public uint CredentialBlobSize;
    public IntPtr CredentialBlob;
    public uint Persist;
    public uint AttributeCount;
    public IntPtr Attributes;
    public string TargetAlias;
    public string UserName;
  }
  [DllImport("advapi32.dll", SetLastError = true, CharSet = CharSet.Unicode)]
  public static extern bool CredRead(string target, uint type, int reservedFlag, out IntPtr credentialPtr);
  [DllImport("advapi32.dll", SetLastError = true, CharSet = CharSet.Unicode)]
  public static extern bool CredWrite(ref CREDENTIAL userCredential, uint flags);
  [DllImport("advapi32.dll", SetLastError = true, CharSet = CharSet.Unicode)]
  public static extern bool CredDelete(string target, uint type, int flags);
  [DllImport("advapi32.dll", SetLastError = true)]
  public static extern void CredFree(IntPtr cred);

  public static string ReadB64(string target) {
    IntPtr ptr;
    if (!CredRead(target, 1, 0, out ptr)) return "";
    try {
      var c = Marshal.PtrToStructure<CREDENTIAL>(ptr);
      byte[] bytes = new byte[c.CredentialBlobSize];
      if (c.CredentialBlobSize > 0) Marshal.Copy(c.CredentialBlob, bytes, 0, (int)c.CredentialBlobSize);
      return (c.UserName ?? "antigravity") + "|" + Convert.ToBase64String(bytes);
    } finally {
      CredFree(ptr);
    }
  }

  public static bool WriteB64(string target, string user, string b64) {
    byte[] bytes = Convert.FromBase64String(b64);
    IntPtr blobPtr = Marshal.AllocHGlobal(bytes.Length);
    try {
      Marshal.Copy(bytes, 0, blobPtr, bytes.Length);
      var c = new CREDENTIAL {
        Flags = 0,
        Type = 1,
        TargetName = target,
        Comment = null,
        LastWritten = 0,
        CredentialBlobSize = (uint)bytes.Length,
        CredentialBlob = blobPtr,
        Persist = 2,
        AttributeCount = 0,
        Attributes = IntPtr.Zero,
        TargetAlias = null,
        UserName = string.IsNullOrEmpty(user) ? "antigravity" : user
      };
      return CredWrite(ref c, 0);
    } finally {
      Marshal.FreeHGlobal(blobPtr);
    }
  }

  public static bool DeleteTarget(string target) {
    return CredDelete(target, 1, 0);
  }
}
`;

function __runPsEncoded(psScript) {
  const b64 = Buffer.from(psScript, "utf16le").toString("base64");
  return origExecFileSync("powershell.exe", ["-NoProfile", "-NonInteractive", "-EncodedCommand", b64], {
    timeout: 8000,
    windowsHide: true,
    encoding: "utf8"
  });
}

function __winCredRead(target) {
  try {
    const out = __runPsEncoded("Add-Type -TypeDefinition @'\n" + __WIN_CRED_CS + "\n'@\n[ShanCredMan]::ReadB64('" + target + "')");
    const trimmed = String(out || "").trim();
    if (!trimmed || !trimmed.includes("|")) return null;
    const idx = trimmed.indexOf("|");
    const user = trimmed.slice(0, idx);
    const b64 = trimmed.slice(idx + 1);
    return b64 ? { user, b64 } : null;
  } catch {
    return null;
  }
}

function __winCredWrite(target, user, b64) {
  if (!b64) return false;
  try {
    __runPsEncoded("Add-Type -TypeDefinition @'\n" + __WIN_CRED_CS + "\n'@\n[ShanCredMan]::WriteB64('" + target + "', '" + (user || "antigravity").replace(/'/g, "''") + "', '" + b64 + "') | Out-Null");
    return true;
  } catch {
    return false;
  }
}

function __winCredDelete(target) {
  try {
    origExecFileSync("cmdkey.exe", ["/delete:" + target], { timeout: 3000, windowsHide: true, stdio: "ignore" });
  } catch {}
  try {
    __runPsEncoded("Add-Type -TypeDefinition @'\n" + __WIN_CRED_CS + "\n'@\n[ShanCredMan]::DeleteTarget('" + target + "') | Out-Null");
  } catch {}
}

function __readJsonSafe(p) {
  try {
    if (!origExistsSync(p)) return null;
    return JSON.parse(origReadFileSync(p, "utf8"));
  } catch {
    return null;
  }
}

function __writeFileAtomic(p, data, encoding) {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  const tmp = p + ".tmp." + process.pid + "." + Date.now();
  origWriteFileSync(tmp, data, encoding);
  origRenameSync(tmp, p);
}

function __loadAccountStore() {
  const data = __readJsonSafe(__multiAccStorePath);
  if (data && Array.isArray(data.accounts)) {
    if (typeof data.autoSwitchOnQuota !== "boolean") data.autoSwitchOnQuota = true;
    return data;
  }
  return { version: 1, autoSwitchOnQuota: true, accounts: [] };
}

function __saveAccountStore(store) {
  __writeFileAtomic(__multiAccStorePath, JSON.stringify(store, null, 2), "utf8");
}

function __decodeJwtPayload(token) {
  try {
    if (typeof token !== "string") return null;
    const parts = token.split(".");
    if (parts.length < 2) return null;
    const b64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const pad = b64.length % 4 ? "=".repeat(4 - (b64.length % 4)) : "";
    return JSON.parse(Buffer.from(b64 + pad, "base64").toString("utf8"));
  } catch {
    return null;
  }
}

function __getPathsForEngine(engine) {
  const home = os.homedir();
  if (engine === "claude") {
    return {
      credentials: path.join(home, ".claude", ".credentials.json"),
      claudeJson: path.join(home, ".claude.json")
    };
  }
  if (engine === "codex") {
    return {
      authJson: path.join(home, ".codex", "auth.json")
    };
  }
  if (engine === "antigravity") {
    return {
      identityJson: path.join(home, ".gemini", "antigravity-cli", "agy-identity.json"),
      credmanSnapshot: path.join(home, ".gemini", "antigravity-cli", "credman.snapshot"),
      jetskiState: path.join(home, ".gemini", "antigravity-cli", "jetski_state.pbtxt"),
      agyState: path.join(home, ".gemini", "antigravity", "antigravity_state.pbtxt")
    };
  }
  throw new Error("Unsupported engine: " + engine);
}

function __captureActiveEngine(engine) {
  const paths = __getPathsForEngine(engine);
  if (engine === "claude") {
    const credExists = origExistsSync(paths.credentials);
    const credRaw = credExists ? origReadFileSync(paths.credentials, "utf8") : null;
    const claudeJson = __readJsonSafe(paths.claudeJson);
    const oauthAccount = claudeJson && claudeJson.oauthAccount ? claudeJson.oauthAccount : null;
    if (!credRaw && !oauthAccount) return null;
    let credObj = null;
    try { credObj = credRaw ? JSON.parse(credRaw) : null; } catch {}
    const email = (oauthAccount && (oauthAccount.emailAddress || oauthAccount.email)) || "";
    const subType = (credObj && credObj.claudeAiOauth && credObj.claudeAiOauth.subscriptionType) || "";
    const fingerprint = crypto.createHash("sha256").update(String(credRaw || "") + "|" + String(email)).digest("hex").slice(0, 16);
    return {
      engine,
      email,
      meta: subType || (oauthAccount && oauthAccount.organizationName) || "",
      fingerprint,
      payload: {
        credentialsRaw: credRaw,
        oauthAccount
      }
    };
  }
  if (engine === "codex") {
    if (!origExistsSync(paths.authJson)) return null;
    const authRaw = origReadFileSync(paths.authJson, "utf8");
    let authObj = null;
    try { authObj = JSON.parse(authRaw); } catch {}
    if (!authObj) return null;
    let email = "";
    if (authObj.tokens && authObj.tokens.id_token) {
      const jwt = __decodeJwtPayload(authObj.tokens.id_token);
      if (jwt) email = jwt.email || jwt.preferred_username || jwt.sub || "";
    }
    if (!email && authObj.OPENAI_API_KEY) {
      const k = String(authObj.OPENAI_API_KEY);
      email = "API Key (" + k.slice(0, 7) + "..." + k.slice(-4) + ")";
    }
    const meta = authObj.auth_mode || (authObj.OPENAI_API_KEY ? "api_key" : "oauth");
    const fingerprint = crypto.createHash("sha256").update(authRaw).digest("hex").slice(0, 16);
    return {
      engine,
      email,
      meta,
      fingerprint,
      payload: { authRaw }
    };
  }
  if (engine === "antigravity") {
    const hasId = origExistsSync(paths.identityJson);
    const hasCred = origExistsSync(paths.credmanSnapshot);
    const winCred = __winCredRead(__AGY_CRED_TARGET);
    if (!hasId && !hasCred && !winCred) return null;
    const identityRaw = hasId ? origReadFileSync(paths.identityJson, "utf8") : null;
    const credmanB64 = hasCred ? origReadFileSync(paths.credmanSnapshot).toString("base64") : null;
    const jetskiRaw = origExistsSync(paths.jetskiState) ? origReadFileSync(paths.jetskiState, "utf8") : null;
    const agyStateRaw = origExistsSync(paths.agyState) ? origReadFileSync(paths.agyState, "utf8") : null;
    let email = "";
    let meta = "";
    try {
      const idObj = identityRaw ? JSON.parse(identityRaw) : null;
      if (idObj) {
        email = idObj.email || "";
        meta = idObj.fp ? "fp:" + String(idObj.fp).slice(0, 8) : "";
      }
    } catch {}
    const fingerprint = crypto.createHash("sha256")
      .update(String(identityRaw || "") + "|" + String(credmanB64 || "") + "|" + String(winCred ? winCred.b64 : ""))
      .digest("hex").slice(0, 16);
    return {
      engine,
      email,
      meta,
      fingerprint,
      payload: { identityRaw, credmanB64, jetskiRaw, agyStateRaw, winCred }
    };
  }
  return null;
}

function __applyEnginePayload(engine, payload) {
  const paths = __getPathsForEngine(engine);
  if (engine === "claude") {
    if (payload.credentialsRaw != null) {
      __writeFileAtomic(paths.credentials, payload.credentialsRaw, "utf8");
    } else if (origExistsSync(paths.credentials)) {
      fs.unlinkSync(paths.credentials);
    }
    const claudeJson = __readJsonSafe(paths.claudeJson) || {};
    if (payload.oauthAccount) {
      claudeJson.oauthAccount = payload.oauthAccount;
    } else {
      delete claudeJson.oauthAccount;
    }
    __writeFileAtomic(paths.claudeJson, JSON.stringify(claudeJson, null, 2), "utf8");
    return;
  }
  if (engine === "codex") {
    if (payload.authRaw != null) {
      __writeFileAtomic(paths.authJson, payload.authRaw, "utf8");
    }
    return;
  }
  if (engine === "antigravity") {
    if (payload.winCred && payload.winCred.b64) {
      __winCredWrite(__AGY_CRED_TARGET, payload.winCred.user || "antigravity", payload.winCred.b64);
    }
    if (payload.identityRaw != null) __writeFileAtomic(paths.identityJson, payload.identityRaw, "utf8");
    if (payload.credmanB64 != null) __writeFileAtomic(paths.credmanSnapshot, Buffer.from(payload.credmanB64, "base64"));
    if (payload.jetskiRaw != null) __writeFileAtomic(paths.jetskiState, payload.jetskiRaw, "utf8");
    if (payload.agyStateRaw != null) __writeFileAtomic(paths.agyState, payload.agyStateRaw, "utf8");
  }
}

function __clearActiveEngine(engine) {
  const paths = __getPathsForEngine(engine);
  const safeUnlink = (p) => { try { if (origExistsSync(p)) fs.unlinkSync(p); } catch {} };
  if (engine === "claude") {
    safeUnlink(paths.credentials);
    const claudeJson = __readJsonSafe(paths.claudeJson);
    if (claudeJson && claudeJson.oauthAccount) {
      delete claudeJson.oauthAccount;
      __writeFileAtomic(paths.claudeJson, JSON.stringify(claudeJson, null, 2), "utf8");
    }
    return;
  }
  if (engine === "codex") {
    safeUnlink(paths.authJson);
    return;
  }
  if (engine === "antigravity") {
    __winCredDelete(__AGY_CRED_TARGET);
    safeUnlink(paths.identityJson);
    safeUnlink(paths.credmanSnapshot);
  }
}

function __saveCurrentInternal(engine, customLabel) {
  const cap = __captureActiveEngine(engine);
  if (!cap) return { ok: false, error: "Không tìm thấy phiên đăng nhập đang hoạt động cho " + engine };
  const store = __loadAccountStore();
  let existing = store.accounts.find((a) =>
    a.engine === engine && ((cap.email && a.email === cap.email) || a.fingerprint === cap.fingerprint)
  );
  const now = new Date().toISOString();
  if (existing) {
    existing.email = cap.email || existing.email;
    existing.meta = cap.meta || existing.meta;
    existing.fingerprint = cap.fingerprint;
    existing.payload = cap.payload;
    existing.updatedAt = now;
    if (customLabel && String(customLabel).trim()) existing.label = String(customLabel).trim();
  } else {
    const countSame = store.accounts.filter((a) => a.engine === engine).length + 1;
    const label = (customLabel && String(customLabel).trim()) || cap.email || (engine + " #" + countSame);
    existing = {
      id: crypto.randomUUID(),
      engine,
      label,
      email: cap.email || "",
      meta: cap.meta || "",
      fingerprint: cap.fingerprint,
      savedAt: now,
      updatedAt: now,
      lastQuotaHitAt: 0,
      payload: cap.payload
    };
    store.accounts.push(existing);
  }
  __saveAccountStore(store);
  return { ok: true, account: { id: existing.id, engine: existing.engine, label: existing.label, email: existing.email, meta: existing.meta, fingerprint: existing.fingerprint, savedAt: existing.savedAt, updatedAt: existing.updatedAt } };
}

function __listMultiAccounts() {
  const store = __loadAccountStore();
  const active = {};
  for (const eng of ["claude", "codex", "antigravity"]) {
    const cap = __captureActiveEngine(eng);
    active[eng] = cap ? { email: cap.email, meta: cap.meta, fingerprint: cap.fingerprint } : null;
  }
  const accounts = store.accounts.map((a) => {
    const act = active[a.engine];
    const isActive = Boolean(act && (act.fingerprint === a.fingerprint || (act.email && a.email && act.email === a.email)));
    return {
      id: a.id,
      engine: a.engine,
      label: a.label,
      email: a.email,
      meta: a.meta,
      savedAt: a.savedAt,
      updatedAt: a.updatedAt,
      lastQuotaHitAt: a.lastQuotaHitAt || 0,
      isActive
    };
  });
  return { ok: true, autoSwitchOnQuota: store.autoSwitchOnQuota !== false, active, accounts };
}

function __resolveEngineFromSessionId(sessionId) {
  if (!sessionId) return null;
  try {
    const appData = __readJsonSafe(__appJsonPath);
    if (appData && Array.isArray(appData.sessions)) {
      const s = appData.sessions.find((x) => x && x.id === sessionId);
      if (s && s.engine) return s.engine;
      if (s) return "claude";
    }
  } catch {}
  return null;
}

function __broadcastToWindows(channel, payload) {
  try {
    if (!rawElectron || !rawElectron.BrowserWindow) return;
    for (const win of rawElectron.BrowserWindow.getAllWindows()) {
      if (win && !win.isDestroyed() && win.webContents && !win.webContents.isDestroyed()) {
        win.webContents.send(channel, payload);
      }
    }
  } catch {}
}

function __handleQuotaExhausted(engine, reason) {
  try {
    if (!engine || !["claude", "codex", "antigravity"].includes(engine)) return;
    const now = Date.now();
    if (now - (__autoSwitchLastAt[engine] || 0) < 30000) return;
    const store = __loadAccountStore();
    if (store.autoSwitchOnQuota === false) return;

    try { __saveCurrentInternal(engine); } catch {}
    const refreshed = __loadAccountStore();
    const act = __captureActiveEngine(engine);
    const sameEngine = refreshed.accounts.filter((a) => a.engine === engine);
    if (sameEngine.length < 2) return;

    let currentAcc = null;
    if (act) {
      currentAcc = sameEngine.find((a) => a.fingerprint === act.fingerprint || (act.email && a.email && a.email === act.email));
      if (currentAcc) currentAcc.lastQuotaHitAt = now;
    }

    const candidates = sameEngine
      .filter((a) => !currentAcc || a.id !== currentAcc.id)
      .sort((a, b) => (a.lastQuotaHitAt || 0) - (b.lastQuotaHitAt || 0));
    if (candidates.length === 0) return;

    const nextAcc = candidates[0];
    __autoSwitchLastAt[engine] = now;
    __saveAccountStore(refreshed);
    __applyEnginePayload(engine, nextAcc.payload);
    __writeCrashLog("auto-switch", `engine=${engine} from=${currentAcc ? (currentAcc.email || currentAcc.label) : "unknown"} to=${nextAcc.email || nextAcc.label} reason=${String(reason || "")}`);
    __broadcastToWindows("multi-account:switched", {
      engine,
      fromLabel: currentAcc ? (currentAcc.label || currentAcc.email) : "",
      toLabel: nextAcc.label || nextAcc.email || engine,
      reason: String(reason || "quota"),
      state: __listMultiAccounts()
    });
  } catch (err) {
    __writeCrashLog("auto-switch-error", engine, err);
  }
}

if (rawElectron && rawElectron.app && typeof rawElectron.app.on === "function") {
  rawElectron.app.on("browser-window-created", (_event, win) => {
    try {
      const wc = win.webContents;
      if (wc && typeof wc.send === "function" && !wc.__multiAccHooked) {
        wc.__multiAccHooked = true;
        const origSend = wc.send.bind(wc);
        wc.send = function patchedWcSend(channel, ...args) {
          if (channel === "api:event" && args[0] && typeof args[0] === "object") {
            const ev = args[0];
            try {
              if (ev.type === "engine.limits" && ev.limits && ev.limits.engine) {
                const reached = ev.limits.reached === true || (Array.isArray(ev.limits.windows) && ev.limits.windows.some((w) => w && Number(w.utilization) >= 100));
                if (reached) __handleQuotaExhausted(ev.limits.engine, "engine.limits reached");
              } else if (ev.type === "plan.usage" && ev.usage) {
                const five = ev.usage.fiveHour && Number(ev.usage.fiveHour.utilization) >= 100;
                const seven = ev.usage.sevenDay && Number(ev.usage.sevenDay.utilization) >= 100;
                if (five || seven) __handleQuotaExhausted("claude", "plan.usage 100%");
              } else if (ev.type === "rate.limit" && ev.status === "rejected") {
                __handleQuotaExhausted("claude", "rate.limit rejected");
              } else if (ev.type === "turn.error") {
                const msg = String(ev.message || "");
                const isQuota = Boolean(ev.planLimit) || /quota|rate.?limit|usage.?limit|429|RESOURCE_EXHAUSTED|insufficient_quota|limit reached|you'?ve hit your limit|too many requests/i.test(msg);
                if (isQuota) {
                  const eng = ev.engine || __resolveEngineFromSessionId(ev.sessionId) || "claude";
                  __handleQuotaExhausted(eng, msg.slice(0, 120));
                }
              }
            } catch {}
          }
          return origSend(channel, ...args);
        };
      }
    } catch {}
  });
}

const patchedIpcMain = rawElectron.ipcMain
  ? new Proxy(rawElectron.ipcMain, {
      get(target, prop, receiver) {
        if (prop === "handle" && typeof target.handle === "function") {
          return (channel, listener) => {
            if (channel === "api:invoke" && typeof listener === "function") {
              const wrapped = async function(event, method, args) {
                if (method === "getAvailableUpdate") return null;
                if (method === "multiAccountList") return __listMultiAccounts();
                if (method === "multiAccountSaveCurrent") {
                  const [engine, label] = Array.isArray(args) ? args : [];
                  const res = __saveCurrentInternal(engine, label);
                  return { ...res, state: __listMultiAccounts() };
                }
                if (method === "multiAccountSwitch") {
                  const [accountId] = Array.isArray(args) ? args : [];
                  const store = __loadAccountStore();
                  const target = store.accounts.find((a) => a.id === accountId);
                  if (!target) return { ok: false, error: "Không tìm thấy tài khoản" };
                  try { __saveCurrentInternal(target.engine); } catch {}
                  __applyEnginePayload(target.engine, target.payload);
                  return { ok: true, switchedTo: { id: target.id, engine: target.engine, label: target.label, email: target.email }, state: __listMultiAccounts() };
                }
                if (method === "multiAccountPrepareNew") {
                  const [engine] = Array.isArray(args) ? args : [];
                  try { __saveCurrentInternal(engine); } catch {}
                  __clearActiveEngine(engine);
                  return { ok: true, state: __listMultiAccounts() };
                }
                if (method === "multiAccountRename") {
                  const [accountId, newLabel] = Array.isArray(args) ? args : [];
                  const store = __loadAccountStore();
                  const target = store.accounts.find((a) => a.id === accountId);
                  if (!target) return { ok: false, error: "Không tìm thấy tài khoản" };
                  if (newLabel && String(newLabel).trim()) {
                    target.label = String(newLabel).trim();
                    target.updatedAt = new Date().toISOString();
                    __saveAccountStore(store);
                  }
                  return { ok: true, state: __listMultiAccounts() };
                }
                if (method === "multiAccountDelete") {
                  const [accountId] = Array.isArray(args) ? args : [];
                  const store = __loadAccountStore();
                  store.accounts = store.accounts.filter((a) => a.id !== accountId);
                  __saveAccountStore(store);
                  return { ok: true, state: __listMultiAccounts() };
                }
                if (method === "multiAccountSetAutoSwitch") {
                  const [enabled] = Array.isArray(args) ? args : [];
                  const store = __loadAccountStore();
                  store.autoSwitchOnQuota = Boolean(enabled);
                  __saveAccountStore(store);
                  return { ok: true, state: __listMultiAccounts() };
                }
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

const patchedApp = rawElectron.app
  ? new Proxy(rawElectron.app, {
      get(target, prop, receiver) {
        if (prop === "setPath" && typeof target.setPath === "function") {
          return (name, value) => {
            if (name === "userData" && __portableUserDataDir) {
              return target.setPath("userData", __portableUserDataDir);
            }
            return target.setPath(name, value);
          };
        }
        if (prop === "setAppLogsPath" && typeof target.setAppLogsPath === "function") {
          return () => target.setAppLogsPath(path.join(__portableUserDataDir, "logs"));
        }
        const val = Reflect.get(target, prop, receiver);
        return typeof val === "function" ? val.bind(target) : val;
      }
    })
  : rawElectron.app;

const electronProxy = new Proxy(rawElectron, {
  get(target, prop, receiver) {
    if (prop === "app") return patchedApp;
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
const __crashLogDir = path.join(__portableUserDataDir, "logs");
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
