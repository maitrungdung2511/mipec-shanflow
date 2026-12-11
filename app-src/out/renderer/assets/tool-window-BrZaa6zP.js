const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./TermViewport-CybfB9Ql.js","./index-DP_3JS2N.js","./index-DQloL7v3.css","./antigravity-C9L8UPkJ.js","./TermViewport-oZJEQQr3.css"])))=>i.map(i=>d[i]);
import { r as reactExports, g as compilerRuntimeExports, j as jsxRuntimeExports, t as Facts, _ as __vitePreload, N as docZoom, a4 as bindBrowserStore, a5 as pageTitle, a6 as engineName, x as trace, a7 as MarkdownText, a8 as ToolMark, C as ReactDOM, D as React } from "./index-DP_3JS2N.js";
import { S as SurfaceHead, T as TermRow, s as shellState, a as SmartRunRowView, b as asksFirst, W as WorktreeTag, R as RenameableName, H as HeadButton, c as HEAD_MARK, I as ItemHead, d as TermViewActions, e as RunOutput, f as RunHeadButtons, g as SmartRunMark, h as RunHeadState, L as ListToggle, i as PageColumn, j as PageView, B as BrowserHost, n as newPageIn, o as orderAgents, v as verbsForCard, t as target, k as useEffortLevel, r as rosterItems, l as TasksRoster, p as TaskDetailView } from "./newPage-BQLfLZgv.js";
import { p as pressed } from "./toolKeys-DKbRHt9r.js";
import { g as create, h as bindTermHosts, i as disposeHostsWhere, j as dispatchPty, d as disposeHost, k as exitLabel, T as TERM_COL_OPEN, D as DragEdge, l as TERM_COL_MAX, m as TERM_COL_MIN, n as createBrowserAnnotateSlice, p as createBrowserMenuSlice, q as createBrowserPagesSlice, s as browserAnnotateEvents, u as browserMenuEvents, v as browserPagesEvents, w as browserShownId, x as markTaskStopped, y as topLevelAgents, z as findTask, B as stopTasksOnInterrupt, C as foldWorkflowPlan, E as foldTaskEvent, F as userTurnCount, G as historyToThreadItems, H as effortTarget, I as taskLive } from "./antigravity-C9L8UPkJ.js";
import { a as applyToolWindowSettings } from "./windowSettings-hWHBF-vR.js";
import "./useConfirmKeys-BulFZVo3.js";
const listeners = /* @__PURE__ */ new Set();
function useToolPush(handler) {
  const ref = reactExports.useRef(handler);
  ref.current = handler;
  reactExports.useEffect(() => {
    const l = (p) => ref.current(p);
    listeners.add(l);
    return () => void listeners.delete(l);
  }, []);
}
function startToolPush(onBound) {
  const off = window.api.onToolPush((p) => {
    if (p.kind === "bound") onBound(p.scope);
    for (const l of listeners) l(p);
  });
  void window.api.toolWindowReady();
  return off;
}
const TOOL_NAME = {
  files: "Tệp",
  changes: "Thay đổi",
  terminal: "Terminal",
  browser: "Trình duyệt",
  tasks: "Tác vụ nền"
};
function ToolWindowFrame(t0) {
  const $ = compilerRuntimeExports.c(31);
  const {
    tool: tool2,
    scope,
    title,
    lead,
    aside,
    offered,
    waiting,
    actions,
    back,
    beforeBack,
    children
  } = t0;
  let t1;
  if ($[0] !== beforeBack || $[1] !== scope || $[2] !== tool2) {
    t1 = (m) => {
      if (m === "window" || m === "popover" || m === "bottom" || !scope) {
        return;
      }
      const place = () => void window.api.placeTool(tool2, scope, m);
      if (beforeBack) {
        beforeBack().then(place);
      } else {
        place();
      }
    };
    $[0] = beforeBack;
    $[1] = scope;
    $[2] = tool2;
    $[3] = t1;
  } else {
    t1 = $[3];
  }
  const toMain = t1;
  const t2 = title ?? TOOL_NAME[tool2];
  let t3;
  if ($[4] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tw-title", children: t2 });
    $[4] = t2;
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  let t4;
  if ($[6] !== lead || $[7] !== t3) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      lead,
      t3
    ] });
    $[6] = lead;
    $[7] = t3;
    $[8] = t4;
  } else {
    t4 = $[8];
  }
  let t5;
  if ($[9] !== offered) {
    t5 = [...offered, "window"];
    $[9] = offered;
    $[10] = t5;
  } else {
    t5 = $[10];
  }
  const t6 = `Vị trí ${TOOL_NAME[tool2]}`;
  let t7;
  if ($[11] !== actions || $[12] !== back || $[13] !== t4 || $[14] !== t5 || $[15] !== t6 || $[16] !== toMain || $[17] !== waiting) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx(SurfaceHead, { dock: true, title: t4, actions, placement: "window", allowedModes: t5, onPlacement: toMain, back, switcherLabel: t6, waiting });
    $[11] = actions;
    $[12] = back;
    $[13] = t4;
    $[14] = t5;
    $[15] = t6;
    $[16] = toMain;
    $[17] = waiting;
    $[18] = t7;
  } else {
    t7 = $[18];
  }
  let t8;
  if ($[19] !== children) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tw-body", children });
    $[19] = children;
    $[20] = t8;
  } else {
    t8 = $[20];
  }
  let t9;
  if ($[21] !== t7 || $[22] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t7,
      t8
    ] });
    $[21] = t7;
    $[22] = t8;
    $[23] = t9;
  } else {
    t9 = $[23];
  }
  const main = t9;
  const t10 = aside ? "tw-frame has-aside" : "tw-frame";
  let t11;
  if ($[24] !== aside || $[25] !== main) {
    t11 = aside ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tw-aside", children: aside }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tw-main", children: main })
    ] }) : main;
    $[24] = aside;
    $[25] = main;
    $[26] = t11;
  } else {
    t11 = $[26];
  }
  let t12;
  if ($[27] !== t10 || $[28] !== t11 || $[29] !== tool2) {
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: t10, "data-tool": tool2, children: t11 });
    $[27] = t10;
    $[28] = t11;
    $[29] = tool2;
    $[30] = t12;
  } else {
    t12 = $[30];
  }
  return t12;
}
const EMPTY = {
  scope: null,
  projectName: "",
  terminals: [],
  runs: [],
  runOutput: {},
  pending: {},
  sel: null
};
const useTerminalWindow = create(() => ({
  ...EMPTY
}));
const set = useTerminalWindow.setState;
const get = useTerminalWindow.getState;
function firstShell(s, terminals) {
  const own = terminals.filter((t) => t.sessionId === s.scope?.sessionId);
  const pick = own.find((t) => !t.exit) ?? own[0] ?? terminals.find((t) => !t.exit) ?? terminals[0];
  return pick ? {
    kind: "shell",
    id: pick.terminalId
  } : null;
}
function stillListed(sel, s) {
  if (!sel) return false;
  return sel.kind === "shell" ? s.terminals.some((t) => t.terminalId === sel.id) : s.runs.some((r) => r.id === sel.id);
}
function applyRoster(projectName, terminals) {
  const s = get();
  const live = new Set(terminals.map((t) => t.terminalId));
  disposeHostsWhere((id) => !live.has(id));
  const keep = s.sel?.kind === "run" || stillListed(s.sel, {
    terminals,
    runs: s.runs
  });
  set({
    projectName,
    terminals,
    sel: keep ? s.sel : firstShell(s, terminals)
  });
}
function applyRuns(event) {
  if (event.type === "smartrun.output") {
    const out = (get().runOutput[event.runId] ?? "") + event.chunk;
    return set((s2) => ({
      runOutput: {
        ...s2.runOutput,
        [event.runId]: out.slice(-1e5)
      }
    }));
  }
  const pending = {
    ...get().pending
  };
  for (const run of event.runs) {
    const p = pending[run.id];
    if (p === "starting" && run.status !== "idle" || p === "stopping" && run.status !== "running") delete pending[run.id];
  }
  const s = get();
  const gone = s.sel?.kind === "run" && !event.runs.some((r) => r.id === s.sel?.id);
  set({
    runs: event.runs,
    pending,
    sel: gone ? firstShell(s, s.terminals) : s.sel
  });
}
function applyTerminalPush(push) {
  if (push.tool !== "terminal") return;
  if (push.kind === "bound") {
    if (push.scope.kind !== "project" || push.scope.projectId === get().scope?.projectId) return;
    disposeHostsWhere(() => true);
    return set({
      ...EMPTY,
      scope: push.scope,
      sel: push.scope.focus ?? null
    });
  }
  if (push.kind === "roster") return applyRoster(push.projectName, push.terminals);
  if (push.kind === "pty") return dispatchPty(push.msg);
  applyRuns(push.event);
}
function selectInWindow(sel) {
  set({
    sel
  });
}
function markRunPending(runId, p) {
  set((s) => ({
    pending: {
      ...s.pending,
      [runId]: p
    }
  }));
}
function clearRunPending(runId, p) {
  set((s) => {
    if (s.pending[runId] !== p) return s;
    const {
      [runId]: _p,
      ...pending
    } = s.pending;
    return {
      pending
    };
  });
}
bindTermHosts({
  listen: () => {
  },
  state: (terminalId, patch) => set((s) => ({
    terminals: s.terminals.map((t) => t.terminalId === terminalId ? {
      ...t,
      ...patch
    } : t)
  })),
  exitOf: (terminalId) => get().terminals.find((t) => t.terminalId === terminalId)?.exit
});
const NOTE_MS = 4e3;
const OPEN_NOTE = {
  limit: "Số lượng có giới hạn — tối đa 6 shell cho mỗi dự án, không phải trình ghép kênh. Hãy đóng một shell để mở shell khác.",
  "no-pty": "Terminal không khả dụng — shell chưa được tích hợp trong bản dựng này.",
  "spawn-failed": "Shell chưa khởi chạy được — hãy thử lại",
  "session-not-found": "Phiên này chưa sẵn sàng để mở shell"
};
function runSmartRunInWindow(run) {
  markRunPending(run.id, "starting");
  void window.api.runSmartRun(run.id);
}
function stopSmartRunInWindow(run) {
  markRunPending(run.id, "stopping");
  void window.api.stopSmartRun(run.id);
}
function restartSmartRunInWindow(run) {
  markRunPending(run.id, "restarting");
  void window.api.restartSmartRun(run.id).catch(() => {
  }).finally(() => clearRunPending(run.id, "restarting"));
}
const openRunAddressInWindow = (url) => void window.open(url);
const RISK_WAITS = "Chạy từ cửa sổ chính";
function TerminalWindowList() {
  const $ = compilerRuntimeExports.c(35);
  const {
    terminals,
    runs,
    pending,
    sel,
    scope
  } = useTerminalWindow();
  const [note, setNote] = reactExports.useState(null);
  let t0;
  let t1;
  if ($[0] !== note) {
    t0 = () => {
      if (!note) {
        return;
      }
      const t = setTimeout(() => setNote(null), NOTE_MS);
      return () => clearTimeout(t);
    };
    t1 = [note];
    $[0] = note;
    $[1] = t0;
    $[2] = t1;
  } else {
    t0 = $[1];
    t1 = $[2];
  }
  reactExports.useEffect(t0, t1);
  let t2;
  if ($[3] !== scope) {
    t2 = async () => {
      if (!scope) {
        return;
      }
      const res = await window.api.openTerminal(scope.sessionId, {
        cols: 80,
        rows: 24
      }).catch(_temp$6);
      if (res && "terminalId" in res) {
        selectInWindow({
          kind: "shell",
          id: res.terminalId
        });
      } else {
        setNote(OPEN_NOTE[res?.reason ?? "no-pty"] ?? null);
      }
    };
    $[3] = scope;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  const onNew = t2;
  let t3;
  if ($[5] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "t-grp", children: "Terminal" });
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  let t4;
  if ($[6] !== sel || $[7] !== terminals) {
    let t52;
    if ($[9] !== sel) {
      t52 = (t_0) => /* @__PURE__ */ jsxRuntimeExports.jsx(TermRow, { info: t_0, state: shellState(t_0), selected: sel?.kind === "shell" && sel.id === t_0.terminalId, onOpen: () => selectInWindow({
        kind: "shell",
        id: t_0.terminalId
      }), onRename: (name) => void window.api.renameTerminal(t_0.terminalId, name), onRemove: t_0.exit ? () => {
        disposeHost(t_0.terminalId);
        window.api.closeTerminal(t_0.terminalId);
      } : void 0 }, t_0.terminalId);
      $[9] = sel;
      $[10] = t52;
    } else {
      t52 = $[10];
    }
    t4 = terminals.map(t52);
    $[6] = sel;
    $[7] = terminals;
    $[8] = t4;
  } else {
    t4 = $[8];
  }
  let t5;
  if ($[11] !== onNew) {
    t5 = () => void onNew();
    $[11] = onNew;
    $[12] = t5;
  } else {
    t5 = $[12];
  }
  let t6;
  if ($[13] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "np", children: "＋" });
    $[13] = t6;
  } else {
    t6 = $[13];
  }
  let t7;
  if ($[14] !== t5) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "term-row new", onClick: t5, children: [
      t6,
      "Terminal mới"
    ] });
    $[14] = t5;
    $[15] = t7;
  } else {
    t7 = $[15];
  }
  let t8;
  if ($[16] !== note) {
    t8 = note && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "term-note", role: "status", children: note });
    $[16] = note;
    $[17] = t8;
  } else {
    t8 = $[17];
  }
  let t9;
  if ($[18] !== t4 || $[19] !== t7 || $[20] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "term-group", role: "group", "aria-label": "Terminal", children: [
      t3,
      t4,
      t7,
      t8
    ] });
    $[18] = t4;
    $[19] = t7;
    $[20] = t8;
    $[21] = t9;
  } else {
    t9 = $[21];
  }
  let t10;
  if ($[22] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "t-grp", children: "Chạy thông minh" });
    $[22] = t10;
  } else {
    t10 = $[22];
  }
  let t11;
  if ($[23] !== pending || $[24] !== runs || $[25] !== sel) {
    let t122;
    if ($[27] !== pending || $[28] !== sel) {
      t122 = (run) => /* @__PURE__ */ jsxRuntimeExports.jsx(SmartRunRowView, { run, pending: pending[run.id], selected: sel?.kind === "run" && sel.id === run.id, onOpen: () => selectInWindow({
        kind: "run",
        id: run.id
      }), onRun: () => runSmartRunInWindow(run), onStop: () => stopSmartRunInWindow(run), onOpenAddress: openRunAddressInWindow, runWaiting: asksFirst(run) ? RISK_WAITS : void 0, worktree: run.worktree?.name }, run.id);
      $[27] = pending;
      $[28] = sel;
      $[29] = t122;
    } else {
      t122 = $[29];
    }
    t11 = runs.map(t122);
    $[23] = pending;
    $[24] = runs;
    $[25] = sel;
    $[26] = t11;
  } else {
    t11 = $[26];
  }
  let t12;
  if ($[30] !== t11) {
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "srun-group", role: "group", "aria-label": "Chạy thông minh", children: [
      t10,
      t11
    ] });
    $[30] = t11;
    $[31] = t12;
  } else {
    t12 = $[31];
  }
  let t13;
  if ($[32] !== t12 || $[33] !== t9) {
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "tw-list t-list", "aria-label": "Terminal", children: [
      t9,
      t12
    ] });
    $[32] = t12;
    $[33] = t9;
    $[34] = t13;
  } else {
    t13 = $[34];
  }
  return t13;
}
function _temp$6() {
  return null;
}
function TermTitle(t0) {
  const $ = compilerRuntimeExports.c(13);
  const {
    info,
    onRename
  } = t0;
  const {
    exit
  } = info;
  const crashed = exit != null && exit.code != null && exit.code !== 0;
  const t1 = info.worktree === info.name;
  let t2;
  if ($[0] !== info.worktree || $[1] !== t1) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx(WorktreeTag, { name: info.worktree, bare: t1 });
    $[0] = info.worktree;
    $[1] = t1;
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  let t3;
  if ($[3] !== info.name || $[4] !== onRename || $[5] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx(RenameableName, { name: info.name, editTitle: "Đổi tên terminal", onCommit: onRename, after: t2 });
    $[3] = info.name;
    $[4] = onRename;
    $[5] = t2;
    $[6] = t3;
  } else {
    t3 = $[6];
  }
  let t4;
  if ($[7] !== crashed || $[8] !== exit) {
    t4 = exit && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "td-out", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `exit-tag${crashed ? " crash" : ""}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Facts, { text: exitLabel(exit.code) }) }) });
    $[7] = crashed;
    $[8] = exit;
    $[9] = t4;
  } else {
    t4 = $[9];
  }
  let t5;
  if ($[10] !== t3 || $[11] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t3,
      t4
    ] });
    $[10] = t3;
    $[11] = t4;
    $[12] = t5;
  } else {
    t5 = $[12];
  }
  return t5;
}
const TermViewport = reactExports.lazy(() => __vitePreload(() => import("./TermViewport-CybfB9Ql.js"), true ? __vite__mapDeps([0,1,2,3,4]) : void 0, import.meta.url).then((m) => ({
  default: m.TermViewport
})));
function TerminalWindowDetail() {
  const $ = compilerRuntimeExports.c(5);
  const shell = useTerminalWindow(_temp$5);
  const run = useTerminalWindow(_temp2$3);
  if (shell) {
    let t02;
    if ($[0] !== shell) {
      t02 = /* @__PURE__ */ jsxRuntimeExports.jsx(ShellDetail, { info: shell }, shell.terminalId);
      $[0] = shell;
      $[1] = t02;
    } else {
      t02 = $[1];
    }
    return t02;
  }
  if (run) {
    let t02;
    if ($[2] !== run) {
      t02 = /* @__PURE__ */ jsxRuntimeExports.jsx(RunDetail, { run });
      $[2] = run;
      $[3] = t02;
    } else {
      t02 = $[3];
    }
    return t02;
  }
  let t0;
  if ($[4] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tw-detail", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tw-empty", children: "Chưa có terminal nào mở — Terminal mới sẽ mở một terminal trong dự án" }) });
    $[4] = t0;
  } else {
    t0 = $[4];
  }
  return t0;
}
function _temp2$3(s_0) {
  return s_0.sel?.kind === "run" ? s_0.runs.find((r) => r.id === s_0.sel?.id) : void 0;
}
function _temp$5(s) {
  return s.sel?.kind === "shell" ? s.terminals.find((t) => t.terminalId === s.sel?.id) : void 0;
}
function ShellDetail(t0) {
  const $ = compilerRuntimeExports.c(31);
  const {
    info
  } = t0;
  const [src, setSrc] = reactExports.useState(false);
  let t1;
  if ($[0] !== info.sessionId) {
    t1 = (kind) => (text) => void window.api.toMainWindow({
      kind,
      sessionId: info.sessionId,
      text
    });
    $[0] = info.sessionId;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const toMain = t1;
  const t2 = `tw-detail term-detail${info.exit ? " exited" : ""}`;
  let t3;
  if ($[2] !== info.exit || $[3] !== info.terminalId) {
    t3 = info.exit && /* @__PURE__ */ jsxRuntimeExports.jsx(HeadButton, { label: "Gỡ bỏ", last: true, onClick: () => {
      disposeHost(info.terminalId);
      window.api.closeTerminal(info.terminalId);
    }, children: HEAD_MARK.trash });
    $[2] = info.exit;
    $[3] = info.terminalId;
    $[4] = t3;
  } else {
    t3 = $[4];
  }
  let t4;
  if ($[5] !== info.terminalId) {
    t4 = (name) => void window.api.renameTerminal(info.terminalId, name);
    $[5] = info.terminalId;
    $[6] = t4;
  } else {
    t4 = $[6];
  }
  let t5;
  if ($[7] !== info || $[8] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx(TermTitle, { info, onRename: t4 });
    $[7] = info;
    $[8] = t4;
    $[9] = t5;
  } else {
    t5 = $[9];
  }
  let t6;
  if ($[10] !== t3 || $[11] !== t5) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx(ItemHead, { buttons: t3, children: t5 });
    $[10] = t3;
    $[11] = t5;
    $[12] = t6;
  } else {
    t6 = $[12];
  }
  let t7;
  if ($[13] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "term-view" });
    $[13] = t7;
  } else {
    t7 = $[13];
  }
  let t8;
  if ($[14] !== info.terminalId) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx(reactExports.Suspense, { fallback: t7, children: /* @__PURE__ */ jsxRuntimeExports.jsx(TermViewport, { terminalId: info.terminalId }) });
    $[14] = info.terminalId;
    $[15] = t8;
  } else {
    t8 = $[15];
  }
  let t10;
  let t9;
  if ($[16] !== toMain) {
    t9 = toMain("quote");
    t10 = toMain("aside");
    $[16] = toMain;
    $[17] = t10;
    $[18] = t9;
  } else {
    t10 = $[17];
    t9 = $[18];
  }
  let t11;
  if ($[19] !== info || $[20] !== src || $[21] !== t10 || $[22] !== t9) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsx(TermViewActions, { info, onQuote: t9, onAside: t10, src, onSrc: setSrc });
    $[19] = info;
    $[20] = src;
    $[21] = t10;
    $[22] = t9;
    $[23] = t11;
  } else {
    t11 = $[23];
  }
  let t12;
  if ($[24] !== t11 || $[25] !== t8) {
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "term-stage", children: [
      t8,
      t11
    ] });
    $[24] = t11;
    $[25] = t8;
    $[26] = t12;
  } else {
    t12 = $[26];
  }
  let t13;
  if ($[27] !== t12 || $[28] !== t2 || $[29] !== t6) {
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t2, children: [
      t6,
      t12
    ] });
    $[27] = t12;
    $[28] = t2;
    $[29] = t6;
    $[30] = t13;
  } else {
    t13 = $[30];
  }
  return t13;
}
function RunDetail(t0) {
  const $ = compilerRuntimeExports.c(40);
  const {
    run
  } = t0;
  let t1;
  if ($[0] !== run.id) {
    t1 = (s) => s.runOutput[run.id] ?? "";
    $[0] = run.id;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const output = useTerminalWindow(t1);
  let t2;
  if ($[2] !== run.id) {
    t2 = (s_0) => s_0.pending[run.id];
    $[2] = run.id;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  const pending = useTerminalWindow(t2);
  const sessionId = useTerminalWindow(_temp3$1);
  const live = run.status === "running";
  const t3 = asksFirst(run) ? RISK_WAITS : void 0;
  let t4;
  let t5;
  let t6;
  if ($[4] !== run) {
    t4 = () => runSmartRunInWindow(run);
    t5 = () => stopSmartRunInWindow(run);
    t6 = () => restartSmartRunInWindow(run);
    $[4] = run;
    $[5] = t4;
    $[6] = t5;
    $[7] = t6;
  } else {
    t4 = $[5];
    t5 = $[6];
    t6 = $[7];
  }
  let t7;
  if ($[8] !== run.id || $[9] !== sessionId) {
    t7 = () => void window.api.toMainWindow({
      kind: "edit-run",
      sessionId,
      runId: run.id
    });
    $[8] = run.id;
    $[9] = sessionId;
    $[10] = t7;
  } else {
    t7 = $[10];
  }
  let t8;
  if ($[11] !== t4 || $[12] !== t5 || $[13] !== t6 || $[14] !== t7) {
    t8 = {
      onRun: t4,
      onStop: t5,
      onRestart: t6,
      onEdit: t7
    };
    $[11] = t4;
    $[12] = t5;
    $[13] = t6;
    $[14] = t7;
    $[15] = t8;
  } else {
    t8 = $[15];
  }
  let t9;
  if ($[16] !== pending || $[17] !== run || $[18] !== t3 || $[19] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsx(RunHeadButtons, { run, pending, runWaiting: t3, handlers: t8 });
    $[16] = pending;
    $[17] = run;
    $[18] = t3;
    $[19] = t8;
    $[20] = t9;
  } else {
    t9 = $[20];
  }
  let t10;
  if ($[21] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "t-ic", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SmartRunMark, {}) });
    $[21] = t10;
  } else {
    t10 = $[21];
  }
  let t11;
  if ($[22] !== run.name) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "nm", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "pname", children: run.name }) });
    $[22] = run.name;
    $[23] = t11;
  } else {
    t11 = $[23];
  }
  let t12;
  if ($[24] !== pending || $[25] !== run) {
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsx(RunHeadState, { run, pending, className: "run-state", onOpenAddress: openRunAddressInWindow });
    $[24] = pending;
    $[25] = run;
    $[26] = t12;
  } else {
    t12 = $[26];
  }
  let t13;
  if ($[27] !== t11 || $[28] !== t12 || $[29] !== t9) {
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsxs(ItemHead, { buttons: t9, children: [
      t10,
      t11,
      t12
    ] });
    $[27] = t11;
    $[28] = t12;
    $[29] = t9;
    $[30] = t13;
  } else {
    t13 = $[30];
  }
  let t14;
  if ($[31] !== output) {
    t14 = output ? [{
      text: output
    }] : [];
    $[31] = output;
    $[32] = t14;
  } else {
    t14 = $[32];
  }
  let t15;
  if ($[33] !== live || $[34] !== run.id || $[35] !== t14) {
    t15 = /* @__PURE__ */ jsxRuntimeExports.jsx(RunOutput, { parts: t14, live }, run.id);
    $[33] = live;
    $[34] = run.id;
    $[35] = t14;
    $[36] = t15;
  } else {
    t15 = $[36];
  }
  let t16;
  if ($[37] !== t13 || $[38] !== t15) {
    t16 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tw-detail term-detail", children: [
      t13,
      t15
    ] });
    $[37] = t13;
    $[38] = t15;
    $[39] = t16;
  } else {
    t16 = $[39];
  }
  return t16;
}
function _temp3$1(s_1) {
  return s_1.scope.sessionId;
}
function TerminalWindowApp(t0) {
  const $ = compilerRuntimeExports.c(22);
  const {
    scope
  } = t0;
  useToolPush(applyTerminalPush);
  const projectName = useTerminalWindow(_temp$4);
  const [colW, setColW] = reactExports.useState(TERM_COL_OPEN);
  const split = reactExports.useRef(null);
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = [];
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  reactExports.useEffect(_temp3, t1);
  let t2;
  if ($[1] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = ["float", "dock", "full"];
    $[1] = t2;
  } else {
    t2 = $[1];
  }
  let t3;
  if ($[2] !== projectName) {
    t3 = projectName && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "tw-proj", children: [
      " — ",
      projectName
    ] });
    $[2] = projectName;
    $[3] = t3;
  } else {
    t3 = $[3];
  }
  let t4;
  if ($[4] !== t3) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      "Terminal",
      t3
    ] });
    $[4] = t3;
    $[5] = t4;
  } else {
    t4 = $[5];
  }
  const t5 = `${colW}px`;
  let t6;
  if ($[6] !== t5) {
    t6 = {
      "--term-col-w": t5
    };
    $[6] = t5;
    $[7] = t6;
  } else {
    t6 = $[7];
  }
  const t7 = t6;
  let t8;
  let t9;
  if ($[8] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx(TerminalWindowList, {});
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsx(TerminalWindowDetail, {});
    $[8] = t8;
    $[9] = t9;
  } else {
    t8 = $[8];
    t9 = $[9];
  }
  let t10;
  if ($[10] !== colW) {
    t10 = () => (split.current?.querySelector(".tw-list")?.getBoundingClientRect().width ?? colW * docZoom()) / docZoom();
    $[10] = colW;
    $[11] = t10;
  } else {
    t10 = $[11];
  }
  let t11;
  if ($[12] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t11 = (px) => setColW(px ?? TERM_COL_OPEN);
    $[12] = t11;
  } else {
    t11 = $[12];
  }
  let t12;
  if ($[13] !== t10) {
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsx(DragEdge, { side: "right", className: "tw-col-edge", label: "Thay đổi kích thước danh sách", min: _temp4, max: _temp5, width: t10, set: t11 });
    $[13] = t10;
    $[14] = t12;
  } else {
    t12 = $[14];
  }
  let t13;
  if ($[15] !== t12 || $[16] !== t7) {
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref: split, className: "tw-split", style: t7, children: [
      t8,
      t9,
      t12
    ] });
    $[15] = t12;
    $[16] = t7;
    $[17] = t13;
  } else {
    t13 = $[17];
  }
  let t14;
  if ($[18] !== scope || $[19] !== t13 || $[20] !== t4) {
    t14 = /* @__PURE__ */ jsxRuntimeExports.jsx(ToolWindowFrame, { tool: "terminal", scope, offered: t2, title: t4, children: t13 });
    $[18] = scope;
    $[19] = t13;
    $[20] = t4;
    $[21] = t14;
  } else {
    t14 = $[21];
  }
  return t14;
}
function _temp5() {
  return TERM_COL_MAX;
}
function _temp4() {
  return TERM_COL_MIN;
}
function _temp3() {
  const onKey = _temp2$2;
  document.addEventListener("keydown", onKey);
  return () => document.removeEventListener("keydown", onKey);
}
function _temp2$2(e) {
  if (!pressed("rail.terminal", e)) {
    return;
  }
  e.preventDefault();
  window.api.pressToolWindow("terminal");
}
function _temp$4(s) {
  return s.projectName;
}
const api = window.api;
const useWindowBrowser = create()((set2, get2) => ({
  ...createBrowserPagesSlice(set2, get2),
  ...createBrowserMenuSlice(set2, get2),
  ...createBrowserAnnotateSlice(set2, get2),
  sessions: [],
  projects: [],
  smartRuns: {},
  smartRunOutput: {},
  loadSmartRuns: async () => {
  },
  runSmartRun: () => {
  }
}));
const fresh = useWindowBrowser.getState();
bindBrowserStore(useWindowBrowser, {
  overlayAbove: () => false,
  stop: (sessionId) => void api.toMainWindow({
    kind: "stop-turn",
    sessionId
  }).catch(() => {
  }),
  projectSettings: (projectId) => void api.toMainWindow({
    kind: "open-settings",
    projectId,
    section: "browserproj"
  }).catch(() => {
  })
});
const handlers = {
  ...browserPagesEvents,
  ...browserMenuEvents,
  ...browserAnnotateEvents,
  "browser.reveal": (_set, get2, e) => {
    if (e.user) get2().showBrowserPage(e.sessionId, e.pageId);
  }
};
let reading = "";
async function hydrate(sessionId) {
  reading = sessionId;
  useWindowBrowser.getState().disarmAnnotate();
  useWindowBrowser.setState(fresh, true);
  const read = await api.browserWindowPages(sessionId).catch(() => null);
  if (!read || reading !== sessionId) return;
  const {
    session,
    pages,
    front,
    keepCookies,
    downloads
  } = read;
  useWindowBrowser.setState({
    sessions: [session],
    projects: [{
      id: session.projectId,
      ...keepCookies ? {} : {
        browserKeepCookies: false
      }
    }],
    browserPages: {
      [sessionId]: pages
    },
    browserFront: {
      [sessionId]: front
    },
    browserDownloads: {
      [sessionId]: downloads
    }
  });
}
function applyPush(sessionId, push, chord) {
  const {
    getState: get2,
    setState: set2
  } = useWindowBrowser;
  if (push.kind === "event") {
    const handle = handlers[push.event.type];
    return handle(set2, get2, push.event);
  }
  if (push.kind === "chord") return chord(push.chord.code);
  if (push.kind === "show") return get2().showBrowserPage(sessionId, push.pageId);
  get2().selectAddress(sessionId);
}
async function handOff(sessionId) {
  const picked = useWindowBrowser.getState().pickMarks(sessionId);
  if (!picked) return;
  const captures = await Promise.all(picked.captures);
  await api.toMainWindow({
    kind: "browser-marks",
    sessionId,
    marks: picked.marks,
    shots: picked.shots,
    captures
  }).catch(() => {
  });
}
function handOffNow(sessionId) {
  const picked = useWindowBrowser.getState().pickMarks(sessionId);
  if (!picked) return;
  void api.toMainWindow({
    kind: "browser-marks",
    sessionId,
    marks: picked.marks,
    shots: picked.shots,
    captures: picked.taken
  }).catch(() => {
  });
}
useWindowBrowser.subscribe((s, prev) => {
  if (prev.browserAnnot && !s.browserAnnot) void handOff(prev.browserAnnot.sessionId);
});
const NO_PAGES = [];
const ACCEL = window.api.platform === "darwin" ? "metaKey" : "ctrlKey";
function BrowserWindowView(t0) {
  const $ = compilerRuntimeExports.c(46);
  const {
    sessionId
  } = t0;
  const pages = useWindowBrowser((s) => s.browserPages[sessionId]) ?? NO_PAGES;
  let t1;
  if ($[0] !== sessionId) {
    t1 = (s_0) => browserShownId(s_0, sessionId, true);
    $[0] = sessionId;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const id = useWindowBrowser(t1);
  const listOff = useWindowBrowser(_temp$3);
  let t2;
  if ($[2] !== sessionId) {
    t2 = (s_2) => engineName(s_2, sessionId);
    $[2] = sessionId;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  const engine = useWindowBrowser(t2);
  let t3;
  if ($[4] !== id || $[5] !== pages) {
    t3 = pages.find((p) => p.id === id) ?? null;
    $[4] = id;
    $[5] = pages;
    $[6] = t3;
  } else {
    t3 = $[6];
  }
  const page = t3;
  useWindowSession(sessionId);
  let t4;
  let t5;
  if ($[7] !== page) {
    t4 = () => {
      document.title = page ? `${pageTitle(page)} — Trình duyệt` : "Trình duyệt";
    };
    t5 = [page];
    $[7] = page;
    $[8] = t4;
    $[9] = t5;
  } else {
    t4 = $[8];
    t5 = $[9];
  }
  reactExports.useEffect(t4, t5);
  let t6;
  if ($[10] !== engine || $[11] !== pages) {
    t6 = pages.some(_temp2$1) ? `${engine} đang sử dụng trang này` : void 0;
    $[10] = engine;
    $[11] = pages;
    $[12] = t6;
  } else {
    t6 = $[12];
  }
  const reason = t6;
  let t7;
  if ($[13] !== sessionId) {
    t7 = {
      kind: "session",
      sessionId
    };
    $[13] = sessionId;
    $[14] = t7;
  } else {
    t7 = $[14];
  }
  let t8;
  if ($[15] !== listOff || $[16] !== page) {
    t8 = page ? pageTitle(page) : listOff ? "Trình duyệt" : "Trang mới";
    $[15] = listOff;
    $[16] = page;
    $[17] = t8;
  } else {
    t8 = $[17];
  }
  let t9;
  if ($[18] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bw-title", children: t8 });
    $[18] = t8;
    $[19] = t9;
  } else {
    t9 = $[19];
  }
  let t10;
  if ($[20] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t10 = ["dock", "full"];
    $[20] = t10;
  } else {
    t10 = $[20];
  }
  let t11;
  if ($[21] !== reason) {
    t11 = reason ? {
      dock: reason,
      full: reason
    } : void 0;
    $[21] = reason;
    $[22] = t11;
  } else {
    t11 = $[22];
  }
  let t12;
  if ($[23] !== sessionId) {
    t12 = () => handOff(sessionId);
    $[23] = sessionId;
    $[24] = t12;
  } else {
    t12 = $[24];
  }
  let t13;
  if ($[25] !== listOff || $[26] !== page?.id || $[27] !== pages || $[28] !== sessionId) {
    t13 = listOff ? {
      lead: /* @__PURE__ */ jsxRuntimeExports.jsx(ListToggle, {})
    } : {
      aside: /* @__PURE__ */ jsxRuntimeExports.jsx(PageColumn, { sessionId, pages, selected: page?.id ?? null })
    };
    $[25] = listOff;
    $[26] = page?.id;
    $[27] = pages;
    $[28] = sessionId;
    $[29] = t13;
  } else {
    t13 = $[29];
  }
  const t14 = page ? "brw brw-hole" : "brw";
  let t15;
  if ($[30] !== page || $[31] !== sessionId) {
    t15 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bw-body", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PageView, { page, sessionId }) });
    $[30] = page;
    $[31] = sessionId;
    $[32] = t15;
  } else {
    t15 = $[32];
  }
  let t16;
  if ($[33] !== t14 || $[34] !== t15) {
    t16 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: t14, children: t15 });
    $[33] = t14;
    $[34] = t15;
    $[35] = t16;
  } else {
    t16 = $[35];
  }
  let t17;
  if ($[36] !== t11 || $[37] !== t12 || $[38] !== t13 || $[39] !== t16 || $[40] !== t7 || $[41] !== t9) {
    t17 = /* @__PURE__ */ jsxRuntimeExports.jsx(ToolWindowFrame, { tool: "browser", scope: t7, title: t9, offered: t10, waiting: t11, beforeBack: t12, ...t13, children: t16 });
    $[36] = t11;
    $[37] = t12;
    $[38] = t13;
    $[39] = t16;
    $[40] = t7;
    $[41] = t9;
    $[42] = t17;
  } else {
    t17 = $[42];
  }
  let t18;
  if ($[43] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t18 = /* @__PURE__ */ jsxRuntimeExports.jsx(BrowserHost, {});
    $[43] = t18;
  } else {
    t18 = $[43];
  }
  let t19;
  if ($[44] !== t17) {
    t19 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t17,
      t18
    ] });
    $[44] = t17;
    $[45] = t19;
  } else {
    t19 = $[45];
  }
  return t19;
}
function _temp2$1(p_0) {
  return p_0.control === "agent";
}
function _temp$3(s_1) {
  return s_1.browserListOff;
}
function useWindowSession(sessionId) {
  const $ = compilerRuntimeExports.c(8);
  let t0;
  let t1;
  if ($[0] !== sessionId) {
    t0 = () => {
      hydrate(sessionId);
      const away = () => handOffNow(sessionId);
      window.addEventListener("pagehide", away);
      return () => {
        window.removeEventListener("pagehide", away);
        handOff(sessionId);
      };
    };
    t1 = [sessionId];
    $[0] = sessionId;
    $[1] = t0;
    $[2] = t1;
  } else {
    t0 = $[1];
    t1 = $[2];
  }
  reactExports.useEffect(t0, t1);
  let t2;
  if ($[3] !== sessionId) {
    t2 = (push) => {
      if (push.tool === "browser" && push.kind !== "bound") {
        applyPush(sessionId, push, (code) => runKey(sessionId, code));
      }
    };
    $[3] = sessionId;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  useToolPush(t2);
  let t3;
  let t4;
  if ($[5] !== sessionId) {
    t3 = () => {
      const onKey = (e) => {
        const step = pressed("browserBack", e) ? "BracketLeft" : pressed("browserForward", e) ? "BracketRight" : null;
        if (step) {
          e.preventDefault();
          return runKey(sessionId, step);
        }
        if (!e[ACCEL] || e.altKey || !CHROME_KEYS.has(e.code)) {
          return;
        }
        e.preventDefault();
        runKey(sessionId, e.code);
      };
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    };
    t4 = [sessionId];
    $[5] = sessionId;
    $[6] = t3;
    $[7] = t4;
  } else {
    t3 = $[6];
    t4 = $[7];
  }
  reactExports.useEffect(t3, t4);
}
const CHROME_KEYS = /* @__PURE__ */ new Set(["KeyF", "KeyL", "KeyT"]);
function runKey(sessionId, code) {
  const s = useWindowBrowser.getState();
  const shown = browserShownId(s, sessionId, true);
  if (code === "KeyL") return s.selectAddress(sessionId);
  if (code === "KeyT") return newPageIn(s, sessionId);
  if (code === "KeyW") return window.close();
  if (!shown) return;
  if (code === "KeyF") return s.openBrowserFind(shown);
  if (code === "KeyR") return s.navigateBrowser(shown, "reload");
  if (code === "BracketLeft") return s.navigateBrowser(shown, "back");
  if (code === "BracketRight") s.navigateBrowser(shown, "forward");
}
function BrowserWindowApp(t0) {
  const $ = compilerRuntimeExports.c(3);
  const {
    scope
  } = t0;
  if (!scope) {
    let t12;
    if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t12 = /* @__PURE__ */ jsxRuntimeExports.jsx(ToolWindowFrame, { tool: "browser", scope: null, offered: ["dock", "full"], children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tw-empty", children: "Trình duyệt" }) });
      $[0] = t12;
    } else {
      t12 = $[0];
    }
    return t12;
  }
  let t1;
  if ($[1] !== scope.sessionId) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx(BrowserWindowView, { sessionId: scope.sessionId }, scope.sessionId);
    $[1] = scope.sessionId;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  return t1;
}
const EMPTY_TASKS_WINDOW = {
  sessionId: null,
  title: "",
  items: [],
  runs: {},
  meta: {},
  tasks: {},
  plans: {},
  localRunning: false,
  models: [],
  stack: [],
  back: "dock"
};
function openStack(s) {
  const rows = topLevelAgents(s.items, s.runs, s.tasks);
  const [root, ...rest] = s.stack;
  if (root === void 0) {
    const first = orderAgents(rows)[0];
    return first ? [first.taskId] : [];
  }
  if (rows.some((r) => r.taskId === root)) return s.stack;
  const task = findTask(s.tasks, root);
  return task ? [task.taskId, ...rest] : s.stack;
}
function mergeTasks(seed, own) {
  const merged = {
    ...seed,
    ...own
  };
  for (const [id, t] of Object.entries(own)) {
    const base = seed[id];
    if (!base || t.startedAt !== void 0) continue;
    const learned = Object.fromEntries(Object.entries(t).filter(([, v]) => v !== void 0 && v !== ""));
    const log2 = base.logLines ?? [];
    const last = log2[log2.length - 1]?.at ?? -Infinity;
    const newer = (t.logLines ?? []).filter((l) => l.at > last);
    merged[id] = {
      ...base,
      ...learned,
      status: t.status === "running" ? base.status : t.status,
      ...log2.length || newer.length ? {
        logLines: [...log2, ...newer]
      } : {}
    };
  }
  return merged;
}
function onEvent(s, e, at) {
  switch (e.type) {
    case "task.started":
    case "task.updated":
    case "task.progress":
    case "task.notification":
      return {
        ...s,
        tasks: foldTaskEvent(s.tasks, e, userTurnCount(s.items), at)
      };
    case "workflow.plan":
      return {
        ...s,
        plans: foldWorkflowPlan(s.plans, e)
      };
    case "turn.started":
      return {
        ...s,
        localRunning: true
      };
    case "turn.interrupted":
      return {
        ...s,
        localRunning: false,
        tasks: stopTasksOnInterrupt(s.tasks, at) ?? s.tasks
      };
    case "turn.completed":
    case "turn.error":
      return {
        ...s,
        localRunning: false
      };
    case "subagent.text":
      return s;
  }
}
function isForAnotherSession(s, a) {
  if (a.kind === "event") return a.event.sessionId !== s.sessionId;
  return "sessionId" in a && a.kind !== "bind" && a.sessionId !== s.sessionId;
}
function tasksWindowReducer(s, a) {
  if (isForAnotherSession(s, a)) return s;
  switch (a.kind) {
    case "bind":
      return a.sessionId === s.sessionId ? s : {
        ...EMPTY_TASKS_WINDOW,
        models: s.models,
        back: s.back,
        sessionId: a.sessionId
      };
    case "read":
      return {
        ...s,
        ...a.read
      };
    case "session":
      return {
        ...s,
        title: a.title,
        localRunning: a.running
      };
    case "models":
      return {
        ...s,
        models: a.models
      };
    case "event":
      return onEvent(s, a.event, a.at);
    case "open":
      return {
        ...s,
        stack: [a.taskId]
      };
    case "drill":
      return {
        ...s,
        stack: [...openStack(s), a.taskId]
      };
    case "back":
      return {
        ...s,
        stack: s.stack.slice(0, -1)
      };
    case "seed":
      return {
        ...s,
        tasks: mergeTasks(a.seed.tasks, s.tasks),
        plans: {
          ...a.seed.plans,
          ...s.plans
        },
        stack: s.stack.length ? s.stack : a.seed.stack,
        back: a.seed.back
      };
    case "stopped":
      return {
        ...s,
        tasks: a.taskIds.reduce((t, id) => markTaskStopped(t, id, a.at) ?? t, s.tasks)
      };
  }
}
const log = trace("tasks");
const logFailedCall = (call) => (err) => {
  log.warn(`window.${call} failed`, {
    err: String(err)
  });
  return void 0;
};
const READ_SOON_MS = 300;
const STEPS_EVERY_MS = 2e3;
const threadItems = (history) => historyToThreadItems(history, (_, i) => `t${i}`);
const runItems = (runs) => Object.fromEntries(Object.entries(runs).map(([id, run]) => [id, historyToThreadItems(run, (_, i) => `${id}#${i}`)]));
async function readSession(sessionId, dispatch) {
  const [page, runs, meta] = await Promise.all([window.api.getHistory(sessionId).catch(logFailedCall("getHistory")), window.api.getSubAgentRuns(sessionId).catch(logFailedCall("getSubAgentRuns")), window.api.getSubAgentMeta(sessionId).catch(logFailedCall("getSubAgentMeta"))]);
  if (!page) return;
  const read = {
    items: threadItems(page.items),
    ...runs ? {
      runs: runItems(runs)
    } : {},
    ...meta ? {
      meta
    } : {}
  };
  dispatch({
    kind: "read",
    sessionId,
    read
  });
}
async function readRuns(sessionId, dispatch) {
  const runs = await window.api.getSubAgentRuns(sessionId).catch(logFailedCall("getSubAgentRuns"));
  if (runs) dispatch({
    kind: "read",
    sessionId,
    read: {
      runs: runItems(runs)
    }
  });
}
async function readTitle(sessionId, dispatch) {
  const sessions = await window.api.listSessions().catch(logFailedCall("listSessions"));
  const session = sessions?.find((s) => s.id === sessionId);
  if (session) dispatch({
    kind: "session",
    sessionId,
    title: session.title,
    running: session.status === "running"
  });
}
function useLater() {
  const $ = compilerRuntimeExports.c(4);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = {
      all: void 0,
      steps: void 0
    };
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  const timers = reactExports.useRef(t0);
  let t1;
  let t2;
  if ($[1] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = () => () => Object.values(timers.current).forEach(_temp$2);
    t2 = [];
    $[1] = t1;
    $[2] = t2;
  } else {
    t1 = $[1];
    t2 = $[2];
  }
  reactExports.useEffect(t1, t2);
  let t3;
  if ($[3] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = (key, ms, run) => {
      if (timers.current[key] !== void 0) {
        return;
      }
      timers.current[key] = window.setTimeout(() => {
        timers.current[key] = void 0;
        run();
      }, ms);
    };
    $[3] = t3;
  } else {
    t3 = $[3];
  }
  return t3;
}
function _temp$2(t) {
  return window.clearTimeout(t);
}
const isProgress = (e) => e.type === "task.progress" || e.type === "subagent.text";
function useTasksWindow() {
  const $ = compilerRuntimeExports.c(9);
  const [state, dispatch] = reactExports.useReducer(tasksWindowReducer, EMPTY_TASKS_WINDOW);
  const later = useLater();
  let t0;
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = () => {
      window.api.getSupportedModels().then((models) => dispatch({
        kind: "models",
        models
      }), logFailedCall("getSupportedModels"));
    };
    t1 = [];
    $[0] = t0;
    $[1] = t1;
  } else {
    t0 = $[0];
    t1 = $[1];
  }
  reactExports.useEffect(t0, t1);
  let t2;
  if ($[2] !== later) {
    t2 = (push) => {
      if (push.kind === "bound") {
        if (push.scope.kind !== "session") {
          return;
        }
        const sid = push.scope.sessionId;
        dispatch({
          kind: "bind",
          sessionId: sid
        });
        readSession(sid, dispatch);
        readTitle(sid, dispatch);
        return;
      }
      if (push.tool !== "tasks") {
        return;
      }
      if (push.kind === "open") {
        return dispatch({
          kind: "open",
          sessionId: push.sessionId,
          taskId: push.taskId
        });
      }
      if (push.kind === "seed") {
        return dispatch({
          kind: "seed",
          sessionId: push.sessionId,
          seed: push.seed
        });
      }
      const e = push.event;
      dispatch({
        kind: "event",
        event: e,
        at: Date.now()
      });
      if (isProgress(e)) {
        later("steps", STEPS_EVERY_MS, () => void readRuns(e.sessionId, dispatch));
      } else {
        later("all", READ_SOON_MS, () => void readSession(e.sessionId, dispatch));
      }
    };
    $[2] = later;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  useToolPush(t2);
  let t3;
  let t4;
  if ($[4] !== state.title) {
    t3 = () => {
      document.title = state.title ? `Tác vụ nền — ${state.title}` : "Tác vụ nền";
    };
    t4 = [state.title];
    $[4] = state.title;
    $[5] = t3;
    $[6] = t4;
  } else {
    t3 = $[5];
    t4 = $[6];
  }
  reactExports.useEffect(t3, t4);
  let t5;
  if ($[7] !== state) {
    t5 = [state, dispatch];
    $[7] = state;
    $[8] = t5;
  } else {
    t5 = $[8];
  }
  return t5;
}
function Step(t0) {
  const $ = compilerRuntimeExports.c(18);
  const {
    card
  } = t0;
  let t1;
  if ($[0] !== card) {
    t1 = verbsForCard(card);
    $[0] = card;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const verbs = t1;
  let t2;
  if ($[2] !== card.kind || $[3] !== card.tool) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx(ToolMark, { kind: card.kind, tool: card.tool });
    $[2] = card.kind;
    $[3] = card.tool;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  const t3 = card.status === "running" ? verbs.doing : verbs.done;
  let t4;
  if ($[5] !== t3) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "act-verb", children: t3 });
    $[5] = t3;
    $[6] = t4;
  } else {
    t4 = $[6];
  }
  let t5;
  if ($[7] !== card) {
    t5 = target(card);
    $[7] = card;
    $[8] = t5;
  } else {
    t5 = $[8];
  }
  let t6;
  if ($[9] !== t5) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "act-target", children: t5 });
    $[9] = t5;
    $[10] = t6;
  } else {
    t6 = $[10];
  }
  let t7;
  if ($[11] !== card.resultLabel) {
    t7 = card.resultLabel && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "act-status", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "act-stat", children: card.resultLabel }) });
    $[11] = card.resultLabel;
    $[12] = t7;
  } else {
    t7 = $[12];
  }
  let t8;
  if ($[13] !== t2 || $[14] !== t4 || $[15] !== t6 || $[16] !== t7) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "act", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "act-h", children: [
      t2,
      t4,
      t6,
      t7
    ] }) });
    $[13] = t2;
    $[14] = t4;
    $[15] = t6;
    $[16] = t7;
    $[17] = t8;
  } else {
    t8 = $[17];
  }
  return t8;
}
function WindowTranscript(t0) {
  const $ = compilerRuntimeExports.c(4);
  const {
    items
  } = t0;
  let t1;
  if ($[0] !== items) {
    t1 = items.map(_temp$1);
    $[0] = items;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  let t2;
  if ($[2] !== t1) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: t1 });
    $[2] = t1;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  return t2;
}
function _temp$1(it) {
  return it.role === "assistant" ? /* @__PURE__ */ jsxRuntimeExports.jsx(MarkdownText, { text: it.text }, it.id) : it.role === "action" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Step, { card: it.card }, it.id) : null;
}
function windowActs(sessionId, stack, dispatch) {
  return {
    onDrill: (taskId) => dispatch({
      kind: "drill",
      taskId
    }),
    onBack: stack.length > 1 ? () => dispatch({
      kind: "back"
    }) : void 0,
    onRedirect: (task) => void window.api.toMainWindow({
      kind: "redirect",
      sessionId,
      taskId: task.taskId
    }),
    onStop: (taskIds) => {
      log("window.stopTask", {
        taskIds
      });
      for (const id of taskIds) void window.api.stopTask(sessionId, id).catch(logFailedCall("stopTask"));
      dispatch({
        kind: "stopped",
        taskIds,
        at: Date.now()
      });
    },
    onStopAll: () => void window.api.toMainWindow({
      kind: "stop-turn",
      sessionId
    }),
    onOutputFile: (path) => void window.api.openFileViewer({
      path
    }),
    readOutput: (taskId) => window.api.getTaskOutput(sessionId, taskId).catch(() => null)
  };
}
async function carryStack(s) {
  if (s.sessionId) await window.api.toMainWindow({
    kind: "tasks-open",
    sessionId: s.sessionId,
    stack: s.stack
  });
}
function useBringBackKey(state) {
  const ref = reactExports.useRef(state);
  ref.current = state;
  reactExports.useEffect(() => {
    const onKey = (e) => {
      if (!pressed("rail.tasks", e) || !ref.current.sessionId) return;
      e.preventDefault();
      const {
        back
      } = ref.current;
      void carryStack(ref.current).then(() => window.api.pressToolWindow("tasks", back));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
}
function TasksPanes(t0) {
  const $ = compilerRuntimeExports.c(11);
  const {
    state,
    dispatch
  } = t0;
  const sessionId = state.sessionId;
  const data = {
    thread: state.items,
    runs: state.runs,
    meta: state.meta,
    tasks: state.tasks
  };
  const stack = openStack(state);
  const target2 = effortTarget(taskLive(data, stack));
  const effort = useEffortLevel(_temp, sessionId, target2.id, target2.version);
  const acts = windowActs(sessionId, stack, dispatch);
  let t1;
  if ($[0] !== state.items) {
    t1 = rosterItems(state.items);
    $[0] = state.items;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  let t2;
  if ($[2] !== state.localRunning || $[3] !== state.plans || $[4] !== state.runs || $[5] !== state.tasks || $[6] !== t1) {
    t2 = {
      items: t1,
      runs: state.runs,
      tasks: state.tasks,
      plans: state.plans,
      localRunning: state.localRunning
    };
    $[2] = state.localRunning;
    $[3] = state.plans;
    $[4] = state.runs;
    $[5] = state.tasks;
    $[6] = t1;
    $[7] = t2;
  } else {
    t2 = $[7];
  }
  let t3;
  if ($[8] !== dispatch || $[9] !== sessionId) {
    t3 = (taskId) => dispatch({
      kind: "open",
      sessionId,
      taskId
    });
    $[8] = dispatch;
    $[9] = sessionId;
    $[10] = t3;
  } else {
    t3 = $[10];
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bt-frame tw-tasks", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(TasksRoster, { data: t2, onOpen: t3, onStopAll: acts.onStopAll, currentId: stack[0] }),
    stack.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(TaskDetailView, { data, stack, supportedModels: state.models, localRunning: state.localRunning, effort, renderTranscript: _temp2, acts }, stack.join("/"))
  ] });
}
function _temp2(items) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(WindowTranscript, { items });
}
function _temp(sid, id) {
  return window.api.getSubAgentEffort(sid, id);
}
function TasksWindowApp(t0) {
  const $ = compilerRuntimeExports.c(15);
  const {
    scope
  } = t0;
  const [state, dispatch] = useTasksWindow();
  useBringBackKey(state);
  let t1;
  if ($[0] !== state.title) {
    t1 = state.title && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "tw-sub", children: [
      " — ",
      state.title
    ] });
    $[0] = state.title;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  let t2;
  if ($[2] !== t1) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      "Tác vụ nền",
      t1
    ] });
    $[2] = t1;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  const title = t2;
  let t3;
  if ($[4] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = ["float", "dock"];
    $[4] = t3;
  } else {
    t3 = $[4];
  }
  let t4;
  if ($[5] !== state) {
    t4 = () => carryStack(state);
    $[5] = state;
    $[6] = t4;
  } else {
    t4 = $[6];
  }
  let t5;
  if ($[7] !== dispatch || $[8] !== state) {
    t5 = state.sessionId && /* @__PURE__ */ jsxRuntimeExports.jsx(TasksPanes, { state, dispatch });
    $[7] = dispatch;
    $[8] = state;
    $[9] = t5;
  } else {
    t5 = $[9];
  }
  let t6;
  if ($[10] !== scope || $[11] !== t4 || $[12] !== t5 || $[13] !== title) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx(ToolWindowFrame, { tool: "tasks", scope, title, offered: t3, beforeBack: t4, children: t5 });
    $[10] = scope;
    $[11] = t4;
    $[12] = t5;
    $[13] = title;
    $[14] = t6;
  } else {
    t6 = $[14];
  }
  return t6;
}
const HOSTED_TOOLS = ["terminal", "browser", "tasks"];
function ToolWindowRoot(t0) {
  const $ = compilerRuntimeExports.c(8);
  const {
    tool: tool2
  } = t0;
  const [scope, setScope] = reactExports.useState(null);
  let t1;
  let t2;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = () => startToolPush(setScope);
    t2 = [];
    $[0] = t1;
    $[1] = t2;
  } else {
    t1 = $[0];
    t2 = $[1];
  }
  reactExports.useEffect(t1, t2);
  if (tool2 === "terminal") {
    let t32;
    if ($[2] !== scope) {
      t32 = /* @__PURE__ */ jsxRuntimeExports.jsx(TerminalWindowApp, { scope });
      $[2] = scope;
      $[3] = t32;
    } else {
      t32 = $[3];
    }
    return t32;
  }
  if (tool2 === "browser") {
    let t32;
    if ($[4] !== scope) {
      t32 = /* @__PURE__ */ jsxRuntimeExports.jsx(BrowserWindowApp, { scope });
      $[4] = scope;
      $[5] = t32;
    } else {
      t32 = $[5];
    }
    return t32;
  }
  let t3;
  if ($[6] !== scope) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx(TasksWindowApp, { scope });
    $[6] = scope;
    $[7] = t3;
  } else {
    t3 = $[7];
  }
  return t3;
}
const tool = location.hash.slice(1);
void applyToolWindowSettings();
trace("app")("boot", {
  window: "tool",
  tool
});
if (HOSTED_TOOLS.includes(tool)) ReactDOM.createRoot(document.getElementById("root")).render(/* @__PURE__ */ jsxRuntimeExports.jsx(React.StrictMode, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(ToolWindowRoot, { tool }) }));
