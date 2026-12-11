const fs = require("fs");
const fd = fs.openSync("resources/app.asar", "r");
const p = Buffer.alloc(16); fs.readSync(fd, p, 0, 16, 0);
const hl = p.readUInt32LE(12);
const hb = Buffer.alloc(hl); fs.readSync(fd, hb, 0, hl, 16);
const doff = 16 + ((hl + 3) & ~3);
const h = JSON.parse(hb.toString("utf8"));
function get(rel) {
  let c = h; for (const k of rel.split("/")) c = c.files[k];
  const b = Buffer.alloc(c.size);
  fs.readSync(fd, b, 0, c.size, doff + Number(c.offset));
  return b.toString("utf8");
}
const agy = get("out/renderer/assets/AntigravityGoogleSetUp-CLvYlRQG.js");
const so = agy.indexOf("function AgySignOutSheet");
console.log("=== AgySignOutSheet ===");
console.log(agy.slice(so, so + 1800));
const ga = agy.indexOf("function GoogleActions");
console.log("=== GoogleActions ===");
console.log(agy.slice(ga, ga + 1400));
fs.closeSync(fd);
