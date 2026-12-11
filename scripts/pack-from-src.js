"use strict";

/**
 * Repack runtime/resources/app.asar.new directly from app-src/ (package.json + out/**)
 * while preserving node_modules/ from the base ASAR archive.
 *
 * Usage:
 *   node scripts/pack-from-src.js [--out path/to/output.asar] [--base path/to/base.asar]
 */

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const ROOT = path.resolve(__dirname, "..");
const APP_SRC = path.join(ROOT, "app-src");

function parseArg(flag, fallback) {
  const idx = process.argv.indexOf(flag);
  if (idx !== -1 && process.argv[idx + 1]) return path.resolve(process.argv[idx + 1]);
  return fallback;
}

const BASE_ASAR = parseArg("--base", path.join(ROOT, "runtime", "resources", "app.asar"));
const OUT_ASAR = parseArg("--out", path.join(ROOT, "runtime", "resources", "app.asar.new"));
const BLOCK_SIZE = 4 * 1024 * 1024;

if (!fs.existsSync(BASE_ASAR)) throw new Error("Base ASAR not found: " + BASE_ASAR);
if (!fs.existsSync(path.join(APP_SRC, "package.json"))) throw new Error("Missing app-src/package.json");
if (!fs.existsSync(path.join(APP_SRC, "out"))) throw new Error("Missing app-src/out");

function computeIntegrity(buf) {
  const hash = crypto.createHash("sha256").update(buf).digest("hex");
  const blocks = [];
  for (let off = 0; off < buf.length; off += BLOCK_SIZE) {
    blocks.push(
      crypto.createHash("sha256")
        .update(buf.subarray(off, Math.min(off + BLOCK_SIZE, buf.length)))
        .digest("hex")
    );
  }
  if (blocks.length === 0) blocks.push(hash);
  return { algorithm: "SHA256", hash, blockSize: BLOCK_SIZE, blocks };
}

function buildTreeFromDisk(dirPath) {
  const node = { files: {} };
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const full = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      node.files[entry.name] = buildTreeFromDisk(full);
    } else if (entry.isFile()) {
      const buf = fs.readFileSync(full);
      node.files[entry.name] = {
        size: buf.length,
        offset: "0",
        integrity: computeIntegrity(buf),
        __diskPath: full
      };
    }
  }
  return node;
}

// Read base ASAR header
const fd = fs.openSync(BASE_ASAR, "r");
const prefix = Buffer.alloc(16);
fs.readSync(fd, prefix, 0, 16, 0);
const headerLen = prefix.readUInt32LE(12);
const headerBuf = Buffer.alloc(headerLen);
fs.readSync(fd, headerBuf, 0, headerLen, 16);
const baseDataOffset = 16 + ((headerLen + 3) & ~3);
const header = JSON.parse(headerBuf.toString("utf8"));

// Replace package.json and out/ tree with app-src/
const pkgPath = path.join(APP_SRC, "package.json");
const pkgBuf = fs.readFileSync(pkgPath);
header.files["package.json"] = {
  size: pkgBuf.length,
  offset: "0",
  integrity: computeIntegrity(pkgBuf),
  __diskPath: pkgPath
};
header.files["out"] = buildTreeFromDisk(path.join(APP_SRC, "out"));

// Collect entries in deterministic traversal order, strip internal __diskPath before serializing header
const entries = [];
function collect(node, relPath) {
  if (!node.files) return;
  for (const [name, child] of Object.entries(node.files)) {
    const p = relPath ? `${relPath}/${name}` : name;
    if (child.files) {
      collect(child, p);
    } else if (!child.unpacked) {
      const diskPath = child.__diskPath || null;
      if (diskPath) delete child.__diskPath;
      entries.push({ path: p, meta: child, diskPath });
    }
  }
}
collect(header, "");

let nextOffset = 0;
for (const entry of entries) {
  if (!entry.diskPath) {
    entry.origOffset = Number(entry.meta.offset);
  }
  entry.meta.offset = String(nextOffset);
  nextOffset += entry.meta.size;
}

const newHeaderBytes = Buffer.from(JSON.stringify(header), "utf8");
const alignedHeaderLen = (newHeaderBytes.length + 3) & ~3;
const outPrefix = Buffer.alloc(16);
outPrefix.writeUInt32LE(4, 0);
outPrefix.writeUInt32LE(alignedHeaderLen + 8, 4);
outPrefix.writeUInt32LE(alignedHeaderLen + 4, 8);
outPrefix.writeUInt32LE(newHeaderBytes.length, 12);

fs.mkdirSync(path.dirname(OUT_ASAR), { recursive: true });
const outFd = fs.openSync(OUT_ASAR, "w");
fs.writeSync(outFd, outPrefix, 0, 16);
fs.writeSync(outFd, newHeaderBytes, 0, newHeaderBytes.length);
if (alignedHeaderLen > newHeaderBytes.length) {
  fs.writeSync(outFd, Buffer.alloc(alignedHeaderLen - newHeaderBytes.length, 0));
}

const CHUNK = 8 * 1024 * 1024;
const copyBuf = Buffer.allocUnsafe(CHUNK);
let replacedFiles = 0;
let preservedFiles = 0;

for (const entry of entries) {
  if (entry.diskPath) {
    const data = fs.readFileSync(entry.diskPath);
    if (data.length !== entry.meta.size) {
      throw new Error("File changed during pack: " + entry.diskPath);
    }
    if (data.length > 0) fs.writeSync(outFd, data, 0, data.length);
    replacedFiles++;
  } else {
    let remaining = entry.meta.size;
    let pos = baseDataOffset + entry.origOffset;
    while (remaining > 0) {
      const toRead = Math.min(CHUNK, remaining);
      const n = fs.readSync(fd, copyBuf, 0, toRead, pos);
      if (n <= 0) throw new Error("Unexpected EOF reading " + entry.path);
      fs.writeSync(outFd, copyBuf, 0, n);
      pos += n;
      remaining -= n;
    }
    preservedFiles++;
  }
}

fs.closeSync(outFd);
fs.closeSync(fd);

// Verify key files in output ASAR
const vfd = fs.openSync(OUT_ASAR, "r");
const vp = Buffer.alloc(16); fs.readSync(vfd, vp, 0, 16, 0);
const vhl = vp.readUInt32LE(12);
const vhb = Buffer.alloc(vhl); fs.readSync(vfd, vhb, 0, vhl, 16);
const vdoff = 16 + ((vhl + 3) & ~3);
const vh = JSON.parse(vhb.toString("utf8"));

for (const rel of ["package.json", "out/main/index.cjs", "out/preload/index.cjs", "out/renderer/assets/Settings-HanGbZAy.js"]) {
  let c = vh;
  for (const k of rel.split("/")) c = c.files[k];
  const buf = Buffer.alloc(c.size);
  fs.readSync(vfd, buf, 0, c.size, vdoff + Number(c.offset));
  const sha = crypto.createHash("sha256").update(buf).digest("hex");
  if (sha !== c.integrity.hash) {
    fs.closeSync(vfd);
    throw new Error("Integrity verification failed for " + rel);
  }
}
fs.closeSync(vfd);

console.log(`Packed ${OUT_ASAR} (${fs.statSync(OUT_ASAR).size} bytes): ${replacedFiles} source files packed, ${preservedFiles} node_modules files preserved. Integrity verified.`);
