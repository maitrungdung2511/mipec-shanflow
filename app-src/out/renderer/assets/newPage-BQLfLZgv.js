import { D as React, aC as engineByName, aD as ENGINE_NAMES_RE, aE as leafName, aF as classify, g as compilerRuntimeExports, r as reactExports, aG as EXTERNAL_ENGINES, aH as ENGINES, aI as DEFAULT_MODEL, aJ as modelEngine, aK as modelLabelFromRaw, j as jsxRuntimeExports, aL as FileDoc, a7 as MarkdownText, aw as VmMenu, x as trace, t as Facts, F as FactDot, aq as useDismiss, y as keyText, aM as fullWindowTip, aN as FileText, ap as relAgo, l as isComposing, a0 as Edit, aO as Trash2, I as IsoMark, aP as TerminalToolGlyph, aQ as Quote, aR as AskAside, aS as Copy, aT as useStore, ar as keyTip, a6 as engineName, a5 as pageTitle, aU as addressText, u as ownKeyTip, E as ESC, aV as browserHost, af as chordLabel, aW as fileUrlPath, aX as openOutside, O as copyText, aY as addressParts, N as docZoom, n as keyLetter, m as isCmdOrCtrl, K as useFindTarget, M as focusFindField, aZ as layoutRect, L as ENTER } from "./index-DP_3JS2N.js";
import { L as asSessionId, M as isCodexModel, N as codexWireModel, O as isAgyModel, P as agyWireModel, Q as effortLabel, R as PLACEMENT_LABEL, S as LADDER_ORDER, F as userTurnCount, y as topLevelAgents, U as taskKind, V as planFor, W as taskKindLabel, X as isTaskLive, Y as isStoppedByUser, Z as taskElapsedMs, _ as taskEndState, $ as taskStalled, a0 as taskIdleMs, a1 as isTaskRunning, f as formatBytes$1, I as taskLive, a2 as deriveTaskView, a3 as shellTask, a4 as taskInfo, a5 as subscribeTermHosts, a6 as getTermSelection, k as exitLabel, a7 as inFolder, a8 as runWorktreeOf, a9 as prefersReducedMotion } from "./antigravity-C9L8UPkJ.js";
import { a as useConfirmKeys } from "./useConfirmKeys-BulFZVo3.js";
const BROWSER_PAGE_LIMIT = 8;
const BROWSER_PAGE_TAG = "browser-page:";
const BROWSER_VIEWPORTS = {
  mobile: {
    width: 390,
    height: 844
  },
  tablet: {
    width: 768,
    height: 1024
  },
  desktop: {
    width: 1280,
    height: 800
  }
};
const isIterable = (obj) => Symbol.iterator in obj;
const hasIterableEntries = (value) => (
  "entries" in value
);
const compareEntries = (valueA, valueB) => {
  const mapA = valueA instanceof Map ? valueA : new Map(valueA.entries());
  const mapB = valueB instanceof Map ? valueB : new Map(valueB.entries());
  if (mapA.size !== mapB.size) {
    return false;
  }
  for (const [key, value] of mapA) {
    if (!mapB.has(key) || !Object.is(value, mapB.get(key))) {
      return false;
    }
  }
  return true;
};
const compareIterables = (valueA, valueB) => {
  const iteratorA = valueA[Symbol.iterator]();
  const iteratorB = valueB[Symbol.iterator]();
  let nextA = iteratorA.next();
  let nextB = iteratorB.next();
  while (!nextA.done && !nextB.done) {
    if (!Object.is(nextA.value, nextB.value)) {
      return false;
    }
    nextA = iteratorA.next();
    nextB = iteratorB.next();
  }
  return !!nextA.done && !!nextB.done;
};
function shallow(valueA, valueB) {
  if (Object.is(valueA, valueB)) {
    return true;
  }
  if (typeof valueA !== "object" || valueA === null || typeof valueB !== "object" || valueB === null) {
    return false;
  }
  if (Object.getPrototypeOf(valueA) !== Object.getPrototypeOf(valueB)) {
    return false;
  }
  if (isIterable(valueA) && isIterable(valueB)) {
    if (hasIterableEntries(valueA) && hasIterableEntries(valueB)) {
      return compareEntries(valueA, valueB);
    }
    return compareIterables(valueA, valueB);
  }
  return compareEntries(
    { entries: () => Object.entries(valueA) },
    { entries: () => Object.entries(valueB) }
  );
}
function useShallow(selector) {
  const prev = React.useRef(void 0);
  return (state) => {
    const next = selector(state);
    return shallow(prev.current, next) ? prev.current : prev.current = next;
  };
}
const GIST_CUT = " …(phần còn lại nằm trong phiên đó)";
const SEND_ASK = "gửi tin nhắn";
const startAsk = (open) => open > 1 ? `bắt đầu ${open} phiên` : "bắt đầu một phiên";
function familyRelation(from, to) {
  if (to.parentId === from.id) return "child";
  if (from.parentId === to.id) return "parent";
  return void 0;
}
function childrenOf(sessions, parentId) {
  return sessions.filter((s) => s.parentId === parentId).sort((a, b) => a.createdAt - b.createdAt);
}
const STARTED_RE = new RegExp(`^Started "([^"]*)" as session (\\S+) \\((${ENGINE_NAMES_RE}) · ([^)]*)\\)\\.`);
const HERE_RE = /^Doing it here: "([^"]*)"\./;
const NOT_STARTED_RE = /^Not started: "([^"]*)"/;
function startRecord(line, index) {
  const started = STARTED_RE.exec(line);
  if (started) {
    const [, title = "", childId = "", engine, access] = started;
    return {
      index,
      title,
      verb: "started",
      childId: asSessionId(childId),
      engine: engineByName(engine ?? "") ?? "claude",
      access
    };
  }
  const here = HERE_RE.exec(line);
  if (here) return {
    index,
    title: here[1] ?? "",
    verb: "here"
  };
  const not = NOT_STARTED_RE.exec(line);
  return not ? {
    index,
    title: not[1] ?? "",
    verb: "not-started"
  } : void 0;
}
function parseStartResult(text) {
  const records = [];
  for (const line of text.split("\n")) {
    const record = startRecord(line, records.length);
    if (record) records.push(record);
  }
  return records;
}
function verb(kind) {
  switch (kind) {
    case "read":
      return "Đọc";
    case "search":
      return "Đã tìm kiếm";
    case "edit":
      return "Đã chỉnh sửa";
    case "write":
      return "Đã ghi";
    case "bash":
      return "Đã chạy";
    case "web":
      return "Đã tải";
    case "task":
      return "Sub-agent";
    case "skill":
      return "Kỹ năng";
    case "message":
      return "Tin nhắn";
    default:
      return "Đã chạy";
  }
}
function gerund(kind) {
  switch (kind) {
    case "read":
      return "Đang đọc";
    case "search":
      return "Đang tìm kiếm";
    case "edit":
      return "Đang chỉnh sửa";
    case "write":
      return "Đang ghi";
    case "bash":
      return "Đang chạy";
    case "web":
      return "Đang tải";
    case "task":
      return "Đang ủy quyền";
    case "skill":
      return "Đang chạy";
    case "message":
      return "Đang nhắn tin";
    default:
      return "Đang xử lý";
  }
}
function target(card) {
  if (card.kind === "bash" || card.kind === "skill" || card.kind === "task" || card.kind === "message" || card.kind === "other") return STOP_TOOLS.has(card.tool ?? "") ? card.subtitle.replace(/^stop /, "") : card.subtitle;
  if (card.kind === "web") {
    try {
      return new URL(card.subtitle).hostname || card.subtitle;
    } catch {
      return card.subtitle;
    }
  }
  if (card.kind === "search") return searchTarget(card);
  return leafName(card.subtitle);
}
const STOP_TOOLS = /* @__PURE__ */ new Set(["TaskStop", "KillBash", "KillShell"]);
const GREP_IN = "\" trong ";
function searchTarget(card) {
  const s = card.subtitle;
  if (card.tool === "Glob") return s.split("/").pop() || s;
  const cut = s.lastIndexOf(GREP_IN) + GREP_IN.length;
  return cut < GREP_IN.length ? s : s.slice(0, cut) + leafName(s.slice(cut));
}
const TOOL_VERBS = {
  WebSearch: {
    doing: "Đang tìm kiếm",
    done: "Đã tìm kiếm"
  },
  ToolSearch: {
    doing: "Đang tải",
    done: "Đã tải"
  },
  Monitor: {
    doing: "Đang theo dõi",
    done: "Đã theo dõi"
  },
  Workflow: {
    doing: "Đang chạy quy trình",
    done: "Đã chạy quy trình"
  },
  ImageGeneration: {
    doing: "Đang tạo ảnh",
    done: "Đã tạo ảnh"
  },
  TaskStop: {
    doing: "Đang dừng",
    done: "Đã dừng"
  },
  KillBash: {
    doing: "Đang dừng",
    done: "Đã dừng"
  },
  KillShell: {
    doing: "Đang dừng",
    done: "Đã dừng"
  },
  BashOutput: {
    doing: "Đang đọc",
    done: "Đọc"
  },
  TaskOutput: {
    doing: "Đang đọc",
    done: "Đọc"
  },
  Artifact: {
    doing: "Đang xuất bản",
    done: "Đã xuất bản"
  },
  ScheduleWakeup: {
    doing: "Đang lên lịch",
    done: "Đã lên lịch"
  },
  CronCreate: {
    doing: "Đang lên lịch",
    done: "Cron +"
  },
  CronDelete: {
    doing: "Đang hủy",
    done: "Cron −"
  },
  CronList: {
    doing: "Đang liệt kê",
    done: "Đã liệt kê"
  },
  ReportFindings: {
    doing: "Đang báo cáo",
    done: "Đã báo cáo"
  },
  RefreshMcpTools: {
    doing: "Đang làm mới",
    done: "Đã làm mới MCP"
  },
  PushNotification: {
    doing: "Đang kích hoạt",
    done: "Đã kích hoạt"
  },
  RemoteTrigger: {
    doing: "Đang kích hoạt",
    done: "Đã kích hoạt"
  },
  DesignSync: {
    doing: "Đang đồng bộ",
    done: "Đã đồng bộ"
  }
};
const NAME_VERBS = {
  Question: {
    doing: "Đang hỏi",
    done: "Đã hỏi"
  },
  "Plan mode": {
    doing: "Đang vào",
    done: "Đã vào"
  },
  Plan: {
    doing: "Đang đề xuất",
    done: "Đã đề xuất"
  },
  Browser: {
    doing: "Trình duyệt",
    done: "Trình duyệt"
  },
  Chrome: {
    doing: "Chrome",
    done: "Chrome"
  }
};
function verbsForCard(card) {
  const byTool = card.tool ? TOOL_VERBS[card.tool] : void 0;
  return byTool ?? NAME_VERBS[card.name] ?? {
    doing: gerund(card.kind),
    done: verb(card.kind)
  };
}
function toolDoing(toolName) {
  return TOOL_VERBS[toolName]?.doing ?? gerund(classify(toolName));
}
function progressPhrase(card, max = 42) {
  const t = target(card);
  const short = t.length > max ? t.slice(0, max - 1) + "…" : t;
  return `${verbsForCard(card).doing} ${short}`.trim();
}
const WIDE_PHRASE = 200;
function clip(s, n = 48) {
  return s.length > n ? s.slice(0, n - 1) + "…" : s;
}
function bashObject(title) {
  const stripped = title.replace(/^(?:run(?:ning|s)?|ran)\b[\s:]*/i, "").trim();
  return stripped || title;
}
function narrateAction(item) {
  const {
    card
  } = item;
  if (card.kind === "bash") {
    const title = (item.summaryText ?? card.subtitle ?? "").trim();
    return title ? `Đang chạy ${clip(bashObject(title))}` : "Đang chạy…";
  }
  const doing = verbsForCard(card).doing;
  if (card.kind === "task") {
    const name = target(card).trim();
    return name ? `${doing} ${clip(name)}…` : `${doing}…`;
  }
  const obj = target(card).trim();
  return obj ? `${doing} ${clip(obj)}` : `${doing}…`;
}
function tasksActive(tasks) {
  return !!tasks && Object.values(tasks).some((t) => t.status === "running" || t.status === "pending");
}
function liveBackgroundTasks(tasks) {
  if (!tasks) return 0;
  return Object.values(tasks).filter((t) => (t.status === "running" || t.status === "pending") && t.isBackgrounded).length;
}
function stopBackgroundShown(tasks, localRunning) {
  return !localRunning && tasksActive(tasks);
}
function effectiveStatus(status, tasks) {
  return status === "idle" && tasksActive(tasks) ? "running" : status;
}
function dotClass(status) {
  switch (status) {
    case "running":
      return "run";
    case "awaiting-permission":
    case "awaiting-input":
    case "stopped":
      return "wait";
    case "error":
      return "error";
    default:
      return "idle";
  }
}
const undecided = (gate) => gate.tasks.filter((t) => gate.decided[t.index] === void 0).length;
const SCHEDULE_ASK = "lên lịch một tác vụ";
function askOf(it) {
  switch (it.role) {
    case "startGate":
      return it.status === "pending" ? startAsk(undecided(it)) : void 0;
    case "confirm":
    case "disambiguate":
      return it.status === "pending" ? SEND_ASK : void 0;
    case "scheduleGate":
      return it.status === "pending" ? SCHEDULE_ASK : void 0;
    default:
      return void 0;
  }
}
function cardAsk(items) {
  let ask;
  for (const it of items ?? []) {
    if (it.role === "permission" && it.status === "pending") return void 0;
    ask ??= askOf(it);
  }
  return ask;
}
function sessionAsk(status, items) {
  return status === "awaiting-permission" ? cardAsk(items) : void 0;
}
function sessionAsks(statuses, threads) {
  const asks = {};
  for (const id in statuses) {
    const ask = sessionAsk(statuses[id], threads[id]);
    if (ask) asks[id] = ask;
  }
  return asks;
}
function rosterGlyph(status, unseen, offline = false) {
  switch (status) {
    case "running":
      return "run";
    case "awaiting-permission":
      return "perm";
    case "awaiting-input":
      return "ask";
    case "stopped":
      return "halt";
    case "error":
      return "error";
    default:
      return unseen && !offline ? "done" : "idle";
  }
}
function statusVerb(status, unseen, offline = false, ask) {
  switch (status) {
    case "awaiting-permission":
      return `Cần bạn — ${ask ?? "permission"}`;
    case "awaiting-input":
      return "Cần bạn — câu hỏi";
    case "stopped":
      return "Đã dừng";
    case "error":
      return "Lỗi";
    default:
      if (offline) return "Ngoại tuyến";
      return status === "idle" && unseen ? "Đã xong, chưa xem" : null;
  }
}
function needLabel(status, ask) {
  switch (status) {
    case "awaiting-permission":
      return ask ?? "permission";
    case "awaiting-input":
      return "question";
    case "stopped":
      return "stopped";
    case "error":
      return "error";
    default:
      return null;
  }
}
const tickListeners = /* @__PURE__ */ new Set();
let tickTimer = null;
function subscribeTick(cb) {
  tickListeners.add(cb);
  if (!tickTimer) tickTimer = setInterval(() => tickListeners.forEach((l) => l()), 1e3);
  return () => {
    tickListeners.delete(cb);
    if (tickListeners.size === 0 && tickTimer) {
      clearInterval(tickTimer);
      tickTimer = null;
    }
  };
}
function useNow(t0) {
  const $ = compilerRuntimeExports.c(3);
  const active = t0 === void 0 ? true : t0;
  const [now, setNow] = reactExports.useState(_temp$x);
  let t1;
  let t2;
  if ($[0] !== active) {
    t1 = () => {
      if (!active) {
        return;
      }
      setNow(Date.now());
      return subscribeTick(() => setNow(Date.now()));
    };
    t2 = [active];
    $[0] = active;
    $[1] = t1;
    $[2] = t2;
  } else {
    t1 = $[1];
    t2 = $[2];
  }
  reactExports.useEffect(t1, t2);
  return now;
}
function _temp$x() {
  return Date.now();
}
function versionFromDescription(description) {
  const sep = description.indexOf("·");
  if (sep < 0) return null;
  return description.slice(0, sep).trim().replace(/\s*with 1M context/i, " 1M");
}
const looksLikeVersion = (s) => !!s && /\d/.test(s);
function defaultTarget(models) {
  const entry = models.find((m) => m.value === DEFAULT_MODEL);
  const rows = models.filter((m) => m !== entry && modelEngine(m.value) === "claude");
  const resolved = entry?.resolvedModel;
  const version = entry ? versionFromDescription(entry.description) : null;
  return (resolved ? rows.find((m) => m.value === resolved || m.resolvedModel === resolved) : void 0) ?? rows.find((m) => /·[^·]*\bthe default\b/i.test(m.description)) ?? (looksLikeVersion(version) ? rows.find((m) => versionFromDescription(m.description) === version) : void 0);
}
function engineDefaultTarget(v, models) {
  const resolved = models.find((m) => m.value === v)?.resolvedModel;
  return resolved ? models.find((m) => m.value === resolved) : void 0;
}
const EXTERNAL_DEFAULTS = new Set(EXTERNAL_ENGINES.map((e) => ENGINES[e].defaultModel));
function listedModel(v, models) {
  if (v === DEFAULT_MODEL) return defaultTarget(models)?.value ?? v;
  if (EXTERNAL_DEFAULTS.has(v)) return engineDefaultTarget(v, models)?.value ?? v;
  return v;
}
const titleCased = (wire) => wire.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
function modelName(v, models) {
  const listed = listedModel(v, models);
  return models.find((m) => m.value === listed)?.displayName ?? modelLabelFromRaw(v);
}
function unlistedLabel(v) {
  if (isCodexModel(v)) return codexWireModel(v) ?? "Mặc định";
  if (isAgyModel(v)) {
    const wire = agyWireModel(v);
    return wire ? titleCased(wire) : "Mặc định";
  }
  return modelLabelFromRaw(v);
}
function modelShortLabel(v, models) {
  const listed = listedModel(v, models);
  const m = models.find((mm) => mm.value === listed);
  if (!m) return unlistedLabel(v);
  if (listed === DEFAULT_MODEL || /default/i.test(m.displayName)) {
    const version = versionFromDescription(m.description);
    return looksLikeVersion(version) ? `Mặc định (${version})` : m.displayName;
  }
  return versionFromDescription(m.description) ?? m.displayName;
}
function modelFactLabel(v, models) {
  if (models.some((m) => m.value === v)) return modelShortLabel(v, models);
  const label = modelLabelFromRaw(v);
  return label === v ? void 0 : label;
}
const EQ_PERIOD_MS = 1100;
function joinBeat(el, startedAt) {
  el.style.setProperty("--eq-at", `${-(startedAt % EQ_PERIOD_MS)}ms`);
}
function EqBars() {
  const $ = compilerRuntimeExports.c(3);
  const ref = reactExports.useRef(null);
  let t0;
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = () => {
      const el = ref.current;
      joinBeat(el, performance.now());
      const onStart = (e) => {
        const start = e.target.getAnimations()[0]?.startTime;
        joinBeat(el, typeof start === "number" ? start : performance.now());
      };
      el.addEventListener("animationstart", onStart);
      return () => el.removeEventListener("animationstart", onStart);
    };
    t1 = [];
    $[0] = t0;
    $[1] = t1;
  } else {
    t0 = $[0];
    t1 = $[1];
  }
  reactExports.useLayoutEffect(t0, t1);
  let t2;
  if ($[2] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { ref, className: "eq", "aria-hidden": "true", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("i", {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx("i", {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx("i", {})
    ] });
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  return t2;
}
function PersonGlyph() {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.5, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "8", cy: "5", r: "2.5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 13.5c.7-2.5 2.6-4 5-4s4.3 1.5 5 4" })
    ] });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
}
function CommandGlyph() {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "2.5", y: "2.5", width: "11", height: "11", rx: "2.5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M9.6 5 6.4 11" })
    ] });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
}
function PromptGlyph() {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.5, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 4l4 4-4 4M8 12h5" }) });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
}
function WorkflowGlyph() {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.5, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "4", cy: "8", r: "1.6" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "4.3", r: "1.6" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "11.7", r: "1.6" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M5.6 8 10.4 4.9M5.6 8 10.4 11.1" })
    ] });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
}
function MonitorGlyph() {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.5, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M1.5 8S4 3.8 8 3.8 14.5 8 14.5 8 12 12.2 8 12.2 1.5 8 1.5 8z" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "8", cy: "8", r: "2" })
    ] });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
}
function SpeciesMark(t0) {
  const $ = compilerRuntimeExports.c(4);
  const {
    kind
  } = t0;
  switch (kind) {
    case "command": {
      let t1;
      if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
        t1 = /* @__PURE__ */ jsxRuntimeExports.jsx(PromptGlyph, {});
        $[0] = t1;
      } else {
        t1 = $[0];
      }
      return t1;
    }
    case "monitor": {
      let t1;
      if ($[1] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
        t1 = /* @__PURE__ */ jsxRuntimeExports.jsx(MonitorGlyph, {});
        $[1] = t1;
      } else {
        t1 = $[1];
      }
      return t1;
    }
    case "workflow": {
      let t1;
      if ($[2] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
        t1 = /* @__PURE__ */ jsxRuntimeExports.jsx(WorkflowGlyph, {});
        $[2] = t1;
      } else {
        t1 = $[2];
      }
      return t1;
    }
    case "subagent":
    case "remote": {
      let t1;
      if ($[3] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
        t1 = /* @__PURE__ */ jsxRuntimeExports.jsx(PersonGlyph, {});
        $[3] = t1;
      } else {
        t1 = $[3];
      }
      return t1;
    }
  }
}
function GroupChev() {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "grp-chev", viewBox: "0 0 10 10", fill: "none", stroke: "currentColor", strokeWidth: 1.5, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 1.5L7 5l-4 3.5" }) });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
}
function DoneTick() {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 12 12", fill: "none", stroke: "currentColor", strokeWidth: 1.8, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2 6.5L4.8 9 10 3.5" }) });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
}
function FilterIcon(t0) {
  const $ = compilerRuntimeExports.c(3);
  const {
    filter
  } = t0;
  if (filter !== "all") {
    const t12 = filter === "agent" ? "subagent" : filter;
    let t2;
    if ($[0] !== t12) {
      t2 = /* @__PURE__ */ jsxRuntimeExports.jsx(SpeciesMark, { kind: t12 });
      $[0] = t12;
      $[1] = t2;
    } else {
      t2 = $[1];
    }
    return t2;
  }
  let t1;
  if ($[2] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.5, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2.5 4.5h11M4.5 8h7M6.5 11.5h3" }) });
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  return t1;
}
function AnnotateGlyph() {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 24 24", strokeWidth: "2", "aria-hidden": "true", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M5 3a2 2 0 0 0-2 2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M19 3a2 2 0 0 1 2 2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M5 21a2 2 0 0 1-2-2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M9 3h1" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M9 21h2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M14 3h1" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 9v1" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M21 9v2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 14v1" })
    ] });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
}
function TrashGlyph() {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 24 24", strokeWidth: "2", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" }) });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
}
function XGlyph() {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 24 24", strokeWidth: "2.25", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M6 6l12 12M18 6 6 18" }) });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
}
const NO_ROLE = /* @__PURE__ */ new Set(["", "generic", "none"]);
function markLabel(m) {
  if (m.kind === "area") return "Vùng";
  if (m.kind === "point" || !m.element) return "Điểm";
  const what = NO_ROLE.has(m.element.role) ? m.element.tag : m.element.role;
  return m.element.name ? `${what} "${m.element.name}"` : what;
}
function fmtDuration$1(secs) {
  return secs >= 60 ? `${Math.floor(secs / 60)}m ${secs % 60}s` : `${secs}s`;
}
function fmtTokens(n) {
  return n >= 1e3 ? `${(n / 1e3).toFixed(1)}k` : String(n);
}
function formatDuration(ms) {
  if (!ms || ms < 0) return void 0;
  const total = Math.floor(ms / 1e3);
  const h = Math.floor(total / 3600);
  const m = Math.floor(total % 3600 / 60);
  const s = total % 60;
  if (h > 0) return `${h}h ${m}m ${s}s`;
  return m > 0 ? `${m}m ${s}s` : `${s}s`;
}
function formatStopwatch(ms) {
  if (ms == null || ms < 0) return void 0;
  return formatDuration(ms) ?? "0s";
}
function tokensShort(n) {
  if (!n) return "0";
  return n >= 1e3 ? `${Math.round(n / 1e3)}k` : String(n);
}
function formatBytes(n) {
  if (n < 1024) return `${n} B`;
  const units = ["KB", "MB", "GB"];
  let v = n / 1024;
  let i = 0;
  while (v >= 1024 && i < units.length - 1) {
    v /= 1024;
    i++;
  }
  return `${v < 10 ? v.toFixed(1) : Math.round(v)} ${units[i]}`;
}
function FileChip(t0) {
  const $ = compilerRuntimeExports.c(16);
  const {
    name,
    size,
    onRemove
  } = t0;
  const t1 = `file-chip${onRemove ? "" : " read-only"}`;
  let t2;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx(FileDoc, { className: "fc-ic" });
    $[0] = t2;
  } else {
    t2 = $[0];
  }
  let t3;
  if ($[1] !== name) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "fc-name", children: name });
    $[1] = name;
    $[2] = t3;
  } else {
    t3 = $[2];
  }
  let t4;
  if ($[3] !== size) {
    t4 = size != null && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "fc-size", children: formatBytes(size) });
    $[3] = size;
    $[4] = t4;
  } else {
    t4 = $[4];
  }
  let t5;
  if ($[5] !== t3 || $[6] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "fc-body", children: [
      t3,
      t4
    ] });
    $[5] = t3;
    $[6] = t4;
    $[7] = t5;
  } else {
    t5 = $[7];
  }
  let t6;
  if ($[8] !== name || $[9] !== onRemove) {
    t6 = onRemove && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "fc-rm", "aria-label": `Gỡ ${name}`, "data-tip": "Gỡ bỏ", onClick: onRemove, children: "×" });
    $[8] = name;
    $[9] = onRemove;
    $[10] = t6;
  } else {
    t6 = $[10];
  }
  let t7;
  if ($[11] !== name || $[12] !== t1 || $[13] !== t5 || $[14] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t1, "data-tip": name, children: [
      t2,
      t5,
      t6
    ] });
    $[11] = name;
    $[12] = t1;
    $[13] = t5;
    $[14] = t6;
    $[15] = t7;
  } else {
    t7 = $[15];
  }
  return t7;
}
function positionOfPhaseIndex(phaseIndex) {
  return phaseIndex - 1;
}
function workflowAgentsByPosition(task) {
  const byPosition = /* @__PURE__ */ new Map();
  for (const a of dedupedAgents(task)) {
    if (a.phaseIndex === void 0) continue;
    const position = positionOfPhaseIndex(a.phaseIndex);
    const list = byPosition.get(position) ?? [];
    list.push(a);
    byPosition.set(position, list);
  }
  return byPosition;
}
function loosePhaseAgents(task, phaseCount) {
  return dedupedAgents(task).filter((a) => {
    if (a.phaseIndex === void 0) return true;
    const position = positionOfPhaseIndex(a.phaseIndex);
    return position < 0 || position >= phaseCount;
  });
}
function workflowAgent(task, index) {
  return dedupedAgents(task).find((a) => a.index === index);
}
function dedupedAgents(task) {
  const byIndex = /* @__PURE__ */ new Map();
  for (const a of task?.workflowAgents ?? []) byIndex.set(a.index, a);
  return [...byIndex.values()].sort((x, y) => x.index - y.index);
}
function wfModelLabel(raw, supported) {
  return modelFactLabel(raw, supported) ?? modelFactLabel(raw.replace(/-\d{8}$/, ""), supported);
}
function workflowModelReading(task, supported) {
  const labels = [];
  for (const a of dedupedAgents(task)) {
    if (a.model === void 0) continue;
    const label = wfModelLabel(a.model, supported);
    if (label !== void 0 && !labels.includes(label)) labels.push(label);
  }
  if (labels.length === 0) return void 0;
  return labels.length <= 2 ? labels.join(" · ") : `Hỗn hợp · ${labels.length} mô hình`;
}
function agentPhasePosition(task) {
  let max = -1;
  for (const a of task?.workflowAgents ?? []) if (a.phaseIndex !== void 0) max = Math.max(max, positionOfPhaseIndex(a.phaseIndex));
  return max;
}
function taskPhasePosition(task, phases) {
  const reported = agentPhasePosition(task);
  if (reported < 0) return phasePosition(task?.logLines, phases);
  return phases.length > 0 ? Math.min(reported, phases.length - 1) : reported;
}
function phaseReading(task, phases) {
  const n = phases.length;
  const pos = taskPhasePosition(task, phases);
  if (n > 0) return pos >= 0 ? `giai đoạn ${pos + 1} / ${n}` : `giai đoạn — / ${n}`;
  return pos >= 0 ? `giai đoạn ${pos + 1}` : void 0;
}
function phasePosition(logLines, phases) {
  const n = phases.length;
  if (n === 0 || !logLines?.length) return -1;
  for (let i = logLines.length - 1; i >= 0; i--) {
    const text = logLines[i].text;
    const nums = [...text.matchAll(/phase\s+(\d+)/gi)].map((m) => Number(m[1]));
    if (nums.length) return Math.min(Math.max(...nums), n) - 1;
    const lower = text.toLowerCase();
    for (let p = n - 1; p >= 0; p--) {
      const title = phases[p].toLowerCase().trim();
      if (title && lower.includes(title)) return p;
    }
  }
  return -1;
}
function phaseFills(position, phaseCount) {
  return Array.from({
    length: phaseCount
  }, (_, j) => j < position ? "done" : j === position ? "live" : "todo");
}
function phaseSpineFills(task, phases) {
  const n = phases.length;
  if (task?.status === "completed") return Array.from({
    length: n
  }, () => "done");
  const known = taskPhasePosition(task, phases);
  const position = known < 0 && task?.startedAt !== void 0 ? 0 : known;
  const byPosition = workflowAgentsByPosition(task);
  return phaseFills(position, n).map((fill, j) => fill === "done" && byPosition.get(j)?.some(isUnfinished) ? "live" : fill);
}
const isUnfinished = (a) => a.state === "queued" || a.state === "running";
function workflowAgentRowStatus(a, workflowLive, completed = false) {
  switch (a.state) {
    case "done":
      return "done";
    case "failed":
      return "fail";
    case "skipped":
      return "skip";
    default:
      if (completed) return a.state === "queued" ? "skip" : "done";
      if (!workflowLive) return "stop";
      return a.state === "queued" ? "queue" : "run";
  }
}
const STATUS_WORD = {
  queue: "Trong hàng chờ",
  run: "Đang chạy",
  done: "Đã hoàn tất",
  fail: "Thất bại",
  skip: "Đã bỏ qua",
  stop: "Đã dừng"
};
function agentTime(a, at) {
  if (a.durationMs !== void 0) return formatStopwatch(a.durationMs);
  if (a.startedAt !== void 0 && at !== void 0) return formatStopwatch(at - a.startedAt);
  return void 0;
}
function agentFigures(a, st, at) {
  if (st === "queue" || st === "skip") return {
    tokens: void 0,
    tools: void 0,
    time: void 0
  };
  return {
    tokens: a.tokens !== void 0 ? tokensShort(a.tokens) : void 0,
    tools: a.toolCalls,
    time: agentTime(a, st === "run" || st === "stop" ? at : void 0)
  };
}
const SVG = {
  viewBox: "0 0 16 16",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
const PLACEMENT_ICON = {
  popover: /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { ...SVG, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "3", y: "3", width: "10", height: "7", rx: "1.5" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M6.5 10L8 12.5 9.5 10" })
  ] }),
  float: /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { ...SVG, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "4", y: "2.5", width: "9", height: "9", rx: "1.5" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 6.5V13a1 1 0 0 0 1 1h6.5" })
  ] }),
  dock: /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { ...SVG, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "2", y: "3", width: "12", height: "10", rx: "1.5" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M10 3v10" })
  ] }),
  bottom: /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { ...SVG, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "2", y: "3", width: "12", height: "10", rx: "1.5" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2 9.5h12" })
  ] }),
  full: /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { ...SVG, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2 6V2h4M14 6V2h-4M2 10v4h4M14 10v4h-4" }) }),
  window: /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { ...SVG, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12.5 9v3.5a1 1 0 0 1-1 1h-8a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1H7" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M9.5 2.5h4v4M13.5 2.5L8 8" })
  ] })
};
const WINDOW_GLYPH = PLACEMENT_ICON.window;
const HEAD_CHARS = 4e3;
function briefHead(prompt) {
  if (prompt.length <= HEAD_CHARS) return prompt;
  const cut = prompt.lastIndexOf("\n", HEAD_CHARS);
  return prompt.slice(0, cut > 0 ? cut : HEAD_CHARS);
}
function DelegatedTask(t0) {
  const $ = compilerRuntimeExports.c(19);
  const {
    prompt,
    from: t1
  } = t0;
  const from = t1 === void 0 ? "agent chính" : t1;
  const [expanded, setExpanded] = reactExports.useState(false);
  const [overflowing, setOverflowing] = reactExports.useState(false);
  const textRef = reactExports.useRef(null);
  let t2;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = () => {
      const el = textRef.current;
      if (el) {
        setOverflowing(el.scrollHeight > el.clientHeight + 1);
      }
    };
    $[0] = t2;
  } else {
    t2 = $[0];
  }
  let t3;
  if ($[1] !== prompt) {
    t3 = [prompt];
    $[1] = prompt;
    $[2] = t3;
  } else {
    t3 = $[2];
  }
  reactExports.useLayoutEffect(t2, t3);
  const t4 = `ad-prompt${expanded ? " expanded" : ""}`;
  let t5;
  if ($[3] !== from) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ad-prompt-label lbl", children: [
      "Tác vụ từ ",
      from
    ] });
    $[3] = from;
    $[4] = t5;
  } else {
    t5 = $[4];
  }
  let t6;
  if ($[5] !== expanded || $[6] !== prompt) {
    t6 = expanded ? prompt : briefHead(prompt);
    $[5] = expanded;
    $[6] = prompt;
    $[7] = t6;
  } else {
    t6 = $[7];
  }
  let t7;
  if ($[8] !== expanded || $[9] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "brief-text", ref: textRef, children: /* @__PURE__ */ jsxRuntimeExports.jsx(MarkdownText, { text: t6, whole: expanded }) });
    $[8] = expanded;
    $[9] = t6;
    $[10] = t7;
  } else {
    t7 = $[10];
  }
  let t8;
  if ($[11] !== expanded || $[12] !== overflowing) {
    t8 = overflowing && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "brief-more", type: "button", onClick: () => setExpanded(_temp$w), children: expanded ? "Thu gọn" : "Hiện thêm" });
    $[11] = expanded;
    $[12] = overflowing;
    $[13] = t8;
  } else {
    t8 = $[13];
  }
  let t9;
  if ($[14] !== t4 || $[15] !== t5 || $[16] !== t7 || $[17] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t4, children: [
      t5,
      t7,
      t8
    ] });
    $[14] = t4;
    $[15] = t5;
    $[16] = t7;
    $[17] = t8;
    $[18] = t9;
  } else {
    t9 = $[18];
  }
  return t9;
}
function _temp$w(v) {
  return !v;
}
function useEffortLevel(read, scope, agentId, version) {
  const $ = compilerRuntimeExports.c(10);
  const [got, setGot] = reactExports.useState();
  const level = got && got.id === agentId ? got.level : void 0;
  const refetch = level === void 0 ? version : "";
  let t0;
  if ($[0] !== agentId || $[1] !== read || $[2] !== scope) {
    t0 = () => {
      if (!scope || !agentId) {
        return;
      }
      let current2 = true;
      read(scope, agentId).catch(_temp$v).then((level_0) => {
        if (current2) {
          setGot({
            id: agentId,
            level: level_0
          });
        }
      });
      return () => {
        current2 = false;
      };
    };
    $[0] = agentId;
    $[1] = read;
    $[2] = scope;
    $[3] = t0;
  } else {
    t0 = $[3];
  }
  let t1;
  if ($[4] !== agentId || $[5] !== refetch || $[6] !== scope) {
    t1 = [scope, agentId, refetch];
    $[4] = agentId;
    $[5] = refetch;
    $[6] = scope;
    $[7] = t1;
  } else {
    t1 = $[7];
  }
  reactExports.useEffect(t0, t1);
  let t2;
  if ($[8] !== level) {
    t2 = level === void 0 ? void 0 : effortLabel(level);
    $[8] = level;
    $[9] = t2;
  } else {
    t2 = $[9];
  }
  return t2;
}
function _temp$v() {
}
function placementRungs(placement, allowedModes, waiting) {
  const offered = LADDER_ORDER.filter((m) => allowedModes.includes(m));
  return offered.map((m, i) => {
    const tip = waiting?.[m];
    return {
      id: m,
      label: PLACEMENT_LABEL[m],
      icon: PLACEMENT_ICON[m],
      checked: placement === m,
      ...m === "window" && i > 0 ? {
        sep: true
      } : {},
      ...tip ? {
        disabled: {
          tip
        }
      } : {}
    };
  });
}
function PlacementSwitcher(t0) {
  const $ = compilerRuntimeExports.c(13);
  const {
    placement,
    allowedModes,
    onPlacement,
    label: t1,
    waiting
  } = t0;
  const label = t1 === void 0 ? "Vị trí" : t1;
  let t2;
  if ($[0] !== allowedModes || $[1] !== placement || $[2] !== waiting) {
    t2 = placementRungs(placement, allowedModes, waiting);
    $[0] = allowedModes;
    $[1] = placement;
    $[2] = waiting;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  const rungs = t2;
  if (rungs.length < 2) {
    return null;
  }
  const word = `Vị trí: ${PLACEMENT_LABEL[placement]}`;
  const t3 = PLACEMENT_ICON[placement];
  let t4;
  if ($[4] !== onPlacement) {
    t4 = (id) => onPlacement(id);
    $[4] = onPlacement;
    $[5] = t4;
  } else {
    t4 = $[5];
  }
  let t5;
  if ($[6] !== label || $[7] !== placement || $[8] !== rungs || $[9] !== t3 || $[10] !== t4 || $[11] !== word) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx(VmMenu, { className: "place-dd", current: placement, rungs, title: word, ariaLabel: word, label, focusOnOpen: true, hoverOpen: true, buttonLabel: "", chevron: true, buttonIcon: t3, onPick: t4 });
    $[6] = label;
    $[7] = placement;
    $[8] = rungs;
    $[9] = t3;
    $[10] = t4;
    $[11] = word;
    $[12] = t5;
  } else {
    t5 = $[12];
  }
  return t5;
}
function outliving(info) {
  if (info.status === "run") return void 0;
  const running = (info.owned ?? []).filter(isTaskLive);
  if (running.length === 0) return void 0;
  const only = running.length === 1 ? running[0] : void 0;
  const since = info.live?.startedAt ?? Math.min(...running.map((t) => t.startedAt ?? Infinity));
  return {
    label: only ? only.command ?? only.description : `${running.length} tác vụ`,
    mono: only?.command !== void 0,
    count: running.length,
    since: Number.isFinite(since) ? since : void 0
  };
}
const TOKEN_WORDS = {
  live: "running",
  watch: "watching",
  done: "done",
  fail: "failed",
  stopped: "stopped"
};
function rowAriaLabel(row) {
  const o = row.outliving;
  const state = !o ? TOKEN_WORDS[row.token] : o.count === 1 ? `đã xong; tác vụ ${o.label} vẫn đang chạy` : `đã xong; ${o.label} vẫn đang chạy`;
  const ask = row.askedInThread ? ", vừa yêu cầu cấp quyền trong chuỗi hội thoại" : "";
  return `${taskKindLabel(row.kind)} ${row.subject} — ${state}${ask}, mở chi tiết`;
}
function rowToken(info, kind, outlive) {
  if (info.status === "run") return kind === "monitor" ? "watch" : "live";
  if (outlive) return "live";
  if (info.status === "fail") return isStoppedByUser(info.live) ? "stopped" : "fail";
  return "done";
}
function workflowPredicate(t, plan) {
  const phase = phaseReading(t, plan?.phases ?? []);
  const agents = t?.workflowAgents?.length;
  const parts = [phase, agents ? `${agents} agent${agents === 1 ? "" : "s"}` : void 0].filter(Boolean);
  return parts.length ? parts.join(" · ") : t?.summary;
}
function rowSubject(info, kind) {
  if (kind === "workflow") return info.live?.workflowName ?? info.task;
  return info.task;
}
function agentPredicate(info, doing) {
  if (!info.type) return doing;
  return info.status === "run" && doing ? `${info.type} · ${doing}` : info.type;
}
function commandLines(info) {
  const command = info.live?.command;
  if (command === void 0) return {
    mono: void 0,
    predicate: void 0
  };
  if (command === info.task) return {
    mono: "subject",
    predicate: info.live?.commandGloss
  };
  return {
    mono: "predicate",
    predicate: command
  };
}
function rowPredicate(info, kind, plan) {
  const t = info.live;
  if (kind === "workflow") return workflowPredicate(t, plan);
  const doing = t?.summary;
  return kind === "monitor" ? doing : agentPredicate(info, doing);
}
function rosterRows(agents, plans, askedIds) {
  return agents.map((info) => {
    const kind = taskKind(info.live, info.tool);
    const plan = planFor(plans, info.taskId, info.live);
    const outlive = outliving(info);
    return {
      info,
      kind,
      subject: rowSubject(info, kind),
      ...kind === "command" ? commandLines(info) : {
        mono: void 0,
        predicate: rowPredicate(info, kind, plan)
      },
      token: rowToken(info, kind, outlive),
      askedInThread: askedIds.has(info.taskId) || info.live != null && askedIds.has(info.live.taskId),
      outliving: outlive
    };
  });
}
function matchesFilter(kind, filter) {
  if (filter === "all") return true;
  if (filter === "agent") return kind === "subagent" || kind === "remote";
  return kind === filter;
}
function rosterGroups(rows, currentTurn, carried) {
  const isCurrent = (r) => r.info.turn >= currentTurn || isLiveRow(r) || carried.has(r.info.taskId);
  return {
    current: rows.filter(isCurrent),
    previous: rows.filter((r) => !isCurrent(r))
  };
}
function isLiveRow(row) {
  return row.token === "live" || row.token === "watch";
}
function lastUpdate(a) {
  return Math.max(0, ...[a.live, ...a.owned ?? []].map((t) => t?.updatedAt ?? 0));
}
function orderAgents(agents) {
  return agents.map((agent, order) => ({
    agent,
    order,
    at: lastUpdate(agent)
  })).sort((a, b) => b.at - a.at || b.order - a.order).map(({
    agent
  }) => agent);
}
function holdOrder(agents, held) {
  if (!held) return agents;
  const seat = (a) => held.indexOf(a.taskId);
  return [...agents].sort((a, b) => seat(a) - seat(b));
}
const rosterByThread = /* @__PURE__ */ new WeakMap();
function rosterItems(items) {
  if (!items) return [];
  let roster = rosterByThread.get(items);
  if (!roster) {
    roster = items.filter((i) => i.role === "user" || i.role === "action" && i.card.kind === "task" || i.role === "permission" && i.status === "pending");
    rosterByThread.set(items, roster);
  }
  return roster;
}
function askedAgentIds(items) {
  return new Set(items.flatMap((i) => i.role === "permission" && i.request.agentId ? [i.request.agentId] : []));
}
function carryOver(prev, rows, currentTurn) {
  const kept = prev.turn === currentTurn ? prev.ids : /* @__PURE__ */ new Set();
  const fresh = rows.filter((r) => isLiveRow(r) && r.info.turn < currentTurn && !kept.has(r.info.taskId));
  if (kept === prev.ids && fresh.length === 0) return prev;
  return {
    turn: currentTurn,
    ids: /* @__PURE__ */ new Set([...kept, ...fresh.map((r) => r.info.taskId)])
  };
}
function deriveRoster(source, view) {
  const currentTurn = userTurnCount(source.items);
  const agents = orderAgents(topLevelAgents(source.items, source.runs, source.tasks));
  const rows = rosterRows(holdOrder(agents, view.held), source.plans, askedAgentIds(source.items));
  const shown = rows.filter((r) => view.filter.size === 0 || [...view.filter].some((sp) => matchesFilter(r.kind, sp)));
  const carried = carryOver(view.carried, rows, currentTurn);
  return {
    agents,
    rows,
    running: rows.filter(isLiveRow).length,
    groups: rosterGroups(shown, currentTurn, carried.ids),
    carried
  };
}
const log$3 = trace("tasks");
function liveElapsed(row, now) {
  if (row.outliving) return row.outliving.since !== void 0 ? formatStopwatch(now - row.outliving.since) : void 0;
  return row.info.live ? formatStopwatch(taskElapsedMs(row.info.live, now)) : void 0;
}
function StateToken(t0) {
  const $ = compilerRuntimeExports.c(15);
  const {
    row,
    now
  } = t0;
  const live = row.info.live;
  switch (row.token) {
    case "live": {
      let t1;
      if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
        t1 = /* @__PURE__ */ jsxRuntimeExports.jsx(EqBars, {});
        $[0] = t1;
      } else {
        t1 = $[0];
      }
      let t2;
      if ($[1] !== now || $[2] !== row) {
        t2 = liveElapsed(row, now);
        $[1] = now;
        $[2] = row;
        $[3] = t2;
      } else {
        t2 = $[3];
      }
      let t3;
      if ($[4] !== t2) {
        t3 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "bt-el live", children: [
          t1,
          t2
        ] });
        $[4] = t2;
        $[5] = t3;
      } else {
        t3 = $[5];
      }
      return t3;
    }
    case "watch": {
      let t1;
      if ($[6] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
        t1 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "bt-el watch", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "pulse", "aria-hidden": "true" }),
          "watching"
        ] });
        $[6] = t1;
      } else {
        t1 = $[6];
      }
      return t1;
    }
    case "fail": {
      let t1;
      if ($[7] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
        t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bt-el fail", children: "failed" });
        $[7] = t1;
      } else {
        t1 = $[7];
      }
      return t1;
    }
    case "stopped": {
      let t1;
      if ($[8] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
        t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bt-el stopped", children: "stopped" });
        $[8] = t1;
      } else {
        t1 = $[8];
      }
      return t1;
    }
    case "done": {
      let t1;
      if ($[9] !== live || $[10] !== now) {
        t1 = live ? formatDuration(taskElapsedMs(live, now)) : void 0;
        $[9] = live;
        $[10] = now;
        $[11] = t1;
      } else {
        t1 = $[11];
      }
      const took = t1;
      let t2;
      if ($[12] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
        t2 = /* @__PURE__ */ jsxRuntimeExports.jsx(DoneTick, {});
        $[12] = t2;
      } else {
        t2 = $[12];
      }
      let t3;
      if ($[13] !== took) {
        t3 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "bt-el done", children: [
          t2,
          took
        ] });
        $[13] = took;
        $[14] = t3;
      } else {
        t3 = $[14];
      }
      return t3;
    }
  }
}
function RowPredicate(t0) {
  const $ = compilerRuntimeExports.c(14);
  const {
    row
  } = t0;
  let parts;
  if ($[0] !== row.askedInThread || $[1] !== row.mono || $[2] !== row.outliving || $[3] !== row.predicate) {
    parts = [];
    if (row.askedInThread) {
      let t12;
      if ($[5] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
        t12 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ask-stamp", children: "đã hỏi trong hội thoại" });
        $[5] = t12;
      } else {
        t12 = $[5];
      }
      parts.push(t12);
    }
    if (row.predicate) {
      let t12;
      if ($[6] !== row.mono || $[7] !== row.predicate) {
        t12 = row.mono === "predicate" ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mono", children: row.predicate }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Facts, { text: row.predicate });
        $[6] = row.mono;
        $[7] = row.predicate;
        $[8] = t12;
      } else {
        t12 = $[8];
      }
      parts.push(t12);
    }
    if (row.outliving) {
      const {
        label,
        mono
      } = row.outliving;
      let t12;
      if ($[9] !== label || $[10] !== mono) {
        t12 = mono ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mono", children: label }) : label;
        $[9] = label;
        $[10] = mono;
        $[11] = t12;
      } else {
        t12 = $[11];
      }
      parts.push(t12);
    }
    $[0] = row.askedInThread;
    $[1] = row.mono;
    $[2] = row.outliving;
    $[3] = row.predicate;
    $[4] = parts;
  } else {
    parts = $[4];
  }
  if (parts.length === 0) {
    return null;
  }
  let t1;
  if ($[12] !== parts) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: parts.map(_temp$u) });
    $[12] = parts;
    $[13] = t1;
  } else {
    t1 = $[13];
  }
  return t1;
}
function _temp$u(part, i) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(reactExports.Fragment, { children: [
    i > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(FactDot, {}),
    part
  ] }, i);
}
function RosterRowView(t0) {
  const $ = compilerRuntimeExports.c(31);
  const {
    row,
    now,
    onOpen,
    current: t1
  } = t0;
  const current2 = t1 === void 0 ? false : t1;
  let t2;
  if ($[0] !== onOpen || $[1] !== row.info.taskId || $[2] !== row.kind || $[3] !== row.token) {
    t2 = () => {
      log$3("roster.open", {
        taskId: row.info.taskId,
        kind: row.kind,
        token: row.token
      });
      onOpen(row.info.taskId);
    };
    $[0] = onOpen;
    $[1] = row.info.taskId;
    $[2] = row.kind;
    $[3] = row.token;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  const open = t2;
  const t3 = row.kind;
  const t4 = current2 || void 0;
  let t5;
  if ($[5] !== row) {
    t5 = rowAriaLabel(row);
    $[5] = row;
    $[6] = t5;
  } else {
    t5 = $[6];
  }
  let t6;
  if ($[7] !== open) {
    t6 = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    };
    $[7] = open;
    $[8] = t6;
  } else {
    t6 = $[8];
  }
  let t7;
  if ($[9] !== row.kind) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bt-badge", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SpeciesMark, { kind: row.kind }) });
    $[9] = row.kind;
    $[10] = t7;
  } else {
    t7 = $[10];
  }
  const t8 = row.mono === "subject" ? "mono" : void 0;
  let t9;
  if ($[11] !== row.subject || $[12] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsx("b", { className: t8, children: row.subject });
    $[11] = row.subject;
    $[12] = t8;
    $[13] = t9;
  } else {
    t9 = $[13];
  }
  let t10;
  if ($[14] !== row) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsx(RowPredicate, { row });
    $[14] = row;
    $[15] = t10;
  } else {
    t10 = $[15];
  }
  let t11;
  if ($[16] !== t10 || $[17] !== t9) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "bt-what", children: [
      t9,
      t10
    ] });
    $[16] = t10;
    $[17] = t9;
    $[18] = t11;
  } else {
    t11 = $[18];
  }
  let t12;
  if ($[19] !== now || $[20] !== row) {
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsx(StateToken, { row, now });
    $[19] = now;
    $[20] = row;
    $[21] = t12;
  } else {
    t12 = $[21];
  }
  let t13;
  if ($[22] !== open || $[23] !== row.kind || $[24] !== t11 || $[25] !== t12 || $[26] !== t4 || $[27] !== t5 || $[28] !== t6 || $[29] !== t7) {
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bt-row", "data-kind": t3, role: "button", tabIndex: 0, "aria-current": t4, "aria-label": t5, onClick: open, onKeyDown: t6, children: [
      t7,
      t11,
      t12
    ] });
    $[22] = open;
    $[23] = row.kind;
    $[24] = t11;
    $[25] = t12;
    $[26] = t4;
    $[27] = t5;
    $[28] = t6;
    $[29] = t7;
    $[30] = t13;
  } else {
    t13 = $[30];
  }
  return t13;
}
const log$2 = trace("tasks");
const SPECIES = [{
  id: "agent",
  label: "Sub-agent"
}, {
  id: "command",
  label: "Lệnh"
}, {
  id: "monitor",
  label: "Trình giám sát"
}, {
  id: "workflow",
  label: "Quy trình"
}];
function BgTaskFilter(t0) {
  const $ = compilerRuntimeExports.c(12);
  const {
    active,
    onPick
  } = t0;
  let t1;
  if ($[0] !== onPick) {
    const pick = (id) => {
      log$2("roster.filter", {
        filter: id
      });
      onPick(id);
    };
    t1 = (id_0, label, on) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: `bt-fchip${on ? " cur" : ""}`, "aria-pressed": on, "aria-label": label, "data-tip": label, onClick: () => pick(id_0), children: /* @__PURE__ */ jsxRuntimeExports.jsx(FilterIcon, { filter: id_0 }) }, id_0);
    $[0] = onPick;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const chip = t1;
  const t2 = active.size === 0;
  let t3;
  if ($[2] !== chip || $[3] !== t2) {
    t3 = chip("all", "All", t2);
    $[2] = chip;
    $[3] = t2;
    $[4] = t3;
  } else {
    t3 = $[4];
  }
  let t4;
  if ($[5] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bt-fsep", "aria-hidden": "true" });
    $[5] = t4;
  } else {
    t4 = $[5];
  }
  let t5;
  if ($[6] !== active || $[7] !== chip) {
    t5 = SPECIES.map((s) => chip(s.id, s.label, active.has(s.id)));
    $[6] = active;
    $[7] = chip;
    $[8] = t5;
  } else {
    t5 = $[8];
  }
  let t6;
  if ($[9] !== t3 || $[10] !== t5) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bt-filter", role: "group", "aria-label": "Lọc theo loại tác vụ", children: [
      t3,
      t4,
      t5
    ] });
    $[9] = t3;
    $[10] = t5;
    $[11] = t6;
  } else {
    t6 = $[11];
  }
  return t6;
}
const log$1 = trace("tasks");
function StopTaskButton(t0) {
  const $ = compilerRuntimeExports.c(3);
  const {
    onClick
  } = t0;
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sq", "aria-hidden": "true" });
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  let t2;
  if ($[1] !== onClick) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "stop-task", onClick, "data-tip": "Dừng tác vụ", children: [
      t1,
      "Dừng"
    ] });
    $[1] = onClick;
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  return t2;
}
function StopAllControl(t0) {
  const $ = compilerRuntimeExports.c(25);
  const {
    tasks,
    where,
    onStopAll,
    lead,
    children
  } = t0;
  const [confirming, setConfirming] = reactExports.useState(false);
  const footRef = reactExports.useRef(null);
  const armRef = reactExports.useRef(null);
  const popRef = reactExports.useRef(null);
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = () => setConfirming(false);
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  useDismiss(confirming, footRef, t1);
  useConfirmKeys(footRef, false);
  let t2;
  if ($[1] !== tasks) {
    t2 = Object.values(tasks ?? {}).filter(isTaskLive);
    $[1] = tasks;
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  const n = t2.length;
  const verb2 = `Dừng ${n} tác vụ${n === 1 ? "" : "s"}`;
  let t3;
  if ($[3] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = () => {
      const pop = popRef.current;
      if (!pop) {
        return;
      }
      pop.style.setProperty("--at", `${armRef.current?.offsetLeft ?? 0}px`);
      pop.style.setProperty("--w", `${pop.offsetWidth}px`);
    };
    $[3] = t3;
  } else {
    t3 = $[3];
  }
  let t4;
  if ($[4] !== confirming || $[5] !== verb2) {
    t4 = [confirming, verb2];
    $[4] = confirming;
    $[5] = verb2;
    $[6] = t4;
  } else {
    t4 = $[6];
  }
  reactExports.useLayoutEffect(t3, t4);
  let t5;
  if ($[7] !== n || $[8] !== onStopAll || $[9] !== where) {
    t5 = () => {
      log$1(`${where}.stopAll`, {
        n
      });
      setConfirming(false);
      onStopAll();
    };
    $[7] = n;
    $[8] = onStopAll;
    $[9] = where;
    $[10] = t5;
  } else {
    t5 = $[10];
  }
  const commit = t5;
  let t6;
  let t7;
  if ($[11] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t6 = () => setConfirming(_temp$t);
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sq", "aria-hidden": "true" });
    $[11] = t6;
    $[12] = t7;
  } else {
    t6 = $[11];
    t7 = $[12];
  }
  let t8;
  if ($[13] !== confirming || $[14] !== verb2) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { ref: armRef, className: "stop-all", "aria-haspopup": "dialog", "aria-expanded": confirming, onClick: t6, children: [
      t7,
      verb2
    ] });
    $[13] = confirming;
    $[14] = verb2;
    $[15] = t8;
  } else {
    t8 = $[15];
  }
  let t9;
  if ($[16] !== commit || $[17] !== confirming || $[18] !== verb2) {
    t9 = confirming && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stop-pop confirm", role: "dialog", "aria-label": "Dừng tất cả tác vụ đang chạy", ref: popRef, tabIndex: -1, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sc-q", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("b", { children: [
        verb2,
        "?"
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sc-acts", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "btn default sc-cancel", autoFocus: true, onClick: () => setConfirming(false), children: [
          "Hủy ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "key", children: keyText({
            key: "Escape"
          }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn danger sc-go", onClick: commit, children: verb2 })
      ] })
    ] });
    $[16] = commit;
    $[17] = confirming;
    $[18] = verb2;
    $[19] = t9;
  } else {
    t9 = $[19];
  }
  let t10;
  if ($[20] !== children || $[21] !== lead || $[22] !== t8 || $[23] !== t9) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bt-stopfoot", ref: footRef, children: [
      lead,
      t8,
      children,
      t9
    ] });
    $[20] = children;
    $[21] = lead;
    $[22] = t8;
    $[23] = t9;
    $[24] = t10;
  } else {
    t10 = $[24];
  }
  return t10;
}
function _temp$t(v) {
  return !v;
}
function RosterGroup(t0) {
  const $ = compilerRuntimeExports.c(20);
  const {
    label,
    rows,
    collapsed,
    onToggle,
    now,
    acts
  } = t0;
  const t1 = `bt-group${collapsed ? " collapsed" : ""}`;
  const t2 = !collapsed;
  let t3;
  if ($[0] !== onToggle) {
    t3 = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onToggle();
      }
    };
    $[0] = onToggle;
    $[1] = t3;
  } else {
    t3 = $[1];
  }
  let t4;
  if ($[2] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx(GroupChev, {});
    $[2] = t4;
  } else {
    t4 = $[2];
  }
  let t5;
  if ($[3] !== rows.length) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n", children: rows.length });
    $[3] = rows.length;
    $[4] = t5;
  } else {
    t5 = $[4];
  }
  let t6;
  if ($[5] !== label || $[6] !== onToggle || $[7] !== t2 || $[8] !== t3 || $[9] !== t5) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bt-grp", role: "button", tabIndex: 0, "aria-expanded": t2, onClick: onToggle, onKeyDown: t3, children: [
      t4,
      label,
      " ",
      t5
    ] });
    $[5] = label;
    $[6] = onToggle;
    $[7] = t2;
    $[8] = t3;
    $[9] = t5;
    $[10] = t6;
  } else {
    t6 = $[10];
  }
  let t7;
  if ($[11] !== acts || $[12] !== collapsed || $[13] !== now || $[14] !== rows) {
    t7 = !collapsed && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bt-grp-rows", children: rows.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx(RosterRowView, { row: r, now, onOpen: acts.onOpen, current: r.info.taskId === acts.currentId }, r.info.taskId)) });
    $[11] = acts;
    $[12] = collapsed;
    $[13] = now;
    $[14] = rows;
    $[15] = t7;
  } else {
    t7 = $[15];
  }
  let t8;
  if ($[16] !== t1 || $[17] !== t6 || $[18] !== t7) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t1, children: [
      t6,
      t7
    ] });
    $[16] = t1;
    $[17] = t6;
    $[18] = t7;
    $[19] = t8;
  } else {
    t8 = $[19];
  }
  return t8;
}
function BackgroundSpend(t0) {
  const $ = compilerRuntimeExports.c(5);
  const {
    rows
  } = t0;
  const spent = _temp$s;
  let t1;
  if ($[0] !== rows) {
    let t22;
    if ($[2] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t22 = (n, r) => n + spent(r.info.live) + (r.info.owned ?? []).reduce((m, t_0) => m + spent(t_0), 0);
      $[2] = t22;
    } else {
      t22 = $[2];
    }
    const tokens = rows.reduce(t22, 0);
    t1 = tokens > 0 ? ` · ${tokensShort(tokens)} token` : "";
    $[0] = rows;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const tokenClause = t1;
  const t2 = `${rows.length} tác vụ${rows.length === 1 ? "" : "s"}${tokenClause}`;
  let t3;
  if ($[3] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "spend", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Facts, { text: t2 }) });
    $[3] = t2;
    $[4] = t3;
  } else {
    t3 = $[4];
  }
  return t3;
}
function _temp$s(t) {
  return t?.usage?.totalTokens ?? 0;
}
function TasksRoster(t0) {
  const $ = compilerRuntimeExports.c(25);
  const {
    data,
    head,
    onOpen,
    onStopAll,
    currentId
  } = t0;
  const {
    items,
    tasks,
    localRunning
  } = data;
  const [active, setActive] = reactExports.useState(_temp2$g);
  const [previousCollapsed, setPreviousCollapsed] = reactExports.useState(true);
  const [held, setHeld] = reactExports.useState();
  let t1;
  if ($[0] !== items) {
    t1 = () => ({
      turn: userTurnCount(items),
      ids: /* @__PURE__ */ new Set()
    });
    $[0] = items;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const [carried, setCarried] = reactExports.useState(t1);
  const roster = deriveRoster(data, {
    held,
    filter: active,
    carried
  });
  if (roster.carried !== carried) {
    setCarried(roster.carried);
  }
  const {
    rows,
    groups
  } = roster;
  const now = useNow(roster.running > 0);
  let t2;
  if ($[2] !== currentId || $[3] !== onOpen) {
    t2 = {
      onOpen,
      currentId
    };
    $[2] = currentId;
    $[3] = onOpen;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  const acts = t2;
  let t3;
  if ($[5] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = (id) => {
      if (id === "all") {
        return setActive(/* @__PURE__ */ new Set());
      }
      setActive((prev) => {
        const next = new Set(prev);
        if (next.has(id)) {
          next.delete(id);
        } else {
          next.add(id);
        }
        return next;
      });
    };
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  const applyFilter = t3;
  let t4;
  if ($[6] !== active.size) {
    t4 = (base) => active.size === 0 ? base : false;
    $[6] = active.size;
    $[7] = t4;
  } else {
    t4 = $[7];
  }
  const folded = t4;
  const t5 = "bt-listing";
  let t6;
  if ($[8] !== active) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx(BgTaskFilter, { active, onPick: applyFilter });
    $[8] = active;
    $[9] = t6;
  } else {
    t6 = $[9];
  }
  const t7 = "bt-list-body";
  const t8 = () => setHeld(roster.agents.map(_temp3$9));
  let t9;
  if ($[10] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t9 = () => setHeld(void 0);
    $[10] = t9;
  } else {
    t9 = $[10];
  }
  const t10 = rows.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bt-empty", children: "Không có tác vụ nền — các lượt chạy được ủy quyền sẽ hiển thị trực tiếp tại đây khi hoạt động." }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    groups.current.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bt-grp-rows bt-current", children: groups.current.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx(RosterRowView, { row: r, now, onOpen, current: r.info.taskId === currentId }, r.info.taskId)) }),
    groups.previous.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(RosterGroup, { label: "Các lượt trước", rows: groups.previous, collapsed: folded(previousCollapsed), onToggle: () => setPreviousCollapsed(_temp4$4), now, acts })
  ] });
  let t11;
  if ($[11] !== t10 || $[12] !== t8 || $[13] !== t9) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: t7, onPointerEnter: t8, onPointerLeave: t9, children: t10 });
    $[11] = t10;
    $[12] = t8;
    $[13] = t9;
    $[14] = t11;
  } else {
    t11 = $[14];
  }
  let t12;
  if ($[15] !== localRunning || $[16] !== onStopAll || $[17] !== rows || $[18] !== tasks) {
    t12 = stopBackgroundShown(tasks, localRunning) ? /* @__PURE__ */ jsxRuntimeExports.jsx(StopAllControl, { tasks, where: "roster", onStopAll, children: /* @__PURE__ */ jsxRuntimeExports.jsx(BackgroundSpend, { rows }) }) : rows.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bt-stopfoot", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BackgroundSpend, { rows }) });
    $[15] = localRunning;
    $[16] = onStopAll;
    $[17] = rows;
    $[18] = tasks;
    $[19] = t12;
  } else {
    t12 = $[19];
  }
  let t13;
  if ($[20] !== head || $[21] !== t11 || $[22] !== t12 || $[23] !== t6) {
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t5, children: [
      head,
      t6,
      t11,
      t12
    ] });
    $[20] = head;
    $[21] = t11;
    $[22] = t12;
    $[23] = t6;
    $[24] = t13;
  } else {
    t13 = $[24];
  }
  return t13;
}
function _temp4$4(v) {
  return !v;
}
function _temp3$9(a) {
  return a.taskId;
}
function _temp2$g() {
  return /* @__PURE__ */ new Set();
}
const log = trace("tasks");
function RedirectButton(t0) {
  const $ = compilerRuntimeExports.c(4);
  const {
    onClick
  } = t0;
  let t1;
  let t2;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.5, "aria-hidden": "true", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 8h8M8 4l4 4-4 4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M13 3v2" })
    ] });
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rd-word", children: "Chuyển hướng…" });
    $[0] = t1;
    $[1] = t2;
  } else {
    t1 = $[0];
    t2 = $[1];
  }
  let t3;
  if ($[2] !== onClick) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "redirect", onClick, "aria-label": "Chuyển hướng qua agent chính", "data-tip": "Chuyển hướng", children: [
      t1,
      t2
    ] });
    $[2] = onClick;
    $[3] = t3;
  } else {
    t3 = $[3];
  }
  return t3;
}
function BgTaskFoot(t0) {
  const $ = compilerRuntimeExports.c(24);
  const {
    liveTask,
    ownedLive,
    tasks,
    parked,
    acts
  } = t0;
  const run = isTaskLive(liveTask) ? liveTask : void 0;
  let t1;
  if ($[0] !== acts || $[1] !== run) {
    t1 = run ? () => {
      log("detail.redirect", {
        taskId: run.taskId
      });
      acts.onRedirect(run);
    } : void 0;
    $[0] = acts;
    $[1] = run;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  const redirect = t1;
  let t2;
  if ($[3] !== run) {
    t2 = run ? [run] : [];
    $[3] = run;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  let t3;
  if ($[5] !== ownedLive || $[6] !== t2) {
    t3 = [...t2, ...ownedLive];
    $[5] = ownedLive;
    $[6] = t2;
    $[7] = t3;
  } else {
    t3 = $[7];
  }
  const stoppable = t3;
  let t4;
  if ($[8] !== acts || $[9] !== stoppable) {
    t4 = stoppable.length > 0 ? () => {
      log("detail.stopTask", {
        taskIds: stoppable.map(_temp$r)
      });
      acts.onStop(stoppable.map(_temp2$f));
    } : void 0;
    $[8] = acts;
    $[9] = stoppable;
    $[10] = t4;
  } else {
    t4 = $[10];
  }
  const stopRun = t4;
  let t5;
  if ($[11] !== redirect) {
    t5 = redirect && /* @__PURE__ */ jsxRuntimeExports.jsx(RedirectButton, { onClick: redirect });
    $[11] = redirect;
    $[12] = t5;
  } else {
    t5 = $[12];
  }
  let t6;
  if ($[13] !== stopRun) {
    t6 = stopRun && /* @__PURE__ */ jsxRuntimeExports.jsx(StopTaskButton, { onClick: stopRun });
    $[13] = stopRun;
    $[14] = t6;
  } else {
    t6 = $[14];
  }
  let t7;
  if ($[15] !== t5 || $[16] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t5,
      t6
    ] });
    $[15] = t5;
    $[16] = t6;
    $[17] = t7;
  } else {
    t7 = $[17];
  }
  const lead = t7;
  if (parked) {
    let t82;
    if ($[18] !== acts.onStopAll || $[19] !== lead || $[20] !== tasks) {
      t82 = /* @__PURE__ */ jsxRuntimeExports.jsx(StopAllControl, { tasks, where: "detail", lead, onStopAll: acts.onStopAll });
      $[18] = acts.onStopAll;
      $[19] = lead;
      $[20] = tasks;
      $[21] = t82;
    } else {
      t82 = $[21];
    }
    return t82;
  }
  if (!stopRun) {
    return null;
  }
  let t8;
  if ($[22] !== lead) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bt-stopfoot", children: lead });
    $[22] = lead;
    $[23] = t8;
  } else {
    t8 = $[23];
  }
  return t8;
}
function _temp2$f(t_0) {
  return t_0.taskId;
}
function _temp$r(t) {
  return t.taskId;
}
function BgTaskHead(t0) {
  const $ = compilerRuntimeExports.c(12);
  const {
    name,
    parentName,
    onBack,
    controls
  } = t0;
  const backTo = parentName ?? "Tác vụ nền";
  let t1;
  if ($[0] !== backTo || $[1] !== onBack || $[2] !== parentName) {
    t1 = onBack && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "back-btn", "data-tip": `Quay lại ${backTo}`, "aria-label": `Quay lại ${backTo}`, onClick: onBack, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 12 12", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M7.5 2L3.5 6l4 4" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bk-word", children: parentName ?? "tasks" })
    ] });
    $[0] = backTo;
    $[1] = onBack;
    $[2] = parentName;
    $[3] = t1;
  } else {
    t1 = $[3];
  }
  let t2;
  if ($[4] !== name) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("b", { className: "bt-name", "data-tip": name, children: name });
    $[4] = name;
    $[5] = t2;
  } else {
    t2 = $[5];
  }
  let t3;
  if ($[6] !== controls) {
    t3 = controls && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bt-head-right", children: controls });
    $[6] = controls;
    $[7] = t3;
  } else {
    t3 = $[7];
  }
  let t4;
  if ($[8] !== t1 || $[9] !== t2 || $[10] !== t3) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bt-head", children: [
      t1,
      t2,
      t3
    ] });
    $[8] = t1;
    $[9] = t2;
    $[10] = t3;
    $[11] = t4;
  } else {
    t4 = $[11];
  }
  return t4;
}
function deriveRunState(t, cardStatus, now) {
  if (!t) {
    if (cardStatus === "run") return "running";
    if (cardStatus === "fail") return "blocked";
    return "done";
  }
  const end = taskEndState(t);
  if (end === "live") return taskStalled(t, now) ? "stalled" : "running";
  return end === "failed" ? "blocked" : end;
}
function stateReading(runState, elapsedMs, idleMs) {
  const took = formatDuration(elapsedMs);
  switch (runState) {
    case "running": {
      const clock = formatStopwatch(elapsedMs);
      return clock ? `Đang chạy · ${clock}` : "Đang chạy";
    }
    case "stalled": {
      const idleMin = idleMs != null ? Math.floor(idleMs / 6e4) : void 0;
      return idleMin ? `Bị đình trệ · ${idleMin}p nhàn rỗi` : "Bị đình trệ";
    }
    case "done":
      return took ? `Xong · ${took}` : "Xong";
    case "blocked":
      return took ? `Bị chặn · ${took}` : "Bị chặn";
    case "stopped":
      return took ? `Đã dừng · ${took}` : "Đã dừng";
  }
}
function BgTaskMeta(t0) {
  const $ = compilerRuntimeExports.c(23);
  const {
    runState,
    elapsedMs,
    idleMs,
    model,
    effort,
    tokens
  } = t0;
  const t1 = `bt-state${runState === "blocked" ? " bad" : ""}`;
  let t2;
  if ($[0] !== runState) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mk", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StateMark, { runState }) });
    $[0] = runState;
    $[1] = t2;
  } else {
    t2 = $[1];
  }
  let t3;
  if ($[2] !== elapsedMs || $[3] !== idleMs || $[4] !== runState) {
    t3 = stateReading(runState, elapsedMs, idleMs);
    $[2] = elapsedMs;
    $[3] = idleMs;
    $[4] = runState;
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  let t4;
  if ($[6] !== t3) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx(Facts, { text: t3 });
    $[6] = t3;
    $[7] = t4;
  } else {
    t4 = $[7];
  }
  let t5;
  if ($[8] !== t1 || $[9] !== t2 || $[10] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: t1, children: [
      t2,
      t4
    ] });
    $[8] = t1;
    $[9] = t2;
    $[10] = t4;
    $[11] = t5;
  } else {
    t5 = $[11];
  }
  let t6;
  if ($[12] !== model) {
    t6 = model && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: model });
    $[12] = model;
    $[13] = t6;
  } else {
    t6 = $[13];
  }
  let t7;
  if ($[14] !== effort) {
    t7 = effort && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
      effort,
      " mức suy luận"
    ] });
    $[14] = effort;
    $[15] = t7;
  } else {
    t7 = $[15];
  }
  let t8;
  if ($[16] !== tokens) {
    t8 = tokens != null && tokens > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
      tokensShort(tokens),
      " token"
    ] });
    $[16] = tokens;
    $[17] = t8;
  } else {
    t8 = $[17];
  }
  let t9;
  if ($[18] !== t5 || $[19] !== t6 || $[20] !== t7 || $[21] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bt-meta", children: [
      t5,
      t6,
      t7,
      t8
    ] });
    $[18] = t5;
    $[19] = t6;
    $[20] = t7;
    $[21] = t8;
    $[22] = t9;
  } else {
    t9 = $[22];
  }
  return t9;
}
function StateMark(t0) {
  const $ = compilerRuntimeExports.c(5);
  const {
    runState
  } = t0;
  switch (runState) {
    case "running": {
      let t1;
      if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
        t1 = /* @__PURE__ */ jsxRuntimeExports.jsx(EqBars, {});
        $[0] = t1;
      } else {
        t1 = $[0];
      }
      return t1;
    }
    case "stalled": {
      let t1;
      if ($[1] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
        t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ring" });
        $[1] = t1;
      } else {
        t1 = $[1];
      }
      return t1;
    }
    case "done": {
      let t1;
      if ($[2] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
        t1 = /* @__PURE__ */ jsxRuntimeExports.jsx(DoneTick, {});
        $[2] = t1;
      } else {
        t1 = $[2];
      }
      return t1;
    }
    case "blocked": {
      let t1;
      if ($[3] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
        t1 = /* @__PURE__ */ jsxRuntimeExports.jsx(CrossMark, {});
        $[3] = t1;
      } else {
        t1 = $[3];
      }
      return t1;
    }
    case "stopped": {
      let t1;
      if ($[4] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
        t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sq" });
        $[4] = t1;
      } else {
        t1 = $[4];
      }
      return t1;
    }
  }
}
const CrossMark = () => {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 12 12", fill: "none", stroke: "currentColor", strokeWidth: 1.8, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 3l6 6M9 3L3 9" }) });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
};
const Chev = () => {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "chev", viewBox: "0 0 10 10", fill: "none", stroke: "currentColor", strokeWidth: 1.5, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 1.5L7 5l-4 3.5" }) });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
};
function resultFallback(kind) {
  if (kind === "command") return "Lệnh nền này không trả về kết quả nào.";
  if (kind === "monitor") return "Trình theo dõi này không ghi nhận sự kiện nào.";
  return "Tác vụ ủy quyền không trả về kết quả nào.";
}
function BgTaskStall(t0) {
  const $ = compilerRuntimeExports.c(28);
  const {
    liveTask,
    parked,
    now
  } = t0;
  let idleMin;
  let t1;
  if ($[0] !== liveTask || $[1] !== now) {
    const idleMs = taskIdleMs(liveTask, now) ?? 0;
    idleMin = Math.max(1, Math.floor(idleMs / 6e4));
    t1 = formatStopwatch(idleMs);
    $[0] = liveTask;
    $[1] = now;
    $[2] = idleMin;
    $[3] = t1;
  } else {
    idleMin = $[2];
    t1 = $[3];
  }
  const idle = t1;
  const t2 = `bt-stall${parked ? " parked" : ""}`;
  let t3;
  if ($[4] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "glyph", "aria-hidden": "true" });
    $[4] = t3;
  } else {
    t3 = $[4];
  }
  let t4;
  if ($[5] !== idleMin) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bt-stall-head", children: [
      t3,
      "Không có tiến triển trong ",
      idleMin,
      "m"
    ] });
    $[5] = idleMin;
    $[6] = t4;
  } else {
    t4 = $[6];
  }
  let t5;
  if ($[7] !== idle) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
      "Tác vụ ủy quyền vẫn đang giữ phiên nhưng chưa phát bước mới nào trong ",
      idle,
      " — có thể đang suy nghĩ hoặc chờ I/O. Tạm đứng không phải là lỗi; chưa có gì được trả về và không có gì bị mất. Hãy tiếp tục đợi hoặc dừng bên dưới."
    ] });
    $[7] = idle;
    $[8] = t5;
  } else {
    t5 = $[8];
  }
  let t6;
  if ($[9] !== liveTask.usage) {
    t6 = !!liveTask.usage?.totalTokens && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "m", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "num", children: tokensShort(liveTask.usage.totalTokens) }),
      " token"
    ] });
    $[9] = liveTask.usage;
    $[10] = t6;
  } else {
    t6 = $[10];
  }
  const t7 = liveTask.usage?.toolUses ?? 0;
  let t8;
  if ($[11] !== t7) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "m", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "num", children: t7 }),
      " lượt gọi công cụ"
    ] });
    $[11] = t7;
    $[12] = t8;
  } else {
    t8 = $[12];
  }
  let t9;
  if ($[13] !== idle) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "m", children: [
      "bước cuối ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "num", children: idle }),
      " trước"
    ] });
    $[13] = idle;
    $[14] = t9;
  } else {
    t9 = $[14];
  }
  let t10;
  if ($[15] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "idle-tag", children: "Nhàn rỗi" });
    $[15] = t10;
  } else {
    t10 = $[15];
  }
  let t11;
  if ($[16] !== t6 || $[17] !== t8 || $[18] !== t9) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bt-stall-meta", children: [
      t6,
      t8,
      t9,
      t10
    ] });
    $[16] = t6;
    $[17] = t8;
    $[18] = t9;
    $[19] = t11;
  } else {
    t11 = $[19];
  }
  let t12;
  if ($[20] !== parked) {
    t12 = parked && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "blocks-note", children: "Lượt của bạn đang dừng chờ tác vụ ủy quyền này — cần bạn tiếp tục đợi hoặc dừng nó." });
    $[20] = parked;
    $[21] = t12;
  } else {
    t12 = $[21];
  }
  let t13;
  if ($[22] !== t11 || $[23] !== t12 || $[24] !== t2 || $[25] !== t4 || $[26] !== t5) {
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t2, children: [
      t4,
      t5,
      t11,
      t12
    ] });
    $[22] = t11;
    $[23] = t12;
    $[24] = t2;
    $[25] = t4;
    $[26] = t5;
    $[27] = t13;
  } else {
    t13 = $[27];
  }
  return t13;
}
function BgTaskRunState(t0) {
  const $ = compilerRuntimeExports.c(16);
  const {
    runState,
    liveTask,
    parked,
    result,
    kind,
    settledMs,
    now,
    resultOpen,
    onResultToggle,
    resultRef
  } = t0;
  if (runState === "running") {
    if (!liveTask?.summary) {
      return null;
    }
    let t12;
    if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t12 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mk", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx(EqBars, {}) });
      $[0] = t12;
    } else {
      t12 = $[0];
    }
    let t2;
    if ($[1] !== liveTask.summary) {
      t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bt-live", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bt-summary", children: [
        t12,
        liveTask.summary
      ] }) });
      $[1] = liveTask.summary;
      $[2] = t2;
    } else {
      t2 = $[2];
    }
    return t2;
  }
  if (runState === "stalled") {
    if (!liveTask) {
      return null;
    }
    let t12;
    if ($[3] !== liveTask || $[4] !== now || $[5] !== parked) {
      t12 = /* @__PURE__ */ jsxRuntimeExports.jsx(BgTaskStall, { liveTask, parked, now });
      $[3] = liveTask;
      $[4] = now;
      $[5] = parked;
      $[6] = t12;
    } else {
      t12 = $[6];
    }
    return t12;
  }
  if (runState === "done" && !result) {
    return null;
  }
  let t1;
  if ($[7] !== kind || $[8] !== liveTask || $[9] !== onResultToggle || $[10] !== result || $[11] !== resultOpen || $[12] !== resultRef || $[13] !== runState || $[14] !== settledMs) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx(BgTaskResult, { runState, liveTask, result, kind, settledMs, resultOpen, onResultToggle, resultRef });
    $[7] = kind;
    $[8] = liveTask;
    $[9] = onResultToggle;
    $[10] = result;
    $[11] = resultOpen;
    $[12] = resultRef;
    $[13] = runState;
    $[14] = settledMs;
    $[15] = t1;
  } else {
    t1 = $[15];
  }
  return t1;
}
function BgTaskResult(t0) {
  const $ = compilerRuntimeExports.c(39);
  const {
    runState,
    liveTask,
    result,
    kind,
    settledMs,
    resultOpen,
    onResultToggle,
    resultRef
  } = t0;
  if (runState === "done" && result) {
    let t13;
    if ($[0] !== resultRef) {
      t13 = (el) => void (resultRef.current = el);
      $[0] = resultRef;
      $[1] = t13;
    } else {
      t13 = $[1];
    }
    let t22;
    if ($[2] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t22 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "eyebrow", children: "Đã trả kết quả về agent chính" });
      $[2] = t22;
    } else {
      t22 = $[2];
    }
    let t32;
    if ($[3] !== settledMs) {
      t32 = formatDuration(settledMs) && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rmeta", children: formatDuration(settledMs) });
      $[3] = settledMs;
      $[4] = t32;
    } else {
      t32 = $[4];
    }
    let t42;
    if ($[5] !== t32) {
      t42 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bt-response-head", children: [
        t22,
        t32
      ] });
      $[5] = t32;
      $[6] = t42;
    } else {
      t42 = $[6];
    }
    let t52;
    if ($[7] !== result) {
      t52 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bt-response-body", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MarkdownText, { text: result }) });
      $[7] = result;
      $[8] = t52;
    } else {
      t52 = $[8];
    }
    let t62;
    if ($[9] !== t13 || $[10] !== t42 || $[11] !== t52) {
      t62 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bt-response", ref: t13, children: [
        t42,
        t52
      ] });
      $[9] = t13;
      $[10] = t42;
      $[11] = t52;
      $[12] = t62;
    } else {
      t62 = $[12];
    }
    return t62;
  }
  const blocked = runState === "blocked";
  let t1;
  if ($[13] !== blocked || $[14] !== kind || $[15] !== liveTask?.error || $[16] !== result) {
    t1 = result ?? (blocked ? liveTask?.error ?? "Lượt chạy không thể hoàn tất — không có gì được trả về agent chính." : resultFallback(kind));
    $[13] = blocked;
    $[14] = kind;
    $[15] = liveTask?.error;
    $[16] = result;
    $[17] = t1;
  } else {
    t1 = $[17];
  }
  const body = t1;
  const t2 = `bt-result${blocked ? " blocked" : ""}`;
  let t3;
  if ($[18] !== resultRef) {
    t3 = (el_0) => void (resultRef.current = el_0);
    $[18] = resultRef;
    $[19] = t3;
  } else {
    t3 = $[19];
  }
  const t4 = resultOpen ?? blocked;
  let t5;
  if ($[20] !== onResultToggle) {
    t5 = (e) => onResultToggle(e.currentTarget.open);
    $[20] = onResultToggle;
    $[21] = t5;
  } else {
    t5 = $[21];
  }
  let t6;
  if ($[22] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx(Chev, {});
    $[22] = t6;
  } else {
    t6 = $[22];
  }
  const t7 = blocked ? "Bị chặn" : runState === "stopped" ? "Đã dừng" : "Đã trả kết quả về agent chính";
  let t8;
  if ($[23] !== t7) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "eyebrow", children: t7 });
    $[23] = t7;
    $[24] = t8;
  } else {
    t8 = $[24];
  }
  let t9;
  if ($[25] !== settledMs) {
    t9 = formatDuration(settledMs) && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rmeta", children: formatDuration(settledMs) });
    $[25] = settledMs;
    $[26] = t9;
  } else {
    t9 = $[26];
  }
  let t10;
  if ($[27] !== t8 || $[28] !== t9) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsxs("summary", { children: [
      t6,
      t8,
      t9
    ] });
    $[27] = t8;
    $[28] = t9;
    $[29] = t10;
  } else {
    t10 = $[29];
  }
  let t11;
  if ($[30] !== body) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bt-result-body", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MarkdownText, { text: body }) });
    $[30] = body;
    $[31] = t11;
  } else {
    t11 = $[31];
  }
  let t12;
  if ($[32] !== t10 || $[33] !== t11 || $[34] !== t2 || $[35] !== t3 || $[36] !== t4 || $[37] !== t5) {
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { className: t2, ref: t3, open: t4, onToggle: t5, children: [
      t10,
      t11
    ] });
    $[32] = t10;
    $[33] = t11;
    $[34] = t2;
    $[35] = t3;
    $[36] = t4;
    $[37] = t5;
    $[38] = t12;
  } else {
    t12 = $[38];
  }
  return t12;
}
const ESCAPE = /\u001b(?:\[[0-?]*[ -/]*[@-~]|\][^\u0007\u001b]*(?:\u0007|\u001b\\)|[@-Z\\-_])/g;
function plainTerminalText(raw, truncated = false) {
  const lines = raw.replace(ESCAPE, "").replace(/\r\n/g, "\n").split("\n");
  if (truncated) lines.shift();
  return lines.map((line) => line.slice(line.lastIndexOf("\r") + 1)).join("\n").trimEnd();
}
const POLL_MS = 1500;
const FOLLOW_PX = 24;
function useTaskOutputTail(read, taskId, live) {
  const $ = compilerRuntimeExports.c(7);
  const [got, setGot] = reactExports.useState();
  let t0;
  if ($[0] !== live || $[1] !== read || $[2] !== taskId) {
    t0 = () => {
      if (!taskId) {
        return;
      }
      let current2 = true;
      const pull = () => void read(taskId).catch(_temp$q).then((tail) => {
        if (current2 && tail) {
          setGot({
            id: taskId,
            tail
          });
        }
      });
      pull();
      const timer = live ? setInterval(pull, POLL_MS) : void 0;
      return () => {
        current2 = false;
        clearInterval(timer);
      };
    };
    $[0] = live;
    $[1] = read;
    $[2] = taskId;
    $[3] = t0;
  } else {
    t0 = $[3];
  }
  let t1;
  if ($[4] !== live || $[5] !== taskId) {
    t1 = [taskId, live];
    $[4] = live;
    $[5] = taskId;
    $[6] = t1;
  } else {
    t1 = $[6];
  }
  reactExports.useEffect(t0, t1);
  return got && got.id === taskId ? got.tail : null;
}
function _temp$q() {
  return null;
}
function ShellOutput(t0) {
  const $ = compilerRuntimeExports.c(5);
  const {
    read,
    task
  } = t0;
  let t1;
  if ($[0] !== task) {
    t1 = isTaskRunning(task);
    $[0] = task;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const live = t1;
  const tail = useTaskOutputTail(read, task?.taskId, live);
  let t2;
  if ($[2] !== live || $[3] !== tail) {
    t2 = tail && /* @__PURE__ */ jsxRuntimeExports.jsx(OutputTail, { tail, live });
    $[2] = live;
    $[3] = tail;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  return t2;
}
function OutputTail(t0) {
  const $ = compilerRuntimeExports.c(18);
  const {
    tail,
    live
  } = t0;
  let t1;
  if ($[0] !== tail.output || $[1] !== tail.truncated) {
    t1 = plainTerminalText(tail.output, tail.truncated);
    $[0] = tail.output;
    $[1] = tail.truncated;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  const text = t1;
  const preRef = reactExports.useRef(null);
  const follow = reactExports.useRef(true);
  let t2;
  if ($[3] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = () => {
      const el = preRef.current;
      if (el && follow.current) {
        el.scrollTop = el.scrollHeight;
      }
    };
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  let t3;
  if ($[4] !== text) {
    t3 = [text];
    $[4] = text;
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  reactExports.useLayoutEffect(t2, t3);
  let t4;
  if ($[6] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ad-section-label", children: "Đầu ra" });
    $[6] = t4;
  } else {
    t4 = $[6];
  }
  let t5;
  if ($[7] !== tail.totalBytes || $[8] !== tail.truncated) {
    t5 = tail.truncated && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "bt-tail-size", children: [
      "8 KB cuối của ",
      formatBytes$1(tail.totalBytes)
    ] });
    $[7] = tail.totalBytes;
    $[8] = tail.truncated;
    $[9] = t5;
  } else {
    t5 = $[9];
  }
  let t6;
  if ($[10] !== t5) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bt-tail-head", children: [
      t4,
      t5
    ] });
    $[10] = t5;
    $[11] = t6;
  } else {
    t6 = $[11];
  }
  let t7;
  if ($[12] !== live || $[13] !== text) {
    t7 = text ? /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { ref: preRef, className: "bt-tail-text", onScroll: (e) => {
      const el_0 = e.currentTarget;
      follow.current = el_0.scrollHeight - el_0.scrollTop - el_0.clientHeight < FOLLOW_PX;
    }, children: text }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "bt-tail-empty", children: live ? "Chưa có đầu ra." : "Không có đầu ra." });
    $[12] = live;
    $[13] = text;
    $[14] = t7;
  } else {
    t7 = $[14];
  }
  let t8;
  if ($[15] !== t6 || $[16] !== t7) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bt-tail", "aria-label": "Đầu ra", children: [
      t6,
      t7
    ] });
    $[15] = t6;
    $[16] = t7;
    $[17] = t8;
  } else {
    t8 = $[17];
  }
  return t8;
}
function NoTranscriptNote(t0) {
  const $ = compilerRuntimeExports.c(2);
  const {
    kind,
    taskOnly,
    outputFile,
    result
  } = t0;
  if (kind === "command") {
    return null;
  }
  const text = taskOnly ? `Tác vụ này chạy bên ngoài hội thoại nên không có bản ghi từng bước; tiến trình${outputFile ? ", kết quả và tệp đầu ra" : " và kết quả"} nằm bên dưới.` : kind === "monitor" ? `Trình giám sát này theo dõi bên ngoài hội thoại nên không có bản ghi từng bước; các sự kiện ghi nhận${outputFile ? " và tệp đầu ra" : ""} nằm bên dưới.` : `Các bước thực hiện không hiển thị tại đây — chỉ có kết quả trả về cho agent chính${result ? ", bên dưới" : ""}.`;
  let t1;
  if ($[0] !== text) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ad-note", children: text });
    $[0] = text;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  return t1;
}
function OutputFile(t0) {
  const $ = compilerRuntimeExports.c(13);
  const {
    path,
    onOpen
  } = t0;
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ad-section-label", children: "Tệp đầu ra" });
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  let t2;
  if ($[1] !== path) {
    t2 = fullWindowTip(path);
    $[1] = path;
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  let t3;
  if ($[3] !== onOpen || $[4] !== path) {
    t3 = (e) => onOpen(path, e);
    $[3] = onOpen;
    $[4] = path;
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  let t4;
  if ($[6] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, {});
    $[6] = t4;
  } else {
    t4 = $[6];
  }
  let t5;
  if ($[7] !== path) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: path });
    $[7] = path;
    $[8] = t5;
  } else {
    t5 = $[8];
  }
  let t6;
  if ($[9] !== t2 || $[10] !== t3 || $[11] !== t5) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ad-outfile", children: [
      t1,
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "ad-outfile-open", "data-tip": t2, onClick: t3, children: [
        t4,
        t5
      ] })
    ] });
    $[9] = t2;
    $[10] = t3;
    $[11] = t5;
    $[12] = t6;
  } else {
    t6 = $[12];
  }
  return t6;
}
function TaskTop(t0) {
  const $ = compilerRuntimeExports.c(24);
  const {
    view,
    runState,
    now,
    model,
    effort
  } = t0;
  const {
    liveTask,
    command,
    title,
    heading,
    meta
  } = view;
  let t1;
  if ($[0] !== command || $[1] !== heading || $[2] !== title) {
    t1 = title !== heading && title !== command && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bt-title", children: title });
    $[0] = command;
    $[1] = heading;
    $[2] = title;
    $[3] = t1;
  } else {
    t1 = $[3];
  }
  let t2;
  if ($[4] !== command) {
    t2 = command !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bt-title mono", children: command });
    $[4] = command;
    $[5] = t2;
  } else {
    t2 = $[5];
  }
  let t3;
  if ($[6] !== liveTask || $[7] !== meta?.durationMs || $[8] !== now) {
    t3 = liveTask ? taskElapsedMs(liveTask, now) : meta?.durationMs;
    $[6] = liveTask;
    $[7] = meta?.durationMs;
    $[8] = now;
    $[9] = t3;
  } else {
    t3 = $[9];
  }
  let t4;
  if ($[10] !== liveTask || $[11] !== now) {
    t4 = liveTask ? taskIdleMs(liveTask, now) : void 0;
    $[10] = liveTask;
    $[11] = now;
    $[12] = t4;
  } else {
    t4 = $[12];
  }
  const t5 = liveTask?.usage?.totalTokens ?? meta?.tokens;
  let t6;
  if ($[13] !== effort || $[14] !== model || $[15] !== runState || $[16] !== t3 || $[17] !== t4 || $[18] !== t5) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx(BgTaskMeta, { runState, elapsedMs: t3, idleMs: t4, model, effort, tokens: t5 });
    $[13] = effort;
    $[14] = model;
    $[15] = runState;
    $[16] = t3;
    $[17] = t4;
    $[18] = t5;
    $[19] = t6;
  } else {
    t6 = $[19];
  }
  let t7;
  if ($[20] !== t1 || $[21] !== t2 || $[22] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bt-top", children: [
      t1,
      t2,
      t6
    ] });
    $[20] = t1;
    $[21] = t2;
    $[22] = t6;
    $[23] = t7;
  } else {
    t7 = $[23];
  }
  return t7;
}
function useTaskScroll(currentId, liveRunning, length) {
  const $ = compilerRuntimeExports.c(8);
  const scrollRef = reactExports.useRef(null);
  const latestStepRef = reactExports.useRef(null);
  let t0;
  if ($[0] !== liveRunning) {
    t0 = () => {
      const el = scrollRef.current;
      if (!el) {
        return;
      }
      const step = latestStepRef.current;
      if (!liveRunning && step && step.getBoundingClientRect().height >= el.clientHeight) {
        el.scrollTop = el.scrollTop + (step.getBoundingClientRect().top - el.getBoundingClientRect().top);
      } else {
        el.scrollTop = el.scrollHeight;
      }
    };
    $[0] = liveRunning;
    $[1] = t0;
  } else {
    t0 = $[1];
  }
  let t1;
  if ($[2] !== currentId) {
    t1 = [currentId];
    $[2] = currentId;
    $[3] = t1;
  } else {
    t1 = $[3];
  }
  reactExports.useLayoutEffect(t0, t1);
  let t2;
  if ($[4] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = () => {
      const el_0 = scrollRef.current;
      if (el_0 && el_0.scrollHeight - el_0.scrollTop - el_0.clientHeight < 120) {
        el_0.scrollTop = el_0.scrollHeight;
      }
    };
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  let t3;
  if ($[5] !== length) {
    t3 = [length];
    $[5] = length;
    $[6] = t3;
  } else {
    t3 = $[6];
  }
  reactExports.useEffect(t2, t3);
  let t4;
  if ($[7] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t4 = {
      scrollRef,
      latestStepRef
    };
    $[7] = t4;
  } else {
    t4 = $[7];
  }
  return t4;
}
function TaskDetailView(props) {
  const $ = compilerRuntimeExports.c(43);
  const {
    data,
    stack,
    localRunning,
    acts
  } = props;
  const live = taskLive(data, stack);
  const now = useNow(!!live && (live.liveRunning || live.ownedLive.length > 0));
  const [resultOpen, setResultOpen] = reactExports.useState(null);
  const {
    scrollRef,
    latestStepRef
  } = useTaskScroll(live?.currentId, !!live?.liveRunning, data.thread.length);
  const view = deriveTaskView(data, stack, live);
  if (!view) {
    return null;
  }
  const {
    liveTask,
    kind,
    info,
    result
  } = view;
  const runState = deriveRunState(liveTask, info?.status, now);
  const model = liveTask?.model ?? view.meta?.model;
  let t0;
  if ($[0] !== data.tasks || $[1] !== localRunning) {
    t0 = stopBackgroundShown(data.tasks, localRunning);
    $[0] = data.tasks;
    $[1] = localRunning;
    $[2] = t0;
  } else {
    t0 = $[2];
  }
  const parked = t0;
  const ownedRows = rosterRows(view.owned.map(_temp$p), void 0, /* @__PURE__ */ new Set());
  const outputFile = liveTask?.outputFile;
  const t1 = "bt-body";
  const t2 = ownedRows.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { className: "bt-owned", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("summary", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Chev, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bt-owned-label", children: "Đã bắt đầu chạy nền" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bt-owned-n", children: ownedRows.length })
    ] }),
    ownedRows.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx(RosterRowView, { row: r, now, onOpen: acts.onDrill }, r.info.taskId))
  ] });
  const t3 = view.prompt && /* @__PURE__ */ jsxRuntimeExports.jsx(DelegatedTask, { prompt: view.prompt });
  const t4 = info?.hasRun || view.transcript.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ad-transcript", children: props.renderTranscript(view.transcript) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(NoTranscriptNote, { kind, taskOnly: view.taskOnly, outputFile: !!outputFile, result: !!result });
  const T0 = BgTaskRunState;
  const t5 = liveTask ? taskElapsedMs(liveTask, now) : view.meta?.durationMs;
  let t6;
  if ($[3] !== T0 || $[4] !== kind || $[5] !== latestStepRef || $[6] !== liveTask || $[7] !== now || $[8] !== parked || $[9] !== result || $[10] !== resultOpen || $[11] !== runState || $[12] !== setResultOpen || $[13] !== t5) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx(T0, { runState, liveTask, parked, result, kind, settledMs: t5, now, resultOpen, onResultToggle: setResultOpen, resultRef: latestStepRef });
    $[3] = T0;
    $[4] = kind;
    $[5] = latestStepRef;
    $[6] = liveTask;
    $[7] = now;
    $[8] = parked;
    $[9] = result;
    $[10] = resultOpen;
    $[11] = runState;
    $[12] = setResultOpen;
    $[13] = t5;
    $[14] = t6;
  } else {
    t6 = $[14];
  }
  const t7 = acts.readOutput;
  let t8;
  if ($[15] !== view) {
    t8 = shellTask(view);
    $[15] = view;
    $[16] = t8;
  } else {
    t8 = $[16];
  }
  let t9;
  if ($[17] !== acts.readOutput || $[18] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsx(ShellOutput, { read: t7, task: t8 });
    $[17] = acts.readOutput;
    $[18] = t8;
    $[19] = t9;
  } else {
    t9 = $[19];
  }
  let t10;
  if ($[20] !== acts.onOutputFile || $[21] !== outputFile) {
    t10 = outputFile && /* @__PURE__ */ jsxRuntimeExports.jsx(OutputFile, { path: outputFile, onOpen: acts.onOutputFile });
    $[20] = acts.onOutputFile;
    $[21] = outputFile;
    $[22] = t10;
  } else {
    t10 = $[22];
  }
  let t11;
  if ($[23] !== scrollRef || $[24] !== t10 || $[25] !== t2 || $[26] !== t3 || $[27] !== t4 || $[28] !== t6 || $[29] !== t9) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t1, ref: scrollRef, children: [
      t2,
      t3,
      t4,
      t6,
      t9,
      t10
    ] });
    $[23] = scrollRef;
    $[24] = t10;
    $[25] = t2;
    $[26] = t3;
    $[27] = t4;
    $[28] = t6;
    $[29] = t9;
    $[30] = t11;
  } else {
    t11 = $[30];
  }
  let t12;
  if ($[31] !== acts || $[32] !== view.subject) {
    t12 = (task) => acts.onRedirect(task, view.subject);
    $[31] = acts;
    $[32] = view.subject;
    $[33] = t12;
  } else {
    t12 = $[33];
  }
  let t13;
  if ($[34] !== acts || $[35] !== t12) {
    t13 = {
      ...acts,
      onRedirect: t12
    };
    $[34] = acts;
    $[35] = t12;
    $[36] = t13;
  } else {
    t13 = $[36];
  }
  let t14;
  if ($[37] !== data.tasks || $[38] !== liveTask || $[39] !== parked || $[40] !== t13 || $[41] !== view.ownedLive) {
    t14 = /* @__PURE__ */ jsxRuntimeExports.jsx(BgTaskFoot, { liveTask, ownedLive: view.ownedLive, tasks: data.tasks, parked, acts: t13 });
    $[37] = data.tasks;
    $[38] = liveTask;
    $[39] = parked;
    $[40] = t13;
    $[41] = view.ownedLive;
    $[42] = t14;
  } else {
    t14 = $[42];
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bt-detail", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(BgTaskHead, { name: view.heading, parentName: view.parentName, onBack: acts.onBack, controls: props.controls }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TaskTop, { view, runState, now, model: model ? modelFactLabel(model, props.supportedModels) : void 0, effort: props.effort }),
    t11,
    t14
  ] });
}
function _temp$p(t) {
  return taskInfo(t);
}
function SurfaceHead(t0) {
  const $ = compilerRuntimeExports.c(24);
  const {
    dock: t1,
    title,
    meta,
    back,
    actions,
    focusHint,
    placement,
    allowedModes,
    onPlacement,
    switcherLabel,
    waiting,
    onClose,
    closeTitle
  } = t0;
  const dock = t1 === void 0 ? false : t1;
  const t2 = dock ? "ladder-head dock" : "ladder-head";
  let t3;
  if ($[0] !== back) {
    t3 = back && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "back-btn", "data-tip": back.title, "aria-label": back.title, onClick: back.onClick, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 12 12", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M7.5 2L3.5 6l4 4" }) }),
      back.label && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bk-word", children: back.label })
    ] });
    $[0] = back;
    $[1] = t3;
  } else {
    t3 = $[1];
  }
  let t4;
  if ($[2] !== waiting) {
    t4 = waiting ? {
      waiting
    } : {};
    $[2] = waiting;
    $[3] = t4;
  } else {
    t4 = $[3];
  }
  let t5;
  if ($[4] !== allowedModes || $[5] !== onPlacement || $[6] !== placement || $[7] !== switcherLabel || $[8] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx(PlacementSwitcher, { placement, allowedModes, onPlacement, label: switcherLabel, ...t4 });
    $[4] = allowedModes;
    $[5] = onPlacement;
    $[6] = placement;
    $[7] = switcherLabel;
    $[8] = t4;
    $[9] = t5;
  } else {
    t5 = $[9];
  }
  let t6;
  if ($[10] !== closeTitle || $[11] !== onClose) {
    t6 = onClose && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "x-btn", "data-tip": closeTitle, "aria-label": closeTitle, onClick: onClose, children: "✕" });
    $[10] = closeTitle;
    $[11] = onClose;
    $[12] = t6;
  } else {
    t6 = $[12];
  }
  let t7;
  if ($[13] !== actions || $[14] !== focusHint || $[15] !== t5 || $[16] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "right", children: [
      focusHint,
      actions,
      t5,
      t6
    ] });
    $[13] = actions;
    $[14] = focusHint;
    $[15] = t5;
    $[16] = t6;
    $[17] = t7;
  } else {
    t7 = $[17];
  }
  let t8;
  if ($[18] !== meta || $[19] !== t2 || $[20] !== t3 || $[21] !== t7 || $[22] !== title) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t2, children: [
      t3,
      title,
      meta,
      t7
    ] });
    $[18] = meta;
    $[19] = t2;
    $[20] = t3;
    $[21] = t7;
    $[22] = title;
    $[23] = t8;
  } else {
    t8 = $[23];
  }
  return t8;
}
function RunOutput({
  parts,
  tail,
  live
}) {
  const [el, setEl] = reactExports.useState(null);
  const [stick, setStick] = reactExports.useState(true);
  const size = parts.reduce((n, p) => n + p.text.length, 0);
  reactExports.useEffect(() => {
    if (el && stick) el.scrollTop = el.scrollHeight;
  }, [el, size, stick]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("pre", { ref: setEl, className: "run-out", onScroll: () => {
    if (el) setStick(el.scrollTop + el.clientHeight >= el.scrollHeight - 8);
  }, children: [
    parts.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "dim", children: live ? "Đang chờ đầu ra…" : "Đầu ra sẽ hiển thị tại đây trong khi chạy." }),
    parts.map((p_0, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(reactExports.Fragment, { children: [
      i > 0 && !parts[i - 1].text.endsWith("\n") && "\n",
      p_0.cmd && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "dim", children: [
        "$ ",
        p_0.cmd,
        "\n"
      ] }),
      p_0.text
    ] }, i)),
    tail && parts.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "dim", children: `
${tail}` })
  ] });
}
function fmtElapsed(ms) {
  const s = Math.max(0, Math.floor(ms / 1e3));
  return s < 60 ? `${s}s` : `${Math.floor(s / 60)}m ${s % 60}s`;
}
function runDisabledReason(run) {
  if (run.status === "analyzing") return "Đang phân tích";
  if (!run.steps.length) return "Chưa có lệnh";
  return null;
}
const pendingAsks = (run) => (run.asks ?? []).filter((a) => !run.allowed?.includes(a.step));
const asksFirst = (run) => pendingAsks(run).length > 0;
function stopRunTip(run) {
  return run.stop ? "Chạy script dừng" : void 0;
}
function fmtDuration(ms) {
  return ms < 6e4 ? `${(ms / 1e3).toFixed(1)}s` : `${(ms / 6e4).toFixed(1)}m`;
}
function fmtShort(ms) {
  const s = Math.round(ms / 1e3);
  if (s < 60) return `${s}s`;
  return s < 3600 ? `${Math.floor(s / 60)}m` : `${Math.floor(s / 3600)}h`;
}
const runVerb = (run) => run.type === "service" ? "Bắt đầu" : "Chạy";
function readyAddress(run) {
  if (run.status !== "running" || run.service?.state !== "ready") return null;
  const url = run.service.url;
  return {
    host: url.replace(/^https?:\/\//, "").replace(/\/$/, ""),
    url
  };
}
function settledEnd(run) {
  if (run.status === "analyzing") return {
    text: "đang phân tích…",
    tone: ""
  };
  const last = run.lastResult;
  if (!last || run.status === "running" || run.status === "idle") return null;
  const ago = relAgo(last.at);
  if (run.status === "stopped") return {
    text: "■ đã dừng",
    tip: `Đã dừng sau ${fmtShort(last.durationMs)} · ${ago}`,
    tone: "ok"
  };
  const exit = last.exitCode ?? "?";
  if (run.type === "service") return {
    text: "✗ gặp sự cố",
    tip: `Thoát với mã ${exit} sau ${fmtShort(last.durationMs)} · ${ago}`,
    tone: "bad"
  };
  if (run.status === "failed") return {
    text: `✗ mã thoát ${exit} · ${fmtShort(last.durationMs)}`,
    tip: `Thất bại · mã thoát ${exit} · sau ${fmtDuration(last.durationMs)} · ${ago}`,
    tone: "bad"
  };
  return {
    text: `✓ ${fmtShort(last.durationMs)}`,
    tip: `Đạt sau ${fmtDuration(last.durationMs)} · ${ago}`,
    tone: "ok"
  };
}
const UNSEEN_TIP = "Đang chạy · chưa hiển thị địa chỉ hay cổng nào";
function stateWord(run) {
  if (run.status === "analyzing") return {
    text: "Đang phân tích…",
    tone: "live"
  };
  if (run.status === "running") return liveWord(run);
  const last = run.lastResult;
  if (!last) return null;
  if (run.status === "stopped") return {
    text: "■ Đã dừng",
    tone: "quiet"
  };
  const exit = last.exitCode ?? "?";
  if (run.type === "service") return {
    text: `✗ Gặp sự cố · mã thoát ${exit}`,
    tone: "bad"
  };
  if (run.status === "failed") return {
    text: `✗ Thất bại · mã thoát ${exit} · ${fmtDuration(last.durationMs)}`,
    tone: "bad"
  };
  return {
    text: `✓ Đạt · ${fmtDuration(last.durationMs)}`,
    tone: "quiet"
  };
}
function liveWord(run) {
  if (run.awaitingInput) return {
    text: "Đang chờ nhập",
    tone: "live"
  };
  const address = readyAddress(run);
  if (address) return {
    text: "Sẵn sàng",
    tone: "live",
    address
  };
  if (run.service?.state === "starting") return {
    text: "Đang khởi động",
    tone: "live"
  };
  const step = run.stepStates.indexOf("executing");
  const text = run.type === "task" && run.steps.length > 1 && step >= 0 ? `Đang chạy · bước ${step + 1} / ${run.steps.length}` : "Đang chạy";
  return {
    text,
    tone: "live"
  };
}
function effectiveStepStates(run) {
  return run.stepStates.length === run.steps.length ? run.stepStates : run.steps.map(() => "await");
}
function runFolder(run, projectPath) {
  const cwd = run.cwd ?? run.lastResult?.cwd;
  if (!cwd || !projectPath || cwd === projectPath) return null;
  return cwd.split(/[\\/]/).filter(Boolean).pop() ?? cwd;
}
function steerPlaceholder(run) {
  if (run.status === "analyzing") return "Điều hướng phân tích — ví dụ: “tôi quan tâm bộ kiểm thử e2e”";
  if (run.awaitingInput) return "Hoặc trả lời theo cách của bạn — tôi sẽ chuyển tiếp…";
  if (run.status === "running") return "Điều hướng agent — agent đang theo dõi lượt chạy này";
  if (!run.steps.length) return "Hoặc nhập lệnh tại đây — ví dụ: “npx vitest run”";
  if (run.status === "failed") return "ví dụ: “chạy lại riêng tệp bị lỗi”";
  if (run.status === "idle") return "Tinh chỉnh — ví dụ: “thêm coverage” (hoặc sửa trực tiếp bước này)";
  return "Hỏi hoặc điều chỉnh — ví dụ: “tiếp theo chạy toàn bộ bộ kiểm thử”";
}
function RenameableName(t0) {
  const $ = compilerRuntimeExports.c(25);
  const {
    name,
    editTitle,
    onCommit,
    after
  } = t0;
  const [draft, setDraft] = reactExports.useState(null);
  if (draft != null) {
    let t12;
    if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t12 = (e) => setDraft(e.target.value);
      $[0] = t12;
    } else {
      t12 = $[0];
    }
    let t22;
    if ($[1] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t22 = () => setDraft(null);
      $[1] = t22;
    } else {
      t22 = $[1];
    }
    let t32;
    if ($[2] !== draft || $[3] !== name || $[4] !== onCommit) {
      t32 = (e_1) => {
        e_1.stopPropagation();
        if (isComposing(e_1) || e_1.key !== "Enter" && e_1.key !== "Escape") {
          return;
        }
        e_1.preventDefault();
        const next = draft.trim();
        if (e_1.key === "Enter" && next && next !== name) {
          onCommit(next);
        }
        setDraft(null);
      };
      $[2] = draft;
      $[3] = name;
      $[4] = onCommit;
      $[5] = t32;
    } else {
      t32 = $[5];
    }
    let t42;
    if ($[6] !== draft || $[7] !== editTitle || $[8] !== t32) {
      t42 = /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "rename-input", autoFocus: true, value: draft, "aria-label": editTitle, onChange: t12, onClick: _temp$o, onBlur: t22, onKeyDown: t32 });
      $[6] = draft;
      $[7] = editTitle;
      $[8] = t32;
      $[9] = t42;
    } else {
      t42 = $[9];
    }
    return t42;
  }
  let t1;
  if ($[10] !== name) {
    t1 = (e_2) => {
      e_2.stopPropagation();
      setDraft(name);
    };
    $[10] = name;
    $[11] = t1;
  } else {
    t1 = $[11];
  }
  let t2;
  if ($[12] !== name || $[13] !== t1) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "pname", "data-tip": name, onDoubleClick: t1, children: name });
    $[12] = name;
    $[13] = t1;
    $[14] = t2;
  } else {
    t2 = $[14];
  }
  let t3;
  if ($[15] !== name) {
    t3 = (e_3) => {
      e_3.stopPropagation();
      setDraft(name);
    };
    $[15] = name;
    $[16] = t3;
  } else {
    t3 = $[16];
  }
  let t4;
  if ($[17] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx(Edit, { sw: 1.6 });
    $[17] = t4;
  } else {
    t4 = $[17];
  }
  let t5;
  if ($[18] !== editTitle || $[19] !== t3) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "rename-edit", "data-tip": editTitle, "aria-label": editTitle, onClick: t3, children: t4 });
    $[18] = editTitle;
    $[19] = t3;
    $[20] = t5;
  } else {
    t5 = $[20];
  }
  let t6;
  if ($[21] !== after || $[22] !== t2 || $[23] !== t5) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "nm", children: [
      t2,
      after,
      t5
    ] });
    $[21] = after;
    $[22] = t2;
    $[23] = t5;
    $[24] = t6;
  } else {
    t6 = $[24];
  }
  return t6;
}
function _temp$o(e_0) {
  return e_0.stopPropagation();
}
function RowTrash(t0) {
  const $ = compilerRuntimeExports.c(6);
  const {
    title,
    onRemove
  } = t0;
  let t1;
  if ($[0] !== onRemove) {
    t1 = (e) => {
      e.stopPropagation();
      onRemove();
    };
    $[0] = onRemove;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  let t2;
  if ($[2] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, {});
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  let t3;
  if ($[3] !== t1 || $[4] !== title) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "row-trash", "data-tip": title, "aria-label": title, onClick: t1, onKeyDown: _temp$n, children: t2 });
    $[3] = t1;
    $[4] = title;
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  return t3;
}
function _temp$n(e_0) {
  return e_0.stopPropagation();
}
function WorktreeTag(t0) {
  const $ = compilerRuntimeExports.c(8);
  const {
    name,
    bare
  } = t0;
  if (!name) {
    return null;
  }
  const tip = `Worktree ${name}`;
  const t1 = `t-wt${bare ? " bare" : ""}`;
  let t2;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx(IsoMark, {});
    $[0] = t2;
  } else {
    t2 = $[0];
  }
  let t3;
  if ($[1] !== bare || $[2] !== name) {
    t3 = !bare && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "t-wt-name", children: name });
    $[1] = bare;
    $[2] = name;
    $[3] = t3;
  } else {
    t3 = $[3];
  }
  let t4;
  if ($[4] !== t1 || $[5] !== t3 || $[6] !== tip) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: t1, "data-tip": tip, "aria-label": tip, children: [
      t2,
      t3
    ] });
    $[4] = t1;
    $[5] = t3;
    $[6] = tip;
    $[7] = t4;
  } else {
    t4 = $[7];
  }
  return t4;
}
function SmartRunMark(props) {
  const $ = compilerRuntimeExports.c(4);
  let t0;
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2.5 5 L9 9 L2.5 13 Z" });
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M11.6 0.6 L12.66 2.94 L15 4 L12.66 5.06 L11.6 7.4 L10.54 5.06 L8.2 4 L10.54 2.94 Z" });
    $[0] = t0;
    $[1] = t1;
  } else {
    t0 = $[0];
    t1 = $[1];
  }
  let t2;
  if ($[2] !== props) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 16 16", ...props, children: [
      t0,
      t1
    ] });
    $[2] = props;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  return t2;
}
const PENDING_WORD = {
  starting: "Đang khởi chạy…",
  stopping: "Đang dừng…",
  restarting: "Đang khởi động lại…"
};
function OpenMark() {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 10 10", className: "open-mark", fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M4 2h4v4M8 2L3.5 6.5" }) });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
}
function SmartRunRowView(t0) {
  const $ = compilerRuntimeExports.c(28);
  const {
    run,
    pending,
    selected,
    onOpen,
    onRun,
    onStop,
    onOpenAddress,
    onRename,
    onRemove,
    runWaiting,
    worktree
  } = t0;
  const unseen = run.status === "running" && run.service?.state === "unseen";
  const live = run.status === "running" && !pending;
  const t1 = `srun-row${run.status === "running" ? " running" : ""}${selected ? " sel" : ""}`;
  const t2 = selected || void 0;
  const t3 = unseen && !pending ? UNSEEN_TIP : void 0;
  let t4;
  if ($[0] !== onOpen) {
    t4 = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        onOpen();
      }
    };
    $[0] = onOpen;
    $[1] = t4;
  } else {
    t4 = $[1];
  }
  const t5 = `t-ic${live ? " live" : ""}`;
  let t6;
  if ($[2] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx(SmartRunMark, {});
    $[2] = t6;
  } else {
    t6 = $[2];
  }
  let t7;
  if ($[3] !== t5) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: t5, "aria-hidden": "true", children: t6 });
    $[3] = t5;
    $[4] = t7;
  } else {
    t7 = $[4];
  }
  let t8;
  if ($[5] !== onRename || $[6] !== run.name || $[7] !== worktree) {
    t8 = onRename ? /* @__PURE__ */ jsxRuntimeExports.jsx(RenameableName, { name: run.name, editTitle: "Đổi tên lượt chạy", onCommit: onRename, after: /* @__PURE__ */ jsxRuntimeExports.jsx(WorktreeTag, { name: worktree }) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "nm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "pname", children: run.name }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(WorktreeTag, { name: worktree })
    ] });
    $[5] = onRename;
    $[6] = run.name;
    $[7] = worktree;
    $[8] = t8;
  } else {
    t8 = $[8];
  }
  let t9;
  if ($[9] !== onOpenAddress || $[10] !== onRun || $[11] !== onStop || $[12] !== pending || $[13] !== run || $[14] !== runWaiting) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rt", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RunControl, { run, pending, onRun, onStop, onOpenAddress, waiting: runWaiting }) });
    $[9] = onOpenAddress;
    $[10] = onRun;
    $[11] = onStop;
    $[12] = pending;
    $[13] = run;
    $[14] = runWaiting;
    $[15] = t9;
  } else {
    t9 = $[15];
  }
  let t10;
  if ($[16] !== onRemove) {
    t10 = onRemove && /* @__PURE__ */ jsxRuntimeExports.jsx(RowTrash, { title: "Xóa lượt chạy", onRemove });
    $[16] = onRemove;
    $[17] = t10;
  } else {
    t10 = $[17];
  }
  let t11;
  if ($[18] !== onOpen || $[19] !== t1 || $[20] !== t10 || $[21] !== t2 || $[22] !== t3 || $[23] !== t4 || $[24] !== t7 || $[25] !== t8 || $[26] !== t9) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t1, role: "button", tabIndex: 0, "aria-current": t2, "data-tip": t3, onClick: onOpen, onKeyDown: t4, children: [
      t7,
      t8,
      t9,
      t10
    ] });
    $[18] = onOpen;
    $[19] = t1;
    $[20] = t10;
    $[21] = t2;
    $[22] = t3;
    $[23] = t4;
    $[24] = t7;
    $[25] = t8;
    $[26] = t9;
    $[27] = t11;
  } else {
    t11 = $[27];
  }
  return t11;
}
function RunControl(t0) {
  const $ = compilerRuntimeExports.c(37);
  const {
    run,
    pending,
    onRun,
    onStop,
    onOpenAddress,
    waiting
  } = t0;
  if (pending) {
    let t12;
    if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t12 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rt-spin" });
      $[0] = t12;
    } else {
      t12 = $[0];
    }
    const t22 = PENDING_WORD[pending];
    let t32;
    if ($[1] !== t22) {
      t32 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "rt-wait", children: [
        t12,
        t22
      ] });
      $[1] = t22;
      $[2] = t32;
    } else {
      t32 = $[2];
    }
    return t32;
  }
  if (run.status === "running") {
    let t12;
    if ($[3] !== onOpenAddress || $[4] !== run) {
      t12 = /* @__PURE__ */ jsxRuntimeExports.jsx(LiveEnd, { run, onOpenAddress });
      $[3] = onOpenAddress;
      $[4] = run;
      $[5] = t12;
    } else {
      t12 = $[5];
    }
    let t22;
    if ($[6] !== run) {
      t22 = stopRunTip(run);
      $[6] = run;
      $[7] = t22;
    } else {
      t22 = $[7];
    }
    let t32;
    if ($[8] !== onStop) {
      t32 = (e) => {
        e.stopPropagation();
        onStop();
      };
      $[8] = onStop;
      $[9] = t32;
    } else {
      t32 = $[9];
    }
    let t42;
    if ($[10] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t42 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 10 10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "1.5", y: "1.5", width: "7", height: "7", rx: "1" }) });
      $[10] = t42;
    } else {
      t42 = $[10];
    }
    let t52;
    if ($[11] !== t22 || $[12] !== t32) {
      t52 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "run-act stop", "data-tip": t22, onClick: t32, children: [
        t42,
        "Dừng"
      ] });
      $[11] = t22;
      $[12] = t32;
      $[13] = t52;
    } else {
      t52 = $[13];
    }
    let t62;
    if ($[14] !== t12 || $[15] !== t52) {
      t62 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        t12,
        t52
      ] });
      $[14] = t12;
      $[15] = t52;
      $[16] = t62;
    } else {
      t62 = $[16];
    }
    return t62;
  }
  let t1;
  if ($[17] !== run || $[18] !== waiting) {
    t1 = runDisabledReason(run) ?? waiting ?? null;
    $[17] = run;
    $[18] = waiting;
    $[19] = t1;
  } else {
    t1 = $[19];
  }
  const reason = t1;
  let t2;
  if ($[20] !== run) {
    t2 = settledEnd(run);
    $[20] = run;
    $[21] = t2;
  } else {
    t2 = $[21];
  }
  const end = t2;
  let t3;
  if ($[22] !== run) {
    t3 = runVerb(run);
    $[22] = run;
    $[23] = t3;
  } else {
    t3 = $[23];
  }
  const verb2 = t3;
  let t4;
  if ($[24] !== end) {
    t4 = end && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `el${end.tone ? ` ${end.tone}` : ""}`, "data-tip": end.tip, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Facts, { text: end.text }) });
    $[24] = end;
    $[25] = t4;
  } else {
    t4 = $[25];
  }
  const t5 = reason != null;
  const t6 = reason ?? (verb2 === "Start" ? "Chạy script khởi động đã lưu" : void 0);
  let t7;
  if ($[26] !== onRun) {
    t7 = (e_0) => {
      e_0.stopPropagation();
      onRun();
    };
    $[26] = onRun;
    $[27] = t7;
  } else {
    t7 = $[27];
  }
  let t8;
  if ($[28] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 10 10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2 1.5l6 3.5-6 3.5z" }) });
    $[28] = t8;
  } else {
    t8 = $[28];
  }
  let t9;
  if ($[29] !== t5 || $[30] !== t6 || $[31] !== t7 || $[32] !== verb2) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "run-act", disabled: t5, "data-tip": t6, onClick: t7, children: [
      t8,
      verb2
    ] });
    $[29] = t5;
    $[30] = t6;
    $[31] = t7;
    $[32] = verb2;
    $[33] = t9;
  } else {
    t9 = $[33];
  }
  let t10;
  if ($[34] !== t4 || $[35] !== t9) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t4,
      t9
    ] });
    $[34] = t4;
    $[35] = t9;
    $[36] = t10;
  } else {
    t10 = $[36];
  }
  return t10;
}
function AddrHost(t0) {
  const $ = compilerRuntimeExports.c(8);
  const {
    host
  } = t0;
  const local = host.startsWith("localhost") ? "localhost" : "";
  let t1;
  if ($[0] !== local) {
    t1 = local && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ah-l", children: local });
    $[0] = local;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  let t2;
  if ($[2] !== host || $[3] !== local.length) {
    t2 = host.slice(local.length);
    $[2] = host;
    $[3] = local.length;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  let t3;
  if ($[5] !== t1 || $[6] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ah", children: [
      t1,
      t2
    ] });
    $[5] = t1;
    $[6] = t2;
    $[7] = t3;
  } else {
    t3 = $[7];
  }
  return t3;
}
function LiveEnd(t0) {
  const $ = compilerRuntimeExports.c(17);
  const {
    run,
    onOpenAddress
  } = t0;
  let t1;
  if ($[0] !== run) {
    t1 = readyAddress(run);
    $[0] = run;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const address = t1;
  if (address) {
    const t22 = `Mở ${address.host}`;
    let t32;
    if ($[2] !== address.url || $[3] !== onOpenAddress) {
      t32 = (e) => {
        e.stopPropagation();
        onOpenAddress(address.url);
      };
      $[2] = address.url;
      $[3] = onOpenAddress;
      $[4] = t32;
    } else {
      t32 = $[4];
    }
    let t4;
    if ($[5] !== address.host) {
      t4 = /* @__PURE__ */ jsxRuntimeExports.jsx(AddrHost, { host: address.host });
      $[5] = address.host;
      $[6] = t4;
    } else {
      t4 = $[6];
    }
    let t5;
    if ($[7] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t5 = /* @__PURE__ */ jsxRuntimeExports.jsx(OpenMark, {});
      $[7] = t5;
    } else {
      t5 = $[7];
    }
    let t6;
    if ($[8] !== t22 || $[9] !== t32 || $[10] !== t4) {
      t6 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "el addr live", "data-tip": t22, onClick: t32, children: [
        t4,
        t5
      ] });
      $[8] = t22;
      $[9] = t32;
      $[10] = t4;
      $[11] = t6;
    } else {
      t6 = $[11];
    }
    return t6;
  }
  if (run.service?.state === "starting") {
    let t22;
    if ($[12] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t22 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "el live", children: "starting" });
      $[12] = t22;
    } else {
      t22 = $[12];
    }
    return t22;
  }
  let t2;
  if ($[13] !== run.startedAt) {
    t2 = run.startedAt ?? Date.now();
    $[13] = run.startedAt;
    $[14] = t2;
  } else {
    t2 = $[14];
  }
  let t3;
  if ($[15] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx(TickingElapsed, { startedAt: t2 });
    $[15] = t2;
    $[16] = t3;
  } else {
    t3 = $[16];
  }
  return t3;
}
function TickingElapsed(t0) {
  const $ = compilerRuntimeExports.c(4);
  const {
    startedAt
  } = t0;
  const now = useNow();
  const t1 = now - startedAt;
  let t2;
  if ($[0] !== t1) {
    t2 = fmtElapsed(t1);
    $[0] = t1;
    $[1] = t2;
  } else {
    t2 = $[1];
  }
  let t3;
  if ($[2] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "el live", children: t2 });
    $[2] = t2;
    $[3] = t3;
  } else {
    t3 = $[3];
  }
  return t3;
}
function ItemHead(t0) {
  const $ = compilerRuntimeExports.c(5);
  const {
    children,
    buttons
  } = t0;
  let t1;
  if ($[0] !== buttons) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ih-acts", children: buttons });
    $[0] = buttons;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  let t2;
  if ($[2] !== children || $[3] !== t1) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "item-head", children: [
      children,
      t1
    ] });
    $[2] = children;
    $[3] = t1;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  return t2;
}
function HeadButton(t0) {
  const $ = compilerRuntimeExports.c(8);
  const {
    label,
    keyHint,
    tip,
    last,
    disabled,
    onClick,
    children
  } = t0;
  const t1 = tip ?? label;
  const t2 = last || void 0;
  let t3;
  if ($[0] !== children || $[1] !== disabled || $[2] !== keyHint || $[3] !== label || $[4] !== onClick || $[5] !== t1 || $[6] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "ih-btn", "aria-label": label, "data-tip": t1, "data-key": keyHint, "data-tip-end": t2, disabled, onClick, children });
    $[0] = children;
    $[1] = disabled;
    $[2] = keyHint;
    $[3] = label;
    $[4] = onClick;
    $[5] = t1;
    $[6] = t2;
    $[7] = t3;
  } else {
    t3 = $[7];
  }
  return t3;
}
const mark$1 = (d) => /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round", children: d });
const HEAD_MARK = {
  stop: mark$1(/* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "4.5", y: "4.5", width: "7", height: "7", rx: "1.2", fill: "currentColor", stroke: "none" })),
  play: mark$1(/* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M5 3.5v9l7.5-4.5z" })),
  restart: mark$1(/* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M13 8a5 5 0 1 1-1.6-3.7" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M13 2.8v3h-3" })
  ] })),
  edit: mark$1(/* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M10.8 2.8l2.4 2.4L5.6 12.8 2.8 13.2l.4-2.8z" })),
  trash: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { sw: 1.5 })
};
function RunHeadState(t0) {
  const $ = compilerRuntimeExports.c(21);
  const {
    run,
    pending,
    className,
    onOpenAddress
  } = t0;
  if (pending) {
    const t12 = PENDING_WORD[pending];
    let t22;
    if ($[0] !== className || $[1] !== t12) {
      t22 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className, children: t12 });
      $[0] = className;
      $[1] = t12;
      $[2] = t22;
    } else {
      t22 = $[2];
    }
    return t22;
  }
  let t1;
  if ($[3] !== run) {
    t1 = stateWord(run);
    $[3] = run;
    $[4] = t1;
  } else {
    t1 = $[4];
  }
  const word = t1;
  if (!word) {
    return null;
  }
  const tone = `${className} ${word.tone}`;
  if (word.address) {
    const t22 = `${tone} addr`;
    const t32 = `Mở ${word.address.host}`;
    let t4;
    if ($[5] !== onOpenAddress || $[6] !== word.address.url) {
      t4 = () => onOpenAddress(word.address.url);
      $[5] = onOpenAddress;
      $[6] = word.address.url;
      $[7] = t4;
    } else {
      t4 = $[7];
    }
    let t5;
    if ($[8] !== word.address.host) {
      t5 = /* @__PURE__ */ jsxRuntimeExports.jsx(AddrHost, { host: word.address.host });
      $[8] = word.address.host;
      $[9] = t5;
    } else {
      t5 = $[9];
    }
    let t6;
    if ($[10] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t6 = /* @__PURE__ */ jsxRuntimeExports.jsx(OpenMark, {});
      $[10] = t6;
    } else {
      t6 = $[10];
    }
    let t7;
    if ($[11] !== t22 || $[12] !== t32 || $[13] !== t4 || $[14] !== t5) {
      t7 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: t22, "data-tip": t32, onClick: t4, children: [
        t5,
        t6
      ] });
      $[11] = t22;
      $[12] = t32;
      $[13] = t4;
      $[14] = t5;
      $[15] = t7;
    } else {
      t7 = $[15];
    }
    return t7;
  }
  let t2;
  if ($[16] !== word.text) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx(Facts, { text: word.text });
    $[16] = word.text;
    $[17] = t2;
  } else {
    t2 = $[17];
  }
  let t3;
  if ($[18] !== t2 || $[19] !== tone) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: tone, children: t2 });
    $[18] = t2;
    $[19] = tone;
    $[20] = t3;
  } else {
    t3 = $[20];
  }
  return t3;
}
function RunHeadButtons(t0) {
  const $ = compilerRuntimeExports.c(16);
  const {
    run,
    pending,
    runWaiting,
    handlers
  } = t0;
  const busy = pending != null;
  const service = run.service;
  let t1;
  if ($[0] !== run || $[1] !== runWaiting) {
    t1 = runDisabledReason(run) ?? runWaiting ?? null;
    $[0] = run;
    $[1] = runWaiting;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  const reason = t1;
  let t2;
  if ($[3] !== busy || $[4] !== handlers.onRestart || $[5] !== handlers.onRun || $[6] !== handlers.onStop || $[7] !== reason || $[8] !== run || $[9] !== service) {
    t2 = run.status !== "running" ? /* @__PURE__ */ jsxRuntimeExports.jsx(HeadButton, { label: runVerb(run), tip: reason, disabled: busy || reason != null, onClick: handlers.onRun, children: HEAD_MARK.play }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      service && service.state !== "starting" && /* @__PURE__ */ jsxRuntimeExports.jsx(HeadButton, { label: "Khởi động lại", disabled: busy, onClick: handlers.onRestart, children: HEAD_MARK.restart }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(HeadButton, { label: "Dừng", disabled: busy, onClick: handlers.onStop, children: HEAD_MARK.stop })
    ] });
    $[3] = busy;
    $[4] = handlers.onRestart;
    $[5] = handlers.onRun;
    $[6] = handlers.onStop;
    $[7] = reason;
    $[8] = run;
    $[9] = service;
    $[10] = t2;
  } else {
    t2 = $[10];
  }
  let t3;
  if ($[11] !== handlers.onEdit) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx(HeadButton, { label: "Sửa lệnh chạy thông minh", last: true, onClick: handlers.onEdit, children: HEAD_MARK.edit });
    $[11] = handlers.onEdit;
    $[12] = t3;
  } else {
    t3 = $[12];
  }
  let t4;
  if ($[13] !== t2 || $[14] !== t3) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t2,
      t3
    ] });
    $[13] = t2;
    $[14] = t3;
    $[15] = t4;
  } else {
    t4 = $[15];
  }
  return t4;
}
const knowsForeground = (t) => window.api.platform !== "win32" || t.tracked === true;
const shellState = (t) => t.exit ? "exited" : t.busy ? "running" : knowsForeground(t) ? "idle" : "quiet";
function TermRow(t0) {
  const $ = compilerRuntimeExports.c(32);
  const {
    info,
    state,
    selected,
    onOpen,
    onRename,
    onRemove,
    by
  } = t0;
  const t1 = `term-row ${state}${selected ? " sel" : ""}`;
  const t2 = selected || void 0;
  let t3;
  if ($[0] !== onOpen) {
    t3 = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        onOpen();
      }
    };
    $[0] = onOpen;
    $[1] = t3;
  } else {
    t3 = $[1];
  }
  const t4 = `t-ic${state === "running" ? " live" : ""}`;
  let t5;
  if ($[2] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx(TerminalToolGlyph, {});
    $[2] = t5;
  } else {
    t5 = $[2];
  }
  let t6;
  if ($[3] !== t4) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: t4, "aria-hidden": "true", children: t5 });
    $[3] = t4;
    $[4] = t6;
  } else {
    t6 = $[4];
  }
  const t7 = info.worktree === info.name;
  let t8;
  if ($[5] !== info.worktree || $[6] !== t7) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx(WorktreeTag, { name: info.worktree, bare: t7 });
    $[5] = info.worktree;
    $[6] = t7;
    $[7] = t8;
  } else {
    t8 = $[7];
  }
  let t9;
  if ($[8] !== info.name || $[9] !== onRename || $[10] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsx(RenameableName, { name: info.name, editTitle: "Đổi tên terminal", onCommit: onRename, after: t8 });
    $[8] = info.name;
    $[9] = onRename;
    $[10] = t8;
    $[11] = t9;
  } else {
    t9 = $[11];
  }
  let t10;
  if ($[12] !== by || $[13] !== info.openedByAgent) {
    t10 = info.openedByAgent && by && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "t-by", children: [
      "bởi ",
      by
    ] });
    $[12] = by;
    $[13] = info.openedByAgent;
    $[14] = t10;
  } else {
    t10 = $[14];
  }
  let t11;
  if ($[15] !== state) {
    t11 = state !== "quiet" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `tstate ${state}`, children: state });
    $[15] = state;
    $[16] = t11;
  } else {
    t11 = $[16];
  }
  let t12;
  if ($[17] !== t10 || $[18] !== t11) {
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "rt", children: [
      t10,
      t11
    ] });
    $[17] = t10;
    $[18] = t11;
    $[19] = t12;
  } else {
    t12 = $[19];
  }
  let t13;
  if ($[20] !== onRemove || $[21] !== state) {
    t13 = onRemove && /* @__PURE__ */ jsxRuntimeExports.jsx(RowTrash, { title: state === "exited" ? "Gỡ bỏ" : "Ngắt shell", onRemove });
    $[20] = onRemove;
    $[21] = state;
    $[22] = t13;
  } else {
    t13 = $[22];
  }
  let t14;
  if ($[23] !== onOpen || $[24] !== t1 || $[25] !== t12 || $[26] !== t13 || $[27] !== t2 || $[28] !== t3 || $[29] !== t6 || $[30] !== t9) {
    t14 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t1, role: "button", tabIndex: 0, "aria-current": t2, onClick: onOpen, onKeyDown: t3, children: [
      t6,
      t9,
      t12,
      t13
    ] });
    $[23] = onOpen;
    $[24] = t1;
    $[25] = t12;
    $[26] = t13;
    $[27] = t2;
    $[28] = t3;
    $[29] = t6;
    $[30] = t9;
    $[31] = t14;
  } else {
    t14 = $[31];
  }
  return t14;
}
function sourceEnvelope(info) {
  const parts = [`# terminal ${info.name}`, info.cwd];
  if (info.exit) parts.push(exitLabel(info.exit.code));
  return parts.join(" · ");
}
const VERBS = [{
  verb: "quote",
  title: "Trích dẫn",
  label: "Trích dẫn",
  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Quote, {})
}, {
  verb: "aside",
  title: "Hỏi trong khung chat bên",
  label: "Hỏi trong khung chat bên",
  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(AskAside, {})
}];
function TermViewActions(t0) {
  const $ = compilerRuntimeExports.c(40);
  const {
    info,
    onQuote,
    onAside,
    src,
    onSrc
  } = t0;
  let t1;
  if ($[0] !== info.terminalId) {
    t1 = () => getTermSelection(info.terminalId);
    $[0] = info.terminalId;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const selection = reactExports.useSyncExternalStore(subscribeTermHosts, t1);
  const [flash, setFlash] = reactExports.useState(null);
  if (!selection.trim()) {
    return null;
  }
  let t2;
  if ($[2] !== info || $[3] !== selection || $[4] !== src) {
    t2 = () => src ? `${sourceEnvelope(info)}
${selection}` : selection;
    $[2] = info;
    $[3] = selection;
    $[4] = src;
    $[5] = t2;
  } else {
    t2 = $[5];
  }
  const payload = t2;
  let t3;
  if ($[6] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = (v) => {
      setFlash(v);
      setTimeout(() => setFlash((c) => c === v ? null : c), 900);
    };
    $[6] = t3;
  } else {
    t3 = $[6];
  }
  const flashVerb = t3;
  let t10;
  let t4;
  let t5;
  let t6;
  let t7;
  let t8;
  let t9;
  if ($[7] !== flash || $[8] !== onAside || $[9] !== onQuote || $[10] !== payload) {
    const send = {
      quote: onQuote,
      aside: onAside
    };
    t4 = "va term-va";
    t5 = true;
    t6 = "copy quote aside";
    t7 = "terminal";
    t8 = _temp$m;
    const t112 = `va-btn${flash === "copy" ? " flash" : ""}`;
    let t122;
    if ($[18] !== payload) {
      t122 = () => {
        if (navigator.clipboard?.writeText) {
          navigator.clipboard.writeText(payload()).catch(_temp2$e);
        }
        flashVerb("copy");
      };
      $[18] = payload;
      $[19] = t122;
    } else {
      t122 = $[19];
    }
    let t132;
    let t14;
    if ($[20] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t132 = /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, {});
      t14 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "va-lbl", children: "Sao chép" });
      $[20] = t132;
      $[21] = t14;
    } else {
      t132 = $[20];
      t14 = $[21];
    }
    if ($[22] !== t112 || $[23] !== t122) {
      t9 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: t112, "data-va-verb": "copy", "data-tip": "Sao chép", onClick: t122, children: [
        t132,
        t14
      ] });
      $[22] = t112;
      $[23] = t122;
      $[24] = t9;
    } else {
      t9 = $[24];
    }
    t10 = VERBS.map((t15) => {
      const {
        verb: verb2,
        title,
        label,
        icon
      } = t15;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: `va-btn${flash === verb2 ? " flash" : ""}`, "data-va-verb": verb2, "data-tip": title, onClick: () => {
        send[verb2](payload());
        flashVerb(verb2);
      }, children: [
        icon,
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "va-lbl", children: label })
      ] }, verb2);
    });
    $[7] = flash;
    $[8] = onAside;
    $[9] = onQuote;
    $[10] = payload;
    $[11] = t10;
    $[12] = t4;
    $[13] = t5;
    $[14] = t6;
    $[15] = t7;
    $[16] = t8;
    $[17] = t9;
  } else {
    t10 = $[11];
    t4 = $[12];
    t5 = $[13];
    t6 = $[14];
    t7 = $[15];
    t8 = $[16];
    t9 = $[17];
  }
  let t11;
  if ($[25] !== onSrc || $[26] !== src) {
    t11 = () => onSrc(!src);
    $[25] = onSrc;
    $[26] = src;
    $[27] = t11;
  } else {
    t11 = $[27];
  }
  let t12;
  if ($[28] !== src || $[29] !== t11) {
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "va-src", "data-va-src": true, "aria-pressed": src, "data-tip": "Bao gồm mã nguồn", onClick: t11, children: "Mã nguồn" });
    $[28] = src;
    $[29] = t11;
    $[30] = t12;
  } else {
    t12 = $[30];
  }
  let t13;
  if ($[31] !== t10 || $[32] !== t12 || $[33] !== t4 || $[34] !== t5 || $[35] !== t6 || $[36] !== t7 || $[37] !== t8 || $[38] !== t9) {
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t4, "data-va": t5, "data-va-verbs": t6, "data-va-surface": t7, onMouseDown: t8, children: [
      t9,
      t10,
      t12
    ] });
    $[31] = t10;
    $[32] = t12;
    $[33] = t4;
    $[34] = t5;
    $[35] = t6;
    $[36] = t7;
    $[37] = t8;
    $[38] = t9;
    $[39] = t13;
  } else {
    t13 = $[39];
  }
  return t13;
}
function _temp2$e() {
}
function _temp$m(e) {
  return e.preventDefault();
}
const LINES = "M2.5 4h11M2.5 8h6M2.5 12h6";
const AWAY = "M13.5 7.5 11 10l2.5 2.5";
const BACK = "M11 7.5l2.5 2.5-2.5 2.5";
function ListToggle() {
  const $ = compilerRuntimeExports.c(7);
  const off = useStore(_temp$l);
  const toggle = useStore(_temp2$d);
  const says = off ? "Hiện các trang" : "Ẩn các trang";
  const t0 = !off;
  const t1 = LINES + (off ? BACK : AWAY);
  let t2;
  if ($[0] !== t1) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 16 16", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: t1 }) });
    $[0] = t1;
    $[1] = t2;
  } else {
    t2 = $[1];
  }
  let t3;
  if ($[2] !== says || $[3] !== t0 || $[4] !== t2 || $[5] !== toggle) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "ico-btn bw-list-btn", "aria-expanded": t0, "data-tip": says, "aria-label": says, onClick: toggle, children: t2 });
    $[2] = says;
    $[3] = t0;
    $[4] = t2;
    $[5] = toggle;
    $[6] = t3;
  } else {
    t3 = $[6];
  }
  return t3;
}
function _temp2$d(s_0) {
  return s_0.toggleBrowserList;
}
function _temp$l(s) {
  return s.browserListOff;
}
const ANSI = /\x1b\[[0-9;?]*[ -/]*[@-~]/g;
const LOOPBACK = /\bhttps?:\/\/(?:localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1?\]|[\w-]+\.localhost)(?::\d{1,5})?(?:\/[^\s'"`<>()[\]]*)?/gi;
const WILDCARD_HOSTS = /* @__PURE__ */ new Set(["0.0.0.0", "[::]"]);
function loopbackUrls(text) {
  const out = [];
  for (const m of text.replace(ANSI, "").matchAll(LOOPBACK)) {
    const url = parseUrl(m[0].replace(/[.,;:!?]+$/, ""));
    if (!url) continue;
    if (WILDCARD_HOSTS.has(url.hostname)) url.hostname = "localhost";
    out.push(url);
  }
  return out;
}
function parseUrl(url) {
  try {
    return new URL(url);
  } catch {
    return null;
  }
}
const NO_STEPS = [];
const scans = /* @__PURE__ */ new WeakMap();
function servedIn(steps) {
  const known = scans.get(steps);
  if (known) return known;
  const byOrigin = /* @__PURE__ */ new Map();
  for (const url of loopbackUrls(steps.join("\n"))) {
    if (!byOrigin.has(url.origin)) byOrigin.set(url.origin, {
      url: url.href,
      origin: url.origin,
      host: url.host
    });
  }
  const served = [...byOrigin.values()];
  scans.set(steps, served);
  return served;
}
function servedBy(run, output) {
  return servedIn(output[run.id] ?? NO_STEPS).map((s) => ({
    ...s,
    runId: run.id,
    runName: run.name
  }));
}
function runningPages(runs, output, open) {
  const taken = new Set(open.map((p) => parseUrl(p.url)?.origin));
  const rows = /* @__PURE__ */ new Map();
  const served = runs.filter((run) => run.status === "running").flatMap((run) => servedBy(run, output));
  for (const page of served) if (!taken.has(page.origin) && !rows.has(page.origin)) rows.set(page.origin, page);
  return [...rows.values()];
}
function lastServedBy(runs, output, url) {
  const origin = parseUrl(url)?.origin;
  if (!origin) return void 0;
  return runs.find((run) => servedBy(run, output).some((page) => page.origin === origin));
}
const NO_RUNS = [];
function useProjectRuns(sessionId) {
  const $ = compilerRuntimeExports.c(14);
  let t0;
  if ($[0] !== sessionId) {
    t0 = (s) => s.sessions.find((x) => x.id === sessionId)?.projectId ?? null;
    $[0] = sessionId;
    $[1] = t0;
  } else {
    t0 = $[1];
  }
  const projectId = useStore(t0);
  let t1;
  if ($[2] !== projectId) {
    t1 = (s_0) => projectId ? s_0.smartRuns[projectId] : void 0;
    $[2] = projectId;
    $[3] = t1;
  } else {
    t1 = $[3];
  }
  const runs = useStore(t1);
  let t2;
  if ($[4] !== sessionId) {
    t2 = (s_1) => runWorktreeOf(s_1, sessionId)?.path;
    $[4] = sessionId;
    $[5] = t2;
  } else {
    t2 = $[5];
  }
  const folder = useStore(t2);
  const load = useStore(_temp$k);
  let t3;
  let t4;
  if ($[6] !== load || $[7] !== projectId || $[8] !== runs) {
    t3 = () => {
      if (projectId && !runs) {
        load(projectId);
      }
    };
    t4 = [projectId, runs, load];
    $[6] = load;
    $[7] = projectId;
    $[8] = runs;
    $[9] = t3;
    $[10] = t4;
  } else {
    t3 = $[9];
    t4 = $[10];
  }
  reactExports.useEffect(t3, t4);
  let t5;
  if ($[11] !== folder || $[12] !== runs) {
    t5 = runs ? inFolder(runs, folder) : NO_RUNS;
    $[11] = folder;
    $[12] = runs;
    $[13] = t5;
  } else {
    t5 = $[13];
  }
  return t5;
}
function _temp$k(s_2) {
  return s_2.loadSmartRuns;
}
function useRunOutput(runs) {
  const $ = compilerRuntimeExports.c(2);
  let t0;
  if ($[0] !== runs) {
    t0 = (s) => {
      const out = {};
      for (const run of runs) {
        const steps = s.smartRunOutput[run.id];
        if (steps) {
          out[run.id] = steps;
        }
      }
      return out;
    };
    $[0] = runs;
    $[1] = t0;
  } else {
    t0 = $[1];
  }
  return useStore(useShallow(t0));
}
function useRunningPages(sessionId, open) {
  const $ = compilerRuntimeExports.c(4);
  const runs = useProjectRuns(sessionId);
  const output = useRunOutput(runs);
  let t0;
  if ($[0] !== open || $[1] !== output || $[2] !== runs) {
    t0 = runningPages(runs, output, open);
    $[0] = open;
    $[1] = output;
    $[2] = runs;
    $[3] = t0;
  } else {
    t0 = $[3];
  }
  return t0;
}
function useLastServed(sessionId, url) {
  const $ = compilerRuntimeExports.c(4);
  const runs = useProjectRuns(sessionId);
  const output = useRunOutput(runs);
  let t0;
  if ($[0] !== output || $[1] !== runs || $[2] !== url) {
    t0 = lastServedBy(runs, output, url);
    $[0] = output;
    $[1] = runs;
    $[2] = url;
    $[3] = t0;
  } else {
    t0 = $[3];
  }
  return t0;
}
function PageList(t0) {
  const $ = compilerRuntimeExports.c(38);
  const {
    sessionId,
    pages,
    selected
  } = t0;
  const show = useStore(_temp$j);
  const close = useStore(_temp2$c);
  const newPage = useStore(_temp3$8);
  let t1;
  if ($[0] !== sessionId) {
    t1 = (s_2) => engineName(s_2, sessionId);
    $[0] = sessionId;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const engine = useStore(t1);
  const atLimit = pages.length >= BROWSER_PAGE_LIMIT;
  let t2;
  if ($[2] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pl-k", children: "Các trang đang mở" });
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  let t3;
  if ($[3] !== engine || $[4] !== pages.length) {
    t3 = pages.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pl-none", children: [
      "Không có trang nào đang mở. ",
      engine,
      " cũng có thể mở chúng, rồi nhấp, nhập liệu và đọc nội dung ngay khi bạn theo dõi."
    ] });
    $[3] = engine;
    $[4] = pages.length;
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  let t4;
  if ($[6] !== close || $[7] !== engine || $[8] !== pages || $[9] !== selected || $[10] !== sessionId || $[11] !== show) {
    let t52;
    if ($[13] !== close || $[14] !== engine || $[15] !== selected || $[16] !== sessionId || $[17] !== show) {
      t52 = (p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `pl-row${p.id === selected ? " on" : ""}`, role: "button", tabIndex: 0, onClick: () => show(sessionId, p.id), onKeyDown: (e) => {
        if (e.key === "Enter" || e.key === " ") {
          show(sessionId, p.id);
        }
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mk", "data-tip": p.control === "agent" ? `${engine} đang sử dụng trang này` : void 0, children: p.control === "agent" && /* @__PURE__ */ jsxRuntimeExports.jsx(EqBars, {}) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "t", children: pageTitle(p) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "a", children: addressText(p.url) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "tx", "data-tip": "Đóng trang", "aria-label": "Đóng trang này", onClick: (e_0) => {
          e_0.stopPropagation();
          close(p.id);
        }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 10 10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2 2l6 6M8 2L2 8" }) }) })
      ] }, p.id);
      $[13] = close;
      $[14] = engine;
      $[15] = selected;
      $[16] = sessionId;
      $[17] = show;
      $[18] = t52;
    } else {
      t52 = $[18];
    }
    t4 = pages.map(t52);
    $[6] = close;
    $[7] = engine;
    $[8] = pages;
    $[9] = selected;
    $[10] = sessionId;
    $[11] = show;
    $[12] = t4;
  } else {
    t4 = $[12];
  }
  let t5;
  if ($[19] !== atLimit) {
    t5 = atLimit ? {} : {
      "data-tip": "Trang mới",
      ...keyTip("newInPanel")
    };
    $[19] = atLimit;
    $[20] = t5;
  } else {
    t5 = $[20];
  }
  let t6;
  if ($[21] !== newPage || $[22] !== sessionId) {
    t6 = () => void newPage(sessionId);
    $[21] = newPage;
    $[22] = sessionId;
    $[23] = t6;
  } else {
    t6 = $[23];
  }
  let t7;
  if ($[24] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "np", children: "＋" });
    $[24] = t7;
  } else {
    t7 = $[24];
  }
  let t8;
  if ($[25] !== atLimit || $[26] !== t5 || $[27] !== t6) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "pl-new", disabled: atLimit, ...t5, onClick: t6, children: [
      t7,
      "Trang mới"
    ] });
    $[25] = atLimit;
    $[26] = t5;
    $[27] = t6;
    $[28] = t8;
  } else {
    t8 = $[28];
  }
  let t9;
  if ($[29] !== atLimit || $[30] !== pages || $[31] !== sessionId) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsx(RunningGroup, { sessionId, pages, disabled: atLimit });
    $[29] = atLimit;
    $[30] = pages;
    $[31] = sessionId;
    $[32] = t9;
  } else {
    t9 = $[32];
  }
  let t10;
  if ($[33] !== t3 || $[34] !== t4 || $[35] !== t8 || $[36] !== t9) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "bw-list", "aria-label": "Trang", children: [
      t2,
      t3,
      t4,
      t8,
      t9
    ] });
    $[33] = t3;
    $[34] = t4;
    $[35] = t8;
    $[36] = t9;
    $[37] = t10;
  } else {
    t10 = $[37];
  }
  return t10;
}
function _temp3$8(s_1) {
  return s_1.newBrowserPage;
}
function _temp2$c(s_0) {
  return s_0.closeBrowserPage;
}
function _temp$j(s) {
  return s.showBrowserPage;
}
function RunningGroup(t0) {
  const $ = compilerRuntimeExports.c(12);
  const {
    sessionId,
    pages,
    disabled
  } = t0;
  const running = useRunningPages(sessionId, pages);
  const newPage = useStore(_temp4$3);
  if (running.length === 0) {
    return null;
  }
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pl-k", children: "Đang chạy trong dự án này" });
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  let t2;
  if ($[1] !== disabled || $[2] !== newPage || $[3] !== running || $[4] !== sessionId) {
    let t32;
    if ($[6] !== disabled || $[7] !== newPage || $[8] !== sessionId) {
      t32 = (r) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "pl-row run", "data-tip": `Mở ${r.host}`, disabled, onClick: () => void newPage(sessionId, r.url), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mk" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "a", children: r.host }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "by", children: r.runName })
      ] }, r.origin);
      $[6] = disabled;
      $[7] = newPage;
      $[8] = sessionId;
      $[9] = t32;
    } else {
      t32 = $[9];
    }
    t2 = running.map(t32);
    $[1] = disabled;
    $[2] = newPage;
    $[3] = running;
    $[4] = sessionId;
    $[5] = t2;
  } else {
    t2 = $[5];
  }
  let t3;
  if ($[10] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t1,
      t2
    ] });
    $[10] = t2;
    $[11] = t3;
  } else {
    t3 = $[11];
  }
  return t3;
}
function _temp4$3(s) {
  return s.newBrowserPage;
}
function PageColumn(t0) {
  const $ = compilerRuntimeExports.c(5);
  const {
    sessionId,
    pages,
    selected
  } = t0;
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ladder-head dock", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ListToggle, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "nm", children: "Trình duyệt" })
    ] });
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  let t2;
  if ($[1] !== pages || $[2] !== selected || $[3] !== sessionId) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "bw-col", "aria-label": "Trang trình duyệt", children: [
      t1,
      /* @__PURE__ */ jsxRuntimeExports.jsx(PageList, { sessionId, pages, selected })
    ] });
    $[1] = pages;
    $[2] = selected;
    $[3] = sessionId;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  return t2;
}
const PAGES = 5;
const SCHEME = /^[a-z][a-z0-9+.-]*:\/\//i;
const SEARCH = "https://www.google.com/search?q=";
const REDACTED = "…";
const PATH = /^(~?\/|\.\.?\/|[A-Za-z]:[\\/])/;
function pagesOf(history) {
  const byUrl = /* @__PURE__ */ new Map();
  for (const {
    url,
    title,
    at
  } of history) {
    const page = byUrl.get(url);
    if (!page) byUrl.set(url, {
      url,
      title,
      visits: 1,
      at
    });
    else {
      page.visits++;
      page.title ||= title;
    }
  }
  return [...byUrl.values()];
}
function suggest(typed, pages, complete) {
  const q = typed.toLowerCase();
  const withScheme = SCHEME.test(typed);
  const address = (p) => withScheme ? fullAddress(p.url) : addressText(p.url);
  const matches = pages.filter((p) => p.title.toLowerCase().includes(q) || address(p).toLowerCase().includes(q)).sort((a, b) => b.visits - a.visits || b.at - a.at).slice(0, PAGES);
  const completes = (p) => !p.url.includes(REDACTED) && address(p).toLowerCase().startsWith(q);
  const lead = complete ? matches.find(completes) : void 0;
  const rest = matches.filter((p) => p !== lead).map((page) => ({
    kind: "page",
    page
  }));
  if (!lead) return {
    rows: [{
      kind: "typed"
    }, ...rest],
    completion: null
  };
  const completion = typed + address(lead).slice(typed.length);
  return {
    rows: [{
      kind: "page",
      page: lead
    }, {
      kind: "typed"
    }, ...rest],
    completion
  };
}
function looksLikeAddress(text) {
  return PATH.test(text) || SCHEME.test(text) || !/\s/.test(text) && /^localhost|[.:/]/i.test(text);
}
function typedTarget(text) {
  return looksLikeAddress(text) ? text : SEARCH + encodeURIComponent(text);
}
function highlight(text, q) {
  const i = q ? text.toLowerCase().indexOf(q.toLowerCase()) : -1;
  if (i < 0) return [text, "", ""];
  return [text.slice(0, i), text.slice(i, i + q.length), text.slice(i + q.length)];
}
function fullAddress(url) {
  return `${url.slice(0, url.indexOf("//") + 2)}${addressText(url)}`;
}
function FileGlyph() {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 24 24", strokeWidth: "1.8", "aria-hidden": "true", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M14 2v4a2 2 0 0 0 2 2h4" })
    ] });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
}
function FolderGlyph() {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 24 24", strokeWidth: "1.8", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" }) });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
}
function GlobeGlyph() {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 24 24", strokeWidth: "1.8", "aria-hidden": "true", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "12", r: "10" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2 12h20" })
    ] });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
}
function SearchGlyph() {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 24 24", strokeWidth: "2", "aria-hidden": "true", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "11", cy: "11", r: "7" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m20 20-3.5-3.5" })
    ] });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
}
function DownloadGlyph() {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 24 24", strokeWidth: "1.8", "aria-hidden": "true", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 15V3" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m7 10 5 5 5-5" })
    ] });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
}
function CloseGlyph() {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 24 24", strokeWidth: "2.25", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M6 6l12 12M18 6 6 18" }) });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
}
function SubGlyph() {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 10 10", strokeWidth: "1.5", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M4 2l3 3-3 3" }) });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
}
function CheckGlyph() {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 12 12", strokeWidth: "1.6", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2.5 6.2l2.3 2.3 4.7-5" }) });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
}
const WIDE = 320;
function SuggestList(props) {
  const $ = compilerRuntimeExports.c(18);
  const {
    field,
    typed,
    rows,
    sel,
    onRemove,
    onOpen
  } = props;
  const ref = reactExports.useRef(null);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = {
      visibility: "hidden"
    };
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  const [place, setPlace] = reactExports.useState(t0);
  let t1;
  let t2;
  if ($[1] !== field) {
    t1 = () => {
      const row = ref.current.parentElement.getBoundingClientRect();
      const f = field.getBoundingClientRect();
      const wide = f.width >= WIDE;
      setPlace({
        top: f.bottom - row.top + 4,
        left: wide ? f.left - row.left : 8,
        right: wide ? row.right - f.right : 8
      });
    };
    t2 = [field];
    $[1] = field;
    $[2] = t1;
    $[3] = t2;
  } else {
    t1 = $[2];
    t2 = $[3];
  }
  reactExports.useLayoutEffect(t1, t2);
  let t3;
  if ($[4] !== onOpen || $[5] !== onRemove || $[6] !== rows || $[7] !== sel || $[8] !== typed) {
    let t42;
    if ($[10] !== onOpen || $[11] !== onRemove || $[12] !== sel || $[13] !== typed) {
      t42 = (row_0, k) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `sg${k === sel ? " sel" : ""}`, role: "option", "aria-selected": k === sel, onClick: () => onOpen(row_0), children: row_0.kind === "typed" ? /* @__PURE__ */ jsxRuntimeExports.jsx(TypedRow, { typed }) : /* @__PURE__ */ jsxRuntimeExports.jsx(PageRow, { page: row_0.page, typed, onRemove }) }, row_0.kind === "typed" ? "" : row_0.page.url);
      $[10] = onOpen;
      $[11] = onRemove;
      $[12] = sel;
      $[13] = typed;
      $[14] = t42;
    } else {
      t42 = $[14];
    }
    t3 = rows.map(t42);
    $[4] = onOpen;
    $[5] = onRemove;
    $[6] = rows;
    $[7] = sel;
    $[8] = typed;
    $[9] = t3;
  } else {
    t3 = $[9];
  }
  let t4;
  if ($[15] !== place || $[16] !== t3) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref, className: "bw-sug", role: "listbox", "aria-label": "Gợi ý", style: place, onMouseDown: _temp$i, children: t3 });
    $[15] = place;
    $[16] = t3;
    $[17] = t4;
  } else {
    t4 = $[17];
  }
  return t4;
}
function _temp$i(e) {
  return e.preventDefault();
}
function TypedRow(t0) {
  const $ = compilerRuntimeExports.c(12);
  const {
    typed
  } = t0;
  let t1;
  if ($[0] !== typed) {
    t1 = looksLikeAddress(typed);
    $[0] = typed;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const address = t1;
  let t2;
  if ($[2] !== address) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gi", children: address ? /* @__PURE__ */ jsxRuntimeExports.jsx(GlobeGlyph, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(SearchGlyph, {}) });
    $[2] = address;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  let t3;
  if ($[4] !== typed) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "t", children: typed });
    $[4] = typed;
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  const t4 = address ? "Mở" : "Tìm kiếm Google";
  let t5;
  if ($[6] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "do", children: t4 });
    $[6] = t4;
    $[7] = t5;
  } else {
    t5 = $[7];
  }
  let t6;
  if ($[8] !== t2 || $[9] !== t3 || $[10] !== t5) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t2,
      t3,
      t5
    ] });
    $[8] = t2;
    $[9] = t3;
    $[10] = t5;
    $[11] = t6;
  } else {
    t6 = $[11];
  }
  return t6;
}
function PageRow(props) {
  const $ = compilerRuntimeExports.c(23);
  const {
    page,
    typed,
    onRemove
  } = props;
  let t0;
  if ($[0] !== page.url) {
    t0 = addressText(page.url);
    $[0] = page.url;
    $[1] = t0;
  } else {
    t0 = $[1];
  }
  const address = t0;
  const title = page.title || address;
  let t1;
  if ($[2] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gi", children: /* @__PURE__ */ jsxRuntimeExports.jsx(GlobeGlyph, {}) });
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  const t2 = address === title ? "t solo" : "t";
  const t3 = `${title}
${address}`;
  let t4;
  if ($[3] !== title || $[4] !== typed) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx(Marked, { text: title, typed });
    $[3] = title;
    $[4] = typed;
    $[5] = t4;
  } else {
    t4 = $[5];
  }
  let t5;
  if ($[6] !== t2 || $[7] !== t3 || $[8] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: t2, "data-tip": t3, children: t4 });
    $[6] = t2;
    $[7] = t3;
    $[8] = t4;
    $[9] = t5;
  } else {
    t5 = $[9];
  }
  let t6;
  if ($[10] !== address || $[11] !== title || $[12] !== typed) {
    t6 = address !== title && /* @__PURE__ */ jsxRuntimeExports.jsx(Marked, { text: address, typed });
    $[10] = address;
    $[11] = title;
    $[12] = typed;
    $[13] = t6;
  } else {
    t6 = $[13];
  }
  let t7;
  if ($[14] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "a", children: t6 });
    $[14] = t6;
    $[15] = t7;
  } else {
    t7 = $[15];
  }
  let t8;
  if ($[16] !== onRemove || $[17] !== page) {
    t8 = onRemove && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "x", "data-tip": "Gỡ bỏ", ...ownKeyTip({
      key: "Backspace",
      shift: true
    }), "aria-label": "Xóa khỏi lịch sử", onClick: (e) => {
      e.stopPropagation();
      onRemove(page);
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(CloseGlyph, {}) });
    $[16] = onRemove;
    $[17] = page;
    $[18] = t8;
  } else {
    t8 = $[18];
  }
  let t9;
  if ($[19] !== t5 || $[20] !== t7 || $[21] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t1,
      t5,
      t7,
      t8
    ] });
    $[19] = t5;
    $[20] = t7;
    $[21] = t8;
    $[22] = t9;
  } else {
    t9 = $[22];
  }
  return t9;
}
function Marked(t0) {
  const $ = compilerRuntimeExports.c(9);
  const {
    text,
    typed
  } = t0;
  let t1;
  if ($[0] !== text || $[1] !== typed) {
    t1 = highlight(text, typed);
    $[0] = text;
    $[1] = typed;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  const [before, hit, after] = t1;
  let t2;
  if ($[3] !== hit) {
    t2 = hit && /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: hit });
    $[3] = hit;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  let t3;
  if ($[5] !== after || $[6] !== before || $[7] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      before,
      t2,
      after
    ] });
    $[5] = after;
    $[6] = before;
    $[7] = t2;
    $[8] = t3;
  } else {
    t3 = $[8];
  }
  return t3;
}
const CLOSED = {
  typed: "",
  complete: true,
  rows: [],
  sel: 0,
  open: false
};
function AddressEdit(props) {
  const $ = compilerRuntimeExports.c(72);
  const {
    page,
    initial,
    onDone
  } = props;
  const ref = reactExports.useRef(null);
  const [field, setField] = reactExports.useState(null);
  const [ed, setEd] = reactExports.useState(CLOSED);
  const {
    pages,
    setPages,
    kept
  } = useVisited(page);
  const forget = useStore(_temp$h);
  let t0;
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = () => {
      ref.current.focus();
      ref.current.select();
      setField(ref.current);
    };
    t1 = [];
    $[0] = t0;
    $[1] = t1;
  } else {
    t0 = $[0];
    t1 = $[1];
  }
  reactExports.useLayoutEffect(t0, t1);
  let t2;
  if ($[2] !== pages) {
    t2 = (typed, complete, t32) => {
      const from = t32 === void 0 ? pages : t32;
      const el = ref.current;
      if (!typed) {
        return {
          ...CLOSED,
          complete
        };
      }
      const {
        rows,
        completion
      } = suggest(typed, from, complete);
      if (completion) {
        el.value = completion;
        el.setSelectionRange(typed.length, completion.length);
      }
      return {
        typed,
        complete,
        rows,
        sel: 0,
        open: true
      };
    };
    $[2] = pages;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  const refresh = t2;
  let t3;
  if ($[4] !== ed.typed) {
    t3 = (row) => row.kind === "typed" ? ed.typed : addressText(row.page.url);
    $[4] = ed.typed;
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  const show = t3;
  let t4;
  if ($[6] !== onDone) {
    t4 = (text) => onDone(text.trim() ? typedTarget(text.trim()) : null);
    $[6] = onDone;
    $[7] = t4;
  } else {
    t4 = $[7];
  }
  const go = t4;
  let t5;
  if ($[8] !== ed.typed || $[9] !== go || $[10] !== onDone) {
    t5 = (row_0) => row_0.kind === "page" ? onDone(row_0.page.url) : go(ed.typed);
    $[8] = ed.typed;
    $[9] = go;
    $[10] = onDone;
    $[11] = t5;
  } else {
    t5 = $[11];
  }
  const open = t5;
  let t6;
  if ($[12] !== ed.complete || $[13] !== ed.rows || $[14] !== ed.sel || $[15] !== ed.typed || $[16] !== forget || $[17] !== page || $[18] !== pages || $[19] !== refresh || $[20] !== setPages || $[21] !== show) {
    t6 = (gone) => {
      forget(page.id, gone.url);
      const at = ed.rows.findIndex((r) => r.kind === "page" && r.page === gone);
      const left = pages.filter((p) => p !== gone);
      setPages(left);
      ref.current.value = ed.typed;
      const next = refresh(ed.typed, ed.complete, left);
      const sel = Math.min(at < ed.sel ? ed.sel - 1 : ed.sel, next.rows.length - 1);
      if (sel > 0) {
        ref.current.value = show(next.rows[sel]);
      }
      setEd({
        ...next,
        sel
      });
    };
    $[12] = ed.complete;
    $[13] = ed.rows;
    $[14] = ed.sel;
    $[15] = ed.typed;
    $[16] = forget;
    $[17] = page;
    $[18] = pages;
    $[19] = refresh;
    $[20] = setPages;
    $[21] = show;
    $[22] = t6;
  } else {
    t6 = $[22];
  }
  const remove = t6;
  let t7;
  if ($[23] !== ed || $[24] !== show) {
    t7 = (by) => (e) => {
      if (!ed.open) {
        return;
      }
      e.preventDefault();
      const sel_0 = Math.max(0, Math.min(ed.rows.length - 1, ed.sel + by));
      e.currentTarget.value = show(ed.rows[sel_0]);
      setEd({
        ...ed,
        sel: sel_0
      });
    };
    $[23] = ed;
    $[24] = show;
    $[25] = t7;
  } else {
    t7 = $[25];
  }
  const move = t7;
  let t8;
  let t9;
  if ($[26] !== move) {
    t8 = move(1);
    t9 = move(-1);
    $[26] = move;
    $[27] = t8;
    $[28] = t9;
  } else {
    t8 = $[27];
    t9 = $[28];
  }
  let t10;
  if ($[29] !== ed.open || $[30] !== ed.rows || $[31] !== ed.sel || $[32] !== go || $[33] !== open) {
    t10 = (e_0) => {
      e_0.preventDefault();
      if (ed.open) {
        open(ed.rows[ed.sel]);
      } else {
        go(e_0.currentTarget.value);
      }
    };
    $[29] = ed.open;
    $[30] = ed.rows;
    $[31] = ed.sel;
    $[32] = go;
    $[33] = open;
    $[34] = t10;
  } else {
    t10 = $[34];
  }
  let t11;
  if ($[35] !== ed || $[36] !== onDone) {
    t11 = (e_1) => {
      if (!ed.open) {
        return onDone(null);
      }
      e_1.stopPropagation();
      e_1.currentTarget.value = ed.typed;
      setEd({
        ...ed,
        open: false
      });
    };
    $[35] = ed;
    $[36] = onDone;
    $[37] = t11;
  } else {
    t11 = $[37];
  }
  let t12;
  if ($[38] !== ed.open || $[39] !== ed.rows || $[40] !== ed.sel || $[41] !== kept || $[42] !== remove) {
    t12 = (e_2) => {
      const row_1 = ed.rows[ed.sel];
      if (!e_2.shiftKey || !ed.open || !kept || row_1?.kind !== "page") {
        return;
      }
      e_2.preventDefault();
      remove(row_1.page);
    };
    $[38] = ed.open;
    $[39] = ed.rows;
    $[40] = ed.sel;
    $[41] = kept;
    $[42] = remove;
    $[43] = t12;
  } else {
    t12 = $[43];
  }
  let t13;
  if ($[44] !== t10 || $[45] !== t11 || $[46] !== t12 || $[47] !== t8 || $[48] !== t9) {
    const keys = {
      ArrowDown: t8,
      ArrowUp: t9,
      Enter: t10,
      Escape: t11,
      Backspace: t12
    };
    t13 = (e_3) => {
      if (!e_3.nativeEvent.isComposing) {
        keys[e_3.key]?.(e_3);
      }
    };
    $[44] = t10;
    $[45] = t11;
    $[46] = t12;
    $[47] = t8;
    $[48] = t9;
    $[49] = t13;
  } else {
    t13 = $[49];
  }
  const onKeyDown = t13;
  let t14;
  if ($[50] !== onDone) {
    t14 = () => onDone(null);
    $[50] = onDone;
    $[51] = t14;
  } else {
    t14 = $[51];
  }
  let t15;
  if ($[52] !== refresh) {
    t15 = (e_4) => {
      const input = e_4.nativeEvent;
      const deleting = input.inputType?.startsWith("delete") ?? false;
      setEd(refresh(e_4.currentTarget.value, !deleting && !input.isComposing));
    };
    $[52] = refresh;
    $[53] = t15;
  } else {
    t15 = $[53];
  }
  let t16;
  if ($[54] !== ed.open || $[55] !== initial || $[56] !== onKeyDown || $[57] !== t14 || $[58] !== t15) {
    t16 = /* @__PURE__ */ jsxRuntimeExports.jsx("input", { ref, className: "bw-url focus", defaultValue: initial, spellCheck: false, "aria-label": "Địa chỉ", "aria-autocomplete": "both", "aria-expanded": ed.open, placeholder: "Một địa chỉ hoặc tệp trong dự án này", onBlur: t14, onKeyDown, onInput: t15 });
    $[54] = ed.open;
    $[55] = initial;
    $[56] = onKeyDown;
    $[57] = t14;
    $[58] = t15;
    $[59] = t16;
  } else {
    t16 = $[59];
  }
  let t17;
  if ($[60] !== ed.open || $[61] !== ed.rows || $[62] !== ed.sel || $[63] !== ed.typed || $[64] !== field || $[65] !== kept || $[66] !== open || $[67] !== remove) {
    t17 = ed.open && field && /* @__PURE__ */ jsxRuntimeExports.jsx(SuggestList, { field, typed: ed.typed, rows: ed.rows, sel: ed.sel, onRemove: kept ? remove : null, onOpen: open });
    $[60] = ed.open;
    $[61] = ed.rows;
    $[62] = ed.sel;
    $[63] = ed.typed;
    $[64] = field;
    $[65] = kept;
    $[66] = open;
    $[67] = remove;
    $[68] = t17;
  } else {
    t17 = $[68];
  }
  let t18;
  if ($[69] !== t16 || $[70] !== t17) {
    t18 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t16,
      t17
    ] });
    $[69] = t16;
    $[70] = t17;
    $[71] = t18;
  } else {
    t18 = $[71];
  }
  return t18;
}
function _temp$h(s) {
  return s.forgetBrowserHistory;
}
function useVisited(page) {
  const $ = compilerRuntimeExports.c(10);
  const load = useStore(_temp2$b);
  let t0;
  if ($[0] !== page.sessionId) {
    t0 = (s_0) => {
      const projectId = s_0.sessions.find((x) => x.id === page.sessionId)?.projectId;
      return s_0.projects.find((p) => p.id === projectId)?.browserKeepCookies !== false;
    };
    $[0] = page.sessionId;
    $[1] = t0;
  } else {
    t0 = $[1];
  }
  const kept = useStore(t0);
  let t1;
  if ($[2] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = [];
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  const [pages, setPages] = reactExports.useState(t1);
  let t2;
  let t3;
  if ($[3] !== load || $[4] !== page.id) {
    t2 = () => {
      let live = true;
      load(page.id).then((rows) => live && setPages(pagesOf(rows)));
      return () => {
        live = false;
      };
    };
    t3 = [load, page.id];
    $[3] = load;
    $[4] = page.id;
    $[5] = t2;
    $[6] = t3;
  } else {
    t2 = $[5];
    t3 = $[6];
  }
  reactExports.useEffect(t2, t3);
  let t4;
  if ($[7] !== kept || $[8] !== pages) {
    t4 = {
      pages,
      setPages,
      kept
    };
    $[7] = kept;
    $[8] = pages;
    $[9] = t4;
  } else {
    t4 = $[9];
  }
  return t4;
}
function _temp2$b(s) {
  return s.loadBrowserHistory;
}
function zoomHolder(url, sameProject) {
  const host = hostOf(url);
  return sameProject.find((p) => p.control === "agent" && hostOf(p.url) === host);
}
function hostOf(url) {
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
}
function heldTip(s, page, opts = {}) {
  if (page.control === "agent") return `${engineName(s, page.sessionId)} đang sử dụng trang này`;
  if (!opts.forZoom) return null;
  const project = s.sessions.find((x) => x.id === page.sessionId)?.projectPath;
  const sameProject = Object.entries(s.browserPages).filter(([sessionId]) => s.sessions.find((x) => x.id === sessionId)?.projectPath === project).flatMap(([, pages]) => pages);
  const holder = zoomHolder(page.url, sameProject);
  return holder ? `${engineName(s, holder.sessionId)} đang sử dụng trang web này` : null;
}
function AnnotateButton(t0) {
  const $ = compilerRuntimeExports.c(26);
  const {
    page
  } = t0;
  let t1;
  if ($[0] !== page.id) {
    t1 = (s) => s.browserAnnot?.pageId === page.id;
    $[0] = page.id;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const armed = useStore(t1);
  let t2;
  if ($[2] !== page.sessionId) {
    t2 = (s_0) => s_0.browserMarks[page.sessionId]?.length ?? 0;
    $[2] = page.sessionId;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  const count = useStore(t2);
  let t3;
  if ($[4] !== page) {
    t3 = (s_1) => heldTip(s_1, page);
    $[4] = page;
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  const held = useStore(t3);
  const noDocument = page.shows.kind !== "page" || !page.url;
  const tip = held ?? (armed ? "Xong" : "Chú thích");
  let t4;
  if ($[6] !== armed || $[7] !== held || $[8] !== page.id) {
    t4 = () => {
      const s_2 = useStore.getState();
      if (armed) {
        s_2.disarmAnnotate();
      } else {
        if (!held) {
          s_2.armAnnotate(page.id);
        }
      }
    };
    $[6] = armed;
    $[7] = held;
    $[8] = page.id;
    $[9] = t4;
  } else {
    t4 = $[9];
  }
  const toggle = t4;
  const t5 = `ico-btn bw-an${armed ? " bật" : ""}`;
  let t6;
  if ($[10] !== armed || $[11] !== held) {
    t6 = armed && !held ? ownKeyTip(ESC) : {};
    $[10] = armed;
    $[11] = held;
    $[12] = t6;
  } else {
    t6 = $[12];
  }
  const t7 = held ? true : void 0;
  const t8 = noDocument && !armed;
  let t9;
  if ($[13] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsx(AnnotateGlyph, {});
    $[13] = t9;
  } else {
    t9 = $[13];
  }
  let t10;
  if ($[14] !== armed || $[15] !== count) {
    t10 = count > 0 && !armed && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "an-count", children: count });
    $[14] = armed;
    $[15] = count;
    $[16] = t10;
  } else {
    t10 = $[16];
  }
  let t11;
  if ($[17] !== armed || $[18] !== t10 || $[19] !== t5 || $[20] !== t6 || $[21] !== t7 || $[22] !== t8 || $[23] !== tip || $[24] !== toggle) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: t5, "data-tip": tip, ...t6, "aria-label": "Chú thích", "aria-pressed": armed, "aria-disabled": t7, disabled: t8, onClick: toggle, children: [
      t9,
      t10
    ] });
    $[17] = armed;
    $[18] = t10;
    $[19] = t5;
    $[20] = t6;
    $[21] = t7;
    $[22] = t8;
    $[23] = tip;
    $[24] = toggle;
    $[25] = t11;
  } else {
    t11 = $[25];
  }
  return t11;
}
const TITLEBAR = 38;
const ADDRESS_ROWS = 79;
const RAIL = 52;
const MIN_SIDE = 1;
function dockedPageRect(view) {
  const width = Math.min(Math.max(420, view.width - 704), 640);
  const top = TITLEBAR + ADDRESS_ROWS;
  return clampInto({
    x: view.width - RAIL - width,
    y: top,
    width,
    height: view.height - top
  }, view);
}
function fitBox(slot, viewport, zoom) {
  if (!viewport) return {
    box: slot,
    scale: 1
  };
  const width = viewport.width * zoom;
  const height = viewport.height === void 0 ? slot.height / Math.min(1, slot.width / width) : viewport.height * zoom;
  const scale = Math.min(1, slot.width / width, slot.height / height);
  const x = slot.x + (slot.width - width * scale) / 2;
  return {
    box: {
      x,
      y: slot.y,
      width,
      height
    },
    scale
  };
}
function placePages(pages, slot, last, view) {
  const places = /* @__PURE__ */ new Map();
  for (const {
    id,
    viewport,
    zoom
  } of pages) {
    const shown = slot !== null && slot.pageId === id;
    const rect = shown ? slot.rect : clampInto(last.get(id) ?? dockedPageRect(view), view);
    places.set(id, {
      slot: rect,
      ...fitBox(rect, viewport, zoom),
      shown
    });
  }
  return places;
}
function groundRect(places) {
  for (const {
    slot,
    box,
    scale,
    shown
  } of places.values()) {
    if (!shown) continue;
    const bare = box.width * scale < slot.width - 0.5 || box.height * scale < slot.height - 0.5;
    return bare ? slot : null;
  }
  return null;
}
function slotPoint(p, slot, page) {
  const z = page.zoom;
  if (!slot) return {
    x: p.x * z,
    y: p.y * z
  };
  const {
    box,
    scale
  } = fitBox({
    x: 0,
    y: 0,
    ...slot
  }, page.viewport, z);
  return {
    x: p.x * z * scale + box.x,
    y: p.y * z * scale + box.y
  };
}
function pagePoint(p, slot, page) {
  const z = page.zoom;
  const {
    box,
    scale
  } = fitBox({
    x: 0,
    y: 0,
    ...slot
  }, page.viewport, z);
  const x = (p.x - box.x) / scale / z;
  const y = (p.y - box.y) / scale / z;
  const inside = x >= 0 && y >= 0 && x <= box.width / z && y <= box.height / z;
  return inside ? {
    x,
    y
  } : null;
}
function pageScale(slot, page) {
  return fitBox({
    x: 0,
    y: 0,
    ...slot
  }, page.viewport, page.zoom).scale * page.zoom;
}
function clampInto(r, view) {
  const width = Math.max(MIN_SIDE, Math.min(r.width, view.width));
  const height = Math.max(MIN_SIDE, Math.min(r.height, view.height));
  return {
    x: Math.max(0, Math.min(r.x, view.width - width)),
    y: Math.max(0, Math.min(r.y, view.height - height)),
    width,
    height
  };
}
const PRESETS$1 = Object.keys(BROWSER_VIEWPORTS);
function SizeChip(t0) {
  const $ = compilerRuntimeExports.c(29);
  const {
    page,
    viewport,
    slot
  } = t0;
  const setViewport = useStore(_temp$g);
  let t1;
  if ($[0] !== page) {
    t1 = (s_0) => heldTip(s_0, page);
    $[0] = page;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const held = useStore(t1);
  let t2;
  if ($[2] !== page || $[3] !== slot || $[4] !== viewport) {
    t2 = slot ? Math.round(fitBox({
      x: 0,
      y: 0,
      ...slot
    }, viewport, page.zoom).scale * 100) : 100;
    $[2] = page;
    $[3] = slot;
    $[4] = viewport;
    $[5] = t2;
  } else {
    t2 = $[5];
  }
  const pct = t2;
  let t3;
  if ($[6] !== viewport) {
    t3 = sizeLabel(viewport);
    $[6] = viewport;
    $[7] = t3;
  } else {
    t3 = $[7];
  }
  const label = t3;
  const ref = reactExports.useRef(null);
  let t4;
  if ($[8] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t4 = () => {
      const chip = ref.current;
      const size = chip.firstElementChild;
      const fit = () => {
        chip.classList.remove("tight");
        chip.classList.toggle("tight", size.scrollWidth > size.clientWidth);
      };
      fit();
      const observer = new ResizeObserver(fit);
      observer.observe(chip.parentElement);
      return () => observer.disconnect();
    };
    $[8] = t4;
  } else {
    t4 = $[8];
  }
  let t5;
  if ($[9] !== label || $[10] !== pct) {
    t5 = [label, pct];
    $[9] = label;
    $[10] = pct;
    $[11] = t5;
  } else {
    t5 = $[11];
  }
  reactExports.useLayoutEffect(t4, t5);
  let t6;
  if ($[12] !== label) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "wh", children: label });
    $[12] = label;
    $[13] = t6;
  } else {
    t6 = $[13];
  }
  let t7;
  if ($[14] !== pct) {
    t7 = pct < 100 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "pct", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(FactDot, {}),
      pct,
      "%"
    ] });
    $[14] = pct;
    $[15] = t7;
  } else {
    t7 = $[15];
  }
  const t8 = held ?? "Đặt lại kích thước";
  const t9 = held ? true : void 0;
  let t10;
  if ($[16] !== held || $[17] !== page || $[18] !== setViewport) {
    t10 = (e) => {
      e.stopPropagation();
      if (!held) {
        setViewport(page.id, null);
      }
    };
    $[16] = held;
    $[17] = page;
    $[18] = setViewport;
    $[19] = t10;
  } else {
    t10 = $[19];
  }
  let t11;
  if ($[20] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M18 6 6 18M6 6l12 12" }) });
    $[20] = t11;
  } else {
    t11 = $[20];
  }
  let t12;
  if ($[21] !== t10 || $[22] !== t8 || $[23] !== t9) {
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { "data-tip": t8, "aria-label": "Quay lại chiều rộng bảng", "aria-disabled": t9, onClick: t10, children: t11 });
    $[21] = t10;
    $[22] = t8;
    $[23] = t9;
    $[24] = t12;
  } else {
    t12 = $[24];
  }
  let t13;
  if ($[25] !== t12 || $[26] !== t6 || $[27] !== t7) {
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "bw-chip", ref, children: [
      t6,
      t7,
      t12
    ] });
    $[25] = t12;
    $[26] = t6;
    $[27] = t7;
    $[28] = t13;
  } else {
    t13 = $[28];
  }
  return t13;
}
function _temp$g(s) {
  return s.setBrowserViewport;
}
function presetOf(v) {
  const same = (preset) => BROWSER_VIEWPORTS[preset].width === v.width && BROWSER_VIEWPORTS[preset].height === v.height;
  return v.preset ?? PRESETS$1.find(same);
}
function sizeLabel(v) {
  return v.height === void 0 ? `Rộng ${v.width}` : `${v.width} × ${v.height}`;
}
function Flyout(props) {
  const $ = compilerRuntimeExports.c(23);
  const {
    label,
    right,
    list,
    held,
    children
  } = props;
  const [open, setOpen] = reactExports.useState(false);
  const off = !!held;
  const t0 = `mi sub${open ? " open" : ""}`;
  const t1 = off || void 0;
  const t2 = held ?? void 0;
  let t3;
  if ($[0] !== off) {
    t3 = () => !off && setOpen(true);
    $[0] = off;
    $[1] = t3;
  } else {
    t3 = $[1];
  }
  let t4;
  if ($[2] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t4 = () => setOpen(false);
    $[2] = t4;
  } else {
    t4 = $[2];
  }
  let t5;
  if ($[3] !== off) {
    t5 = () => !off && setOpen(true);
    $[3] = off;
    $[4] = t5;
  } else {
    t5 = $[4];
  }
  let t6;
  if ($[5] !== right) {
    t6 = right && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "r", children: right });
    $[5] = right;
    $[6] = t6;
  } else {
    t6 = $[6];
  }
  let t7;
  if ($[7] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "r chev", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SubGlyph, {}) });
    $[7] = t7;
  } else {
    t7 = $[7];
  }
  let t8;
  if ($[8] !== children || $[9] !== label || $[10] !== list || $[11] !== open) {
    t8 = open && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `fly${list ? " list" : ""}`, role: "menu", "aria-label": label, children });
    $[8] = children;
    $[9] = label;
    $[10] = list;
    $[11] = open;
    $[12] = t8;
  } else {
    t8 = $[12];
  }
  let t9;
  if ($[13] !== label || $[14] !== open || $[15] !== t0 || $[16] !== t1 || $[17] !== t2 || $[18] !== t3 || $[19] !== t5 || $[20] !== t6 || $[21] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t0, role: "menuitem", "aria-haspopup": "menu", "aria-expanded": open, "aria-disabled": t1, "data-tip": t2, onMouseEnter: t3, onMouseLeave: t4, onClick: t5, children: [
      label,
      t6,
      t7,
      t8
    ] });
    $[13] = label;
    $[14] = open;
    $[15] = t0;
    $[16] = t1;
    $[17] = t2;
    $[18] = t3;
    $[19] = t5;
    $[20] = t6;
    $[21] = t8;
    $[22] = t9;
  } else {
    t9 = $[22];
  }
  return t9;
}
function MenuItem(props) {
  const $ = compilerRuntimeExports.c(8);
  const {
    label,
    keys,
    held,
    off,
    onClick
  } = props;
  const disabled = !!held || off === true;
  const t0 = disabled || void 0;
  const t1 = held ?? void 0;
  const t2 = disabled ? void 0 : onClick;
  let t3;
  if ($[0] !== keys) {
    t3 = keys && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "r", children: keys });
    $[0] = keys;
    $[1] = t3;
  } else {
    t3 = $[1];
  }
  let t4;
  if ($[2] !== label || $[3] !== t0 || $[4] !== t1 || $[5] !== t2 || $[6] !== t3) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "mi", role: "menuitem", "aria-disabled": t0, "data-tip": t1, onClick: t2, children: [
      label,
      t3
    ] });
    $[2] = label;
    $[3] = t0;
    $[4] = t1;
    $[5] = t2;
    $[6] = t3;
    $[7] = t4;
  } else {
    t4 = $[7];
  }
  return t4;
}
const PRESETS = [{
  preset: "mobile",
  name: "Phone"
}, {
  preset: "tablet",
  name: "Tablet"
}, {
  preset: "desktop",
  name: "Laptop"
}];
function DeviceSizeFly(props) {
  const $ = compilerRuntimeExports.c(27);
  const {
    page,
    held,
    close
  } = props;
  const setViewport = useStore(_temp$f);
  const {
    viewport
  } = page;
  let t0;
  if ($[0] !== viewport) {
    t0 = viewport && presetOf(viewport);
    $[0] = viewport;
    $[1] = t0;
  } else {
    t0 = $[1];
  }
  const current2 = t0;
  let t1;
  if ($[2] !== close || $[3] !== page.id || $[4] !== setViewport) {
    t1 = (preset) => () => {
      close();
      setViewport(page.id, preset);
    };
    $[2] = close;
    $[3] = page.id;
    $[4] = setViewport;
    $[5] = t1;
  } else {
    t1 = $[5];
  }
  const pick = t1;
  let t2;
  if ($[6] !== current2 || $[7] !== viewport) {
    t2 = !viewport ? "Vừa khung" : PRESETS.find((p) => p.preset === current2)?.name ?? "Tùy chỉnh";
    $[6] = current2;
    $[7] = viewport;
    $[8] = t2;
  } else {
    t2 = $[8];
  }
  const name = t2;
  const t3 = !viewport;
  let t4;
  if ($[9] !== pick) {
    t4 = pick(null);
    $[9] = pick;
    $[10] = t4;
  } else {
    t4 = $[10];
  }
  let t5;
  if ($[11] !== t3 || $[12] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx(SizeItem, { label: "Vừa khung bảng", checked: t3, onClick: t4 });
    $[11] = t3;
    $[12] = t4;
    $[13] = t5;
  } else {
    t5 = $[13];
  }
  let t6;
  if ($[14] !== current2 || $[15] !== pick) {
    t6 = PRESETS.map((t72) => {
      const {
        preset: preset_0,
        name: label
      } = t72;
      return /* @__PURE__ */ jsxRuntimeExports.jsx(SizeItem, { label, size: sizeLabel(BROWSER_VIEWPORTS[preset_0]), checked: current2 === preset_0, onClick: pick(preset_0) }, preset_0);
    });
    $[14] = current2;
    $[15] = pick;
    $[16] = t6;
  } else {
    t6 = $[16];
  }
  let t7;
  if ($[17] !== close || $[18] !== current2 || $[19] !== viewport) {
    t7 = viewport && !current2 && /* @__PURE__ */ jsxRuntimeExports.jsx(SizeItem, { label: "Tùy chỉnh", size: sizeLabel(viewport), checked: true, onClick: close });
    $[17] = close;
    $[18] = current2;
    $[19] = viewport;
    $[20] = t7;
  } else {
    t7 = $[20];
  }
  let t8;
  if ($[21] !== held || $[22] !== name || $[23] !== t5 || $[24] !== t6 || $[25] !== t7) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsxs(Flyout, { label: "Kích thước thiết bị", right: name, held, children: [
      t5,
      t6,
      t7
    ] });
    $[21] = held;
    $[22] = name;
    $[23] = t5;
    $[24] = t6;
    $[25] = t7;
    $[26] = t8;
  } else {
    t8 = $[26];
  }
  return t8;
}
function _temp$f(s) {
  return s.setBrowserViewport;
}
function SizeItem(props) {
  const $ = compilerRuntimeExports.c(9);
  const {
    label,
    size,
    checked,
    onClick
  } = props;
  const t0 = `mi${checked ? " cur" : ""}`;
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ck", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CheckGlyph, {}) });
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  let t2;
  if ($[1] !== size) {
    t2 = size && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "r", children: size });
    $[1] = size;
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  let t3;
  if ($[3] !== checked || $[4] !== label || $[5] !== onClick || $[6] !== t0 || $[7] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: t0, role: "menuitemradio", "aria-checked": checked, onClick, children: [
      t1,
      label,
      t2
    ] });
    $[3] = checked;
    $[4] = label;
    $[5] = onClick;
    $[6] = t0;
    $[7] = t2;
    $[8] = t3;
  } else {
    t3 = $[8];
  }
  return t3;
}
const DAY_MS = 864e5;
function dayStart(at) {
  const d = new Date(at);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}
function daysAgo(at, now) {
  return Math.round((dayStart(now) - dayStart(at)) / DAY_MS);
}
function timeLabel(at) {
  return new Date(at).toLocaleTimeString(void 0, {
    hour: "numeric",
    minute: "2-digit"
  });
}
function dateLabel(at) {
  return new Date(at).toLocaleDateString(void 0, {
    weekday: "short",
    month: "short",
    day: "numeric"
  });
}
function dayLabel(at, now) {
  const days = daysAgo(at, now);
  return days === 0 ? "Hôm nay" : days === 1 ? "Hôm qua" : dateLabel(at);
}
function whenLabel(at, now) {
  if (now - at < 6e4) return "Vừa xong";
  const days = daysAgo(at, now);
  return days === 0 ? timeLabel(at) : days === 1 ? "Hôm qua" : dateLabel(at);
}
const NONE = [];
const showLabel = () => window.api.platform === "win32" ? "Hiển thị trong thư mục" : "Hiện trong Finder";
function DownloadsFly(t0) {
  const $ = compilerRuntimeExports.c(6);
  const {
    sessionId
  } = t0;
  let t1;
  if ($[0] !== sessionId) {
    t1 = (s) => s.browserDownloads[sessionId] ?? NONE;
    $[0] = sessionId;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const downloads = useStore(t1);
  let t2;
  if ($[2] !== downloads) {
    t2 = downloads.length > 0 ? downloads.map(_temp$e) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "none", children: "Chưa có" });
    $[2] = downloads;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  let t3;
  if ($[4] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx(Flyout, { label: "Tải xuống", list: true, children: t2 });
    $[4] = t2;
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  return t3;
}
function _temp$e(d) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(DownloadRow, { d }, d.id);
}
function downloadMeta(d, now) {
  const size = d.state === "failed" ? "Thất bại" : formatBytes(d.total || d.received);
  return [size, d.site, whenLabel(d.at, now)].filter(Boolean).join(" · ");
}
function progressPct(d) {
  return d.total > 0 ? Math.min(100, d.received / d.total * 100) : 0;
}
function DownloadRow(t0) {
  const $ = compilerRuntimeExports.c(22);
  const {
    d
  } = t0;
  const cancel = useStore(_temp2$a);
  const show = useStore(_temp3$7);
  const arriving = d.state === "progress";
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gi", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileGlyph, {}) });
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  let t2;
  if ($[1] !== d.name) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "a", children: d.name });
    $[1] = d.name;
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  let t3;
  if ($[3] !== arriving || $[4] !== d) {
    t3 = arriving ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bar", children: /* @__PURE__ */ jsxRuntimeExports.jsx("i", { style: {
      width: `${progressPct(d)}%`
    } }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "b", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Facts, { text: downloadMeta(d, Date.now()) }) });
    $[3] = arriving;
    $[4] = d;
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  let t4;
  if ($[6] !== t2 || $[7] !== t3) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "tx", children: [
      t2,
      t3
    ] });
    $[6] = t2;
    $[7] = t3;
    $[8] = t4;
  } else {
    t4 = $[8];
  }
  let t5;
  if ($[9] !== arriving || $[10] !== cancel || $[11] !== d.id) {
    t5 = arriving && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "act", "data-tip": "Hủy tải xuống", "aria-label": "Hủy tải xuống", onClick: () => cancel(d.id), children: /* @__PURE__ */ jsxRuntimeExports.jsx(CloseGlyph, {}) });
    $[9] = arriving;
    $[10] = cancel;
    $[11] = d.id;
    $[12] = t5;
  } else {
    t5 = $[12];
  }
  let t6;
  if ($[13] !== d.id || $[14] !== d.path || $[15] !== d.state || $[16] !== show) {
    t6 = d.state === "done" && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "act", "data-tip": `${showLabel()}
${d.path}`, "aria-label": showLabel(), onClick: () => show(d.id), children: /* @__PURE__ */ jsxRuntimeExports.jsx(FolderGlyph, {}) });
    $[13] = d.id;
    $[14] = d.path;
    $[15] = d.state;
    $[16] = show;
    $[17] = t6;
  } else {
    t6 = $[17];
  }
  let t7;
  if ($[18] !== t4 || $[19] !== t5 || $[20] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mi li", children: [
      t1,
      t4,
      t5,
      t6
    ] });
    $[18] = t4;
    $[19] = t5;
    $[20] = t6;
    $[21] = t7;
  } else {
    t7 = $[21];
  }
  return t7;
}
function _temp3$7(s_0) {
  return s_0.showBrowserDownload;
}
function _temp2$a(s) {
  return s.cancelBrowserDownload;
}
function HistoryFly(t0) {
  const $ = compilerRuntimeExports.c(3);
  const {
    pageId,
    close
  } = t0;
  let t1;
  if ($[0] !== close || $[1] !== pageId) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx(Flyout, { label: "Lịch sử", list: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(HistoryList, { pageId, close }) });
    $[0] = close;
    $[1] = pageId;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  return t1;
}
function HistoryList(t0) {
  const $ = compilerRuntimeExports.c(12);
  const {
    pageId,
    close
  } = t0;
  const load = useStore(_temp$d);
  const navigate = useStore(_temp2$9);
  const [rows, setRows] = reactExports.useState(null);
  let t1;
  let t2;
  if ($[0] !== load || $[1] !== pageId) {
    t1 = () => {
      let live = true;
      load(pageId).then((r) => live && setRows(r));
      return () => {
        live = false;
      };
    };
    t2 = [load, pageId];
    $[0] = load;
    $[1] = pageId;
    $[2] = t1;
    $[3] = t2;
  } else {
    t1 = $[2];
    t2 = $[3];
  }
  reactExports.useEffect(t1, t2);
  if (!rows) {
    return null;
  }
  if (rows.length === 0) {
    let t32;
    if ($[4] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t32 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "none", children: "Chưa có" });
      $[4] = t32;
    } else {
      t32 = $[4];
    }
    return t32;
  }
  let t3;
  if ($[5] !== close || $[6] !== navigate || $[7] !== pageId || $[8] !== rows) {
    const now = Date.now();
    t3 = rows.map((row, i) => {
      const day = dayLabel(row.at, now);
      const address = addressText(row.url);
      const title = row.title || address;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(reactExports.Fragment, { children: [
        (i === 0 || dayLabel(rows[i - 1].at, now) !== day) && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "k", children: day }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "mi li", role: "menuitem", "data-tip": `${title}
${address}`, onClick: () => {
          close();
          navigate(pageId, {
            url: row.url
          });
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gi", children: /* @__PURE__ */ jsxRuntimeExports.jsx(GlobeGlyph, {}) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "tx", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "a", children: title }),
            address !== title && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "b", children: address })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "b at", children: timeLabel(row.at) })
        ] })
      ] }, `${row.at}-${i}`);
    });
    $[5] = close;
    $[6] = navigate;
    $[7] = pageId;
    $[8] = rows;
    $[9] = t3;
  } else {
    t3 = $[9];
  }
  let t4;
  if ($[10] !== t3) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: t3 });
    $[10] = t3;
    $[11] = t4;
  } else {
    t4 = $[11];
  }
  return t4;
}
function _temp2$9(s_0) {
  return s_0.navigateBrowser;
}
function _temp$d(s) {
  return s.loadBrowserHistory;
}
function ProjectDataItems(t0) {
  const $ = compilerRuntimeExports.c(20);
  const {
    page,
    act
  } = t0;
  let t1;
  if ($[0] !== page) {
    t1 = (s) => s.sessions.find((x) => x.id === page.sessionId)?.projectId;
    $[0] = page;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const projectId = useStore(t1);
  const clearData = useStore(_temp$c);
  const [armed, setArmed] = reactExports.useState(false);
  if (!projectId) {
    return null;
  }
  let t2;
  if ($[2] !== act || $[3] !== armed || $[4] !== clearData || $[5] !== projectId) {
    t2 = armed ? act(() => clearData(projectId)) : () => setArmed(true);
    $[2] = act;
    $[3] = armed;
    $[4] = clearData;
    $[5] = projectId;
    $[6] = t2;
  } else {
    t2 = $[6];
  }
  const t3 = armed ? "Nhấp lại lần nữa để xóa" : "Xóa dữ liệu duyệt web…";
  let t4;
  if ($[7] !== t2 || $[8] !== t3) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "mi", role: "menuitem", onClick: t2, children: t3 });
    $[7] = t2;
    $[8] = t3;
    $[9] = t4;
  } else {
    t4 = $[9];
  }
  let t5;
  if ($[10] !== projectId) {
    t5 = () => browserHost().projectSettings(projectId);
    $[10] = projectId;
    $[11] = t5;
  } else {
    t5 = $[11];
  }
  let t6;
  if ($[12] !== act || $[13] !== t5) {
    t6 = act(t5);
    $[12] = act;
    $[13] = t5;
    $[14] = t6;
  } else {
    t6 = $[14];
  }
  let t7;
  if ($[15] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "mi", role: "menuitem", onClick: t6, children: "Cài đặt trình duyệt" });
    $[15] = t6;
    $[16] = t7;
  } else {
    t7 = $[16];
  }
  let t8;
  if ($[17] !== t4 || $[18] !== t7) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t4,
      t7
    ] });
    $[17] = t4;
    $[18] = t7;
    $[19] = t8;
  } else {
    t8 = $[19];
  }
  return t8;
}
function _temp$c(s_0) {
  return s_0.clearBrowserData;
}
function ZoomStepper(t0) {
  const $ = compilerRuntimeExports.c(39);
  const {
    page
  } = t0;
  let t1;
  if ($[0] !== page) {
    t1 = (s) => heldTip(s, page, {
      forZoom: true
    });
    $[0] = page;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const held = useStore(t1);
  const zoom = useStore(_temp$b);
  let t2;
  if ($[2] !== held || $[3] !== page.id || $[4] !== zoom) {
    t2 = (to) => () => {
      if (!held) {
        zoom(page.id, to);
      }
    };
    $[2] = held;
    $[3] = page.id;
    $[4] = zoom;
    $[5] = t2;
  } else {
    t2 = $[5];
  }
  const step = t2;
  const off = held ? true : void 0;
  const t3 = held ?? "Thu nhỏ";
  let t4;
  if ($[6] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t4 = keyTip("zoomOut");
    $[6] = t4;
  } else {
    t4 = $[6];
  }
  let t5;
  if ($[7] !== step) {
    t5 = step("out");
    $[7] = step;
    $[8] = t5;
  } else {
    t5 = $[8];
  }
  let t6;
  if ($[9] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 10 10", strokeWidth: "1.5", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2 5h6" }) });
    $[9] = t6;
  } else {
    t6 = $[9];
  }
  let t7;
  if ($[10] !== off || $[11] !== t3 || $[12] !== t5) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { "aria-label": "Thu nhỏ", "data-tip": t3, ...t4, "aria-disabled": off, onClick: t5, children: t6 });
    $[10] = off;
    $[11] = t3;
    $[12] = t5;
    $[13] = t7;
  } else {
    t7 = $[13];
  }
  const t8 = held ?? "Đặt lại thu phóng";
  let t9;
  if ($[14] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t9 = keyTip("zoomReset");
    $[14] = t9;
  } else {
    t9 = $[14];
  }
  let t10;
  if ($[15] !== step) {
    t10 = step("reset");
    $[15] = step;
    $[16] = t10;
  } else {
    t10 = $[16];
  }
  let t11;
  if ($[17] !== page.zoom) {
    t11 = Math.round(page.zoom * 100);
    $[17] = page.zoom;
    $[18] = t11;
  } else {
    t11 = $[18];
  }
  let t12;
  if ($[19] !== off || $[20] !== t10 || $[21] !== t11 || $[22] !== t8) {
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "rd", "data-tip": t8, ...t9, "aria-disabled": off, onClick: t10, children: [
      t11,
      "%"
    ] });
    $[19] = off;
    $[20] = t10;
    $[21] = t11;
    $[22] = t8;
    $[23] = t12;
  } else {
    t12 = $[23];
  }
  const t13 = held ?? "Phóng to";
  let t14;
  if ($[24] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t14 = keyTip("zoomIn");
    $[24] = t14;
  } else {
    t14 = $[24];
  }
  let t15;
  if ($[25] !== step) {
    t15 = step("in");
    $[25] = step;
    $[26] = t15;
  } else {
    t15 = $[26];
  }
  let t16;
  if ($[27] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t16 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 10 10", strokeWidth: "1.5", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2 5h6M5 2v6" }) });
    $[27] = t16;
  } else {
    t16 = $[27];
  }
  let t17;
  if ($[28] !== off || $[29] !== t13 || $[30] !== t15) {
    t17 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { "aria-label": "Phóng to", "data-tip": t13, ...t14, "aria-disabled": off, onClick: t15, children: t16 });
    $[28] = off;
    $[29] = t13;
    $[30] = t15;
    $[31] = t17;
  } else {
    t17 = $[31];
  }
  let t18;
  if ($[32] !== t12 || $[33] !== t17 || $[34] !== t7) {
    t18 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "stp", children: [
      t7,
      t12,
      t17
    ] });
    $[32] = t12;
    $[33] = t17;
    $[34] = t7;
    $[35] = t18;
  } else {
    t18 = $[35];
  }
  let t19;
  if ($[36] !== off || $[37] !== t18) {
    t19 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mi mz", role: "group", "aria-label": "Thu phóng", "aria-disabled": off, children: [
      "Thu phóng",
      t18
    ] });
    $[36] = off;
    $[37] = t18;
    $[38] = t19;
  } else {
    t19 = $[38];
  }
  return t19;
}
function _temp$b(s_0) {
  return s_0.zoomBrowser;
}
function PageMenu(t0) {
  const $ = compilerRuntimeExports.c(14);
  const {
    page
  } = t0;
  const [open, setOpen] = reactExports.useState(false);
  const ref = reactExports.useRef(null);
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = () => setOpen(false);
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  useDismiss(open, ref, t1);
  const t2 = `bw-more${open ? " open" : ""}`;
  let t3;
  if ($[1] !== open) {
    t3 = () => setOpen(!open);
    $[1] = open;
    $[2] = t3;
  } else {
    t3 = $[2];
  }
  let t4;
  if ($[3] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 24 24", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "5", cy: "12", r: ".6" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "12", r: ".6" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "19", cy: "12", r: ".6" })
    ] });
    $[3] = t4;
  } else {
    t4 = $[3];
  }
  let t5;
  if ($[4] !== open || $[5] !== t3) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "ico-btn", "data-tip": "Nhiều hơn", "aria-label": "Nhiều hơn", "aria-haspopup": "menu", "aria-expanded": open, onClick: t3, children: t4 });
    $[4] = open;
    $[5] = t3;
    $[6] = t5;
  } else {
    t5 = $[6];
  }
  let t6;
  if ($[7] !== open || $[8] !== page) {
    t6 = open && /* @__PURE__ */ jsxRuntimeExports.jsx(MenuBody, { page, close: () => setOpen(false) });
    $[7] = open;
    $[8] = page;
    $[9] = t6;
  } else {
    t6 = $[9];
  }
  let t7;
  if ($[10] !== t2 || $[11] !== t5 || $[12] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t2, ref, children: [
      t5,
      t6
    ] });
    $[10] = t2;
    $[11] = t5;
    $[12] = t6;
    $[13] = t7;
  } else {
    t7 = $[13];
  }
  return t7;
}
function MenuBody(t0) {
  const $ = compilerRuntimeExports.c(92);
  const {
    page,
    close
  } = t0;
  let t1;
  if ($[0] !== page) {
    t1 = (s) => heldTip(s, page);
    $[0] = page;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const held = useStore(t1);
  const openFind = useStore(_temp$a);
  const print = useStore(_temp2$8);
  let act;
  let blank;
  let openPath;
  let t2;
  let t3;
  let t4;
  let t5;
  let t6;
  let t7;
  let t8;
  let url;
  if ($[2] !== close || $[3] !== held || $[4] !== openFind || $[5] !== page || $[6] !== print) {
    const {
      shotToMessage,
      openPath: t92
    } = browserHost();
    openPath = t92;
    let t102;
    if ($[18] !== close) {
      t102 = (fn) => () => {
        close();
        fn();
      };
      $[18] = close;
      $[19] = t102;
    } else {
      t102 = $[19];
    }
    act = t102;
    ({
      url
    } = page);
    blank = !url;
    t2 = "bw-menu";
    t3 = "menu";
    let t112;
    if ($[20] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t112 = chordLabel("find");
      $[20] = t112;
    } else {
      t112 = $[20];
    }
    let t122;
    if ($[21] !== openFind || $[22] !== page.id) {
      t122 = () => openFind(page.id);
      $[21] = openFind;
      $[22] = page.id;
      $[23] = t122;
    } else {
      t122 = $[23];
    }
    let t132;
    if ($[24] !== act || $[25] !== t122) {
      t132 = act(t122);
      $[24] = act;
      $[25] = t122;
      $[26] = t132;
    } else {
      t132 = $[26];
    }
    if ($[27] !== blank || $[28] !== held || $[29] !== t132) {
      t4 = /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItem, { label: "Tìm trong trang", keys: t112, held, off: blank, onClick: t132 });
      $[27] = blank;
      $[28] = held;
      $[29] = t132;
      $[30] = t4;
    } else {
      t4 = $[30];
    }
    if ($[31] !== page) {
      t5 = /* @__PURE__ */ jsxRuntimeExports.jsx(ZoomStepper, { page });
      $[31] = page;
      $[32] = t5;
    } else {
      t5 = $[32];
    }
    let t142;
    if ($[33] !== page.id || $[34] !== print) {
      t142 = () => print(page.id);
      $[33] = page.id;
      $[34] = print;
      $[35] = t142;
    } else {
      t142 = $[35];
    }
    let t152;
    if ($[36] !== act || $[37] !== t142) {
      t152 = act(t142);
      $[36] = act;
      $[37] = t142;
      $[38] = t152;
    } else {
      t152 = $[38];
    }
    if ($[39] !== blank || $[40] !== t152) {
      t6 = /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItem, { label: "In…", off: blank, onClick: t152 });
      $[39] = blank;
      $[40] = t152;
      $[41] = t6;
    } else {
      t6 = $[41];
    }
    if ($[42] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t7 = /* @__PURE__ */ jsxRuntimeExports.jsx("hr", {});
      $[42] = t7;
    } else {
      t7 = $[42];
    }
    t8 = shotToMessage && /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItem, { label: "Chụp ảnh màn hình vào tin nhắn", off: blank, onClick: act(() => shotToMessage(page.id)) });
    $[2] = close;
    $[3] = held;
    $[4] = openFind;
    $[5] = page;
    $[6] = print;
    $[7] = act;
    $[8] = blank;
    $[9] = openPath;
    $[10] = t2;
    $[11] = t3;
    $[12] = t4;
    $[13] = t5;
    $[14] = t6;
    $[15] = t7;
    $[16] = t8;
    $[17] = url;
  } else {
    act = $[7];
    blank = $[8];
    openPath = $[9];
    t2 = $[10];
    t3 = $[11];
    t4 = $[12];
    t5 = $[13];
    t6 = $[14];
    t7 = $[15];
    t8 = $[16];
    url = $[17];
  }
  let t9;
  if ($[43] !== close || $[44] !== held || $[45] !== page) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsx(DeviceSizeFly, { page, held, close });
    $[43] = close;
    $[44] = held;
    $[45] = page;
    $[46] = t9;
  } else {
    t9 = $[46];
  }
  let t10;
  if ($[47] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsx("hr", {});
    $[47] = t10;
  } else {
    t10 = $[47];
  }
  let t11;
  if ($[48] !== page.sessionId) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsx(DownloadsFly, { sessionId: page.sessionId });
    $[48] = page.sessionId;
    $[49] = t11;
  } else {
    t11 = $[49];
  }
  let t12;
  if ($[50] !== close || $[51] !== page.id) {
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsx(HistoryFly, { pageId: page.id, close });
    $[50] = close;
    $[51] = page.id;
    $[52] = t12;
  } else {
    t12 = $[52];
  }
  let t13;
  if ($[53] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsx("hr", {});
    $[53] = t13;
  } else {
    t13 = $[53];
  }
  let t14;
  if ($[54] !== blank || $[55] !== openPath || $[56] !== url) {
    t14 = blank || !openPath && !!fileUrlPath(url);
    $[54] = blank;
    $[55] = openPath;
    $[56] = url;
    $[57] = t14;
  } else {
    t14 = $[57];
  }
  let t15;
  if ($[58] !== url) {
    t15 = () => openOutside(url);
    $[58] = url;
    $[59] = t15;
  } else {
    t15 = $[59];
  }
  let t16;
  if ($[60] !== act || $[61] !== t15) {
    t16 = act(t15);
    $[60] = act;
    $[61] = t15;
    $[62] = t16;
  } else {
    t16 = $[62];
  }
  let t17;
  if ($[63] !== t14 || $[64] !== t16) {
    t17 = /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItem, { label: "Mở trong trình duyệt của bạn", keys: "↗", off: t14, onClick: t16 });
    $[63] = t14;
    $[64] = t16;
    $[65] = t17;
  } else {
    t17 = $[65];
  }
  let t18;
  if ($[66] !== url) {
    t18 = () => void copyText(url);
    $[66] = url;
    $[67] = t18;
  } else {
    t18 = $[67];
  }
  let t19;
  if ($[68] !== act || $[69] !== t18) {
    t19 = act(t18);
    $[68] = act;
    $[69] = t18;
    $[70] = t19;
  } else {
    t19 = $[70];
  }
  let t20;
  if ($[71] !== blank || $[72] !== t19) {
    t20 = /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItem, { label: "Sao chép địa chỉ", off: blank, onClick: t19 });
    $[71] = blank;
    $[72] = t19;
    $[73] = t20;
  } else {
    t20 = $[73];
  }
  let t21;
  if ($[74] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t21 = /* @__PURE__ */ jsxRuntimeExports.jsx("hr", {});
    $[74] = t21;
  } else {
    t21 = $[74];
  }
  let t22;
  if ($[75] !== act || $[76] !== page) {
    t22 = /* @__PURE__ */ jsxRuntimeExports.jsx(ProjectDataItems, { page, act });
    $[75] = act;
    $[76] = page;
    $[77] = t22;
  } else {
    t22 = $[77];
  }
  let t23;
  if ($[78] !== t11 || $[79] !== t12 || $[80] !== t17 || $[81] !== t2 || $[82] !== t20 || $[83] !== t22 || $[84] !== t3 || $[85] !== t4 || $[86] !== t5 || $[87] !== t6 || $[88] !== t7 || $[89] !== t8 || $[90] !== t9) {
    t23 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t2, role: t3, children: [
      t4,
      t5,
      t6,
      t7,
      t8,
      t9,
      t10,
      t11,
      t12,
      t13,
      t17,
      t20,
      t21,
      t22
    ] });
    $[78] = t11;
    $[79] = t12;
    $[80] = t17;
    $[81] = t2;
    $[82] = t20;
    $[83] = t22;
    $[84] = t3;
    $[85] = t4;
    $[86] = t5;
    $[87] = t6;
    $[88] = t7;
    $[89] = t8;
    $[90] = t9;
    $[91] = t23;
  } else {
    t23 = $[91];
  }
  return t23;
}
function _temp2$8(s_1) {
  return s_1.printBrowserPage;
}
function _temp$a(s_0) {
  return s_0.openBrowserFind;
}
let focusedSeq = 0;
function AddressRow(t0) {
  const $ = compilerRuntimeExports.c(45);
  const {
    page,
    slot
  } = t0;
  const navigate = useStore(_temp$9);
  const seq = useStore(_temp2$7);
  const [editing, setEditing] = reactExports.useState(null);
  let t1;
  let t2;
  if ($[0] !== page.url || $[1] !== seq) {
    t1 = () => {
      if (seq <= focusedSeq) {
        return;
      }
      focusedSeq = seq;
      setEditing(page.url);
    };
    t2 = [seq, page.url];
    $[0] = page.url;
    $[1] = seq;
    $[2] = t1;
    $[3] = t2;
  } else {
    t1 = $[2];
    t2 = $[3];
  }
  reactExports.useEffect(t1, t2);
  let t3;
  if ($[4] !== page || $[5] !== slot) {
    t3 = page.viewport && /* @__PURE__ */ jsxRuntimeExports.jsx(SizeChip, { page, viewport: page.viewport, slot });
    $[4] = page;
    $[5] = slot;
    $[6] = t3;
  } else {
    t3 = $[6];
  }
  const chip = t3;
  let t4;
  if ($[7] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t4 = keyTip("browserBack");
    $[7] = t4;
  } else {
    t4 = $[7];
  }
  const t5 = !page.canGoBack;
  let t6;
  if ($[8] !== navigate || $[9] !== page.id) {
    t6 = () => navigate(page.id, "back");
    $[8] = navigate;
    $[9] = page.id;
    $[10] = t6;
  } else {
    t6 = $[10];
  }
  let t7;
  if ($[11] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m15 18-6-6 6-6" }) });
    $[11] = t7;
  } else {
    t7 = $[11];
  }
  let t8;
  if ($[12] !== t5 || $[13] !== t6) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "ico-btn", "data-tip": "Quay lại", ...t4, "aria-label": "Quay lại", disabled: t5, onClick: t6, children: t7 });
    $[12] = t5;
    $[13] = t6;
    $[14] = t8;
  } else {
    t8 = $[14];
  }
  let t9;
  if ($[15] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t9 = keyTip("browserForward");
    $[15] = t9;
  } else {
    t9 = $[15];
  }
  const t10 = !page.canGoForward;
  let t11;
  if ($[16] !== navigate || $[17] !== page.id) {
    t11 = () => navigate(page.id, "forward");
    $[16] = navigate;
    $[17] = page.id;
    $[18] = t11;
  } else {
    t11 = $[18];
  }
  let t12;
  if ($[19] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m9 18 6-6-6-6" }) });
    $[19] = t12;
  } else {
    t12 = $[19];
  }
  let t13;
  if ($[20] !== t10 || $[21] !== t11) {
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "ico-btn", "data-tip": "Đi tới", ...t9, "aria-label": "Đi tới", disabled: t10, onClick: t11, children: t12 });
    $[20] = t10;
    $[21] = t11;
    $[22] = t13;
  } else {
    t13 = $[22];
  }
  let t14;
  if ($[23] !== navigate || $[24] !== page.id || $[25] !== page.loading) {
    t14 = page.loading ? /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "ico-btn", "data-tip": "Dừng tải", "aria-label": "Dừng tải", onClick: () => navigate(page.id, "stop"), children: /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M18 6 6 18M6 6l12 12" }) }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "ico-btn", "data-tip": "Tải lại", ...keyTip("browserReload"), "aria-label": "Tải lại", onClick: () => navigate(page.id, "reload"), children: /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 24 24", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M21 3v5h-5" })
    ] }) });
    $[23] = navigate;
    $[24] = page.id;
    $[25] = page.loading;
    $[26] = t14;
  } else {
    t14 = $[26];
  }
  let t15;
  if ($[27] !== chip || $[28] !== editing || $[29] !== navigate || $[30] !== page) {
    t15 = editing === null ? /* @__PURE__ */ jsxRuntimeExports.jsx(Address, { url: page.url, chip, zoom: /* @__PURE__ */ jsxRuntimeExports.jsx(ZoomChip, { page }), onEdit: () => setEditing(page.url) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(AddressEdit, { page, initial: editing, onDone: (to) => {
      setEditing(null);
      if (to) {
        navigate(page.id, {
          url: to
        });
      }
    } });
    $[27] = chip;
    $[28] = editing;
    $[29] = navigate;
    $[30] = page;
    $[31] = t15;
  } else {
    t15 = $[31];
  }
  let t16;
  let t17;
  if ($[32] !== page) {
    t16 = /* @__PURE__ */ jsxRuntimeExports.jsx(AnnotateButton, { page });
    t17 = /* @__PURE__ */ jsxRuntimeExports.jsx(PageMenu, { page });
    $[32] = page;
    $[33] = t16;
    $[34] = t17;
  } else {
    t16 = $[33];
    t17 = $[34];
  }
  let t18;
  if ($[35] !== page.loading) {
    t18 = page.loading && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bw-loading", "aria-hidden": "true" });
    $[35] = page.loading;
    $[36] = t18;
  } else {
    t18 = $[36];
  }
  let t19;
  if ($[37] !== t13 || $[38] !== t14 || $[39] !== t15 || $[40] !== t16 || $[41] !== t17 || $[42] !== t18 || $[43] !== t8) {
    t19 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bw-addr", children: [
      t8,
      t13,
      t14,
      t15,
      t16,
      t17,
      t18
    ] });
    $[37] = t13;
    $[38] = t14;
    $[39] = t15;
    $[40] = t16;
    $[41] = t17;
    $[42] = t18;
    $[43] = t8;
    $[44] = t19;
  } else {
    t19 = $[44];
  }
  return t19;
}
function _temp2$7(s_0) {
  return s_0.browserAddressSeq;
}
function _temp$9(s) {
  return s.navigateBrowser;
}
function Address(props) {
  const $ = compilerRuntimeExports.c(19);
  const {
    url,
    chip,
    zoom,
    onEdit
  } = props;
  let t0;
  if ($[0] !== url) {
    t0 = addressParts(url);
    $[0] = url;
    $[1] = t0;
  } else {
    t0 = $[1];
  }
  const {
    host,
    path
  } = t0;
  const t1 = `bw-url${url ? "" : " empty"}`;
  let t2;
  if ($[2] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = keyTip("rail.browser");
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  let t3;
  if ($[3] !== onEdit) {
    t3 = (e) => e.target === e.currentTarget && onEdit();
    $[3] = onEdit;
    $[4] = t3;
  } else {
    t3 = $[4];
  }
  const t4 = url ? host : "Nhập địa chỉ";
  let t5;
  if ($[5] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h", children: t4 });
    $[5] = t4;
    $[6] = t5;
  } else {
    t5 = $[6];
  }
  let t6;
  if ($[7] !== path) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "p", children: path });
    $[7] = path;
    $[8] = t6;
  } else {
    t6 = $[8];
  }
  let t7;
  if ($[9] !== t5 || $[10] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "hp", children: [
      t5,
      t6
    ] });
    $[9] = t5;
    $[10] = t6;
    $[11] = t7;
  } else {
    t7 = $[11];
  }
  let t8;
  if ($[12] !== chip || $[13] !== onEdit || $[14] !== t1 || $[15] !== t3 || $[16] !== t7 || $[17] !== zoom) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t1, role: "textbox", tabIndex: 0, "data-tip": "Địa chỉ", ...t2, onClick: onEdit, onFocus: t3, children: [
      t7,
      chip,
      zoom
    ] });
    $[12] = chip;
    $[13] = onEdit;
    $[14] = t1;
    $[15] = t3;
    $[16] = t7;
    $[17] = zoom;
    $[18] = t8;
  } else {
    t8 = $[18];
  }
  return t8;
}
function ZoomChip(t0) {
  const $ = compilerRuntimeExports.c(15);
  const {
    page
  } = t0;
  const zoomBrowser = useStore(_temp3$6);
  let t1;
  if ($[0] !== page) {
    t1 = (s_0) => heldTip(s_0, page, {
      forZoom: true
    });
    $[0] = page;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const held = useStore(t1);
  let t2;
  if ($[2] !== page.zoom) {
    t2 = Math.round(page.zoom * 100);
    $[2] = page.zoom;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  const pct = t2;
  if (pct === 100) {
    return null;
  }
  const t3 = held ?? "Đặt lại thu phóng";
  let t4;
  if ($[4] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t4 = keyTip("zoomReset");
    $[4] = t4;
  } else {
    t4 = $[4];
  }
  const t5 = `Thu phóng ${pct}%, quay về 100%`;
  const t6 = held ? true : void 0;
  let t7;
  if ($[5] !== held || $[6] !== page.id || $[7] !== zoomBrowser) {
    t7 = (e) => {
      e.stopPropagation();
      if (!held) {
        zoomBrowser(page.id, "reset");
      }
    };
    $[5] = held;
    $[6] = page.id;
    $[7] = zoomBrowser;
    $[8] = t7;
  } else {
    t7 = $[8];
  }
  let t8;
  if ($[9] !== pct || $[10] !== t3 || $[11] !== t5 || $[12] !== t6 || $[13] !== t7) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "bw-chip zoom", "data-tip": t3, ...t4, "aria-label": t5, "aria-disabled": t6, onClick: t7, children: [
      pct,
      "%"
    ] });
    $[9] = pct;
    $[10] = t3;
    $[11] = t5;
    $[12] = t6;
    $[13] = t7;
    $[14] = t8;
  } else {
    t8 = $[14];
  }
  return t8;
}
function _temp3$6(s) {
  return s.zoomBrowser;
}
const GLIDE_BASE_MS = 200;
const GLIDE_MS_PER_PX = 0.6;
const GLIDE_MAX_MS = 600;
const PRESS_DIP_MS = 90;
function glideMs(from, to) {
  return Math.min(GLIDE_MAX_MS, GLIDE_BASE_MS + GLIDE_MS_PER_PX * Math.hypot(to.x - from.x, to.y - from.y));
}
function nextMove(from, to, reduced) {
  if (!from) return {
    ms: 0,
    ack: "frame"
  };
  if (reduced) return {
    ms: 0,
    ack: "now"
  };
  return {
    ms: glideMs(from, to),
    ack: "arrival"
  };
}
const HAND_AT_REST = {
  at: null,
  ms: 0,
  shown: false,
  down: false,
  ring: null
};
class HandPilot {
  constructor(render, ack) {
    this.render = render;
    this.ack = ack;
  }
  render;
  ack;
  at = null;
  pending = null;
  arrival;
  dip;
  frame = 0;
  rings = 0;
  point(cursor, held, reduced) {
    this.settle();
    if (!held) return this.ack(cursor.seq);
    const to = {
      x: cursor.x,
      y: cursor.y
    };
    const move = nextMove(this.at, to, reduced);
    this.at = to;
    this.pending = cursor.seq;
    this.render({
      at: to,
      ms: move.ms,
      shown: true
    });
    const arrive = () => this.arrive(cursor, to, reduced);
    if (move.ack === "now") arrive();
    else if (move.ack === "frame") this.frame = requestAnimationFrame(arrive);
    else this.arrival = setTimeout(arrive, move.ms);
  }
  release() {
    this.settle();
    this.at = null;
    this.render({
      shown: false
    });
  }
  dispose() {
    this.settle();
    clearTimeout(this.dip);
  }
  arrive(cursor, at, reduced) {
    this.pending = null;
    this.ack(cursor.seq);
    if (!cursor.press) return;
    this.render({
      down: true,
      ...reduced ? {} : {
        ring: {
          ...at,
          key: ++this.rings
        }
      }
    });
    clearTimeout(this.dip);
    this.dip = setTimeout(() => this.render({
      down: false
    }), PRESS_DIP_MS);
  }
  settle() {
    clearTimeout(this.arrival);
    cancelAnimationFrame(this.frame);
    if (this.pending !== null) this.ack(this.pending);
    this.pending = null;
  }
}
const FADE_MS = 160;
const DART = "M3.8 3.8 16.6 8.3 10.6 10.6 8.3 16.6z";
function arrived(seq) {
  window.api.browserCursorArrived(seq).catch(() => {
  });
}
function AgentCursorOverlay(t0) {
  const $ = compilerRuntimeExports.c(37);
  const {
    page,
    slot
  } = t0;
  let t1;
  if ($[0] !== page.id) {
    t1 = (s) => s.browserCursor[page.id];
    $[0] = page.id;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const cursor = useStore(t1);
  const held = page.control === "agent";
  const [view, setView] = reactExports.useState(HAND_AT_REST);
  let t2;
  if ($[2] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = () => new HandPilot((patch) => setView((v) => ({
      ...v,
      ...patch
    })), arrived);
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  const [pilot] = reactExports.useState(t2);
  let t3;
  let t4;
  if ($[3] !== pilot) {
    t3 = () => () => pilot.dispose();
    t4 = [pilot];
    $[3] = pilot;
    $[4] = t3;
    $[5] = t4;
  } else {
    t3 = $[4];
    t4 = $[5];
  }
  reactExports.useEffect(t3, t4);
  let t5;
  let t6;
  if ($[6] !== held || $[7] !== pilot) {
    t5 = () => {
      if (!held) {
        pilot.release();
      }
    };
    t6 = [held, pilot];
    $[6] = held;
    $[7] = pilot;
    $[8] = t5;
    $[9] = t6;
  } else {
    t5 = $[8];
    t6 = $[9];
  }
  reactExports.useEffect(t5, t6);
  const seq = cursor?.seq;
  let t7;
  if ($[10] !== cursor || $[11] !== held || $[12] !== pilot) {
    t7 = () => {
      if (cursor) {
        pilot.point(cursor, held, prefersReducedMotion());
      }
    };
    $[10] = cursor;
    $[11] = held;
    $[12] = pilot;
    $[13] = t7;
  } else {
    t7 = $[13];
  }
  let t8;
  if ($[14] !== pilot || $[15] !== seq) {
    t8 = [seq, pilot];
    $[14] = pilot;
    $[15] = seq;
    $[16] = t8;
  } else {
    t8 = $[16];
  }
  reactExports.useEffect(t7, t8);
  let t9;
  if ($[17] !== page || $[18] !== slot || $[19] !== view.at) {
    t9 = view.at && slotPoint(view.at, slot, page);
    $[17] = page;
    $[18] = slot;
    $[19] = view.at;
    $[20] = t9;
  } else {
    t9 = $[20];
  }
  const at = t9;
  let t10;
  if ($[21] !== page || $[22] !== slot || $[23] !== view.ring) {
    t10 = view.ring && {
      key: view.ring.key,
      ...slotPoint(view.ring, slot, page)
    };
    $[21] = page;
    $[22] = slot;
    $[23] = view.ring;
    $[24] = t10;
  } else {
    t10 = $[24];
  }
  const ring = t10;
  let t11;
  if ($[25] !== at || $[26] !== view.ms) {
    t11 = at ? {
      transform: `translate(${at.x}px, ${at.y}px)`,
      transitionDuration: `${view.ms}ms, ${FADE_MS}ms`
    } : void 0;
    $[25] = at;
    $[26] = view.ms;
    $[27] = t11;
  } else {
    t11 = $[27];
  }
  const place = t11;
  let t12;
  if ($[28] !== ring) {
    t12 = ring && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bw-ripple", style: {
      left: ring.x,
      top: ring.y
    }, onAnimationEnd: () => setView(_temp$8) }, ring.key);
    $[28] = ring;
    $[29] = t12;
  } else {
    t12 = $[29];
  }
  const t13 = `bw-hand${view.shown ? " shown" : ""}${view.down ? " down" : ""}`;
  let t14;
  if ($[30] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t14 = /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 20 20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { className: "key", d: DART }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { className: "ink", d: DART })
    ] });
    $[30] = t14;
  } else {
    t14 = $[30];
  }
  let t15;
  if ($[31] !== place || $[32] !== t13) {
    t15 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: t13, style: place, "aria-hidden": "true", children: t14 });
    $[31] = place;
    $[32] = t13;
    $[33] = t15;
  } else {
    t15 = $[33];
  }
  let t16;
  if ($[34] !== t12 || $[35] !== t15) {
    t16 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t12,
      t15
    ] });
    $[34] = t12;
    $[35] = t15;
    $[36] = t16;
  } else {
    t16 = $[36];
  }
  return t16;
}
function _temp$8(v_0) {
  return {
    ...v_0,
    ring: null
  };
}
function AnnotateHint(t0) {
  const $ = compilerRuntimeExports.c(4);
  const {
    spacing,
    identity
  } = t0;
  if (spacing) {
    let t12;
    if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t12 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "an-hint", children: [
        "Đang dùng trang · thả ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("kbd", { children: "Space" }),
        " để đánh dấu"
      ] });
      $[0] = t12;
    } else {
      t12 = $[0];
    }
    return t12;
  }
  const t1 = identity ? "Nhấp vào phần tử hoặc kéo chọn một vùng" : "Kéo qua phần bạn muốn chỉ định";
  let t2;
  if ($[1] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("kbd", { children: "Space" });
    $[1] = t2;
  } else {
    t2 = $[1];
  }
  let t3;
  if ($[2] !== t1) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "an-hint", children: [
      t1,
      " · ",
      t2,
      " đang dùng trang"
    ] });
    $[2] = t1;
    $[3] = t3;
  } else {
    t3 = $[3];
  }
  return t3;
}
const DRAG_PX = 4;
const AREA_PX = 8;
const POINT_PX = 24;
const CARD_W = 248;
const CARD_H = 98;
const GAP$1 = 8;
function viewOf(page, slot) {
  const {
    box
  } = fitBox({
    x: 0,
    y: 0,
    ...slot
  }, page.viewport, page.zoom);
  const key = page.viewport ? `${page.viewport.width}x${page.viewport.height ?? ""}` : "fit";
  return {
    cssW: box.width / page.zoom,
    cssH: box.height / page.zoom,
    zoom: page.zoom,
    key
  };
}
function docToSlot(box, scroll, slot, page) {
  const at = slotPoint({
    x: box.x - scroll.x,
    y: box.y - scroll.y
  }, slot, page);
  const end = slotPoint({
    x: box.x - scroll.x + box.width,
    y: box.y - scroll.y + box.height
  }, slot, page);
  return {
    x: at.x,
    y: at.y,
    width: end.x - at.x,
    height: end.y - at.y
  };
}
function toDoc(box, scroll) {
  return {
    ...box,
    x: box.x + scroll.x,
    y: box.y + scroll.y
  };
}
function spanBox(a, b) {
  return {
    x: Math.min(a.x, b.x),
    y: Math.min(a.y, b.y),
    width: Math.abs(a.x - b.x),
    height: Math.abs(a.y - b.y)
  };
}
const isArea = (box) => box.width >= AREA_PX && box.height >= AREA_PX;
function pointBox(p) {
  return {
    x: p.x - POINT_PX / 2,
    y: p.y - POINT_PX / 2,
    width: POINT_PX,
    height: POINT_PX
  };
}
function cardPlace(mark2, slot) {
  const below = mark2.y + mark2.height + GAP$1;
  const top = below + CARD_H < slot.height - GAP$1 ? below : Math.max(GAP$1, mark2.y - CARD_H - GAP$1);
  return {
    left: Math.max(GAP$1, Math.min(mark2.x, slot.width - CARD_W - GAP$1)),
    top
  };
}
const NO_MARKS = [];
const NO_SHOTS = [];
const AT_TOP$1 = {
  x: 0,
  y: 0
};
const sameFrame = (shot, now) => !!shot && shot.key === now.key && shot.zoom === now.zoom && Math.abs(shot.cssW - now.cssW) < 1;
function usePlacedMarks(page, slot) {
  const $ = compilerRuntimeExports.c(14);
  let t0;
  if ($[0] !== page.sessionId) {
    t0 = (s) => s.browserMarks[page.sessionId] ?? NO_MARKS;
    $[0] = page.sessionId;
    $[1] = t0;
  } else {
    t0 = $[1];
  }
  const marks = useStore(t0);
  let t1;
  if ($[2] !== page.sessionId) {
    t1 = (s_0) => s_0.browserShots[page.sessionId] ?? NO_SHOTS;
    $[2] = page.sessionId;
    $[3] = t1;
  } else {
    t1 = $[3];
  }
  const shots = useStore(t1);
  let t2;
  if ($[4] !== page.id) {
    t2 = (s_1) => s_1.browserScroll[page.id] ?? AT_TOP$1;
    $[4] = page.id;
    $[5] = t2;
  } else {
    t2 = $[5];
  }
  const scroll = useStore(t2);
  const at = useStore(_temp$7);
  if (!slot) {
    let t32;
    if ($[6] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t32 = [];
      $[6] = t32;
    } else {
      t32 = $[6];
    }
    return t32;
  }
  let t3;
  if ($[7] !== at || $[8] !== marks || $[9] !== page || $[10] !== scroll || $[11] !== shots || $[12] !== slot) {
    const now = viewOf(page, slot);
    const shown = (m) => m.pageId === page.id && m.url === page.url && sameFrame(shots.find((sh) => sh.id === m.shotId), now);
    t3 = marks.flatMap((mark2, i) => shown(mark2) ? [{
      mark: mark2,
      n: i + 1,
      rect: docToSlot(at[mark2.id] ?? mark2.box, scroll, slot, page)
    }] : []);
    $[7] = at;
    $[8] = marks;
    $[9] = page;
    $[10] = scroll;
    $[11] = shots;
    $[12] = slot;
    $[13] = t3;
  } else {
    t3 = $[13];
  }
  return t3;
}
function _temp$7(s_2) {
  return s_2.browserMarkAt;
}
function AnnotateMarks(t0) {
  const $ = compilerRuntimeExports.c(20);
  const {
    page,
    placed
  } = t0;
  const open = useStore(_temp2$6);
  let t1;
  if ($[0] !== page) {
    t1 = (s_0) => heldTip(s_0, page);
    $[0] = page;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const held = useStore(t1);
  let t2;
  if ($[2] !== held || $[3] !== page) {
    t2 = (id) => {
      const s_1 = useStore.getState();
      if (held) {
        return;
      }
      if (s_1.browserAnnot?.pageId !== page.id) {
        s_1.armAnnotate(page.id);
      }
      s_1.openNote(id);
    };
    $[2] = held;
    $[3] = page;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  const pin = t2;
  let t3;
  if ($[5] !== held) {
    t3 = (e, id_0) => {
      if (e.key !== "Delete" && e.key !== "Backspace" || held || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) {
        return;
      }
      e.preventDefault();
      e.currentTarget.closest(".an-layer")?.focus();
      useStore.getState().removeMark(id_0);
    };
    $[5] = held;
    $[6] = t3;
  } else {
    t3 = $[6];
  }
  const onKey = t3;
  let t4;
  if ($[7] !== held || $[8] !== onKey || $[9] !== open || $[10] !== pin || $[11] !== placed) {
    let t52;
    if ($[13] !== held || $[14] !== onKey || $[15] !== open || $[16] !== pin) {
      t52 = (t6) => {
        const {
          mark: mark2,
          n,
          rect
        } = t6;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `an-box${mark2.kind === "element" ? "" : " area"}`, style: {
            left: rect.x,
            top: rect.y,
            width: rect.width,
            height: rect.height
          } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: `an-pin${open === mark2.id ? " cur" : ""}`, style: {
            left: rect.x,
            top: rect.y
          }, "data-tip": held ?? (mark2.note || `Đánh dấu ${n}`), "aria-label": `Đánh dấu ${n}`, "aria-disabled": held ? true : void 0, "data-mark": mark2.id, onPointerDown: _temp3$5, onClick: () => pin(mark2.id), onKeyDown: (e_1) => onKey(e_1, mark2.id), children: n })
        ] }, mark2.id);
      };
      $[13] = held;
      $[14] = onKey;
      $[15] = open;
      $[16] = pin;
      $[17] = t52;
    } else {
      t52 = $[17];
    }
    t4 = placed.map(t52);
    $[7] = held;
    $[8] = onKey;
    $[9] = open;
    $[10] = pin;
    $[11] = placed;
    $[12] = t4;
  } else {
    t4 = $[12];
  }
  let t5;
  if ($[18] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: t4 });
    $[18] = t4;
    $[19] = t5;
  } else {
    t5 = $[19];
  }
  return t5;
}
function _temp3$5(e_0) {
  return e_0.stopPropagation();
}
function _temp2$6(s) {
  return s.browserNoteOpen;
}
function TagLabel(t0) {
  const $ = compilerRuntimeExports.c(3);
  const {
    mark: mark2
  } = t0;
  let t1;
  let t2;
  if ($[0] !== mark2) {
    t2 = /* @__PURE__ */ Symbol.for("react.early_return_sentinel");
    bb0: {
      const label = markLabel(mark2);
      const space = mark2.kind === "element" ? label.indexOf(" ") : -1;
      if (space < 0) {
        t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: label });
        break bb0;
      }
      t1 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: label.slice(0, space) }),
        label.slice(space)
      ] });
    }
    $[0] = mark2;
    $[1] = t1;
    $[2] = t2;
  } else {
    t1 = $[1];
    t2 = $[2];
  }
  if (t2 !== /* @__PURE__ */ Symbol.for("react.early_return_sentinel")) {
    return t2;
  }
  return t1;
}
function NoteCard(props) {
  const $ = compilerRuntimeExports.c(24);
  const {
    mark: mark2,
    n,
    at
  } = props;
  const ref = reactExports.useRef(null);
  const s = useStore.getState;
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = () => s().openNote(null);
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  useDismiss(true, ref, t0);
  let t1;
  if ($[1] !== n) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "no", children: n });
    $[1] = n;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  let t2;
  if ($[3] !== mark2) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "what", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TagLabel, { mark: mark2 }) });
    $[3] = mark2;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  let t3;
  if ($[5] !== mark2.id) {
    t3 = () => s().removeMark(mark2.id);
    $[5] = mark2.id;
    $[6] = t3;
  } else {
    t3 = $[6];
  }
  let t4;
  if ($[7] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx(TrashGlyph, {});
    $[7] = t4;
  } else {
    t4 = $[7];
  }
  let t5;
  if ($[8] !== t3) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "ico-btn", "data-tip": "Xóa đánh dấu", "aria-label": "Xóa đánh dấu này", onClick: t3, children: t4 });
    $[8] = t3;
    $[9] = t5;
  } else {
    t5 = $[9];
  }
  let t6;
  if ($[10] !== t1 || $[11] !== t2 || $[12] !== t5) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hd", children: [
      t1,
      t2,
      t5
    ] });
    $[10] = t1;
    $[11] = t2;
    $[12] = t5;
    $[13] = t6;
  } else {
    t6 = $[13];
  }
  let t7;
  if ($[14] !== mark2.id) {
    t7 = (e) => s().setMarkNote(mark2.id, e.target.value);
    $[14] = mark2.id;
    $[15] = t7;
  } else {
    t7 = $[15];
  }
  let t8;
  if ($[16] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t8 = (e_0) => {
      if (e_0.key !== "Enter" || e_0.shiftKey || e_0.nativeEvent.isComposing) {
        return;
      }
      e_0.preventDefault();
      s().openNote(null);
    };
    $[16] = t8;
  } else {
    t8 = $[16];
  }
  let t9;
  if ($[17] !== mark2.note || $[18] !== t7) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { autoFocus: true, placeholder: "Thêm ghi chú", "aria-label": "Ghi chú", value: mark2.note, onChange: t7, onKeyDown: t8 });
    $[17] = mark2.note;
    $[18] = t7;
    $[19] = t9;
  } else {
    t9 = $[19];
  }
  let t10;
  if ($[20] !== at || $[21] !== t6 || $[22] !== t9) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "an-card", role: "dialog", "aria-label": "Ghi chú", ref, style: at, children: [
      t6,
      t9
    ] });
    $[20] = at;
    $[21] = t6;
    $[22] = t9;
    $[23] = t10;
  } else {
    t10 = $[23];
  }
  return t10;
}
class HoverProbe {
  constructor(read, show) {
    this.read = read;
    this.show = show;
  }
  read;
  show;
  busy = false;
  next = null;
  gen = 0;
  move(p) {
    this.next = p;
    if (!this.busy) void this.pump();
  }
  cancel() {
    this.next = null;
    this.gen++;
  }
  async pump() {
    this.busy = true;
    while (this.next) {
      const p = this.next;
      this.next = null;
      const gen = this.gen;
      const result = await this.read(p).catch(() => void 0);
      if (gen === this.gen && !this.next && result !== void 0) this.show(result);
    }
    this.busy = false;
  }
}
const api$2 = window.api;
const LINE_PX = 16;
const AT_TOP = {
  x: 0,
  y: 0
};
const REREAD_MS = 400;
function useAnnotateGestures(page, slot, placed) {
  const [hover, setHover] = reactExports.useState(null);
  const [drag, setDrag] = reactExports.useState(null);
  const [probe] = reactExports.useState(() => new HoverProbe((p) => api$2.browserAnnotateProbe(page.id, p.x, p.y).catch(() => null), showHover));
  function showHover(t) {
    if (t) useStore.getState().setPageScroll(page.id, t.scroll);
    setHover((was) => sameTarget(was, t) ? was : t);
  }
  const hoverAt = (p_0) => {
    resting.current = p_0;
    const s = useStore.getState();
    if (!s.browserNoteOpen && s.browserAnnot?.identity) probe.move(p_0);
  };
  const resting = useRereads((p_1) => {
    hoverAt(p_1);
    void reboxMarks(live.current);
  });
  const wheel = reactExports.useRef({
    dx: 0,
    dy: 0,
    at: {
      x: 0,
      y: 0
    },
    busy: false
  });
  const live = reactExports.useRef({
    page,
    slot,
    placed
  });
  live.current = {
    page,
    slot,
    placed
  };
  reactExports.useEffect(() => () => probe.cancel(), [probe]);
  const stopHover = () => {
    resting.current = null;
    probe.cancel();
    setHover(null);
  };
  useNewFrame(page, slot, stopHover);
  const toPage = (e) => {
    if (!slot) return null;
    const r = e.currentTarget.getBoundingClientRect();
    const z = docZoom();
    return pagePoint({
      x: (e.clientX - r.left) / z,
      y: (e.clientY - r.top) / z
    }, slot, page);
  };
  const flushWheel = async () => {
    const w = wheel.current;
    w.busy = true;
    while (w.dx !== 0 || w.dy !== 0) {
      const sent = {
        ...w.at,
        dx: w.dx,
        dy: w.dy
      };
      w.dx = 0;
      w.dy = 0;
      const scroll = await api$2.browserAnnotateWheel(live.current.page.id, sent).catch(() => null);
      if (scroll) useStore.getState().setPageScroll(live.current.page.id, scroll);
    }
    w.busy = false;
    hoverAt(w.at);
    void reboxMarks(live.current);
  };
  return {
    hover,
    drag: drag?.moved ? spanBox(drag.from, drag.to) : null,
    onPointerDown: (e_0) => {
      const s_0 = useStore.getState();
      if (e_0.button !== 0) return;
      if (s_0.browserNoteOpen) return s_0.openNote(null);
      const p_2 = toPage(e_0);
      if (!p_2) return;
      e_0.currentTarget.setPointerCapture?.(e_0.pointerId);
      setDrag({
        from: p_2,
        to: p_2,
        moved: false
      });
    },
    onPointerMove: (e_1) => {
      const p_3 = toPage(e_1);
      if (!p_3) return drag ? void 0 : stopHover();
      if (drag) {
        const moved = drag.moved || Math.hypot(p_3.x - drag.from.x, p_3.y - drag.from.y) > DRAG_PX;
        if (moved && !drag.moved) stopHover();
        return setDrag({
          ...drag,
          to: p_3,
          moved
        });
      }
      hoverAt(p_3);
    },
    onPointerUp: () => {
      const d = drag;
      setDrag(null);
      if (!d) return;
      stopHover();
      const box = spanBox(d.from, d.to);
      void (d.moved && isArea(box) ? mark(live.current, "area", box) : click(live.current, d.from));
    },
    onPointerLeave: () => {
      if (!drag) stopHover();
    },
    onWheel: (e_2) => {
      const p_4 = toPage(e_2);
      if (!slot || !p_4) return;
      const k = (e_2.deltaMode === 1 ? LINE_PX : 1) / (docZoom() * pageScale(slot, page));
      const w_0 = wheel.current;
      w_0.dx += e_2.deltaX * k;
      w_0.dy += e_2.deltaY * k;
      w_0.at = p_4;
      if (!w_0.busy) void flushWheel();
    }
  };
}
function useNewFrame(page, slot, stop) {
  const frame = `${page.zoom} ${page.viewport?.width}x${page.viewport?.height} ${slot?.width}x${slot?.height}`;
  const latest = reactExports.useRef(stop);
  latest.current = stop;
  reactExports.useEffect(() => latest.current(), [frame]);
}
function useRereads(read) {
  const resting = reactExports.useRef(null);
  const latest = reactExports.useRef(read);
  latest.current = read;
  reactExports.useEffect(() => {
    const timer = setInterval(() => resting.current && latest.current(resting.current), REREAD_MS);
    return () => clearInterval(timer);
  }, []);
  return resting;
}
const sameBox = (a, b) => a.x === b.x && a.y === b.y && a.width === b.width && a.height === b.height;
function sameTarget(a, b) {
  if (!a || !b) return a === b;
  return a.node === b.node && a.name === b.name && sameBox(a.box, b.box) && a.scroll.x === b.scroll.x && a.scroll.y === b.scroll.y;
}
async function reboxMarks(at) {
  const marks = at.placed.flatMap(({
    mark: mark2
  }) => mark2.node === void 0 ? [] : [{
    id: mark2.id,
    node: mark2.node
  }]);
  if (marks.length === 0) return;
  const read = await api$2.browserAnnotateBoxes(at.page.id, marks.map((m) => m.node)).catch(() => null);
  if (!read) return;
  const boxes = {};
  read.boxes.forEach((box, i) => {
    if (box) boxes[marks[i].id] = toDoc(box, read.scroll);
  });
  useStore.getState().setMarkBoxes(boxes);
}
async function scrollNow(pageId) {
  const read = await api$2.browserPageScroll(pageId).catch(() => null);
  const s = useStore.getState();
  if (read) s.setPageScroll(pageId, read);
  return read ?? s.browserScroll[pageId] ?? AT_TOP;
}
async function mark(at, kind, box) {
  if (!at.slot) return;
  const scroll = await scrollNow(at.page.id);
  useStore.getState().addMark({
    pageId: at.page.id,
    kind,
    box,
    scroll,
    view: viewOf(at.page, at.slot)
  });
}
async function click(at, p) {
  const s = useStore.getState();
  const target2 = s.browserAnnot?.identity ? await api$2.browserAnnotateProbe(at.page.id, p.x, p.y, true).catch(() => null) : null;
  if (!target2) return mark(at, "point", pointBox(p));
  const had = at.placed.find((m) => m.mark.node === target2.node);
  if (had) return s.openNote(had.mark.id);
  if (!at.slot) return;
  const {
    role,
    tag,
    name,
    text,
    node,
    box,
    scroll,
    detail
  } = target2;
  s.setPageScroll(at.page.id, scroll);
  const element = {
    role,
    tag,
    name,
    text,
    ...detail ? {
      detail
    } : {}
  };
  s.addMark({
    pageId: at.page.id,
    kind: "element",
    box,
    scroll,
    element,
    node,
    view: viewOf(at.page, at.slot)
  });
}
const api$1 = window.api;
const FIELD = 'input, textarea, select, [contenteditable]:not([contenteditable="false"])';
const notOurs = (t) => browserHost().overlayAbove() || t instanceof HTMLElement && (!!t.closest(FIELD) || t !== document.body && !t.closest(".brw"));
const inBrowser = (t) => t instanceof HTMLElement && !!t.closest(".brw");
function useAnnotateKeys(pageId, armed, layer) {
  const $ = compilerRuntimeExports.c(5);
  let t0;
  let t1;
  if ($[0] !== armed || $[1] !== layer || $[2] !== pageId) {
    t0 = () => {
      if (!armed) {
        return;
      }
      const claim = _temp$6;
      const down = (e_0) => {
        const s = useStore.getState();
        if (e_0.defaultPrevented || isComposing(e_0) || s.browserNoteOpen || notOurs(e_0.target)) {
          return;
        }
        if (e_0.code === "Space") {
          if (!inBrowser(e_0.target)) {
            return;
          }
          claim(e_0);
          if (!e_0.repeat) {
            s.setSpacing(true);
          }
        } else {
          if (keyLetter(e_0) === "z" && isCmdOrCtrl(e_0) && !e_0.shiftKey) {
            claim(e_0);
            s.undoMark(pageId);
          } else {
            if (e_0.key === "Escape") {
              claim(e_0);
              s.disarmAnnotate();
            }
          }
        }
      };
      const up = (e_1) => {
        if (e_1.code !== "Space" || !useStore.getState().browserAnnot?.spacing) {
          return;
        }
        claim(e_1);
        useStore.getState().setSpacing(false);
        layer.current?.focus();
        api$1.browserPageScroll(pageId).then((scroll) => scroll && useStore.getState().setPageScroll(pageId, scroll)).catch(_temp2$5);
      };
      const blur = _temp4$2;
      document.addEventListener("keydown", down);
      document.addEventListener("keyup", up);
      window.addEventListener("blur", blur);
      return () => {
        document.removeEventListener("keydown", down);
        document.removeEventListener("keyup", up);
        window.removeEventListener("blur", blur);
      };
    };
    t1 = [pageId, armed, layer];
    $[0] = armed;
    $[1] = layer;
    $[2] = pageId;
    $[3] = t0;
    $[4] = t1;
  } else {
    t0 = $[3];
    t1 = $[4];
  }
  reactExports.useEffect(t0, t1);
}
function _temp4$2() {
  setTimeout(_temp3$4);
}
function _temp3$4() {
  if (document.activeElement?.tagName !== "WEBVIEW") {
    useStore.getState().setSpacing(false);
  }
}
function _temp2$5() {
}
function _temp$6(e) {
  e.preventDefault();
  e.stopPropagation();
}
const api = window.api;
function useScrollWatch(pageId, on) {
  const $ = compilerRuntimeExports.c(4);
  let t0;
  let t1;
  if ($[0] !== on || $[1] !== pageId) {
    t0 = () => {
      if (!on) {
        return;
      }
      api.browserWatchScroll(pageId, true).catch(_temp$5);
      api.browserPageScroll(pageId).then((scroll) => scroll && useStore.getState().setPageScroll(pageId, scroll)).catch(_temp2$4);
      return () => {
        api.browserWatchScroll(pageId, false).catch(_temp3$3);
      };
    };
    t1 = [pageId, on];
    $[0] = on;
    $[1] = pageId;
    $[2] = t0;
    $[3] = t1;
  } else {
    t0 = $[2];
    t1 = $[3];
  }
  reactExports.useEffect(t0, t1);
}
function _temp3$3() {
}
function _temp2$4() {
}
function _temp$5() {
}
const VIEWPORT = {
  x: 0,
  y: 0
};
const TAG_ROOM = 26;
function AnnotateLayer(t0) {
  const $ = compilerRuntimeExports.c(29);
  const {
    page,
    slot
  } = t0;
  let t1;
  if ($[0] !== page.id) {
    t1 = (s) => s.browserAnnot?.pageId === page.id ? s.browserAnnot : null;
    $[0] = page.id;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const annot = useStore(t1);
  const placed = usePlacedMarks(page, slot);
  const ref = reactExports.useRef(null);
  const armed = annot !== null;
  useScrollWatch(page.id, armed || placed.length > 0);
  useAnnotateKeys(page.id, armed, ref);
  let t2;
  let t3;
  if ($[2] !== armed) {
    t2 = () => {
      if (armed && !useStore.getState().browserNoteOpen) {
        ref.current?.focus();
      }
    };
    t3 = [armed];
    $[2] = armed;
    $[3] = t2;
    $[4] = t3;
  } else {
    t2 = $[3];
    t3 = $[4];
  }
  reactExports.useEffect(t2, t3);
  let t4;
  let t5;
  if ($[5] !== page.id) {
    t4 = () => () => {
      if (useStore.getState().browserAnnot?.pageId === page.id) {
        useStore.getState().disarmAnnotate();
      }
    };
    t5 = [page.id];
    $[5] = page.id;
    $[6] = t4;
    $[7] = t5;
  } else {
    t4 = $[6];
    t5 = $[7];
  }
  reactExports.useEffect(t4, t5);
  useNoteFocusReturn(ref);
  if (!armed && placed.length === 0) {
    return null;
  }
  const mode = armed ? ` on${annot.spacing ? " spacing" : ""}` : " kept";
  const t6 = `an-layer${mode}`;
  let t7;
  if ($[8] !== armed || $[9] !== page || $[10] !== placed || $[11] !== slot) {
    t7 = armed && slot && /* @__PURE__ */ jsxRuntimeExports.jsx(Armed, { page, slot, placed });
    $[8] = armed;
    $[9] = page;
    $[10] = placed;
    $[11] = slot;
    $[12] = t7;
  } else {
    t7 = $[12];
  }
  let t8;
  if ($[13] !== page || $[14] !== placed) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx(AnnotateMarks, { page, placed });
    $[13] = page;
    $[14] = placed;
    $[15] = t8;
  } else {
    t8 = $[15];
  }
  let t9;
  if ($[16] !== placed || $[17] !== slot) {
    t9 = slot && /* @__PURE__ */ jsxRuntimeExports.jsx(OpenNote, { placed, slot });
    $[16] = placed;
    $[17] = slot;
    $[18] = t9;
  } else {
    t9 = $[18];
  }
  let t10;
  if ($[19] !== annot || $[20] !== armed || $[21] !== placed) {
    t10 = armed && (annot.spacing || placed.length === 0) && /* @__PURE__ */ jsxRuntimeExports.jsx(AnnotateHint, { spacing: annot.spacing, identity: annot.identity });
    $[19] = annot;
    $[20] = armed;
    $[21] = placed;
    $[22] = t10;
  } else {
    t10 = $[22];
  }
  let t11;
  if ($[23] !== t10 || $[24] !== t6 || $[25] !== t7 || $[26] !== t8 || $[27] !== t9) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t6, ref, tabIndex: -1, "aria-label": "Chú thích", children: [
      t7,
      t8,
      t9,
      t10
    ] });
    $[23] = t10;
    $[24] = t6;
    $[25] = t7;
    $[26] = t8;
    $[27] = t9;
    $[28] = t11;
  } else {
    t11 = $[28];
  }
  return t11;
}
function Armed(props) {
  const $ = compilerRuntimeExports.c(18);
  const {
    page,
    slot,
    placed
  } = props;
  const g = useAnnotateGestures(page, slot, placed);
  const spacing = useStore(_temp$4);
  let t0;
  if ($[0] !== g.drag || $[1] !== g.hover || $[2] !== page || $[3] !== slot || $[4] !== spacing) {
    t0 = g.hover && !g.drag && !spacing && /* @__PURE__ */ jsxRuntimeExports.jsx(Hover, { target: g.hover, page, slot });
    $[0] = g.drag;
    $[1] = g.hover;
    $[2] = page;
    $[3] = slot;
    $[4] = spacing;
    $[5] = t0;
  } else {
    t0 = $[5];
  }
  let t1;
  if ($[6] !== g.drag || $[7] !== page || $[8] !== slot) {
    t1 = g.drag && /* @__PURE__ */ jsxRuntimeExports.jsx(Box, { className: "an-drag", rect: docToSlot(g.drag, VIEWPORT, slot, page) });
    $[6] = g.drag;
    $[7] = page;
    $[8] = slot;
    $[9] = t1;
  } else {
    t1 = $[9];
  }
  let t2;
  if ($[10] !== g.onPointerDown || $[11] !== g.onPointerLeave || $[12] !== g.onPointerMove || $[13] !== g.onPointerUp || $[14] !== g.onWheel || $[15] !== t0 || $[16] !== t1) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "an-catch", onPointerDown: g.onPointerDown, onPointerMove: g.onPointerMove, onPointerUp: g.onPointerUp, onPointerLeave: g.onPointerLeave, onWheel: g.onWheel, children: [
      t0,
      t1
    ] });
    $[10] = g.onPointerDown;
    $[11] = g.onPointerLeave;
    $[12] = g.onPointerMove;
    $[13] = g.onPointerUp;
    $[14] = g.onWheel;
    $[15] = t0;
    $[16] = t1;
    $[17] = t2;
  } else {
    t2 = $[17];
  }
  return t2;
}
function _temp$4(s) {
  return s.browserAnnot?.spacing === true;
}
function Box(t0) {
  const $ = compilerRuntimeExports.c(9);
  const {
    className,
    rect,
    children
  } = t0;
  let t1;
  if ($[0] !== rect.height || $[1] !== rect.width || $[2] !== rect.x || $[3] !== rect.y) {
    t1 = {
      left: rect.x,
      top: rect.y,
      width: rect.width,
      height: rect.height
    };
    $[0] = rect.height;
    $[1] = rect.width;
    $[2] = rect.x;
    $[3] = rect.y;
    $[4] = t1;
  } else {
    t1 = $[4];
  }
  let t2;
  if ($[5] !== children || $[6] !== className || $[7] !== t1) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className, style: t1, children });
    $[5] = children;
    $[6] = className;
    $[7] = t1;
    $[8] = t2;
  } else {
    t2 = $[8];
  }
  return t2;
}
function Hover(t0) {
  const $ = compilerRuntimeExports.c(19);
  const {
    target: target2,
    page,
    slot
  } = t0;
  let t1;
  if ($[0] !== page.id || $[1] !== target2.scroll) {
    t1 = (s) => s.browserScroll[page.id] ?? target2.scroll;
    $[0] = page.id;
    $[1] = target2.scroll;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  const scroll = useStore(t1);
  let t2;
  if ($[3] !== page || $[4] !== scroll || $[5] !== slot || $[6] !== target2.box || $[7] !== target2.scroll) {
    t2 = docToSlot(toDoc(target2.box, target2.scroll), scroll, slot, page);
    $[3] = page;
    $[4] = scroll;
    $[5] = slot;
    $[6] = target2.box;
    $[7] = target2.scroll;
    $[8] = t2;
  } else {
    t2 = $[8];
  }
  const rect = t2;
  let t3;
  if ($[9] !== target2) {
    t3 = {
      kind: "element",
      element: target2
    };
    $[9] = target2;
    $[10] = t3;
  } else {
    t3 = $[10];
  }
  const mark2 = t3;
  const t4 = `an-tag${rect.y < TAG_ROOM ? " below" : ""}`;
  let t5;
  if ($[11] !== mark2) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx(TagLabel, { mark: mark2 });
    $[11] = mark2;
    $[12] = t5;
  } else {
    t5 = $[12];
  }
  let t6;
  if ($[13] !== t4 || $[14] !== t5) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: t4, children: t5 });
    $[13] = t4;
    $[14] = t5;
    $[15] = t6;
  } else {
    t6 = $[15];
  }
  let t7;
  if ($[16] !== rect || $[17] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx(Box, { className: "an-hover", rect, children: t6 });
    $[16] = rect;
    $[17] = t6;
    $[18] = t7;
  } else {
    t7 = $[18];
  }
  return t7;
}
function useNoteFocusReturn(layer) {
  const $ = compilerRuntimeExports.c(4);
  const open = useStore(_temp2$3);
  const was = reactExports.useRef(open);
  let t0;
  let t1;
  if ($[0] !== layer || $[1] !== open) {
    t0 = () => {
      const prev = was.current;
      was.current = open;
      if (!prev || open || document.activeElement && document.activeElement !== document.body) {
        return;
      }
      const pin = layer.current?.querySelector(`.an-pin[data-mark="${prev}"]`);
      (pin ?? layer.current)?.focus();
    };
    t1 = [open, layer];
    $[0] = layer;
    $[1] = open;
    $[2] = t0;
    $[3] = t1;
  } else {
    t0 = $[2];
    t1 = $[3];
  }
  reactExports.useEffect(t0, t1);
}
function _temp2$3(s) {
  return s.browserNoteOpen;
}
function OpenNote(t0) {
  const $ = compilerRuntimeExports.c(17);
  const {
    placed,
    slot
  } = t0;
  const open = useStore(_temp3$2);
  let T0;
  let t1;
  let t2;
  let t3;
  let t4;
  let t5;
  if ($[0] !== open || $[1] !== placed || $[2] !== slot) {
    t5 = /* @__PURE__ */ Symbol.for("react.early_return_sentinel");
    bb0: {
      let t62;
      if ($[9] !== open) {
        t62 = (p) => p.mark.id === open;
        $[9] = open;
        $[10] = t62;
      } else {
        t62 = $[10];
      }
      const at = placed.find(t62);
      if (!at) {
        t5 = null;
        break bb0;
      }
      T0 = NoteCard;
      t1 = at.mark.id;
      t2 = at.mark;
      t3 = at.n;
      t4 = cardPlace(at.rect, slot);
    }
    $[0] = open;
    $[1] = placed;
    $[2] = slot;
    $[3] = T0;
    $[4] = t1;
    $[5] = t2;
    $[6] = t3;
    $[7] = t4;
    $[8] = t5;
  } else {
    T0 = $[3];
    t1 = $[4];
    t2 = $[5];
    t3 = $[6];
    t4 = $[7];
    t5 = $[8];
  }
  if (t5 !== /* @__PURE__ */ Symbol.for("react.early_return_sentinel")) {
    return t5;
  }
  let t6;
  if ($[11] !== T0 || $[12] !== t1 || $[13] !== t2 || $[14] !== t3 || $[15] !== t4) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx(T0, { mark: t2, n: t3, at: t4 }, t1);
    $[11] = T0;
    $[12] = t1;
    $[13] = t2;
    $[14] = t3;
    $[15] = t4;
    $[16] = t6;
  } else {
    t6 = $[16];
  }
  return t6;
}
function _temp3$2(s) {
  return s.browserNoteOpen;
}
function ControlRow(t0) {
  const $ = compilerRuntimeExports.c(18);
  const {
    page
  } = t0;
  let t1;
  if ($[0] !== page.sessionId) {
    t1 = (s) => engineName(s, page.sessionId);
    $[0] = page.sessionId;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const engine = useStore(t1);
  const takeOver = useStore(_temp$3);
  if (page.control === "none") {
    return null;
  }
  if (page.control === "user") {
    let t22;
    if ($[2] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t22 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mk", children: /* @__PURE__ */ jsxRuntimeExports.jsx(HandGlyph, {}) });
      $[2] = t22;
    } else {
      t22 = $[2];
    }
    let t32;
    if ($[3] !== engine) {
      t32 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bw-ctl", role: "status", children: [
        t22,
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "bw-ctl-say", children: [
          "Bạn đã tiếp quản. ",
          engine,
          " sẽ hỏi trước khi dùng lại trang này."
        ] })
      ] });
      $[3] = engine;
      $[4] = t32;
    } else {
      t32 = $[4];
    }
    return t32;
  }
  let t2;
  if ($[5] !== engine) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "bw-ctl-say", children: [
      engine,
      " đang sử dụng trang này"
    ] });
    $[5] = engine;
    $[6] = t2;
  } else {
    t2 = $[6];
  }
  let t3;
  if ($[7] !== page.id || $[8] !== takeOver) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "bw-ctl-btn", onClick: () => takeOver(page.id), children: "Tiếp quản" });
    $[7] = page.id;
    $[8] = takeOver;
    $[9] = t3;
  } else {
    t3 = $[9];
  }
  let t4;
  if ($[10] !== page.sessionId) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "bw-ctl-btn", onClick: () => browserHost().stop(page.sessionId), children: "Dừng" });
    $[10] = page.sessionId;
    $[11] = t4;
  } else {
    t4 = $[11];
  }
  let t5;
  if ($[12] !== t3 || $[13] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "acts", children: [
      t3,
      t4
    ] });
    $[12] = t3;
    $[13] = t4;
    $[14] = t5;
  } else {
    t5 = $[14];
  }
  let t6;
  if ($[15] !== t2 || $[16] !== t5) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bw-ctl", role: "status", children: [
      t2,
      t5
    ] });
    $[15] = t2;
    $[16] = t5;
    $[17] = t6;
  } else {
    t6 = $[17];
  }
  return t6;
}
function _temp$3(s_0) {
  return s_0.takeOverBrowser;
}
function HandGlyph() {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" })
    ] });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
}
function DownloadCard(t0) {
  const $ = compilerRuntimeExports.c(35);
  const {
    page
  } = t0;
  let t1;
  if ($[0] !== page.id || $[1] !== page.sessionId) {
    t1 = (s) => s.browserDownloads[page.sessionId]?.find((x) => x.pageId === page.id);
    $[0] = page.id;
    $[1] = page.sessionId;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  const d = useStore(t1);
  let t2;
  if ($[3] !== d) {
    t2 = (s_0) => !!d && s_0.browserDlDismissed[d.id] === true;
    $[3] = d;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  const dismissed = useStore(t2);
  const dismiss = useStore(_temp$2);
  const show = useStore(_temp2$2);
  if (!d || dismissed) {
    return null;
  }
  let t3;
  if ($[5] !== d.received || $[6] !== d.state) {
    t3 = d.state === "progress" ? "Đang tải xuống…" : d.state === "failed" ? "Thất bại" : `Trong Tải xuống · ${formatBytes(d.received)}`;
    $[5] = d.received;
    $[6] = d.state;
    $[7] = t3;
  } else {
    t3 = $[7];
  }
  const where = t3;
  const t4 = `bw-dl${d.state === "progress" ? "" : " done"}`;
  let t5;
  if ($[8] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gi", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DownloadGlyph, {}) });
    $[8] = t5;
  } else {
    t5 = $[8];
  }
  let t6;
  if ($[9] !== d.name) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "nm", "data-tip": d.name, children: d.name });
    $[9] = d.name;
    $[10] = t6;
  } else {
    t6 = $[10];
  }
  let t7;
  if ($[11] !== where) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "wh", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Facts, { text: where }) });
    $[11] = where;
    $[12] = t7;
  } else {
    t7 = $[12];
  }
  let t8;
  if ($[13] !== d) {
    t8 = d.state === "progress" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bar", children: /* @__PURE__ */ jsxRuntimeExports.jsx("i", { style: {
      width: `${progressPct(d)}%`
    } }) });
    $[13] = d;
    $[14] = t8;
  } else {
    t8 = $[14];
  }
  let t9;
  if ($[15] !== t6 || $[16] !== t7 || $[17] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "tx", children: [
      t6,
      t7,
      t8
    ] });
    $[15] = t6;
    $[16] = t7;
    $[17] = t8;
    $[18] = t9;
  } else {
    t9 = $[18];
  }
  let t10;
  if ($[19] !== d.id || $[20] !== d.path || $[21] !== d.state || $[22] !== show) {
    t10 = d.state === "done" && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "bw-ctl-btn show", "data-tip": d.path, onClick: () => show(d.id), children: showLabel() });
    $[19] = d.id;
    $[20] = d.path;
    $[21] = d.state;
    $[22] = show;
    $[23] = t10;
  } else {
    t10 = $[23];
  }
  let t11;
  if ($[24] !== d.id || $[25] !== dismiss) {
    t11 = () => dismiss(d.id);
    $[24] = d.id;
    $[25] = dismiss;
    $[26] = t11;
  } else {
    t11 = $[26];
  }
  let t12;
  if ($[27] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsx(CloseGlyph, {});
    $[27] = t12;
  } else {
    t12 = $[27];
  }
  let t13;
  if ($[28] !== t11) {
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "ico-btn", "data-tip": "Đóng", "aria-label": "Đóng", onClick: t11, children: t12 });
    $[28] = t11;
    $[29] = t13;
  } else {
    t13 = $[29];
  }
  let t14;
  if ($[30] !== t10 || $[31] !== t13 || $[32] !== t4 || $[33] !== t9) {
    t14 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t4, role: "status", children: [
      t5,
      t9,
      t10,
      t13
    ] });
    $[30] = t10;
    $[31] = t13;
    $[32] = t4;
    $[33] = t9;
    $[34] = t14;
  } else {
    t14 = $[34];
  }
  return t14;
}
function _temp2$2(s_2) {
  return s_2.showBrowserDownload;
}
function _temp$2(s_1) {
  return s_1.dismissBrowserDownload;
}
const EDGE_TOP = 8;
const EDGE_SIDE = 10;
const GAP = 8;
const overlaps = (a, b) => a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;
function findBarPlace(match, {
  page,
  slot,
  bar,
  appZoom
}) {
  if (!match) return null;
  const css = appZoom * page.zoom;
  const a = slotPoint({
    x: match.x / css,
    y: match.y / css
  }, slot, page);
  const b = slotPoint({
    x: (match.x + match.width) / css,
    y: (match.y + match.height) / css
  }, slot, page);
  const hit = {
    x: a.x,
    y: a.y,
    width: b.x - a.x,
    height: b.y - a.y
  };
  const at = (x) => ({
    x,
    y: EDGE_TOP,
    width: bar.width,
    height: bar.height
  });
  if (!overlaps(hit, at(slot.width - EDGE_SIDE - bar.width))) return null;
  if (!overlaps(hit, at(EDGE_SIDE))) return {
    left: EDGE_SIDE
  };
  return {
    top: b.y + GAP
  };
}
function browserFocused() {
  const el = document.activeElement;
  return !!el && (!!el.closest(".brw") || el.matches("webview[data-page]"));
}
function FindBar(t0) {
  const $ = compilerRuntimeExports.c(9);
  const {
    page,
    slot
  } = t0;
  let t1;
  if ($[0] !== page.id) {
    t1 = (s) => s.browserFindOn === page.id;
    $[0] = page.id;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const on = useStore(t1);
  let t2;
  let t3;
  if ($[2] !== page.id) {
    t2 = () => () => {
      if (useStore.getState().browserFindOn === page.id) {
        useStore.getState().closeBrowserFind();
      }
    };
    t3 = [page.id];
    $[2] = page.id;
    $[3] = t2;
    $[4] = t3;
  } else {
    t2 = $[3];
    t3 = $[4];
  }
  reactExports.useEffect(t2, t3);
  let t4;
  if ($[5] !== on || $[6] !== page || $[7] !== slot) {
    t4 = on ? /* @__PURE__ */ jsxRuntimeExports.jsx(FindField, { page, slot }) : null;
    $[5] = on;
    $[6] = page;
    $[7] = slot;
    $[8] = t4;
  } else {
    t4 = $[8];
  }
  return t4;
}
function rereadScroll(page) {
  if (!useStore.getState().browserMarks[page.sessionId]?.some((m) => m.pageId === page.id)) return;
  window.api.browserPageScroll(page.id).then((scroll) => scroll && useStore.getState().setPageScroll(page.id, scroll)).catch(() => {
  });
}
function FindField({
  page,
  slot
}) {
  const close = useStore((s) => s.closeBrowserFind);
  const findIn = useStore((s_0) => s_0.findInBrowserPage);
  const [text, setText] = reactExports.useState("");
  const [found, setFound] = reactExports.useState(null);
  const input = reactExports.useRef(null);
  const bar = reactExports.useRef(null);
  const latest = reactExports.useRef(0);
  reactExports.useLayoutEffect(() => input.current?.focus(), []);
  reactExports.useEffect(() => {
    if (page.control === "agent") close();
  }, [page.control, close]);
  const find = (q, step) => {
    const mine = ++latest.current;
    void findIn(page.id, q, step).then((r) => {
      if (mine !== latest.current) return;
      setFound(q ? r : null);
      input.current?.focus();
      rereadScroll(page);
    });
  };
  const step_0 = (to) => () => text && find(text, to);
  useFindTarget({
    holds: browserFocused,
    isOpen: () => true,
    open: () => focusFindField(input.current),
    next: step_0("next"),
    prev: step_0("prev")
  });
  const none = found?.matches === 0;
  const place = slot && bar.current ? findBarPlace(found?.box, {
    page,
    slot,
    bar: layoutRect(bar.current),
    appZoom: docZoom()
  }) : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bw-find", style: place ? {
    ...place,
    ..."left" in place ? {
      right: "auto"
    } : {}
  } : void 0, ref: bar, role: "search", "aria-label": "Tìm trong trang", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { ref: input, value: text, placeholder: "Tìm trong trang", spellCheck: false, autoComplete: "off", "aria-label": "Tìm trong trang", onChange: (e) => {
      setText(e.target.value);
      find(e.target.value, "new");
    }, onKeyDown: (e_0) => {
      if (e_0.defaultPrevented || isComposing(e_0)) return;
      if (e_0.key === "Enter") {
        e_0.preventDefault();
        step_0(e_0.shiftKey ? "prev" : "next")();
      } else if (e_0.key === "Escape") {
        e_0.preventDefault();
        e_0.stopPropagation();
        close();
      }
    } }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `n${none ? " none" : ""}`, "aria-live": "polite", children: found && (none ? "Không" : `${found.active} trên ${found.matches}`) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "ico-btn", "data-tip": "Trước", ...ownKeyTip({
      ...ENTER,
      shift: true
    }), "aria-label": "Kết quả trước", onClick: step_0("prev"), children: /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m18 15-6-6-6 6" }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "ico-btn", "data-tip": "Tiếp theo", ...ownKeyTip(ENTER), "aria-label": "Kết quả tiếp theo", onClick: step_0("next"), children: /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m6 9 6 6 6-6" }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "ico-btn", "data-tip": "Đóng", ...ownKeyTip(ESC), "aria-label": "Đóng tìm kiếm", onClick: close, children: /* @__PURE__ */ jsxRuntimeExports.jsx(CloseGlyph, {}) })
  ] });
}
const NO_PAGES = [];
function PageStates(t0) {
  const $ = compilerRuntimeExports.c(9);
  const {
    page,
    sessionId
  } = t0;
  let t1;
  if ($[0] !== page?.shows) {
    t1 = page?.shows ?? {
      kind: "new"
    };
    $[0] = page?.shows;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const shows = t1;
  if (shows.kind === "page") {
    return null;
  }
  if (shows.kind === "new") {
    let t22;
    if ($[2] !== page || $[3] !== sessionId) {
      t22 = /* @__PURE__ */ jsxRuntimeExports.jsx(NewPage, { page, sessionId });
      $[2] = page;
      $[3] = sessionId;
      $[4] = t22;
    } else {
      t22 = $[4];
    }
    return t22;
  }
  if (shows.kind === "unreachable" && page) {
    let t22;
    if ($[5] !== page || $[6] !== shows.url) {
      t22 = /* @__PURE__ */ jsxRuntimeExports.jsx(Unreachable, { page, url: shows.url });
      $[5] = page;
      $[6] = shows.url;
      $[7] = t22;
    } else {
      t22 = $[7];
    }
    return t22;
  }
  let t2;
  if ($[8] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx(Say, { title: "Không thể mở địa chỉ này tại đây", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Trình duyệt mở các trang web và tệp trong dự án này." }) });
    $[8] = t2;
  } else {
    t2 = $[8];
  }
  return t2;
}
function NewPage(t0) {
  const $ = compilerRuntimeExports.c(15);
  const {
    page,
    sessionId
  } = t0;
  let t1;
  if ($[0] !== sessionId) {
    t1 = (s) => engineName(s, sessionId);
    $[0] = sessionId;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const engine = useStore(t1);
  const pages = useStore((s_0) => s_0.browserPages[sessionId]) ?? NO_PAGES;
  const running = useRunningPages(sessionId, pages);
  const navigate = useStore(_temp$1);
  const newPage = useStore(_temp2$1);
  let t2;
  if ($[2] !== navigate || $[3] !== newPage || $[4] !== page || $[5] !== sessionId) {
    t2 = (url) => {
      if (page) {
        navigate(page.id, {
          url
        });
      } else {
        newPage(sessionId, url);
      }
    };
    $[2] = navigate;
    $[3] = newPage;
    $[4] = page;
    $[5] = sessionId;
    $[6] = t2;
  } else {
    t2 = $[6];
  }
  const open = t2;
  let t3;
  if ($[7] !== engine) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
      "Máy chủ dev và các tệp trong dự án của bạn được mở tại đây. ",
      engine,
      " cũng có thể mở chúng, rồi nhấp, nhập liệu và đọc nội dung ngay khi bạn theo dõi."
    ] });
    $[7] = engine;
    $[8] = t3;
  } else {
    t3 = $[8];
  }
  let t4;
  if ($[9] !== open || $[10] !== running) {
    t4 = running.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "be-runs", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "k", children: "Đang chạy trong dự án này" }),
      running.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "be-run", onClick: () => open(r.url), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h", children: r.host }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "by", children: r.runName })
      ] }, r.origin))
    ] });
    $[9] = open;
    $[10] = running;
    $[11] = t4;
  } else {
    t4 = $[11];
  }
  let t5;
  if ($[12] !== t3 || $[13] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs(Say, { title: "Mở một trang", children: [
      t3,
      t4
    ] });
    $[12] = t3;
    $[13] = t4;
    $[14] = t5;
  } else {
    t5 = $[14];
  }
  return t5;
}
function _temp2$1(s_2) {
  return s_2.newBrowserPage;
}
function _temp$1(s_1) {
  return s_1.navigateBrowser;
}
function Unreachable(t0) {
  const $ = compilerRuntimeExports.c(17);
  const {
    page,
    url
  } = t0;
  const navigate = useStore(_temp3$1);
  const runSmartRun = useStore(_temp4$1);
  const run = useLastServed(page.sessionId, url);
  let t1;
  if ($[0] !== url) {
    t1 = addressParts(url);
    $[0] = url;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const t2 = `Không có phản hồi tại ${t1.host}`;
  let t3;
  if ($[2] !== run) {
    t3 = run && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
      "Lần gần nhất được phục vụ bởi lệnh chạy thông minh ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: run.name }),
      "."
    ] });
    $[2] = run;
    $[3] = t3;
  } else {
    t3 = $[3];
  }
  let t4;
  if ($[4] !== run || $[5] !== runSmartRun) {
    t4 = run && run.status !== "running" && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "btn primary", onClick: () => runSmartRun(run.id), children: [
      "Chạy ",
      run.name
    ] });
    $[4] = run;
    $[5] = runSmartRun;
    $[6] = t4;
  } else {
    t4 = $[6];
  }
  let t5;
  if ($[7] !== navigate || $[8] !== page.id) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn", onClick: () => navigate(page.id, "reload"), children: "Thử lại" });
    $[7] = navigate;
    $[8] = page.id;
    $[9] = t5;
  } else {
    t5 = $[9];
  }
  let t6;
  if ($[10] !== t4 || $[11] !== t5) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "acts", children: [
      t4,
      t5
    ] });
    $[10] = t4;
    $[11] = t5;
    $[12] = t6;
  } else {
    t6 = $[12];
  }
  let t7;
  if ($[13] !== t2 || $[14] !== t3 || $[15] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsxs(Say, { title: t2, children: [
      t3,
      t6
    ] });
    $[13] = t2;
    $[14] = t3;
    $[15] = t6;
    $[16] = t7;
  } else {
    t7 = $[16];
  }
  return t7;
}
function _temp4$1(s_0) {
  return s_0.runSmartRun;
}
function _temp3$1(s) {
  return s.navigateBrowser;
}
function Say(t0) {
  const $ = compilerRuntimeExports.c(5);
  const {
    title,
    children
  } = t0;
  let t1;
  if ($[0] !== title) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: title });
    $[0] = title;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  let t2;
  if ($[2] !== children || $[3] !== t1) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bw-say", role: "status", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col", children: [
      t1,
      children
    ] }) });
    $[2] = children;
    $[3] = t1;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  return t2;
}
let current = null;
const listeners = /* @__PURE__ */ new Set();
function registerBrowserSlot(pageId, el) {
  const mine = {
    pageId,
    el
  };
  current = mine;
  notify();
  return () => {
    if (current !== mine) return;
    current = null;
    notify();
  };
}
function browserSlot() {
  return current;
}
function subscribeBrowserSlot(listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
function notify() {
  for (const listener of listeners) listener();
}
function PageView(t0) {
  const $ = compilerRuntimeExports.c(32);
  const {
    page,
    sessionId
  } = t0;
  const slotRef = reactExports.useRef(null);
  const slot = useSlotSize(slotRef);
  const pageId = page?.id;
  let t1;
  let t2;
  if ($[0] !== pageId) {
    t1 = () => {
      if (!pageId || !slotRef.current) {
        return;
      }
      return registerBrowserSlot(pageId, slotRef.current);
    };
    t2 = [pageId];
    $[0] = pageId;
    $[1] = t1;
    $[2] = t2;
  } else {
    t1 = $[1];
    t2 = $[2];
  }
  reactExports.useEffect(t1, t2);
  let t3;
  if ($[3] !== page || $[4] !== slot) {
    t3 = page && /* @__PURE__ */ jsxRuntimeExports.jsx(AddressRow, { page, slot });
    $[3] = page;
    $[4] = slot;
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  let t4;
  if ($[6] !== page) {
    t4 = page && /* @__PURE__ */ jsxRuntimeExports.jsx(ControlRow, { page });
    $[6] = page;
    $[7] = t4;
  } else {
    t4 = $[7];
  }
  let t5;
  if ($[8] !== page || $[9] !== sessionId) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx(PageStates, { page, sessionId });
    $[8] = page;
    $[9] = sessionId;
    $[10] = t5;
  } else {
    t5 = $[10];
  }
  let t6;
  if ($[11] !== page || $[12] !== slot) {
    t6 = page && /* @__PURE__ */ jsxRuntimeExports.jsx(AnnotateLayer, { page, slot }, `an-${page.id}`);
    $[11] = page;
    $[12] = slot;
    $[13] = t6;
  } else {
    t6 = $[13];
  }
  let t7;
  if ($[14] !== page || $[15] !== slot) {
    t7 = page && /* @__PURE__ */ jsxRuntimeExports.jsx(AgentCursorOverlay, { page, slot }, page.id);
    $[14] = page;
    $[15] = slot;
    $[16] = t7;
  } else {
    t7 = $[16];
  }
  let t8;
  if ($[17] !== page || $[18] !== slot) {
    t8 = page && /* @__PURE__ */ jsxRuntimeExports.jsx(FindBar, { page, slot });
    $[17] = page;
    $[18] = slot;
    $[19] = t8;
  } else {
    t8 = $[19];
  }
  let t9;
  if ($[20] !== page) {
    t9 = page && /* @__PURE__ */ jsxRuntimeExports.jsx(DownloadCard, { page });
    $[20] = page;
    $[21] = t9;
  } else {
    t9 = $[21];
  }
  let t10;
  if ($[22] !== t5 || $[23] !== t6 || $[24] !== t7 || $[25] !== t8 || $[26] !== t9) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bw-view", ref: slotRef, children: [
      t5,
      t6,
      t7,
      t8,
      t9
    ] });
    $[22] = t5;
    $[23] = t6;
    $[24] = t7;
    $[25] = t8;
    $[26] = t9;
    $[27] = t10;
  } else {
    t10 = $[27];
  }
  let t11;
  if ($[28] !== t10 || $[29] !== t3 || $[30] !== t4) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bw-page", "aria-label": "Trang", children: [
      t3,
      t4,
      t10
    ] });
    $[28] = t10;
    $[29] = t3;
    $[30] = t4;
    $[31] = t11;
  } else {
    t11 = $[31];
  }
  return t11;
}
function useSlotSize(ref) {
  const $ = compilerRuntimeExports.c(3);
  const [size, setSize] = reactExports.useState(null);
  let t0;
  let t1;
  if ($[0] !== ref) {
    t0 = () => {
      const el = ref.current;
      if (!el) {
        return;
      }
      const measure = () => {
        const {
          width,
          height
        } = layoutRect(el);
        setSize((was) => was?.width === width && was.height === height ? was : {
          width,
          height
        });
      };
      measure();
      const observer = new ResizeObserver(measure);
      observer.observe(el);
      return () => observer.disconnect();
    };
    t1 = [ref];
    $[0] = ref;
    $[1] = t0;
    $[2] = t1;
  } else {
    t0 = $[1];
    t1 = $[2];
  }
  reactExports.useLayoutEffect(t0, t1);
  return size;
}
const WATCH_MS = 50;
function guardAppFocus(agentPressed) {
  const settle = (from) => {
    setTimeout(() => {
      const view = document.activeElement;
      if (!isWebview(view) || !agentPressed(view.dataset["page"] ?? "")) return;
      if (from instanceof HTMLElement && from !== view && from.isConnected) from.focus({
        preventScroll: true
      });
      else view.blur();
    });
  };
  const lost = (e) => settle(e.target);
  const blurred = () => settle(null);
  document.addEventListener("focusout", lost, true);
  window.addEventListener("blur", blurred);
  return () => {
    document.removeEventListener("focusout", lost, true);
    window.removeEventListener("blur", blurred);
  };
}
function keepUsersPage(pageId, agentPressed, ms) {
  const from = document.activeElement;
  if (!isWebview(from) || from.dataset["page"] === pageId) return () => {
  };
  const until = Date.now() + ms;
  const timer = setInterval(() => {
    const now = document.activeElement;
    if (now === from && Date.now() < until) return;
    clearInterval(timer);
    if (isWebview(now) && now.dataset["page"] === pageId && agentPressed(pageId) && from.isConnected) from.focus({
      preventScroll: true
    });
  }, WATCH_MS);
  return () => clearInterval(timer);
}
function isWebview(el) {
  return el instanceof HTMLElement && el.tagName === "WEBVIEW";
}
const PRESS_TAKES_MS = 3e3;
function BrowserHost(t0) {
  const $ = compilerRuntimeExports.c(8);
  const {
    away
  } = t0;
  const bySession = useStore(_temp);
  let t1;
  if ($[0] !== bySession) {
    t1 = Object.entries(bySession);
    $[0] = bySession;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  let t2;
  if ($[2] !== away || $[3] !== t1) {
    t2 = t1.flatMap((t32) => {
      const [sid, ps] = t32;
      return sid === away ? [] : ps;
    });
    $[2] = away;
    $[3] = t1;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  const pages = t2;
  const hostRef = reactExports.useRef(null);
  useHostPlacement(hostRef, pages);
  useAgentFocusGuard();
  let t3;
  if ($[5] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "brw-ground", hidden: true });
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  let t4;
  if ($[6] !== pages) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "brw-host", ref: hostRef, children: [
      t3,
      pages.map(_temp2)
    ] });
    $[6] = pages;
    $[7] = t4;
  } else {
    t4 = $[7];
  }
  return t4;
}
function _temp2(p) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(PageWebview, { pageId: p.id }, `${p.id}:${p.jar}`);
}
function _temp(s) {
  return s.browserPages;
}
const PageWebview = reactExports.memo(function PageWebview2(t0) {
  const $ = compilerRuntimeExports.c(9);
  const {
    pageId
  } = t0;
  let t1;
  if ($[0] !== pageId) {
    t1 = () => firstSrc(pageId);
    $[0] = pageId;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const [src] = reactExports.useState(t1);
  let t2;
  if ($[2] !== pageId) {
    t2 = (el) => {
      if (!el) {
        return;
      }
      let reported = -1;
      const report = () => {
        let id;
        try {
          id = el.getWebContentsId();
        } catch {
          return;
        }
        if (id === reported) {
          return;
        }
        reported = id;
        window.api.browserGuestAttached(pageId, id).catch(_temp3);
      };
      el.addEventListener("did-attach", report);
      el.addEventListener("dom-ready", report);
      return () => {
        el.removeEventListener("did-attach", report);
        el.removeEventListener("dom-ready", report);
      };
    };
    $[2] = pageId;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  const ref = t2;
  const t3 = BROWSER_PAGE_TAG + pageId;
  let t4;
  if ($[4] !== pageId || $[5] !== ref || $[6] !== src || $[7] !== t3) {
    const props = {
      ref,
      "data-page": pageId,
      partition: t3,
      src,
      allowpopups: "true"
    };
    t4 = reactExports.createElement("webview", props);
    $[4] = pageId;
    $[5] = ref;
    $[6] = src;
    $[7] = t3;
    $[8] = t4;
  } else {
    t4 = $[8];
  }
  return t4;
});
function firstSrc(pageId) {
  const pages = Object.values(useStore.getState().browserPages).flat();
  return pages.find((p) => p.id === pageId)?.url || "about:blank";
}
function useAgentFocusGuard() {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = [];
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  reactExports.useEffect(_temp4, t0);
}
function _temp4() {
  const pressedAt = /* @__PURE__ */ new Map();
  const watches = /* @__PURE__ */ new Map();
  const agentPressed = (pageId) => {
    const held = Object.values(useStore.getState().browserPages).some((ps) => ps.some((p) => p.id === pageId && p.control === "agent"));
    return held && Date.now() - (pressedAt.get(pageId) ?? 0) < PRESS_TAKES_MS;
  };
  const off = useStore.subscribe((s, prev) => {
    if (s.browserCursor === prev.browserCursor) {
      return;
    }
    for (const [pageId_0, c] of Object.entries(s.browserCursor)) {
      if (!c.press || c === prev.browserCursor[pageId_0]) {
        continue;
      }
      pressedAt.set(pageId_0, Date.now());
      watches.get(pageId_0)?.();
      watches.set(pageId_0, keepUsersPage(pageId_0, agentPressed, PRESS_TAKES_MS));
    }
  });
  const unguard = guardAppFocus(agentPressed);
  return () => {
    off();
    unguard();
    for (const stop of watches.values()) {
      stop();
    }
  };
}
function useHostPlacement(host, pages) {
  const $ = compilerRuntimeExports.c(9);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ new Map();
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  const last = reactExports.useRef(t0);
  const reported = reactExports.useRef(void 0);
  let t1;
  if ($[1] !== pages) {
    t1 = pages.map(_temp5).join(" ");
    $[1] = pages;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  const key = t1;
  let t2;
  if ($[3] !== host || $[4] !== pages) {
    t2 = () => {
      let frame = 0;
      const tick = () => {
        frame = 0;
        const slot = visibleSlot();
        writePlaces(host.current, placePages(pages, slot, last.current, windowSize()), last.current);
        writeLayer(host.current);
        const now = slot?.pageId ?? null;
        if (now !== reported.current) {
          window.api.browserShown(now).catch(_temp6);
        }
        reported.current = now;
        if (browserSlot()) {
          frame = requestAnimationFrame(tick);
        }
      };
      const kick = () => {
        cancelAnimationFrame(frame);
        tick();
      };
      tick();
      const off = subscribeBrowserSlot(kick);
      window.addEventListener("resize", kick);
      return () => {
        cancelAnimationFrame(frame);
        off();
        window.removeEventListener("resize", kick);
      };
    };
    $[3] = host;
    $[4] = pages;
    $[5] = t2;
  } else {
    t2 = $[5];
  }
  let t3;
  if ($[6] !== host || $[7] !== key) {
    t3 = [host, key];
    $[6] = host;
    $[7] = key;
    $[8] = t3;
  } else {
    t3 = $[8];
  }
  reactExports.useEffect(t2, t3);
}
function _temp6() {
}
function _temp5(p) {
  return `${p.id}:${p.jar}=${p.viewport ? `${p.viewport.width}x${p.viewport.height ?? ""}@${p.zoom}` : ""}`;
}
function visibleSlot() {
  const slot = browserSlot();
  if (!slot) return null;
  const visible = typeof slot.el.checkVisibility !== "function" || slot.el.checkVisibility({
    visibilityProperty: true
  });
  const rect = layoutRect(slot.el);
  if (!visible || rect.width <= 0 || rect.height <= 0) return null;
  return {
    pageId: slot.pageId,
    rect
  };
}
function windowSize() {
  const z = docZoom();
  return {
    width: window.innerWidth / z,
    height: window.innerHeight / z
  };
}
function writePlaces(host, places, last) {
  if (!host) return;
  for (const el of host.querySelectorAll("webview[data-page]")) {
    const id = el.dataset["page"] ?? "";
    const place = places.get(id);
    if (!place) continue;
    last.set(id, place.slot);
    writeCss(el, boxCss(place));
    const shown = place.shown ? "1" : "0";
    if (el.dataset["shown"] === shown) continue;
    el.dataset["shown"] = shown;
    el.tabIndex = place.shown ? 0 : -1;
    el.setAttribute("aria-hidden", String(!place.shown));
    if (place.shown) el.dataset["region"] = "panel";
    else delete el.dataset["region"];
  }
  const ground = host.querySelector(".brw-ground");
  if (ground) writeGround(ground, groundRect(places));
}
function writeLayer(host) {
  const over = browserSlot()?.el.closest(".ladder-float, .ladder-popover");
  const layer = over ? over.classList.contains("ladder-float") ? "float" : "popover" : "dock";
  if (host && host.dataset["layer"] !== layer) host.dataset["layer"] = layer;
}
function writeGround(ground, rect) {
  if (ground.hidden !== (rect === null)) ground.hidden = rect === null;
  if (rect) writeCss(ground, rectCss(rect));
}
function writeCss(el, css) {
  if (el.dataset["box"] === css) return;
  el.dataset["box"] = css;
  el.style.cssText = css;
}
const rectCss = ({
  x,
  y,
  width,
  height
}) => `left:${x}px;top:${y}px;width:${width}px;height:${height}px`;
const boxCss = ({
  box,
  scale
}) => scale < 1 ? `${rectCss(box)};transform:scale(${scale});transform-origin:0 0` : rectCss(box);
function _temp3() {
}
function newPageIn(s, sessionId) {
  if ((s.browserPages[sessionId]?.length ?? 0) < BROWSER_PAGE_LIMIT) void s.newBrowserPage(sessionId);
}
export {
  narrateAction as $,
  sessionAsk as A,
  BrowserHost as B,
  useNow as C,
  sessionAsks as D,
  childrenOf as E,
  statusVerb as F,
  PersonGlyph as G,
  HeadButton as H,
  ItemHead as I,
  CommandGlyph as J,
  familyRelation as K,
  ListToggle as L,
  modelName as M,
  markLabel as N,
  TrashGlyph as O,
  PlacementSwitcher as P,
  fmtTokens as Q,
  RenameableName as R,
  SurfaceHead as S,
  TermRow as T,
  FileChip as U,
  dotClass as V,
  WorktreeTag as W,
  XGlyph as X,
  fmtDuration$1 as Y,
  cardAsk as Z,
  clip as _,
  SmartRunRowView as a,
  parseStartResult as a0,
  phaseSpineFills as a1,
  phaseReading as a2,
  formatDuration as a3,
  formatStopwatch as a4,
  progressPhrase as a5,
  toolDoing as a6,
  WIDE_PHRASE as a7,
  GIST_CUT as a8,
  WINDOW_GLYPH as a9,
  steerPlaceholder as aA,
  liveBackgroundTasks as aB,
  heldTip as aC,
  browserFocused as aD,
  workflowAgentRowStatus as aa,
  agentFigures as ab,
  EqBars as ac,
  STATUS_WORD as ad,
  DelegatedTask as ae,
  wfModelLabel as af,
  workflowAgentsByPosition as ag,
  tokensShort as ah,
  loosePhaseAgents as ai,
  workflowModelReading as aj,
  workflowAgent as ak,
  pendingAsks as al,
  knowsForeground as am,
  PageList as an,
  dayLabel as ao,
  timeLabel as ap,
  fmtDuration as aq,
  readyAddress as ar,
  fmtElapsed as as,
  effectiveStepStates as at,
  runFolder as au,
  runDisabledReason as av,
  stateWord as aw,
  runVerb as ax,
  OpenMark as ay,
  stopRunTip as az,
  asksFirst as b,
  HEAD_MARK as c,
  TermViewActions as d,
  RunOutput as e,
  RunHeadButtons as f,
  SmartRunMark as g,
  RunHeadState as h,
  PageColumn as i,
  PageView as j,
  useEffortLevel as k,
  TasksRoster as l,
  modelShortLabel as m,
  newPageIn as n,
  orderAgents as o,
  TaskDetailView as p,
  listedModel as q,
  rosterItems as r,
  shellState as s,
  target as t,
  useShallow as u,
  verbsForCard as v,
  tasksActive as w,
  needLabel as x,
  rosterGlyph as y,
  effectiveStatus as z
};
