const NOUN = {
  skills: ["skill", "skills"],
  mcpServers: ["MCP server", "MCP servers"],
  hooks: ["hook", "hooks"],
  apps: ["app", "apps"],
  agents: ["agent", "agents"],
  scheduledTasks: ["scheduled task", "scheduled tasks"],
  appTemplates: ["app template", "app templates"],
  lspServers: ["language server", "language servers"],
  outputStyles: ["output style", "output styles"]
};
const ORDER = ["skills", "mcpServers", "hooks", "apps", "agents", "scheduledTasks", "appTemplates", "lspServers", "outputStyles"];
const ALSO = /* @__PURE__ */ new Set(["scheduledTasks", "appTemplates", "lspServers", "outputStyles"]);
const DETAIL_LABEL = {
  skills: "Skills",
  mcpServers: "MCP servers",
  hooks: "Hooks",
  apps: "Apps",
  agents: "Agents"
};
const REACH = "A change reaches new sessions. Sessions already open keep their plugins until you reopen them.";
const CHANGED_TIP = "Applies to new sessions";
const plural = (n, kind) => `${n} ${NOUN[kind][n === 1 ? 0 : 1]}`;
function countsOf(parts) {
  return ORDER.map((kind) => ({
    kind,
    n: parts.filter((p) => p.kind === kind).length
  })).filter((c) => c.n > 0);
}
const held = (p) => p.hooks === "untrusted" || p.hooks === "changed";
function bringsLine(p) {
  return countsOf(p.parts).map(({
    kind,
    n
  }) => plural(n, kind) + (kind === "hooks" && held(p) ? ", not running" : "")).join(" · ");
}
function bringsSentence(parts) {
  const said = countsOf(parts).map(({
    kind,
    n
  }) => plural(n, kind));
  return said.length > 1 ? `${said.slice(0, -1).join(", ")} and ${said.at(-1)}` : said[0] ?? "";
}
const heldHooksNote = (changedSinceTrusted) => changedSinceTrusted ? "Its hooks changed, so they don’t run until you trust them again." : "Its hooks don’t run until you trust them.";
function matches(p, needle) {
  if (!needle) return true;
  return [p.name, p.title ?? "", p.marketplace, ...p.parts.map((x) => x.name)].some((s) => s.toLowerCase().includes(needle));
}
export {
  ALSO as A,
  CHANGED_TIP as C,
  DETAIL_LABEL as D,
  REACH as R,
  bringsSentence as a,
  bringsLine as b,
  countsOf as c,
  heldHooksNote as h,
  matches as m,
  plural as p
};
