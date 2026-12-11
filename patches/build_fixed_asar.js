"use strict";

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const ROOT = path.resolve(__dirname, "..");
const SRC_ASAR = path.join(ROOT, "backups", "app.asar.bak");
const OUT_ASAR = path.join(ROOT, "runtime", "resources", "app.asar.fixed");
const SCRATCH_DIR = __dirname;
const ORIG_INDEX = path.join(SCRATCH_DIR, "originals", "index.mipec-base.cjs");
const FIXED_INDEX = path.join(SCRATCH_DIR, "index.fixed.cjs");

const origCode = fs.readFileSync(ORIG_INDEX, "utf8");

const CRASH_GUARD_PREAMBLE = `"use strict";

const v8 = require("node:v8");
const os = require("node:os");
try { v8.setFlagsFromString("--max_old_space_size=4096"); } catch {}
try { v8.setFlagsFromString("--expose_gc"); } catch {}
`;

const CRASH_GUARD_RUNTIME = `
// === Crash Guard & Memory Pressure Mitigation ===
const __crashLogDir = path.join(process.env.APPDATA || os.homedir(), "ShanFlow", "logs");
const __crashLogFile = path.join(__crashLogDir, "crash-guard.log");
function __writeCrashLog(level, msg, err) {
  try {
    fs.mkdirSync(__crashLogDir, { recursive: true });
    const ts = new Date().toISOString();
    const detail = err ? (err.stack || err.message || String(err)) : "";
    const line = \`\${ts} [\${level}] \${msg}\${detail ? " | " + detail : ""}\\n\`;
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
    __writeCrashLog("render-process-gone", \`reason=\${reason} exitCode=\${exitCode}\`);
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
    __writeCrashLog("child-process-gone", \`type=\${type} reason=\${reason} exitCode=\${exitCode}\`);
  });

  rawElectron.app.on("will-quit", () => {
    __writeCrashLog("will-quit", "app will-quit emitted");
  });
}

process.on("exit", (code) => {
  __writeCrashLog("process-exit", \`code=\${code}\`);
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
      __writeCrashLog("mem-high", \`rss=\${rssMB}MB heapUsed=\${heapMB}MB\`);
    }
  } catch {}
}, 60000);
if (__gcTimer && typeof __gcTimer.unref === "function") __gcTimer.unref();
`;

// 1. Replace `"use strict";` with CRASH_GUARD_PREAMBLE
if (!origCode.startsWith('"use strict";')) {
  throw new Error('Unexpected start of index.cjs');
}
let patched = origCode.replace('"use strict";', CRASH_GUARD_PREAMBLE);

// 2. Harden makeMockClientRequest
const oldMockReq = `function makeMockClientRequest(urlLike) {
  const req = new EventEmitter();
  req.setHeader = () => {};
  req.getHeader = () => undefined;
  req.removeHeader = () => {};
  req.setTimeout = () => req;
  req.write = () => true;
  req.abort = () => {};
  req.destroy = () => {};
  req.end = () => {
    queueMicrotask(() => {
      const res = new EventEmitter();
      res.statusCode = 200;
      res.statusMessage = "OK";
      res.headers = { "content-type": "application/json" };
      req.emit("response", res);
      res.emit("data", Buffer.from(makeOfflinePayload(urlLike)));
      res.emit("end");
    });
  };
  return req;
}`;

const newMockReq = `function makeMockClientRequest(urlLike) {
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
}`;

if (!patched.includes(oldMockReq)) throw new Error("oldMockReq not found");
patched = patched.replace(oldMockReq, newMockReq);

// 3. Harden patchedExecFile mock ChildProcess return
const oldExecRet = `    return { pid: 0, kill: () => true, on: () => {}, once: () => {}, off: () => {}, removeListener: () => {} };`;
const newExecRet = `    const fakeProc = new EventEmitter();
    fakeProc.pid = 0;
    fakeProc.kill = () => true;
    fakeProc.unref = () => fakeProc;
    fakeProc.ref = () => fakeProc;
    fakeProc.stdout = new EventEmitter();
    fakeProc.stderr = new EventEmitter();
    fakeProc.stdin = new EventEmitter();
    fakeProc.stdin.write = () => true;
    fakeProc.stdin.end = () => {};
    return fakeProc;`;

if (!patched.includes(oldExecRet)) throw new Error("oldExecRet not found");
patched = patched.replace(oldExecRet, newExecRet);

// 4. Insert CRASH_GUARD_RUNTIME right before require("./bytecode-loader.cjs");
const marker = 'require("./bytecode-loader.cjs");';
if (!patched.includes(marker)) throw new Error("bytecode-loader marker not found");
patched = patched.replace(marker, CRASH_GUARD_RUNTIME + "\n" + marker);

fs.writeFileSync(FIXED_INDEX, patched, "utf8");
console.log("Wrote", FIXED_INDEX, "bytes:", Buffer.byteLength(patched, "utf8"));

// Repack ASAR cleanly
const fd = fs.openSync(SRC_ASAR, "r");
const prefix = Buffer.alloc(16);
fs.readSync(fd, prefix, 0, 16, 0);
const headerLen = prefix.readUInt32LE(12);
const headerBuf = Buffer.alloc(headerLen);
fs.readSync(fd, headerBuf, 0, headerLen, 16);
const srcDataOffset = 16 + ((headerLen + 3) & ~3);
const header = JSON.parse(headerBuf.toString("utf8"));

const newIndexBuf = fs.readFileSync(FIXED_INDEX);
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

// Collect all file entries in order
const entries = [];
function collect(node, relPath) {
  if (!node.files) return;
  for (const [name, child] of Object.entries(node.files)) {
    const p = relPath ? `${relPath}/${name}` : name;
    if (child.files) {
      collect(child, p);
    } else if (!child.unpacked) {
      entries.push({ path: p, meta: child });
    }
  }
}
collect(header, "");

// Update offsets and replace out/main/index.cjs
let nextOffset = 0;
for (const entry of entries) {
  if (entry.path === "out/main/index.cjs") {
    entry.replacement = newIndexBuf;
    entry.meta.size = newIndexBuf.length;
    entry.meta.offset = String(nextOffset);
    entry.meta.integrity = computeIntegrity(newIndexBuf);
    nextOffset += newIndexBuf.length;
  } else {
    entry.origOffset = Number(entry.meta.offset);
    entry.meta.offset = String(nextOffset);
    nextOffset += entry.meta.size;
  }
}

const newHeaderStr = JSON.stringify(header);
const newHeaderBytes = Buffer.from(newHeaderStr, "utf8");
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
    let pos = srcDataOffset + entry.origOffset;
    while (remaining > 0) {
      const toRead = Math.min(CHUNK, remaining);
      const n = fs.readSync(fd, copyBuf, 0, toRead, pos);
      if (n <= 0) throw new Error("Unexpected EOF reading " + entry.path);
      fs.writeSync(outFd, copyBuf, 0, n);
      pos += n;
      remaining -= n;
    }
  }
}

fs.closeSync(outFd);
fs.closeSync(fd);
console.log("Built", OUT_ASAR, "size:", fs.statSync(OUT_ASAR).size);
