const fs = require("fs");
const fd = fs.openSync("resources/app.asar", "r");
const p = Buffer.alloc(16); fs.readSync(fd, p, 0, 16, 0);
const hl = p.readUInt32LE(12);
const hb = Buffer.alloc(hl); fs.readSync(fd, hb, 0, hl, 16);
const doff = 16 + ((hl + 3) & ~3);
const h = JSON.parse(hb.toString("utf8"));
let c = h; for (const k of "out/renderer/assets/fileviewer-3jZN5RxJ.js".split("/")) c = c.files[k];
const b = Buffer.alloc(c.size);
fs.readSync(fd, b, 0, c.size, doff + Number(c.offset));
fs.closeSync(fd);
const s = b.toString("utf8");
for (const pat of ['"rate.limit":', '"engine.limits":', '"turn.error":', '"engine.auth":']) {
  const i = s.indexOf(pat);
  console.log("=== " + pat + " ===");
  if (i !== -1) console.log(s.slice(i, i + 500));
}
