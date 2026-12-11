"use strict";

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const ROOT = path.resolve(__dirname, "..");
const SRC_ASAR = path.join(ROOT, "backups", "app.asar.pre-multi-account.bak");
const OUT_ASAR = path.join(ROOT, "runtime", "resources", "app.asar.fixed");
const SCRATCH_DIR = __dirname;

if (!fs.existsSync(SRC_ASAR)) {
  throw new Error("Missing backup: " + SRC_ASAR);
}

function readAsar(asarPath) {
  const fd = fs.openSync(asarPath, "r");
  const prefix = Buffer.alloc(16);
  fs.readSync(fd, prefix, 0, 16, 0);
  const headerLen = prefix.readUInt32LE(12);
  const headerBuf = Buffer.alloc(headerLen);
  fs.readSync(fd, headerBuf, 0, headerLen, 16);
  const dataOffset = 16 + ((headerLen + 3) & ~3);
  const header = JSON.parse(headerBuf.toString("utf8"));
  return {
    fd,
    dataOffset,
    header,
    getFileBuffer(rel) {
      let cur = header;
      for (const part of rel.split("/")) cur = cur.files[part];
      const out = Buffer.alloc(cur.size);
      fs.readSync(fd, out, 0, cur.size, dataOffset + Number(cur.offset));
      return out;
    }
  };
}

const asar = readAsar(SRC_ASAR);

// ============================================================================
// 1. Patch out/main/index.cjs
// ============================================================================
const origMain = asar.getFileBuffer("out/main/index.cjs").toString("utf8");

const MULTI_ACCOUNT_MAIN = `
// === Multi-Account AI Manager & Quota Auto-Failover ===
const __multiAccStorePath = path.join(process.env.APPDATA || os.homedir(), "ShanFlow", "ai-accounts.json");
const __appJsonPath = path.join(process.env.APPDATA || os.homedir(), "ShanFlow", "app.json");
const __autoSwitchLastAt = { claude: 0, codex: 0, antigravity: 0 };
const __AGY_CRED_TARGET = "gemini:antigravity";

const __WIN_CRED_CS = \`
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
\`;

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
    const out = __runPsEncoded("Add-Type -TypeDefinition @'\\n" + __WIN_CRED_CS + "\\n'@\\n[ShanCredMan]::ReadB64('" + target + "')");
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
    __runPsEncoded("Add-Type -TypeDefinition @'\\n" + __WIN_CRED_CS + "\\n'@\\n[ShanCredMan]::WriteB64('" + target + "', '" + (user || "antigravity").replace(/'/g, "''") + "', '" + b64 + "') | Out-Null");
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
    __runPsEncoded("Add-Type -TypeDefinition @'\\n" + __WIN_CRED_CS + "\\n'@\\n[ShanCredMan]::DeleteTarget('" + target + "') | Out-Null");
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
    __writeCrashLog("auto-switch", \`engine=\${engine} from=\${currentAcc ? (currentAcc.email || currentAcc.label) : "unknown"} to=\${nextAcc.email || nextAcc.label} reason=\${String(reason || "")}\`);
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
`;

const ipcMarker = "const patchedIpcMain = rawElectron.ipcMain";
if (!origMain.includes(ipcMarker)) throw new Error("ipcMarker not found");
let mainPatched = origMain.replace(ipcMarker, MULTI_ACCOUNT_MAIN + "\n" + ipcMarker);

const ipcHookTarget = 'if (method === "getAvailableUpdate") return null;';
const ipcHookReplacement = `if (method === "getAvailableUpdate") return null;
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
                }`;

if (!mainPatched.includes(ipcHookTarget)) throw new Error("ipcHookTarget not found");
mainPatched = mainPatched.replace(ipcHookTarget, ipcHookReplacement);

const mainOutFile = path.join(SCRATCH_DIR, "index.multi.cjs");
fs.writeFileSync(mainOutFile, mainPatched, "utf8");

// ============================================================================
// 2. Patch out/preload/index.cjs
// ============================================================================
const origPreload = asar.getFileBuffer("out/preload/index.cjs").toString("utf8");
const preloadTarget = 'getClaudeAuth:u("getClaudeAuth")';
const preloadAddition = 'getClaudeAuth:u("getClaudeAuth"),multiAccountList:u("multiAccountList"),multiAccountSaveCurrent:u("multiAccountSaveCurrent"),multiAccountSwitch:u("multiAccountSwitch"),multiAccountPrepareNew:u("multiAccountPrepareNew"),multiAccountRename:u("multiAccountRename"),multiAccountDelete:u("multiAccountDelete"),multiAccountSetAutoSwitch:u("multiAccountSetAutoSwitch"),onMultiAccountSwitched:(cb)=>{const fn=(_e,d)=>cb(d);e.ipcRenderer.on("multi-account:switched",fn);return()=>e.ipcRenderer.removeListener("multi-account:switched",fn);}';
if (!origPreload.includes(preloadTarget)) throw new Error("preloadTarget not found");
const preloadPatched = origPreload.replace(preloadTarget, preloadAddition);
const preloadOutFile = path.join(SCRATCH_DIR, "preload.multi.cjs");
fs.writeFileSync(preloadOutFile, preloadPatched, "utf8");

// ============================================================================
// 3. Patch out/renderer/assets/Settings-HanGbZAy.js
// ============================================================================
const origSettings = asar.getFileBuffer("out/renderer/assets/Settings-HanGbZAy.js").toString("utf8");

const MULTI_ACCOUNT_UI = `
function MultiAccountSection({ engine = "all" }) {
  const [state, setState] = reactExports.useState({ autoSwitchOnQuota: true, active: {}, accounts: [] });
  const [busy, setBusy] = reactExports.useState(false);
  const [notice, setNotice] = reactExports.useState("");
  const [editingId, setEditingId] = reactExports.useState(null);
  const [editLabel, setEditLabel] = reactExports.useState("");
  const [newLabel, setNewLabel] = reactExports.useState("");
  const openSignIn = useStore((s) => s.openSignIn);
  const loadEngineAuth = useStore((s) => s.loadEngineAuth);
  const checkClaudeSignIn = useStore((s) => s.checkClaudeSignIn);

  const refresh = reactExports.useCallback(async () => {
    try {
      if (!window.api || typeof window.api.multiAccountList !== "function") return;
      const res = await window.api.multiAccountList();
      if (res && res.ok) {
        setState({
          autoSwitchOnQuota: res.autoSwitchOnQuota !== false,
          active: res.active || {},
          accounts: res.accounts || []
        });
      }
    } catch {}
  }, []);

  reactExports.useEffect(() => {
    refresh();
    if (window.api && typeof window.api.onMultiAccountSwitched === "function") {
      return window.api.onMultiAccountSwitched((info) => {
        if (info && info.state) {
          setState({
            autoSwitchOnQuota: info.state.autoSwitchOnQuota !== false,
            active: info.state.active || {},
            accounts: info.state.accounts || []
          });
        } else {
          refresh();
        }
        if (info && info.toLabel) {
          setNotice("Đã tự động chuyển " + info.engine + " sang tài khoản '" + info.toLabel + "' do hết quota.");
        }
      });
    }
  }, [refresh]);

  const enginesToShow = engine === "all" ? ["claude", "codex", "antigravity"] : [engine];
  const engineLabel = (e) => e === "claude" ? "Claude" : e === "codex" ? "Codex (OpenAI)" : "Antigravity (Google)";

  const handleToggleAutoSwitch = async (checked) => {
    try {
      const res = await window.api.multiAccountSetAutoSwitch(checked);
      if (res && res.state) {
        setState({
          autoSwitchOnQuota: res.state.autoSwitchOnQuota !== false,
          active: res.state.active || {},
          accounts: res.state.accounts || []
        });
      }
    } catch {}
  };

  const handleSaveCurrent = async (eng) => {
    setBusy(true);
    setNotice("");
    try {
      const res = await window.api.multiAccountSaveCurrent(eng, newLabel);
      if (res && res.ok) {
        if (res.state) setState({ autoSwitchOnQuota: res.state.autoSwitchOnQuota !== false, active: res.state.active || {}, accounts: res.state.accounts || [] });
        setNewLabel("");
        setNotice("Đã lưu tài khoản " + engineLabel(eng) + ": " + (res.account?.label || res.account?.email || "OK"));
      } else {
        setNotice(res?.error || "Không thể lưu tài khoản.");
      }
    } catch (err) {
      setNotice("Lỗi: " + String(err?.message || err));
    } finally {
      setBusy(false);
    }
  };

  const handleSwitch = async (acc) => {
    setBusy(true);
    setNotice("");
    try {
      const res = await window.api.multiAccountSwitch(acc.id);
      if (res && res.ok) {
        if (res.state) setState({ autoSwitchOnQuota: res.state.autoSwitchOnQuota !== false, active: res.state.active || {}, accounts: res.state.accounts || [] });
        if (acc.engine === "claude") {
          if (window.api.recheckClaudeModels) window.api.recheckClaudeModels().catch(() => {});
          if (typeof checkClaudeSignIn === "function") await checkClaudeSignIn().catch(() => {});
        } else if (typeof loadEngineAuth === "function") {
          await Promise.resolve(loadEngineAuth("read", acc.engine)).catch(() => {});
        }
        setNotice("Đã chuyển " + engineLabel(acc.engine) + " sang: " + (acc.label || acc.email) + ". Mở phiên mới hoặc khởi động lại app để tiến trình nền áp dụng ngay.");
      } else {
        setNotice(res?.error || "Không thể chuyển tài khoản.");
      }
    } catch (err) {
      setNotice("Lỗi: " + String(err?.message || err));
    } finally {
      setBusy(false);
    }
  };

  const handleAddNew = async (eng) => {
    setBusy(true);
    setNotice("");
    try {
      const res = await window.api.multiAccountPrepareNew(eng);
      if (res && res.state) setState({ autoSwitchOnQuota: res.state.autoSwitchOnQuota !== false, active: res.state.active || {}, accounts: res.state.accounts || [] });
      if (eng === "claude") {
        if (typeof checkClaudeSignIn === "function") {
          await Promise.resolve(checkClaudeSignIn("read")).catch(() => {});
        }
        if (typeof openSignIn === "function") {
          openSignIn("settings", { engine: "claude" });
        }
      } else if (eng === "codex") {
        if (typeof loadEngineAuth === "function") {
          await Promise.resolve(loadEngineAuth("read", "codex")).catch(() => {});
        }
        if (typeof openSignIn === "function") {
          openSignIn("settings", { engine: "codex" });
        }
      } else if (eng === "antigravity") {
        if (typeof useStore?.setState === "function") {
          useStore.setState((s) => ({
            engineAuth: {
              ...s.engineAuth,
              antigravity: { ...(s.engineAuth && s.engineAuth.antigravity), state: "signed-out" }
            }
          }));
        }
        if (typeof loadEngineAuth === "function") {
          await Promise.resolve(loadEngineAuth("read", "antigravity")).catch(() => {});
        }
        if (typeof openSignIn === "function") {
          openSignIn("settings", { engine: "antigravity" });
        }
      }
      setNotice("Đã sao lưu tài khoản cũ và mở đăng nhập mới cho " + engineLabel(eng) + ". Sau khi đăng nhập xong, bấm 'Lưu tài khoản hiện tại'.");
    } catch (err) {
      setNotice("Lỗi: " + String(err?.message || err));
    } finally {
      setBusy(false);
    }
  };

  const handleRename = async (id) => {
    if (!editLabel.trim()) { setEditingId(null); return; }
    setBusy(true);
    try {
      const res = await window.api.multiAccountRename(id, editLabel.trim());
      if (res && res.state) setState({ autoSwitchOnQuota: res.state.autoSwitchOnQuota !== false, active: res.state.active || {}, accounts: res.state.accounts || [] });
      setEditingId(null);
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (id) => {
    setBusy(true);
    try {
      const res = await window.api.multiAccountDelete(id);
      if (res && res.state) setState({ autoSwitchOnQuota: res.state.autoSwitchOnQuota !== false, active: res.state.active || {}, accounts: res.state.accounts || [] });
    } finally {
      setBusy(false);
    }
  };

  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
    className: "set-group",
    style: { marginTop: 18, paddingTop: 14, borderTop: "1px solid var(--border, rgba(128,128,128,0.2))" },
    children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
        style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8, marginBottom: 8 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
            className: "lbl",
            style: { fontWeight: 600 },
            children: engine === "all" ? "Quản lý nhiều tài khoản AI" : "Nhiều tài khoản (" + engineLabel(engine) + ")"
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", {
            style: { display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12, cursor: "pointer" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("input", {
                type: "checkbox",
                checked: state.autoSwitchOnQuota !== false,
                onChange: (e) => handleToggleAutoSwitch(e.target.checked)
              }),
              "Tự động chuyển sang tài khoản cùng loại khi hết quota"
            ]
          })
        ]
      }),
      notice && /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
        style: { fontSize: 12, padding: "6px 10px", marginBottom: 10, borderRadius: 6, background: "rgba(100,150,255,0.12)" },
        children: notice
      }),
      enginesToShow.map((eng) => {
        const act = state.active?.[eng];
        const list = (state.accounts || []).filter((a) => a.engine === eng);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
          key: eng,
          style: { marginBottom: 14, padding: "10px 12px", borderRadius: 8, border: "1px solid var(--border, rgba(128,128,128,0.22))" },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
              style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8, marginBottom: 8 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: engineLabel(eng) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", {
                      style: { marginLeft: 8, fontSize: 12, opacity: 0.8 },
                      children: act ? ("Đang dùng: " + (act.email || act.meta || "Đã đăng nhập")) : "Chưa đăng nhập"
                    })
                  ]
                }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                  style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("input", {
                      type: "text",
                      placeholder: "Tên gợi nhớ (tùy chọn)",
                      value: newLabel,
                      onChange: (e) => setNewLabel(e.target.value),
                      style: { fontSize: 12, padding: "3px 8px", borderRadius: 5, border: "1px solid var(--border, rgba(128,128,128,0.3))", background: "transparent", color: "inherit", width: 145 }
                    }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("button", {
                      type: "button",
                      className: "btn sm",
                      disabled: busy || !act,
                      onClick: () => handleSaveCurrent(eng),
                      children: "Lưu tài khoản hiện tại"
                    }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("button", {
                      type: "button",
                      className: "btn sm",
                      disabled: busy,
                      onClick: () => handleAddNew(eng),
                      children: "+ Thêm tài khoản mới"
                    })
                  ]
                })
              ]
            }),
            list.length === 0
              ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                  style: { fontSize: 12, opacity: 0.7 },
                  children: "Chưa có tài khoản nào được lưu. Bấm 'Lưu tài khoản hiện tại' để lưu phiên đang đăng nhập."
                })
              : /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                  style: { display: "flex", flexDirection: "column", gap: 6 },
                  children: list.map((acc) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                    key: acc.id,
                    style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, padding: "6px 8px", borderRadius: 6, background: acc.isActive ? "rgba(80,180,120,0.12)" : "rgba(128,128,128,0.06)" },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                        style: { minWidth: 0, flex: 1 },
                        children: [
                          editingId === acc.id
                            ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", {
                                style: { display: "inline-flex", gap: 4 },
                                children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx("input", {
                                    type: "text",
                                    value: editLabel,
                                    onChange: (e) => setEditLabel(e.target.value),
                                    style: { fontSize: 12, padding: "2px 6px", borderRadius: 4, border: "1px solid var(--border, rgba(128,128,128,0.4))", background: "transparent", color: "inherit" }
                                  }),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn sm", onClick: () => handleRename(acc.id), children: "OK" }),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn sm", onClick: () => setEditingId(null), children: "Hủy" })
                                ]
                              })
                            : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", {
                                style: { fontSize: 13, fontWeight: acc.isActive ? 600 : 500 },
                                children: [acc.label, acc.isActive ? " (Đang dùng)" : ""]
                              }),
                          acc.email && acc.email !== acc.label && /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                            style: { fontSize: 11, opacity: 0.72 },
                            children: acc.email + (acc.meta ? " · " + acc.meta : "")
                          })
                        ]
                      }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                        style: { display: "flex", gap: 6 },
                        children: [
                          !acc.isActive && /* @__PURE__ */ jsxRuntimeExports.jsx("button", {
                            type: "button",
                            className: "btn sm",
                            disabled: busy,
                            onClick: () => handleSwitch(acc),
                            children: "Chuyển"
                          }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("button", {
                            type: "button",
                            className: "btn sm",
                            disabled: busy,
                            onClick: () => { setEditingId(acc.id); setEditLabel(acc.label || ""); },
                            children: "Đổi tên"
                          }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("button", {
                            type: "button",
                            className: "btn sm",
                            disabled: busy,
                            onClick: () => handleDelete(acc.id),
                            children: "Xóa"
                          })
                        ]
                      })
                    ]
                  }, acc.id))
                })
          ]
        }, eng);
      })
    ]
  });
}
`;

const settingsTarget = `          pane("engines", /* @__PURE__ */ jsxRuntimeExports.jsx(EnginesListPanel, { onOpen: goTab, active: activeTab === "engines" })),
          pane("claude", /* @__PURE__ */ jsxRuntimeExports.jsx(ClaudePanel, { project, active: activeTab === "claude" })),
          pane("codex", /* @__PURE__ */ jsxRuntimeExports.jsx(CodexPanel, { project, active: activeTab === "codex" })),
          agyReported && pane("antigravity", /* @__PURE__ */ jsxRuntimeExports.jsx(AntigravityPanel, { active: activeTab === "antigravity" })),`;

const settingsReplacement = `          pane("engines", /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [/* @__PURE__ */ jsxRuntimeExports.jsx(EnginesListPanel, { onOpen: goTab, active: activeTab === "engines" }), /* @__PURE__ */ jsxRuntimeExports.jsx(MultiAccountSection, { engine: "all" })] })),
          pane("claude", /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [/* @__PURE__ */ jsxRuntimeExports.jsx(ClaudePanel, { project, active: activeTab === "claude" }), /* @__PURE__ */ jsxRuntimeExports.jsx(MultiAccountSection, { engine: "claude" })] })),
          pane("codex", /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [/* @__PURE__ */ jsxRuntimeExports.jsx(CodexPanel, { project, active: activeTab === "codex" }), /* @__PURE__ */ jsxRuntimeExports.jsx(MultiAccountSection, { engine: "codex" })] })),
          agyReported && pane("antigravity", /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [/* @__PURE__ */ jsxRuntimeExports.jsx(AntigravityPanel, { active: activeTab === "antigravity" }), /* @__PURE__ */ jsxRuntimeExports.jsx(MultiAccountSection, { engine: "antigravity" })] })),`;

if (!origSettings.includes(settingsTarget)) throw new Error("settingsTarget not found");
let settingsPatched = origSettings.replace("function Settings() {", MULTI_ACCOUNT_UI + "\nfunction Settings() {");
settingsPatched = settingsPatched.replace(settingsTarget, settingsReplacement);
const settingsOutFile = path.join(SCRATCH_DIR, "Settings.multi.mjs");
fs.writeFileSync(settingsOutFile, settingsPatched, "utf8");

// ============================================================================
// 4. Repack ASAR
// ============================================================================
const replacements = new Map([
  ["out/main/index.cjs", Buffer.from(mainPatched, "utf8")],
  ["out/preload/index.cjs", Buffer.from(preloadPatched, "utf8")],
  ["out/renderer/assets/Settings-HanGbZAy.js", Buffer.from(settingsPatched, "utf8")]
]);

const BLOCK_SIZE = 4 * 1024 * 1024;
function computeIntegrity(buf) {
  const hash = crypto.createHash("sha256").update(buf).digest("hex");
  const blocks = [];
  for (let off = 0; off < buf.length; off += BLOCK_SIZE) {
    blocks.push(crypto.createHash("sha256").update(buf.subarray(off, Math.min(off + BLOCK_SIZE, buf.length))).digest("hex"));
  }
  if (blocks.length === 0) blocks.push(hash);
  return { algorithm: "SHA256", hash, blockSize: BLOCK_SIZE, blocks };
}

const entries = [];
function collect(node, relPath) {
  if (!node.files) return;
  for (const [name, child] of Object.entries(node.files)) {
    const p = relPath ? `${relPath}/${name}` : name;
    if (child.files) collect(child, p);
    else if (!child.unpacked) entries.push({ path: p, meta: child });
  }
}
collect(asar.header, "");

let nextOffset = 0;
for (const entry of entries) {
  const rep = replacements.get(entry.path);
  if (rep) {
    entry.replacement = rep;
    entry.meta.size = rep.length;
    entry.meta.offset = String(nextOffset);
    entry.meta.integrity = computeIntegrity(rep);
    nextOffset += rep.length;
  } else {
    entry.origOffset = Number(entry.meta.offset);
    entry.meta.offset = String(nextOffset);
    nextOffset += entry.meta.size;
  }
}

const newHeaderBytes = Buffer.from(JSON.stringify(asar.header), "utf8");
const alignedHeaderLen = (newHeaderBytes.length + 3) & ~3;
const outPrefix = Buffer.alloc(16);
outPrefix.writeUInt32LE(4, 0);
outPrefix.writeUInt32LE(alignedHeaderLen + 8, 4);
outPrefix.writeUInt32LE(alignedHeaderLen + 4, 8);
outPrefix.writeUInt32LE(newHeaderBytes.length, 12);

const outFd = fs.openSync(OUT_ASAR, "w");
fs.writeSync(outFd, outPrefix, 0, 16);
fs.writeSync(outFd, newHeaderBytes, 0, newHeaderBytes.length);
if (alignedHeaderLen > newHeaderBytes.length) {
  fs.writeSync(outFd, Buffer.alloc(alignedHeaderLen - newHeaderBytes.length, 0));
}

const CHUNK = 8 * 1024 * 1024;
const copyBuf = Buffer.allocUnsafe(CHUNK);
for (const entry of entries) {
  if (entry.replacement) {
    fs.writeSync(outFd, entry.replacement, 0, entry.replacement.length);
  } else {
    let remaining = entry.meta.size;
    let pos = asar.dataOffset + entry.origOffset;
    while (remaining > 0) {
      const toRead = Math.min(CHUNK, remaining);
      const n = fs.readSync(asar.fd, copyBuf, 0, toRead, pos);
      if (n <= 0) throw new Error("Unexpected EOF reading " + entry.path);
      fs.writeSync(outFd, copyBuf, 0, n);
      pos += n;
      remaining -= n;
    }
  }
}

fs.closeSync(outFd);
fs.closeSync(asar.fd);
console.log("Built", OUT_ASAR, "size:", fs.statSync(OUT_ASAR).size);
