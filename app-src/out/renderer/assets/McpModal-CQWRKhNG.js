import { g as compilerRuntimeExports, j as jsxRuntimeExports, F as FactDot, r as reactExports, t as Facts, T as Trash, a0 as Edit, x as trace, P as Plus, a1 as FactGap, a2 as Dot, w as onEscape, l as isComposing, S as onFilterEscape, m as isCmdOrCtrl, J as Close, a3 as Warn, u as ownKeyTip, E as ESC } from "./index-DP_3JS2N.js";
import { u as useStore, _ as sessionEngineOf } from "./fileviewer-3jZN5RxJ.js";
import { M as ModalShell } from "./ModalShell-Ds3YF5Ak.js";
import { ag as APPROVED_BY_ALL, ah as approvalWhy, ai as isRemote$1, aj as PROJECT_FILE_BLOCKED, ak as unknownWhy, al as OFF_TIMING, am as signsInHere, an as SIGNING_IN_WHY, ao as REJECTED_WHY, ap as UNTIL_QUIT_WHY, aq as ADDED_AFTER, ar as NEXT_TURN, as as USE_TERMINAL, at as ConfirmSheet, au as rowFace, av as pluginOf, aw as readOnlyRow, ax as undecidedRow, ay as CONNECTORS, az as READ_ONLY, aA as runsText, aB as isOn, aC as SIGN_IN, aD as rowPlugin, aE as PluginSource, aF as everywhereReach, aG as GROUPS, aH as PROJECT_FILE, aI as connectorsActHere, aJ as CONNECTORS_OFF, aK as connectorsAbsentWhy, aL as CONNECTORS_FOOT, aM as CODEX_INTRO, aN as REACH, aO as BROWSE_CHATGPT_APPS, aP as checkedAgo } from "./index-CcsHZGWf.js";
import { m as mcpCliCommand } from "./mcp-NDerhrjF.js";
import { F as FilterField } from "./reader-CZPzdkGn.js";
import { a as useConfirmKeys } from "./useConfirmKeys-BulFZVo3.js";
import "./antigravity-C9L8UPkJ.js";
import "./newPage-BQLfLZgv.js";
import "./ReviewBody-Bb2ORnv6.js";
const note = (text, quiet = false) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `mcp-x${quiet ? " quiet" : ""}`, children: text });
function Cmd(t0) {
  const $ = compilerRuntimeExports.c(7);
  const {
    command
  } = t0;
  let t1;
  if ($[0] !== command) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: command });
    $[0] = command;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  let t2;
  if ($[2] !== command) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn", onClick: () => void navigator.clipboard.writeText(command), children: "Sao chép" });
    $[2] = command;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  let t3;
  if ($[4] !== t1 || $[5] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "mcp-cmd", children: [
      t1,
      t2
    ] });
    $[4] = t1;
    $[5] = t2;
    $[6] = t3;
  } else {
    t3 = $[6];
  }
  return t3;
}
function DecisionNotes(t0) {
  const $ = compilerRuntimeExports.c(17);
  const {
    row,
    state
  } = t0;
  const byAll = row.approvedBy && APPROVED_BY_ALL[row.approvedBy];
  let t1;
  if ($[0] !== row || $[1] !== state) {
    t1 = state === "pending-approval" && note(approvalWhy(isRemote$1(row)));
    $[0] = row;
    $[1] = state;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  let t2;
  if ($[3] !== state) {
    t2 = state === "rejected" && note(REJECTED_WHY);
    $[3] = state;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  let t3;
  if ($[5] !== row.declaredIn) {
    t3 = row.declaredIn && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mcp-x quiet", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
      "Khai báo tại ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: row.declaredIn }),
      ". Change or remove it there."
    ] }) });
    $[5] = row.declaredIn;
    $[6] = t3;
  } else {
    t3 = $[6];
  }
  let t4;
  if ($[7] !== row.approvedBy) {
    t4 = row.approvedBy === "until-quit" && note(UNTIL_QUIT_WHY);
    $[7] = row.approvedBy;
    $[8] = t4;
  } else {
    t4 = $[8];
  }
  let t5;
  if ($[9] !== byAll) {
    t5 = byAll && note(byAll, true);
    $[9] = byAll;
    $[10] = t5;
  } else {
    t5 = $[10];
  }
  let t6;
  if ($[11] !== t1 || $[12] !== t2 || $[13] !== t3 || $[14] !== t4 || $[15] !== t5) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t1,
      t2,
      t3,
      t4,
      t5
    ] });
    $[11] = t1;
    $[12] = t2;
    $[13] = t3;
    $[14] = t4;
    $[15] = t5;
    $[16] = t6;
  } else {
    t6 = $[16];
  }
  return t6;
}
function StateNotes(t0) {
  const $ = compilerRuntimeExports.c(20);
  const {
    row,
    l,
    read
  } = t0;
  const state = l.state ?? row.state;
  const error = l.error !== void 0 ? l.error : row.error;
  const unread = read.freshness === "config-only" && !l.state;
  const blocked = row.toggleBlocked === "project-file" && PROJECT_FILE_BLOCKED[read.engine];
  let t1;
  if ($[0] !== error || $[1] !== state || $[2] !== unread) {
    t1 = !unread && state === "failed" && error && note(error);
    $[0] = error;
    $[1] = state;
    $[2] = unread;
    $[3] = t1;
  } else {
    t1 = $[3];
  }
  let t2;
  if ($[4] !== read.engine || $[5] !== state || $[6] !== unread) {
    t2 = !unread && state === "unknown" && note(unknownWhy(read.engine), true);
    $[4] = read.engine;
    $[5] = state;
    $[6] = unread;
    $[7] = t2;
  } else {
    t2 = $[7];
  }
  let t3;
  if ($[8] !== l.decided || $[9] !== read.capabilities || $[10] !== read.freshness || $[11] !== state) {
    t3 = read.freshness === "live" && read.capabilities.toggleApplies === "live" && state === "not-running" && !l.decided && note(ADDED_AFTER);
    $[8] = l.decided;
    $[9] = read.capabilities;
    $[10] = read.freshness;
    $[11] = state;
    $[12] = t3;
  } else {
    t3 = $[12];
  }
  let t4;
  if ($[13] !== blocked) {
    t4 = blocked && note(blocked, true);
    $[13] = blocked;
    $[14] = t4;
  } else {
    t4 = $[14];
  }
  let t5;
  if ($[15] !== t1 || $[16] !== t2 || $[17] !== t3 || $[18] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t1,
      t2,
      t3,
      t4
    ] });
    $[15] = t1;
    $[16] = t2;
    $[17] = t3;
    $[18] = t4;
    $[19] = t5;
  } else {
    t5 = $[19];
  }
  return t5;
}
function TimingNotes({
  row,
  l,
  read
}) {
  const state = l.state ?? row.state;
  const applies = read.capabilities.toggleApplies;
  if (l.removed) return note("Đã gỡ bỏ. Máy chủ sẽ dừng từ lượt tiếp theo.");
  if (l.decided && state !== "pending-approval" && state !== "disabled") return note(NEXT_TURN[applies]);
  const off = l.state === "disabled" && OFF_TIMING[applies];
  return off ? note(off) : null;
}
function SignInNotes(t0) {
  const $ = compilerRuntimeExports.c(28);
  const {
    row,
    l,
    read,
    roster
  } = t0;
  const state = l.state ?? row.state;
  let t1;
  if ($[0] !== read || $[1] !== row || $[2] !== state) {
    t1 = state === "needs-auth" && row.signIn !== "none" && !signsInHere(row, read.capabilities.connectorKind);
    $[0] = read;
    $[1] = row;
    $[2] = state;
    $[3] = t1;
  } else {
    t1 = $[3];
  }
  const inTerminal = t1;
  let t2;
  if ($[4] !== inTerminal || $[5] !== l.terminal || $[6] !== row) {
    t2 = l.terminal || (inTerminal ? mcpCliCommand("login", row.name) : "");
    $[4] = inTerminal;
    $[5] = l.terminal;
    $[6] = row;
    $[7] = t2;
  } else {
    t2 = $[7];
  }
  const terminal = t2;
  let t3;
  if ($[8] !== l.signing || $[9] !== read) {
    t3 = l.signing && note(SIGNING_IN_WHY[read.engine]);
    $[8] = l.signing;
    $[9] = read;
    $[10] = t3;
  } else {
    t3 = $[10];
  }
  let t4;
  if ($[11] !== l.error || $[12] !== l.signing || $[13] !== state) {
    t4 = !l.signing && l.error && state === "needs-auth" && note(`Không thể đăng nhập: ${l.error}`);
    $[11] = l.error;
    $[12] = l.signing;
    $[13] = state;
    $[14] = t4;
  } else {
    t4 = $[14];
  }
  let t5;
  if ($[15] !== terminal) {
    t5 = terminal && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mcp-x", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "why", children: USE_TERMINAL }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Cmd, { command: terminal })
    ] });
    $[15] = terminal;
    $[16] = t5;
  } else {
    t5 = $[16];
  }
  let t6;
  if ($[17] !== l.signedIn || $[18] !== read || $[19] !== roster || $[20] !== row || $[21] !== state) {
    t6 = l.signedIn && state === "connected" && read.capabilities.signOut && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mcp-x quiet", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Đã đăng nhập." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "mcp-lnk", onClick: () => roster.signOut(row), children: "Đăng xuất" })
    ] });
    $[17] = l.signedIn;
    $[18] = read;
    $[19] = roster;
    $[20] = row;
    $[21] = state;
    $[22] = t6;
  } else {
    t6 = $[22];
  }
  let t7;
  if ($[23] !== t3 || $[24] !== t4 || $[25] !== t5 || $[26] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t3,
      t4,
      t5,
      t6
    ] });
    $[23] = t3;
    $[24] = t4;
    $[25] = t5;
    $[26] = t6;
    $[27] = t7;
  } else {
    t7 = $[27];
  }
  return t7;
}
function McpRowNotes(t0) {
  const $ = compilerRuntimeExports.c(21);
  const {
    row,
    l,
    read,
    roster
  } = t0;
  const t1 = l.state ?? row.state;
  let t2;
  if ($[0] !== row || $[1] !== t1) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx(DecisionNotes, { row, state: t1 });
    $[0] = row;
    $[1] = t1;
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  let t3;
  let t4;
  if ($[3] !== l || $[4] !== read || $[5] !== row) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx(StateNotes, { row, l, read });
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx(TimingNotes, { row, l, read });
    $[3] = l;
    $[4] = read;
    $[5] = row;
    $[6] = t3;
    $[7] = t4;
  } else {
    t3 = $[6];
    t4 = $[7];
  }
  let t5;
  if ($[8] !== l || $[9] !== read || $[10] !== roster || $[11] !== row) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx(SignInNotes, { row, l, read, roster });
    $[8] = l;
    $[9] = read;
    $[10] = roster;
    $[11] = row;
    $[12] = t5;
  } else {
    t5 = $[12];
  }
  let t6;
  if ($[13] !== l.failed) {
    t6 = l.failed && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mcp-x", role: "alert", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mcp-bad", children: "Không thể lưu thay đổi này." }) });
    $[13] = l.failed;
    $[14] = t6;
  } else {
    t6 = $[14];
  }
  let t7;
  if ($[15] !== t2 || $[16] !== t3 || $[17] !== t4 || $[18] !== t5 || $[19] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t2,
      t3,
      t4,
      t5,
      t6
    ] });
    $[15] = t2;
    $[16] = t3;
    $[17] = t4;
    $[18] = t5;
    $[19] = t6;
    $[20] = t7;
  } else {
    t7 = $[20];
  }
  return t7;
}
function selectMcpProject(s) {
  const bySelected = s.projects.find((p) => p.id === s.selectedProjectId);
  if (bySelected) return bySelected;
  const sess = s.sessions.find((x) => x.id === s.activeId);
  return s.projects.find((p) => p.id === sess?.projectId);
}
function Reach$1(t0) {
  const $ = compilerRuntimeExports.c(14);
  const {
    scope
  } = t0;
  const name = useStore(_temp$6);
  if (scope === "user") {
    let t12;
    if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t12 = /* @__PURE__ */ jsxRuntimeExports.jsx(FactDot, {});
      $[0] = t12;
    } else {
      t12 = $[0];
    }
    let t22;
    if ($[1] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t22 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        "Từ tất cả dự án của bạn",
        t12,
        "và terminal ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: "claude" })
      ] });
      $[1] = t22;
    } else {
      t22 = $[1];
    }
    return t22;
  }
  if (scope === "local") {
    let t12;
    if ($[2] !== name) {
      t12 = /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: name });
      $[2] = name;
      $[3] = t12;
    } else {
      t12 = $[3];
    }
    let t22;
    if ($[4] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t22 = /* @__PURE__ */ jsxRuntimeExports.jsx(FactDot, {});
      $[4] = t22;
    } else {
      t22 = $[4];
    }
    let t32;
    if ($[5] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t32 = /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: "claude" });
      $[5] = t32;
    } else {
      t32 = $[5];
    }
    let t42;
    if ($[6] !== t12) {
      t42 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        "Từ ",
        t12,
        t22,
        "và terminal ",
        t32,
        " tại đó"
      ] });
      $[6] = t12;
      $[7] = t42;
    } else {
      t42 = $[7];
    }
    return t42;
  }
  let t1;
  if ($[8] !== name) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: name });
    $[8] = name;
    $[9] = t1;
  } else {
    t1 = $[9];
  }
  let t2;
  let t3;
  if ($[10] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: ".mcp.json" });
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx(FactDot, {});
    $[10] = t2;
    $[11] = t3;
  } else {
    t2 = $[10];
    t3 = $[11];
  }
  let t4;
  if ($[12] !== t1) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      "Từ ",
      t1,
      "’s ",
      t2,
      t3,
      "cho mọi người dùng chung repo"
    ] });
    $[12] = t1;
    $[13] = t4;
  } else {
    t4 = $[13];
  }
  return t4;
}
function _temp$6(s) {
  return selectMcpProject(s)?.name;
}
function McpRemoveSheet(t0) {
  const $ = compilerRuntimeExports.c(10);
  const {
    name,
    scope,
    onRemove,
    onClose
  } = t0;
  const t1 = `Gỡ ${name}`;
  const t2 = `Gỡ “${name}”?`;
  let t3;
  if ($[0] !== scope) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx(Reach$1, { scope });
    $[0] = scope;
    $[1] = t3;
  } else {
    t3 = $[1];
  }
  let t4;
  if ($[2] !== onRemove) {
    t4 = {
      label: "Gỡ bỏ",
      title: "Các phiên đang mở vẫn giữ lại",
      run: onRemove
    };
    $[2] = onRemove;
    $[3] = t4;
  } else {
    t4 = $[3];
  }
  let t5;
  if ($[4] !== onClose || $[5] !== t1 || $[6] !== t2 || $[7] !== t3 || $[8] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx(ConfirmSheet, { label: t1, className: "mcp-rm-sheet", head: t2, body: t3, danger: t4, onClose });
    $[4] = onClose;
    $[5] = t1;
    $[6] = t2;
    $[7] = t3;
    $[8] = t4;
    $[9] = t5;
  } else {
    t5 = $[9];
  }
  return t5;
}
function FromPlugin(t0) {
  const $ = compilerRuntimeExports.c(8);
  const {
    row,
    engine
  } = t0;
  const openPlugins = useStore(_temp$5);
  let t1;
  if ($[0] !== row) {
    t1 = rowPlugin(row);
    $[0] = row;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const plugin = t1;
  let t2;
  if ($[2] !== engine || $[3] !== openPlugins || $[4] !== plugin) {
    t2 = plugin ? /* @__PURE__ */ jsxRuntimeExports.jsx(PluginSource, { engine, focus: plugin, onOpen: openPlugins }) : "Từ plugin đã thiết lập nó";
    $[2] = engine;
    $[3] = openPlugins;
    $[4] = plugin;
    $[5] = t2;
  } else {
    t2 = $[5];
  }
  let t3;
  if ($[6] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mcp-src", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t2 }) });
    $[6] = t2;
    $[7] = t3;
  } else {
    t3 = $[7];
  }
  return t3;
}
function _temp$5(s) {
  return s.openPlugins;
}
function Src(t0) {
  const $ = compilerRuntimeExports.c(19);
  const {
    row,
    read
  } = t0;
  if (row.source === "plugin") {
    let t12;
    if ($[0] !== read.engine || $[1] !== row) {
      t12 = /* @__PURE__ */ jsxRuntimeExports.jsx(FromPlugin, { row, engine: read.engine });
      $[0] = read.engine;
      $[1] = row;
      $[2] = t12;
    } else {
      t12 = $[2];
    }
    return t12;
  }
  const kind = read.capabilities.connectorKind;
  const owner = row.source === "connector" && kind ? CONNECTORS[kind].owner : READ_ONLY[row.source];
  if (owner) {
    let t12;
    if ($[3] !== owner) {
      t12 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mcp-src", children: owner });
      $[3] = owner;
      $[4] = t12;
    } else {
      t12 = $[4];
    }
    return t12;
  }
  let t1;
  if ($[5] !== row) {
    t1 = runsText(row);
    $[5] = row;
    $[6] = t1;
  } else {
    t1 = $[6];
  }
  const runs = t1;
  if (!runs) {
    return null;
  }
  const lead = undecidedRow(row) ? isRemote$1(row) ? "Kết nối tới" : "Chạy" : null;
  let t2;
  if ($[7] !== lead) {
    t2 = lead && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "k", children: lead });
    $[7] = lead;
    $[8] = t2;
  } else {
    t2 = $[8];
  }
  let t3;
  if ($[9] !== runs) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("code", { "data-tip": runs, children: runs });
    $[9] = runs;
    $[10] = t3;
  } else {
    t3 = $[10];
  }
  let t4;
  if ($[11] !== t2 || $[12] !== t3) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
      t2,
      t3
    ] });
    $[11] = t2;
    $[12] = t3;
    $[13] = t4;
  } else {
    t4 = $[13];
  }
  let t5;
  if ($[14] !== row) {
    t5 = isRemote$1(row) && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mcp-egress-dot", "data-tip": "Giao thức truyền tải từ xa", children: "rời khỏi máy của bạn" });
    $[14] = row;
    $[15] = t5;
  } else {
    t5 = $[15];
  }
  let t6;
  if ($[16] !== t4 || $[17] !== t5) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mcp-src", children: [
      t4,
      t5
    ] });
    $[16] = t4;
    $[17] = t5;
    $[18] = t6;
  } else {
    t6 = $[18];
  }
  return t6;
}
function IconBtn(t0) {
  const $ = compilerRuntimeExports.c(5);
  const {
    label,
    onClick,
    danger,
    children
  } = t0;
  const t1 = `mcp-icon-btn${danger ? " danger" : ""}`;
  let t2;
  if ($[0] !== children || $[1] !== label || $[2] !== onClick || $[3] !== t1) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: t1, "data-tip": label, "aria-label": label, onClick, children });
    $[0] = children;
    $[1] = label;
    $[2] = onClick;
    $[3] = t1;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  return t2;
}
function DecideActions(t0) {
  const $ = compilerRuntimeExports.c(13);
  const {
    row,
    roster,
    remove
  } = t0;
  const t1 = `Phê duyệt ${row.name}`;
  let t2;
  if ($[0] !== roster || $[1] !== row) {
    t2 = () => roster.decide(row, true);
    $[0] = roster;
    $[1] = row;
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  let t3;
  if ($[3] !== t1 || $[4] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn", "aria-label": t1, onClick: t2, children: "Phê duyệt" });
    $[3] = t1;
    $[4] = t2;
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  let t4;
  if ($[6] !== roster || $[7] !== row) {
    t4 = row.state === "pending-approval" && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn", "aria-label": `Từ chối ${row.name}`, onClick: () => roster.decide(row, false), children: "Từ chối" });
    $[6] = roster;
    $[7] = row;
    $[8] = t4;
  } else {
    t4 = $[8];
  }
  let t5;
  if ($[9] !== remove || $[10] !== t3 || $[11] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t3,
      t4,
      remove
    ] });
    $[9] = remove;
    $[10] = t3;
    $[11] = t4;
    $[12] = t5;
  } else {
    t5 = $[12];
  }
  return t5;
}
function OwnActions(t0) {
  const $ = compilerRuntimeExports.c(32);
  const {
    row,
    l,
    read,
    roster,
    onEdit,
    remove
  } = t0;
  let t1;
  if ($[0] !== l || $[1] !== row) {
    t1 = isOn(row, l);
    $[0] = l;
    $[1] = row;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  const on = t1;
  let t2;
  if ($[3] !== l || $[4] !== on || $[5] !== read.capabilities.connectorKind || $[6] !== row) {
    t2 = on && (l.state ?? row.state) === "needs-auth" && signsInHere(row, read.capabilities.connectorKind) && !l.terminal;
    $[3] = l;
    $[4] = on;
    $[5] = read.capabilities.connectorKind;
    $[6] = row;
    $[7] = t2;
  } else {
    t2 = $[7];
  }
  const signIn = t2;
  const test = on && !signIn && read.capabilities.testConnection && row.transport !== "connector";
  const reach = read.capabilities.disableTiers.includes("project") ? "cho riêng bạn trong dự án này" : "trong mọi dự án";
  let t3;
  if ($[8] !== read.engine || $[9] !== roster || $[10] !== row || $[11] !== signIn) {
    t3 = signIn && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn", "data-tip": "Mở trình duyệt", onClick: () => roster.signIn(row), children: SIGN_IN[read.engine] });
    $[8] = read.engine;
    $[9] = roster;
    $[10] = row;
    $[11] = signIn;
    $[12] = t3;
  } else {
    t3 = $[12];
  }
  let t4;
  if ($[13] !== l || $[14] !== roster || $[15] !== row || $[16] !== test) {
    t4 = test && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn", "aria-label": `Kiểm tra kết nối tới ${row.name}`, disabled: l.testing, onClick: () => roster.test(row), children: "Kiểm tra kết nối" });
    $[13] = l;
    $[14] = roster;
    $[15] = row;
    $[16] = test;
    $[17] = t4;
  } else {
    t4 = $[17];
  }
  let t5;
  if ($[18] !== on || $[19] !== reach || $[20] !== roster || $[21] !== row) {
    t5 = row.toggleable && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", role: "switch", "aria-checked": on, "aria-label": `${row.name} ${on ? "on" : "off"} ${reach}`, className: `setting-toggle${on ? " on" : ""}`, onClick: () => roster.toggle(row, !on), children: /* @__PURE__ */ jsxRuntimeExports.jsx("i", {}) });
    $[18] = on;
    $[19] = reach;
    $[20] = roster;
    $[21] = row;
    $[22] = t5;
  } else {
    t5 = $[22];
  }
  let t6;
  if ($[23] !== onEdit || $[24] !== row) {
    t6 = row.editable && /* @__PURE__ */ jsxRuntimeExports.jsx(IconBtn, { label: `Chỉnh sửa ${row.name}`, onClick: () => onEdit(row), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Edit, {}) });
    $[23] = onEdit;
    $[24] = row;
    $[25] = t6;
  } else {
    t6 = $[25];
  }
  let t7;
  if ($[26] !== remove || $[27] !== t3 || $[28] !== t4 || $[29] !== t5 || $[30] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t3,
      t4,
      t5,
      t6,
      remove
    ] });
    $[26] = remove;
    $[27] = t3;
    $[28] = t4;
    $[29] = t5;
    $[30] = t6;
    $[31] = t7;
  } else {
    t7 = $[31];
  }
  return t7;
}
function Actions(props) {
  const $ = compilerRuntimeExports.c(12);
  const {
    row,
    l,
    read,
    roster,
    onRemove
  } = props;
  if (l.removed) {
    return null;
  }
  if (l.signing) {
    let t02;
    if ($[0] !== roster || $[1] !== row) {
      t02 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn", onClick: () => roster.cancelSignIn(row), children: "Hủy" });
      $[0] = roster;
      $[1] = row;
      $[2] = t02;
    } else {
      t02 = $[2];
    }
    return t02;
  }
  if (readOnlyRow(row, read.capabilities.connectorKind)) {
    return null;
  }
  let t0;
  if ($[3] !== onRemove || $[4] !== row.editable || $[5] !== row.name) {
    t0 = row.editable && /* @__PURE__ */ jsxRuntimeExports.jsx(IconBtn, { label: `Gỡ ${row.name}`, danger: true, onClick: onRemove, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash, {}) });
    $[3] = onRemove;
    $[4] = row.editable;
    $[5] = row.name;
    $[6] = t0;
  } else {
    t0 = $[6];
  }
  const remove = t0;
  let t1;
  if ($[7] !== props || $[8] !== remove || $[9] !== roster || $[10] !== row) {
    t1 = undecidedRow(row) ? /* @__PURE__ */ jsxRuntimeExports.jsx(DecideActions, { row, roster, remove }) : /* @__PURE__ */ jsxRuntimeExports.jsx(OwnActions, { ...props, remove });
    $[7] = props;
    $[8] = remove;
    $[9] = roster;
    $[10] = row;
    $[11] = t1;
  } else {
    t1 = $[11];
  }
  return t1;
}
function McpServerRow(t0) {
  const $ = compilerRuntimeExports.c(51);
  const {
    row,
    l,
    read,
    roster,
    onEdit,
    focused
  } = t0;
  const [confirming, setConfirming] = reactExports.useState(false);
  let t1;
  if ($[0] !== l || $[1] !== read.freshness || $[2] !== row) {
    t1 = rowFace(row, l, read.freshness);
    $[0] = l;
    $[1] = read.freshness;
    $[2] = row;
    $[3] = t1;
  } else {
    t1 = $[3];
  }
  const face = t1;
  const dim = face.mark === "off" || face.mark === "rej" || !!l.removed;
  const t2 = `mcp-row${dim ? " dim" : ""}${focused ? " focused" : ""}`;
  const t3 = row.name;
  const t4 = `mcp-mk ${face.mark}`;
  let t5;
  if ($[4] !== face.text || $[5] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: t4, "data-tip": face.text });
    $[4] = face.text;
    $[5] = t4;
    $[6] = t5;
  } else {
    t5 = $[6];
  }
  let t6;
  if ($[7] !== row) {
    t6 = pluginOf(row);
    $[7] = row;
    $[8] = t6;
  } else {
    t6 = $[8];
  }
  let t7;
  if ($[9] !== t6.name) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mcp-nm", children: t6.name });
    $[9] = t6.name;
    $[10] = t7;
  } else {
    t7 = $[10];
  }
  let t8;
  if ($[11] !== row.transport) {
    t8 = row.transport !== "connector" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mcp-tp", children: row.transport });
    $[11] = row.transport;
    $[12] = t8;
  } else {
    t8 = $[12];
  }
  const t9 = `mcp-st${face.bad ? " bad" : ""}`;
  let t10;
  if ($[13] !== face.text) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsx(Facts, { text: face.text });
    $[13] = face.text;
    $[14] = t10;
  } else {
    t10 = $[14];
  }
  let t11;
  if ($[15] !== t10 || $[16] !== t9) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: t9, children: t10 });
    $[15] = t10;
    $[16] = t9;
    $[17] = t11;
  } else {
    t11 = $[17];
  }
  let t12;
  if ($[18] !== t11 || $[19] !== t7 || $[20] !== t8) {
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mcp-l1", children: [
      t7,
      t8,
      t11
    ] });
    $[18] = t11;
    $[19] = t7;
    $[20] = t8;
    $[21] = t12;
  } else {
    t12 = $[21];
  }
  let t13;
  if ($[22] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t13 = () => setConfirming(true);
    $[22] = t13;
  } else {
    t13 = $[22];
  }
  let t14;
  if ($[23] !== l || $[24] !== onEdit || $[25] !== read || $[26] !== roster || $[27] !== row) {
    t14 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mcp-acts", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Actions, { row, l, read, roster, onEdit, onRemove: t13 }) });
    $[23] = l;
    $[24] = onEdit;
    $[25] = read;
    $[26] = roster;
    $[27] = row;
    $[28] = t14;
  } else {
    t14 = $[28];
  }
  let t15;
  if ($[29] !== read || $[30] !== row) {
    t15 = /* @__PURE__ */ jsxRuntimeExports.jsx(Src, { row, read });
    $[29] = read;
    $[30] = row;
    $[31] = t15;
  } else {
    t15 = $[31];
  }
  let t16;
  if ($[32] !== l || $[33] !== read || $[34] !== roster || $[35] !== row) {
    t16 = /* @__PURE__ */ jsxRuntimeExports.jsx(McpRowNotes, { row, l, read, roster });
    $[32] = l;
    $[33] = read;
    $[34] = roster;
    $[35] = row;
    $[36] = t16;
  } else {
    t16 = $[36];
  }
  let t17;
  if ($[37] !== confirming || $[38] !== l || $[39] !== roster || $[40] !== row) {
    t17 = confirming && !l.removed && /* @__PURE__ */ jsxRuntimeExports.jsx(McpRemoveSheet, { name: row.name, scope: row.source, onRemove: () => roster.remove(row), onClose: () => setConfirming(false) });
    $[37] = confirming;
    $[38] = l;
    $[39] = roster;
    $[40] = row;
    $[41] = t17;
  } else {
    t17 = $[41];
  }
  let t18;
  if ($[42] !== row.name || $[43] !== t12 || $[44] !== t14 || $[45] !== t15 || $[46] !== t16 || $[47] !== t17 || $[48] !== t2 || $[49] !== t5) {
    t18 = /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: t2, "data-name": t3, children: [
      t5,
      t12,
      t14,
      t15,
      t16,
      t17
    ] });
    $[42] = row.name;
    $[43] = t12;
    $[44] = t14;
    $[45] = t15;
    $[46] = t16;
    $[47] = t17;
    $[48] = t2;
    $[49] = t5;
    $[50] = t18;
  } else {
    t18 = $[50];
  }
  return t18;
}
const api$3 = window.api;
const list = (names) => names.length === 1 ? names[0] : `${names.slice(0, -1).join(", ")} và ${names[names.length - 1]}`;
function McpMoveNotice(t0) {
  const $ = compilerRuntimeExports.c(22);
  const {
    projectId
  } = t0;
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = [];
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  const [names, setNames] = reactExports.useState(t1);
  let t2;
  let t3;
  if ($[1] !== projectId) {
    t2 = () => {
      api$3.mcpMoveNotice(projectId).then(setNames);
    };
    t3 = [projectId];
    $[1] = projectId;
    $[2] = t2;
    $[3] = t3;
  } else {
    t2 = $[2];
    t3 = $[3];
  }
  reactExports.useEffect(t2, t3);
  if (names.length === 0) {
    return null;
  }
  const one = names.length === 1;
  let t4;
  if ($[4] !== projectId) {
    t4 = () => {
      setNames([]);
      api$3.dismissMcpMoveNotice(projectId);
    };
    $[4] = projectId;
    $[5] = t4;
  } else {
    t4 = $[5];
  }
  const dismiss = t4;
  let t5;
  let t6;
  if ($[6] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 16 16", fill: "none", strokeWidth: "1.5", stroke: "currentColor", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2.5 5.5h9M9 2.5l3 3-3 3M13.5 10.5h-9M7 7.5l-3 3 3 3" }) });
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "Các thiết lập bật/tắt của bạn cho dự án này đã chuyển sang Claude Code" });
    $[6] = t5;
    $[7] = t6;
  } else {
    t5 = $[6];
    t6 = $[7];
  }
  let t7;
  if ($[8] !== names) {
    t7 = list(names);
    $[8] = names;
    $[9] = t7;
  } else {
    t7 = $[9];
  }
  const t8 = one ? "was" : "were";
  let t9;
  if ($[10] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: ".mcp-overrides.json" });
    $[10] = t9;
  } else {
    t9 = $[10];
  }
  const t10 = one ? "Nó" : "Chúng";
  let t11;
  if ($[11] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: "claude" });
    $[11] = t11;
  } else {
    t11 = $[11];
  }
  const t12 = one ? "it" : "them";
  let t13;
  if ($[12] !== t10 || $[13] !== t12 || $[14] !== t7 || $[15] !== t8) {
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      t6,
      t7,
      " ",
      t8,
      " đang tắt tại đây trong ",
      t9,
      ". ",
      t10,
      " hiện đã tắt trong danh sách riêng của Claude Code cho dự án này, nên terminal ",
      t11,
      " tại đây vẫn giữ ",
      t12,
      " ở trạng thái tắt. Mipec ShanFlow không còn đọc tệp đó nữa; bạn có thể xóa khi muốn."
    ] });
    $[12] = t10;
    $[13] = t12;
    $[14] = t7;
    $[15] = t8;
    $[16] = t13;
  } else {
    t13 = $[16];
  }
  let t14;
  if ($[17] !== dismiss) {
    t14 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn", onClick: dismiss, children: "Đã hiểu" });
    $[17] = dismiss;
    $[18] = t14;
  } else {
    t14 = $[18];
  }
  let t15;
  if ($[19] !== t13 || $[20] !== t14) {
    t15 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mcp-notice", role: "status", children: [
      t5,
      t13,
      t14
    ] });
    $[19] = t13;
    $[20] = t14;
    $[21] = t15;
  } else {
    t15 = $[21];
  }
  return t15;
}
const log$2 = trace("mcp");
const api$2 = window.api;
function keptAcrossRead(l) {
  if (l.signing) return l;
  const kept = {
    ...l.decided ? {
      decided: true
    } : {},
    ...l.removed ? {
      removed: true
    } : {}
  };
  return Object.keys(kept).length ? kept : null;
}
const TESTED = {
  connected: "connected",
  failed: "failed",
  "needs-auth": "needs-auth",
  pending: "starting",
  disabled: "disabled"
};
const signedIn = /* @__PURE__ */ new Set();
const signedInKey = (engine, name) => `${engine}:${name}`;
const scopeOf = (row) => row.source;
function useMcpRoster(projectId, sessionId) {
  const $ = compilerRuntimeExports.c(29);
  const [roster, setRoster] = reactExports.useState(null);
  const [readAt, setReadAt] = reactExports.useState(0);
  const [reading, setReading] = reactExports.useState(true);
  const [readFailed, setReadFailed] = reactExports.useState(false);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = {};
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  const [local, setLocal] = reactExports.useState(t0);
  let t1;
  if ($[1] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = (name, next) => setLocal((prev) => {
      const rest = {
        ...prev
      };
      if (next) {
        rest[name] = {
          ...prev[name],
          ...next
        };
      } else {
        delete rest[name];
      }
      return rest;
    });
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const patch = t1;
  let t2;
  if ($[2] !== projectId || $[3] !== sessionId) {
    t2 = () => {
      setReading(true);
      return api$2.mcpRoster(projectId, sessionId).then((r) => {
        setRoster(r);
        setReadAt(Date.now());
        setReading(false);
        setReadFailed(false);
        setLocal(_temp2$1);
      }, (err) => {
        log$2.warn("roster-failed", {
          projectId,
          err: String(err)
        });
        setReading(false);
        setReadFailed(true);
      });
    };
    $[2] = projectId;
    $[3] = sessionId;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  const read = t2;
  let t3;
  if ($[5] !== read) {
    t3 = () => {
      setLocal({});
      setRoster(null);
      read();
    };
    $[5] = read;
    $[6] = t3;
  } else {
    t3 = $[6];
  }
  let t4;
  if ($[7] !== projectId || $[8] !== sessionId) {
    t4 = [projectId, sessionId];
    $[7] = projectId;
    $[8] = sessionId;
    $[9] = t4;
  } else {
    t4 = $[9];
  }
  reactExports.useEffect(t3, t4);
  const rev = useStore(_temp3$1);
  const pushes = !!roster?.capabilities.pushesStatus;
  let t5;
  let t6;
  if ($[10] !== projectId || $[11] !== pushes || $[12] !== rev || $[13] !== sessionId) {
    t5 = () => {
      if (!pushes || rev === 0) {
        return;
      }
      api$2.mcpRoster(projectId, sessionId, "cached").then(setRoster, (err_0) => log$2.warn("roster-push-read-failed", {
        projectId,
        err: String(err_0)
      }));
    };
    t6 = [rev, pushes, projectId, sessionId];
    $[10] = projectId;
    $[11] = pushes;
    $[12] = rev;
    $[13] = sessionId;
    $[14] = t5;
    $[15] = t6;
  } else {
    t5 = $[14];
    t6 = $[15];
  }
  reactExports.useEffect(t5, t6);
  const engine = roster?.engine ?? "claude";
  let t7;
  if ($[16] !== engine || $[17] !== local || $[18] !== projectId || $[19] !== read || $[20] !== readAt || $[21] !== readFailed || $[22] !== reading || $[23] !== roster || $[24] !== sessionId) {
    const deps = {
      projectId,
      sessionId,
      engine,
      local,
      patch,
      setLocal,
      read
    };
    let t8;
    if ($[26] !== engine || $[27] !== local) {
      t8 = (row) => ({
        ...signedIn.has(signedInKey(engine, row.name)) ? {
          signedIn: true
        } : {},
        ...local[row.name]
      });
      $[26] = engine;
      $[27] = local;
      $[28] = t8;
    } else {
      t8 = $[28];
    }
    const rowLocal = t8;
    t7 = {
      roster,
      readAt,
      reading,
      readFailed,
      read,
      rowLocal,
      ...writeActions(deps),
      ...signInActions(deps)
    };
    $[16] = engine;
    $[17] = local;
    $[18] = projectId;
    $[19] = read;
    $[20] = readAt;
    $[21] = readFailed;
    $[22] = reading;
    $[23] = roster;
    $[24] = sessionId;
    $[25] = t7;
  } else {
    t7 = $[25];
  }
  return t7;
}
function _temp3$1(s) {
  return s.mcpRosterRev;
}
function _temp2$1(prev_0) {
  return Object.fromEntries(Object.entries(prev_0).flatMap(_temp$4));
}
function _temp$4(t0) {
  const [name_0, l] = t0;
  const kept = keptAcrossRead(l);
  return kept ? [[name_0, kept]] : [];
}
function writeActions({
  projectId,
  sessionId,
  local,
  patch,
  setLocal,
  read
}) {
  const writeFailed = (name) => (err) => {
    log$2.error("write-failed", {
      name,
      err: String(err)
    });
    patch(name, {
      failed: true
    });
  };
  const toggle = (row, on) => {
    log$2("toggle", {
      name: row.name,
      enabled: on
    });
    const was = local[row.name];
    patch(row.name, {
      state: on ? "not-running" : "disabled",
      decided: on,
      failed: false
    });
    api$2.setProjectMcpServerEnabled(projectId, row.name, on, sessionId).catch((err) => {
      setLocal((prev) => ({
        ...prev,
        [row.name]: {
          ...was,
          failed: true
        }
      }));
      log$2.error("write-failed", {
        name: row.name,
        err: String(err)
      });
    });
  };
  const test = (row) => {
    log$2("test", {
      name: row.name
    });
    patch(row.name, {
      testing: true
    });
    api$2.testMcpServer(projectId, scopeOf(row), row.name).then((res) => patch(row.name, {
      testing: false,
      state: TESTED[res.status],
      tools: res.tools?.length ?? 0,
      error: res.error ?? ""
    }));
  };
  const decide = (row, approved) => {
    log$2("approval", {
      name: row.name,
      approved
    });
    api$2.setMcpServerApproval(projectId, row.name, approved).then(() => {
      patch(row.name, {
        decided: approved,
        failed: false
      });
      void read();
    }, writeFailed(row.name));
  };
  const remove = (row) => {
    log$2("remove", {
      name: row.name,
      scope: row.source
    });
    api$2.removeMcpServer(projectId, scopeOf(row), row.name).then(() => {
      patch(row.name, {
        removed: true,
        failed: false
      });
      void read();
    }, writeFailed(row.name));
  };
  return {
    toggle,
    test,
    decide,
    remove
  };
}
const signedInOutcome = (out) => out.kind === "signed-in" ? {
  signing: false,
  state: "connected"
} : out.kind === "use-terminal" ? {
  signing: false,
  terminal: out.command
} : {
  signing: false,
  error: out.kind === "failed" ? out.error : ""
};
function signInActions({
  projectId,
  sessionId,
  engine,
  patch,
  setLocal
}) {
  const signIn = (row) => {
    log$2("sign-in", {
      name: row.name
    });
    patch(row.name, {
      signing: true,
      error: "",
      terminal: ""
    });
    api$2.signInMcpServer(projectId, row.name, sessionId).then((out) => setLocal((prev) => {
      if (!prev[row.name]?.signing) return prev;
      if (out.kind === "signed-in") signedIn.add(signedInKey(engine, row.name));
      return {
        ...prev,
        [row.name]: {
          ...prev[row.name],
          ...signedInOutcome(out)
        }
      };
    }));
  };
  const cancelSignIn = (row) => patch(row.name, {
    signing: false
  });
  const signOut = (row) => {
    log$2("sign-out", {
      name: row.name
    });
    api$2.signOutMcpServer(projectId, row.name).then((out) => {
      signedIn.delete(signedInKey(engine, row.name));
      patch(row.name, out.kind === "use-terminal" ? {
        terminal: out.command
      } : {
        state: "needs-auth"
      });
    });
  };
  return {
    signIn,
    cancelSignIn,
    signOut
  };
}
function FreshLine(t0) {
  const $ = compilerRuntimeExports.c(20);
  const {
    roster,
    sessionTitle
  } = t0;
  const freshness = roster.roster?.freshness;
  let t1;
  if ($[0] !== roster) {
    t1 = (label) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "mcp-again", disabled: roster.reading, onClick: () => void roster.read(), children: roster.reading ? "Đang kiểm tra…" : label });
    $[0] = roster;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const again = t1;
  const t2 = `mcp-fresh ${freshness ?? ""}`;
  let t3;
  if ($[2] !== freshness) {
    t3 = freshness !== "config-only" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "fm" });
    $[2] = freshness;
    $[3] = t3;
  } else {
    t3 = $[3];
  }
  let t4;
  if ($[4] !== freshness || $[5] !== sessionTitle) {
    t4 = freshness === "live" && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
      "Trực tiếp, từ ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: sessionTitle ?? "phiên này" })
    ] });
    $[4] = freshness;
    $[5] = sessionTitle;
    $[6] = t4;
  } else {
    t4 = $[6];
  }
  let t5;
  if ($[7] !== again || $[8] !== freshness || $[9] !== roster.readAt) {
    t5 = freshness === "roster-handle" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        "Đã kiểm tra ",
        checkedAgo(roster.readAt, Date.now()),
        ", không có phiên nào",
        /* @__PURE__ */ jsxRuntimeExports.jsx(FactGap, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Dot, {}),
        " "
      ] }),
      again("Kiểm tra lại")
    ] });
    $[7] = again;
    $[8] = freshness;
    $[9] = roster.readAt;
    $[10] = t5;
  } else {
    t5 = $[10];
  }
  let t6;
  if ($[11] !== again || $[12] !== freshness) {
    t6 = freshness === "config-only" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Chỉ đọc từ các tệp cấu hình của bạn. Chưa có kiểm tra thực tế nào với các máy chủ này." }),
      again("Kiểm tra ngay")
    ] });
    $[11] = again;
    $[12] = freshness;
    $[13] = t6;
  } else {
    t6 = $[13];
  }
  let t7;
  if ($[14] !== t2 || $[15] !== t3 || $[16] !== t4 || $[17] !== t5 || $[18] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t2, children: [
      t3,
      t4,
      t5,
      t6
    ] });
    $[14] = t2;
    $[15] = t3;
    $[16] = t4;
    $[17] = t5;
    $[18] = t6;
    $[19] = t7;
  } else {
    t7 = $[19];
  }
  return t7;
}
function Intro(t0) {
  const $ = compilerRuntimeExports.c(2);
  const {
    engine
  } = t0;
  if (engine === "codex") {
    let t12;
    if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t12 = /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mcp-intro", children: CODEX_INTRO });
      $[0] = t12;
    } else {
      t12 = $[0];
    }
    return t12;
  }
  let t1;
  if ($[1] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mcp-intro", children: [
      "Máy chủ Model Context Protocol (MCP) cung cấp thêm công cụ và nguồn dữ liệu cho Claude. Khai báo tại đây; máy chủ nào mỗi",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "agent" }),
      " được phép dùng sẽ thiết lập riêng theo từng vai trò."
    ] });
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  return t1;
}
function Reach(t0) {
  const $ = compilerRuntimeExports.c(4);
  const {
    everywhere
  } = t0;
  let t1;
  if ($[0] !== everywhere) {
    t1 = everywhere ?? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      REACH,
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: "claude" }),
      " tại đây cũng tuân theo thiết lập đó."
    ] });
    $[0] = everywhere;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  let t2;
  if ($[2] !== t1) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mcp-reach", children: t1 });
    $[2] = t1;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  return t2;
}
function ConnectorsNote(t0) {
  const $ = compilerRuntimeExports.c(13);
  const {
    kind,
    why,
    rows,
    onAppSettings
  } = t0;
  let t1;
  if ($[0] !== onAppSettings) {
    t1 = (label) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "mcp-lnk", onClick: onAppSettings, children: label });
    $[0] = onAppSettings;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const link = t1;
  if (why === "off") {
    let t22;
    if ($[2] !== link) {
      t22 = /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mcp-grp-empty", children: [
        CONNECTORS_OFF,
        " ",
        link("Bật trong Cài đặt ứng dụng")
      ] });
      $[2] = link;
      $[3] = t22;
    } else {
      t22 = $[3];
    }
    return t22;
  }
  if (why) {
    let t22;
    if ($[4] !== kind || $[5] !== why) {
      t22 = connectorsAbsentWhy(kind, why);
      $[4] = kind;
      $[5] = why;
      $[6] = t22;
    } else {
      t22 = $[6];
    }
    let t3;
    if ($[7] !== t22) {
      t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mcp-grp-empty", children: t22 });
      $[7] = t22;
      $[8] = t3;
    } else {
      t3 = $[8];
    }
    return t3;
  }
  if (connectorsActHere(kind)) {
    let t22;
    if ($[9] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t22 = /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mcp-grp-foot", children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { className: "mcp-lnk", href: BROWSE_CHATGPT_APPS.url, target: "_blank", rel: "noreferrer", children: BROWSE_CHATGPT_APPS.label }) });
      $[9] = t22;
    } else {
      t22 = $[9];
    }
    return t22;
  }
  let t2;
  if ($[10] !== link || $[11] !== rows) {
    t2 = rows ? /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mcp-grp-foot", children: [
      CONNECTORS_FOOT,
      " ",
      link("tắt chúng trong Cài đặt ứng dụng"),
      "."
    ] }) : null;
    $[10] = link;
    $[11] = rows;
    $[12] = t2;
  } else {
    t2 = $[12];
  }
  return t2;
}
const groupsOf = (kind) => kind ? [...GROUPS, {
  source: "connector",
  title: CONNECTORS[kind].title
}] : GROUPS;
const hidesEmpty = (source, why, kind) => source !== "project" && !why && !(source === "connector" && connectorsActHere(kind));
function chromeOf(read, sessionEngine) {
  const engine = read?.engine ?? sessionEngine;
  const claudeUnread = !read && engine === "claude";
  return {
    engine,
    canAdd: read ? read.capabilities.addServer : claudeUnread,
    moveNotice: read ? read.capabilities.disableTiers.includes("project") : claudeUnread,
    reach: !!read || claudeUnread
  };
}
function AddFoot(t0) {
  const $ = compilerRuntimeExports.c(9);
  const {
    onAdd,
    onBrowse
  } = t0;
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { fill: "none", stroke: "currentColor", strokeWidth: "2", viewBox: "0 0 24 24", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "11", cy: "11", r: "7" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m21 21-4.3-4.3" })
    ] });
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  let t2;
  if ($[1] !== onBrowse) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "btn primary mcp-browse", onClick: onBrowse, children: [
      t1,
      "Duyệt danh mục"
    ] });
    $[1] = onBrowse;
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  let t3;
  if ($[3] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, {});
    $[3] = t3;
  } else {
    t3 = $[3];
  }
  let t4;
  if ($[4] !== onAdd) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "btn mcp-add", onClick: onAdd, children: [
      t3,
      "Thêm thủ công"
    ] });
    $[4] = onAdd;
    $[5] = t4;
  } else {
    t4 = $[5];
  }
  let t5;
  if ($[6] !== t2 || $[7] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mcp-list-foot", children: [
      t2,
      t4
    ] });
    $[6] = t2;
    $[7] = t4;
    $[8] = t5;
  } else {
    t5 = $[8];
  }
  return t5;
}
function McpServerList(t0) {
  const $ = compilerRuntimeExports.c(57);
  const {
    projectId,
    sessionId,
    focus,
    onAdd,
    onBrowse,
    onEdit,
    onAppSettings
  } = t0;
  const roster = useMcpRoster(projectId, sessionId);
  let t1;
  if ($[0] !== sessionId) {
    t1 = (s) => s.sessions.find((x) => x.id === sessionId)?.title;
    $[0] = sessionId;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const sessionTitle = useStore(t1);
  let t2;
  if ($[2] !== sessionId) {
    t2 = (s_0) => sessionEngineOf(s_0, sessionId ?? null);
    $[2] = sessionId;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  const sessionEngine = useStore(t2);
  const [focused, setFocused] = reactExports.useState(focus);
  const read = roster.roster;
  let t3;
  if ($[4] !== focused || $[5] !== read) {
    t3 = () => {
      if (!read || !focused) {
        return;
      }
      document.querySelector(`.mcp-row[data-name="${CSS.escape(focused)}"]`)?.scrollIntoView({
        block: "center"
      });
      const t = setTimeout(() => setFocused(void 0), 1600);
      return () => clearTimeout(t);
    };
    $[4] = focused;
    $[5] = read;
    $[6] = t3;
  } else {
    t3 = $[6];
  }
  let t4;
  if ($[7] !== read) {
    t4 = [read];
    $[7] = read;
    $[8] = t4;
  } else {
    t4 = $[8];
  }
  reactExports.useEffect(t3, t4);
  const freshness = read?.freshness ?? "config-only";
  let chrome;
  let t10;
  let t11;
  let t5;
  let t6;
  let t7;
  let t8;
  let t9;
  if ($[9] !== focused || $[10] !== freshness || $[11] !== onAppSettings || $[12] !== onEdit || $[13] !== projectId || $[14] !== read || $[15] !== roster || $[16] !== sessionEngine || $[17] !== sessionTitle) {
    const servers = (read?.servers ?? []).filter(_temp$3);
    const kind = read?.capabilities.connectorKind ?? null;
    let t122;
    if ($[26] !== read || $[27] !== sessionEngine) {
      t122 = chromeOf(read, sessionEngine);
      $[26] = read;
      $[27] = sessionEngine;
      $[28] = t122;
    } else {
      t122 = $[28];
    }
    chrome = t122;
    const group = (t132, shown) => {
      const {
        source,
        title,
        gloss
      } = t132;
      const rows = servers.filter((s_2) => s_2.source === source);
      const connectors = source === "connector" ? shown.connectors : void 0;
      if (rows.length === 0 && hidesEmpty(source, connectors, kind)) {
        return null;
      }
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mcp-group", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mcp-grp-h", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: title }),
          gloss && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            gloss,
            source === "project" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: PROJECT_FILE[shown.engine] })
            ] })
          ] })
        ] }),
        source === "project" && rows.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mcp-grp-empty", children: "Chưa có máy chủ nào cho dự án." }),
        rows.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mcp-rows", children: rows.map((row) => /* @__PURE__ */ jsxRuntimeExports.jsx(McpServerRow, { row, l: roster.rowLocal(row), read: shown, roster, onEdit, focused: row.name === focused }, `${row.engineSource}:${row.name}`)) }),
        source === "connector" && kind && /* @__PURE__ */ jsxRuntimeExports.jsx(ConnectorsNote, { kind, why: connectors, rows: rows.length, onAppSettings })
      ] }, source);
    };
    t5 = `mcp-list fresh-${freshness}`;
    if ($[29] !== chrome.moveNotice || $[30] !== projectId) {
      t6 = chrome.moveNotice && /* @__PURE__ */ jsxRuntimeExports.jsx(McpMoveNotice, { projectId });
      $[29] = chrome.moveNotice;
      $[30] = projectId;
      $[31] = t6;
    } else {
      t6 = $[31];
    }
    if ($[32] !== chrome.engine) {
      t7 = /* @__PURE__ */ jsxRuntimeExports.jsx(Intro, { engine: chrome.engine });
      $[32] = chrome.engine;
      $[33] = t7;
    } else {
      t7 = $[33];
    }
    if ($[34] !== read || $[35] !== roster || $[36] !== sessionTitle) {
      t8 = read && /* @__PURE__ */ jsxRuntimeExports.jsx(FreshLine, { roster, sessionTitle });
      $[34] = read;
      $[35] = roster;
      $[36] = sessionTitle;
      $[37] = t8;
    } else {
      t8 = $[37];
    }
    if ($[38] !== chrome.reach || $[39] !== read) {
      t9 = chrome.reach && /* @__PURE__ */ jsxRuntimeExports.jsx(Reach, { everywhere: read ? everywhereReach(read) : void 0 });
      $[38] = chrome.reach;
      $[39] = read;
      $[40] = t9;
    } else {
      t9 = $[40];
    }
    if ($[41] !== read || $[42] !== roster.readFailed) {
      t10 = !read && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mcp-cat-empty", children: roster.readFailed ? "Không thể đọc danh sách máy chủ MCP." : "Đang đọc danh sách máy chủ…" });
      $[41] = read;
      $[42] = roster.readFailed;
      $[43] = t10;
    } else {
      t10 = $[43];
    }
    t11 = read && groupsOf(kind).map((g) => group(g, read));
    $[9] = focused;
    $[10] = freshness;
    $[11] = onAppSettings;
    $[12] = onEdit;
    $[13] = projectId;
    $[14] = read;
    $[15] = roster;
    $[16] = sessionEngine;
    $[17] = sessionTitle;
    $[18] = chrome;
    $[19] = t10;
    $[20] = t11;
    $[21] = t5;
    $[22] = t6;
    $[23] = t7;
    $[24] = t8;
    $[25] = t9;
  } else {
    chrome = $[18];
    t10 = $[19];
    t11 = $[20];
    t5 = $[21];
    t6 = $[22];
    t7 = $[23];
    t8 = $[24];
    t9 = $[25];
  }
  let t12;
  if ($[44] !== chrome.canAdd || $[45] !== onAdd || $[46] !== onBrowse) {
    t12 = chrome.canAdd && /* @__PURE__ */ jsxRuntimeExports.jsx(AddFoot, { onAdd, onBrowse });
    $[44] = chrome.canAdd;
    $[45] = onAdd;
    $[46] = onBrowse;
    $[47] = t12;
  } else {
    t12 = $[47];
  }
  let t13;
  if ($[48] !== t10 || $[49] !== t11 || $[50] !== t12 || $[51] !== t5 || $[52] !== t6 || $[53] !== t7 || $[54] !== t8 || $[55] !== t9) {
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t5, children: [
      t6,
      t7,
      t8,
      t9,
      t10,
      t11,
      t12
    ] });
    $[48] = t10;
    $[49] = t11;
    $[50] = t12;
    $[51] = t5;
    $[52] = t6;
    $[53] = t7;
    $[54] = t8;
    $[55] = t9;
    $[56] = t13;
  } else {
    t13 = $[56];
  }
  return t13;
}
function _temp$3(s_1) {
  return s_1.source !== "agent";
}
const WHO = [["local", "Cục bộ", "chỉ mình bạn, dự án này"], ["user", "Người dùng", "tất cả dự án của bạn"], ["project", "Dự án", "mọi người dùng chung repo, trong .mcp.json"]];
const TRANSPORT_HINT = {
  stdio: "Chạy trên máy tính của bạn mỗi khi một phiên Claude bắt đầu.",
  sse: "Dữ liệu máy chủ nhìn thấy sẽ rời khỏi máy bạn ở mỗi lần gọi.",
  http: "Dữ liệu máy chủ nhìn thấy sẽ rời khỏi máy bạn ở mỗi lần gọi."
};
const isRemote = (t) => t === "sse" || t === "http";
const canSubmit = (name, v) => name.trim().length > 0 && (v.transport === "stdio" ? v.command.trim().length > 0 : v.url.trim().length > 0);
const quoteArg = (a) => {
  if (a && !/[\s'"]/.test(a)) return a;
  if (!a.includes("'")) return `'${a}'`;
  return `"${a.replace(/["\\]/g, "\\$&")}"`;
};
const joinArgs = (args) => args.map(quoteArg).join(" ");
const ARG_PIECE = /'([^']*)'|"((?:\\.|[^"\\])*)"|(\s+)|([^\s'"]+|['"])/g;
function splitArgs(text) {
  const out = [];
  let cur = null;
  for (const [, single, double, space, bare] of text.matchAll(ARG_PIECE)) {
    if (space !== void 0) {
      if (cur !== null) out.push(cur);
      cur = null;
      continue;
    }
    cur = (cur ?? "") + (single ?? double?.replace(/\\(["\\])/g, "$1") ?? bare);
  }
  if (cur !== null) out.push(cur);
  return out;
}
function buildConfig(v) {
  const pairs = Object.fromEntries(v.envRows.filter((r) => r.key.trim()).map((r) => [r.key.trim(), r.value]));
  const desc = v.description.trim() ? {
    description: v.description.trim()
  } : {};
  if (v.transport === "stdio") {
    const a = splitArgs(v.args);
    return {
      type: "stdio",
      command: v.command.trim(),
      ...a.length ? {
        args: a
      } : {},
      ...Object.keys(pairs).length ? {
        env: pairs
      } : {},
      ...desc
    };
  }
  return {
    type: v.transport,
    url: v.url.trim(),
    ...Object.keys(pairs).length ? {
      headers: pairs
    } : {},
    ...desc
  };
}
function configFromEntry(e) {
  const desc = e.desc ? {
    description: e.desc
  } : {};
  if (e.transport === "stdio") {
    const a = splitArgs(e.args ?? "");
    return {
      type: "stdio",
      command: (e.cmd ?? "").trim(),
      ...a.length ? {
        args: a
      } : {},
      ...desc
    };
  }
  return {
    type: e.transport,
    url: (e.url ?? "").trim(),
    ...desc
  };
}
function seedBlank() {
  return {
    name: "",
    scope: "local",
    editing: null,
    transport: "stdio",
    command: "",
    args: "",
    url: "",
    description: "",
    envRows: []
  };
}
function seedFromServer(s) {
  const base = {
    name: s.name,
    scope: s.scope,
    editing: s.name,
    description: s.config.description ?? ""
  };
  if (s.config.type === "stdio") {
    return {
      ...base,
      transport: "stdio",
      command: s.config.command,
      args: joinArgs(s.config.args ?? []),
      url: "",
      envRows: Object.entries(s.config.env ?? {}).map(([key, value]) => ({
        key,
        value
      }))
    };
  }
  return {
    ...base,
    transport: s.config.type,
    command: "",
    args: "",
    url: s.config.url,
    envRows: Object.entries(s.config.headers ?? {}).map(([key, value]) => ({
      key,
      value
    }))
  };
}
function secretRows(e) {
  if (!e.secret) return [];
  if (isRemote(e.transport)) return [{
    key: "Authorization",
    value: `Bearer \${${e.secret}}`
  }];
  return [{
    key: e.secret,
    value: ""
  }];
}
function seedFromEntry(e) {
  return {
    name: e.id,
    scope: "local",
    editing: null,
    transport: e.transport,
    command: e.cmd ?? "",
    args: e.args ?? "",
    url: e.url ?? "",
    description: e.desc ?? "",
    envRows: secretRows(e)
  };
}
function McpAckSheet(t0) {
  const $ = compilerRuntimeExports.c(26);
  const {
    name,
    remember,
    onRemember,
    onCancel,
    onInstall
  } = t0;
  const ref = reactExports.useRef(null);
  useConfirmKeys(ref, true);
  const t1 = `Cài đặt ${name}?`;
  let t2;
  if ($[0] !== onCancel) {
    t2 = onEscape(onCancel);
    $[0] = onCancel;
    $[1] = t2;
  } else {
    t2 = $[1];
  }
  let t3;
  if ($[2] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mcp-ack-icon", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { fill: "none", stroke: "currentColor", strokeWidth: "1.8", viewBox: "0 0 24 24", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h16.9a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 9v4M12 17h.01" })
    ] }) });
    $[2] = t3;
  } else {
    t3 = $[2];
  }
  let t4;
  if ($[3] !== name) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { children: [
      "Cài đặt ",
      name,
      "?"
    ] });
    $[3] = name;
    $[4] = t4;
  } else {
    t4 = $[4];
  }
  let t5;
  if ($[5] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
      "Đây là máy chủ ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "community" }),
      ". Việc cài đặt sẽ tải về và chạy mã nguồn bên thứ ba trên máy của bạn với quyền hạn của bạn. Chỉ tiếp tục nếu bạn tin tưởng nguồn này."
    ] });
    $[5] = t5;
  } else {
    t5 = $[5];
  }
  let t6;
  if ($[6] !== onRemember) {
    t6 = (e) => onRemember(e.target.checked);
    $[6] = onRemember;
    $[7] = t6;
  } else {
    t6 = $[7];
  }
  let t7;
  if ($[8] !== remember || $[9] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "mcp-ack-check", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: remember, onChange: t6 }),
      "Không hỏi lại với các máy chủ cộng đồng"
    ] });
    $[8] = remember;
    $[9] = t6;
    $[10] = t7;
  } else {
    t7 = $[10];
  }
  let t8;
  if ($[11] !== onCancel) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn", autoFocus: true, onClick: onCancel, children: "Hủy" });
    $[11] = onCancel;
    $[12] = t8;
  } else {
    t8 = $[12];
  }
  let t9;
  if ($[13] !== onInstall) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn primary", onClick: onInstall, children: "Vẫn cài đặt" });
    $[13] = onInstall;
    $[14] = t9;
  } else {
    t9 = $[14];
  }
  let t10;
  if ($[15] !== t8 || $[16] !== t9) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mcp-ack-foot", children: [
      t8,
      t9
    ] });
    $[15] = t8;
    $[16] = t9;
    $[17] = t10;
  } else {
    t10 = $[17];
  }
  let t11;
  if ($[18] !== t10 || $[19] !== t4 || $[20] !== t7) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mcp-ack-card", children: [
      t3,
      t4,
      t5,
      t7,
      t10
    ] });
    $[18] = t10;
    $[19] = t4;
    $[20] = t7;
    $[21] = t11;
  } else {
    t11 = $[21];
  }
  let t12;
  if ($[22] !== t1 || $[23] !== t11 || $[24] !== t2) {
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref, className: "mcp-ack", role: "alertdialog", "aria-modal": "true", "aria-label": t1, onKeyDown: t2, children: t11 });
    $[22] = t1;
    $[23] = t11;
    $[24] = t2;
    $[25] = t12;
  } else {
    t12 = $[25];
  }
  return t12;
}
const api$1 = window.api;
const log$1 = trace("mcp");
const McpCatalog = reactExports.forwardRef(function McpCatalog2({
  projectId,
  installedNames,
  acked,
  search,
  onSearch,
  onKeyedInstall,
  onInstalled,
  onInstallFailed
}, ref) {
  const [catalog, setCatalog] = reactExports.useState([]);
  const [pendingAck, setPendingAck] = reactExports.useState(null);
  const [ackRemember, setAckRemember] = reactExports.useState(false);
  const pendingRef = reactExports.useRef(null);
  pendingRef.current = pendingAck;
  reactExports.useEffect(() => {
    api$1.listMcpCatalog().then(setCatalog);
  }, []);
  reactExports.useImperativeHandle(ref, () => ({
    handleEscape() {
      if (pendingRef.current) {
        setPendingAck(null);
        return true;
      }
      return false;
    }
  }));
  const proceedInstall = (e) => {
    log$1("catalog-install", {
      id: e.id,
      verify: e.verify,
      keyed: !!e.secret
    });
    if (e.secret) return onKeyedInstall(e);
    api$1.saveMcpServer(projectId, "local", e.id, configFromEntry(e)).then(() => onInstalled(e.name, e.id), (err) => {
      log$1.error("catalog-install-failed", {
        id: e.id,
        error: String(err)
      });
      onInstallFailed(e.name);
    });
  };
  const tryInstall = (e_0) => {
    if (e_0.verify === "community" && !acked.current.has(e_0.id)) {
      setAckRemember(false);
      setPendingAck(e_0);
      return;
    }
    proceedInstall(e_0);
  };
  const confirmAck = () => {
    const e_1 = pendingAck;
    if (!e_1) return;
    if (ackRemember) catalog.filter((x) => x.verify === "community").forEach((x_0) => acked.current.add(x_0.id));
    else acked.current.add(e_1.id);
    setPendingAck(null);
    proceedInstall(e_1);
  };
  const q = search.trim().toLowerCase();
  const filteredCatalog = catalog.filter((e_2) => !q || e_2.name.toLowerCase().includes(q) || e_2.desc.toLowerCase().includes(q));
  const catCard = (e_3) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mcp-cat-card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mcp-cat-top", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mcp-cat-name", children: e_3.name }),
      e_3.verify === "official" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "mcp-badge official", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { fill: "none", stroke: "currentColor", strokeWidth: "2.2", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M20 6 9 17l-5-5" }) }),
        "Chính thức"
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "mcp-badge community", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { fill: "none", stroke: "currentColor", strokeWidth: "2", viewBox: "0 0 24 24", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "9", cy: "7", r: "4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" })
        ] }),
        "Cộng đồng"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mcp-type", children: e_3.transport })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mcp-cat-desc", children: e_3.desc }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mcp-cat-foot", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "mcp-cat-src", "data-tip": e_3.source, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { fill: "none", stroke: "currentColor", strokeWidth: "2", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3" }) }),
        e_3.source
      ] }),
      installedNames.has(e_3.id) ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "mcp-cat-done", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { fill: "none", stroke: "currentColor", strokeWidth: "2.2", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M20 6 9 17l-5-5" }) }),
        "Đã cài đặt"
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "btn primary mcp-cat-install", onClick: () => tryInstall(e_3), children: [
        e_3.secret && /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { fill: "none", stroke: "currentColor", strokeWidth: "2", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M21 2l-2 2m-7.6 7.6a5 5 0 1 1-7 7 5 5 0 0 1 7-7zm0 0L15 8m0 0 3 3 3-3-3-3" }) }),
        "Cài đặt"
      ] })
    ] })
  ] }, e_3.id);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(FilterField, { icon: true, className: "mcp-search", placeholder: "Tìm kiếm máy chủ — GitHub, Postgres, Slack…", autoFocus: true, value: search, onChange: (e_4) => onSearch(e_4.target.value), onKeyDown: (e_5) => {
      if (isComposing(e_5)) return;
      onFilterEscape(search, () => onSearch(""))(e_5);
      if (e_5.key === "Enter") log$1("catalog-search", {
        q: search.trim(),
        matches: filteredCatalog.length
      });
    } }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mcp-cat-sec", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mcp-cat-sec-h", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "mcp-pin", fill: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 2l2.9 6.3 6.9.7-5.1 4.6 1.4 6.8L12 17.8 5.9 20.4l1.4-6.8L2.2 9l6.9-.7z" }) }),
        "Nổi bật"
      ] }),
      filteredCatalog.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mcp-cat-empty", children: "Không có máy chủ nào khớp với tìm kiếm của bạn." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mcp-cat-grid", children: filteredCatalog.map(catCard) })
    ] }),
    pendingAck && /* @__PURE__ */ jsxRuntimeExports.jsx(McpAckSheet, { name: pendingAck.name, remember: ackRemember, onRemember: setAckRemember, onCancel: () => setPendingAck(null), onInstall: confirmAck })
  ] });
});
function McpScopeField(t0) {
  const $ = compilerRuntimeExports.c(10);
  const {
    scope,
    fixed,
    onChange
  } = t0;
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mcp-flabel", children: "Phạm vi áp dụng" });
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  let t2;
  if ($[1] !== fixed || $[2] !== onChange || $[3] !== scope) {
    t2 = fixed ? WHO.filter((t32) => {
      const [value] = t32;
      return value === scope;
    }).map(_temp$2) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mcp-scopes", role: "radiogroup", "aria-label": "Phạm vi áp dụng", children: WHO.map((t42) => {
      const [value_1, label_0, gloss_0] = t42;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", role: "radio", "aria-checked": scope === value_1, className: `mcp-scope-opt${scope === value_1 ? " on" : ""}`, onClick: () => onChange(value_1), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rd" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          label_0,
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "g", children: gloss_0 })
        ] })
      ] }, value_1);
    }) });
    $[1] = fixed;
    $[2] = onChange;
    $[3] = scope;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  let t3;
  if ($[5] !== scope) {
    t3 = scope === "project" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mcp-guardrail", role: "note", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 16 16", fill: "none", strokeWidth: "1.5", stroke: "currentColor", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "2.5", y: "6.5", width: "11", height: "7", rx: "1.5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M5 6.5V5a3 3 0 016 0v1.5" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "Lưu thông tin nhạy cảm trong biến môi trường." }),
        " Tham chiếu bằng cách dùng ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "${NAME}" }),
        ". ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: ".mcp.json" }),
        " là một tệp trong repo của bạn, nên token dán trực tiếp sẽ bị commit kèm theo."
      ] })
    ] });
    $[5] = scope;
    $[6] = t3;
  } else {
    t3 = $[6];
  }
  let t4;
  if ($[7] !== t2 || $[8] !== t3) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mcp-field", children: [
      t1,
      t2,
      t3
    ] });
    $[7] = t2;
    $[8] = t3;
    $[9] = t4;
  } else {
    t4 = $[9];
  }
  return t4;
}
function _temp$2(t0) {
  const [value_0, label, gloss] = t0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mcp-fixed-scope", children: [
    label,
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: gloss })
  ] }, value_0);
}
function McpFormRemove(t0) {
  const $ = compilerRuntimeExports.c(13);
  const {
    name,
    scope,
    onRemove
  } = t0;
  const [confirming, setConfirming] = reactExports.useState(false);
  const [failed, setFailed] = reactExports.useState(false);
  let t1;
  if ($[0] !== onRemove) {
    t1 = () => {
      setFailed(false);
      onRemove().catch(() => setFailed(true));
    };
    $[0] = onRemove;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const remove = t1;
  let t2;
  if ($[2] !== failed) {
    t2 = failed && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mcp-bad", role: "alert", children: "Không thể gỡ bỏ." });
    $[2] = failed;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  let t3;
  if ($[4] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn danger mcp-rm", onClick: () => setConfirming(true), children: "Gỡ bỏ…" });
    $[4] = t3;
  } else {
    t3 = $[4];
  }
  let t4;
  if ($[5] !== confirming || $[6] !== name || $[7] !== remove || $[8] !== scope) {
    t4 = confirming && /* @__PURE__ */ jsxRuntimeExports.jsx(McpRemoveSheet, { name, scope, onRemove: remove, onClose: () => setConfirming(false) });
    $[5] = confirming;
    $[6] = name;
    $[7] = remove;
    $[8] = scope;
    $[9] = t4;
  } else {
    t4 = $[9];
  }
  let t5;
  if ($[10] !== t2 || $[11] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t2,
      t3,
      t4
    ] });
    $[10] = t2;
    $[11] = t4;
    $[12] = t5;
  } else {
    t5 = $[12];
  }
  return t5;
}
const saveError = (e) => `Không thể lưu máy chủ: ${String(e instanceof Error ? e.message : e).replace(/^Error invoking remote method '[^']*': (Error: )?/, "")}`;
const McpServerForm = reactExports.forwardRef(function McpServerForm2(t0, ref) {
  const $ = compilerRuntimeExports.c(97);
  const {
    initial,
    submitLabel,
    onSave,
    onCancel,
    onRemove
  } = t0;
  const [name, setName] = reactExports.useState(initial.name);
  const [scope, setScope] = reactExports.useState(initial.scope);
  const [saving, setSaving] = reactExports.useState(false);
  const [error, setError] = reactExports.useState(null);
  const [transport, setTransport] = reactExports.useState(initial.transport);
  const [command, setCommand] = reactExports.useState(initial.command);
  const [args, setArgs] = reactExports.useState(initial.args);
  const [url, setUrl] = reactExports.useState(initial.url);
  const [description, setDescription] = reactExports.useState(initial.description);
  const [envRows, setEnvRows] = reactExports.useState(initial.envRows);
  let t1;
  let values;
  if ($[0] !== args || $[1] !== command || $[2] !== description || $[3] !== envRows || $[4] !== name || $[5] !== transport || $[6] !== url) {
    values = {
      transport,
      command,
      args,
      url,
      description,
      envRows
    };
    t1 = canSubmit(name, values);
    $[0] = args;
    $[1] = command;
    $[2] = description;
    $[3] = envRows;
    $[4] = name;
    $[5] = transport;
    $[6] = url;
    $[7] = t1;
    $[8] = values;
  } else {
    t1 = $[7];
    values = $[8];
  }
  const canSave = t1;
  const cancelRef = reactExports.useRef(null);
  let t2;
  if ($[9] !== name || $[10] !== scope || $[11] !== values) {
    t2 = () => JSON.stringify([name, scope, values]);
    $[9] = name;
    $[10] = scope;
    $[11] = values;
    $[12] = t2;
  } else {
    t2 = $[12];
  }
  const [opened] = reactExports.useState(t2);
  let t3;
  if ($[13] !== name || $[14] !== scope || $[15] !== values) {
    t3 = JSON.stringify([name, scope, values]);
    $[13] = name;
    $[14] = scope;
    $[15] = values;
    $[16] = t3;
  } else {
    t3 = $[16];
  }
  const dirty = t3 !== opened;
  let t4;
  if ($[17] !== dirty) {
    t4 = () => ({
      handleEscape: () => {
        if (!dirty) {
          return false;
        }
        cancelRef.current.focus();
        return true;
      }
    });
    $[17] = dirty;
    $[18] = t4;
  } else {
    t4 = $[18];
  }
  reactExports.useImperativeHandle(ref, t4);
  let t5;
  if ($[19] !== canSave || $[20] !== name || $[21] !== onSave || $[22] !== saving || $[23] !== scope || $[24] !== values) {
    t5 = () => {
      if (!canSave || saving) {
        return;
      }
      setSaving(true);
      setError(null);
      onSave(name.trim(), buildConfig(values), scope).catch((e) => {
        setError(saveError(e));
        setSaving(false);
      });
    };
    $[19] = canSave;
    $[20] = name;
    $[21] = onSave;
    $[22] = saving;
    $[23] = scope;
    $[24] = values;
    $[25] = t5;
  } else {
    t5 = $[25];
  }
  const submit = t5;
  let t6;
  let t7;
  if ($[26] !== submit) {
    t6 = (e_0) => {
      e_0.preventDefault();
      submit();
    };
    t7 = (e_1) => {
      if (e_1.key !== "Enter" || !isCmdOrCtrl(e_1) || isComposing(e_1)) {
        return;
      }
      e_1.preventDefault();
      submit();
    };
    $[26] = submit;
    $[27] = t6;
    $[28] = t7;
  } else {
    t6 = $[27];
    t7 = $[28];
  }
  let t8;
  if ($[29] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mcp-flabel", htmlFor: "mcpName", children: "Tên máy chủ" });
    $[29] = t8;
  } else {
    t8 = $[29];
  }
  let t9;
  if ($[30] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t9 = (e_2) => setName(e_2.target.value);
    $[30] = t9;
  } else {
    t9 = $[30];
  }
  let t10;
  if ($[31] !== name) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mcp-input mono", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { id: "mcpName", autoFocus: true, type: "text", placeholder: "vd: filesystem", autoComplete: "off", spellCheck: false, value: name, onChange: t9 }) });
    $[31] = name;
    $[32] = t10;
  } else {
    t10 = $[32];
  }
  let t11;
  if ($[33] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mcp-fhint", children: [
      "Định danh viết thường. Các công cụ sẽ hiển thị dạng ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: "mcp__<name>__<tool>" }),
      "."
    ] });
    $[33] = t11;
  } else {
    t11 = $[33];
  }
  let t12;
  if ($[34] !== t10) {
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mcp-field", children: [
      t8,
      t10,
      t11
    ] });
    $[34] = t10;
    $[35] = t12;
  } else {
    t12 = $[35];
  }
  let t13;
  if ($[36] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "mcp-flabel", htmlFor: "mcpDesc", children: [
      "Mô tả ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mcp-foptional", children: "optional" })
    ] });
    $[36] = t13;
  } else {
    t13 = $[36];
  }
  let t14;
  if ($[37] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t14 = (e_3) => setDescription(e_3.target.value);
    $[37] = t14;
  } else {
    t14 = $[37];
  }
  let t15;
  if ($[38] !== description) {
    t15 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mcp-field", children: [
      t13,
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mcp-input", children: /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { id: "mcpDesc", rows: 2, placeholder: "Công dụng của máy chủ này — hiển thị trong danh sách.", autoComplete: "off", spellCheck: false, value: description, onChange: t14 }) })
    ] });
    $[38] = description;
    $[39] = t15;
  } else {
    t15 = $[39];
  }
  let t16;
  if ($[40] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t16 = /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mcp-flabel", children: "Giao thức" });
    $[40] = t16;
  } else {
    t16 = $[40];
  }
  let t17;
  if ($[41] !== transport) {
    t17 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "seg mcp-seg", role: "group", "aria-label": "Giao thức", children: ["stdio", "sse", "http"].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: transport === t ? "active" : "", onClick: () => setTransport(t), children: t === "stdio" ? "stdio" : t.toUpperCase() }, t)) });
    $[41] = transport;
    $[42] = t17;
  } else {
    t17 = $[42];
  }
  const t18 = TRANSPORT_HINT[transport];
  let t19;
  if ($[43] !== t18) {
    t19 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mcp-fhint", children: t18 });
    $[43] = t18;
    $[44] = t19;
  } else {
    t19 = $[44];
  }
  let t20;
  if ($[45] !== t17 || $[46] !== t19) {
    t20 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mcp-field", children: [
      t16,
      t17,
      t19
    ] });
    $[45] = t17;
    $[46] = t19;
    $[47] = t20;
  } else {
    t20 = $[47];
  }
  let t21;
  if ($[48] !== args || $[49] !== command || $[50] !== transport || $[51] !== url) {
    t21 = transport === "stdio" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mcp-field", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mcp-flabel", htmlFor: "mcpCmd", children: "Lệnh" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mcp-input mono", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { id: "mcpCmd", type: "text", placeholder: "npx", autoComplete: "off", spellCheck: false, value: command, onChange: (e_4) => setCommand(e_4.target.value) }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mcp-field", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mcp-flabel", htmlFor: "mcpArgs", children: "Tham số" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mcp-input mono", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { id: "mcpArgs", type: "text", placeholder: "-y @modelcontextprotocol/server-filesystem ./", autoComplete: "off", spellCheck: false, value: args, onChange: (e_5) => setArgs(e_5.target.value) }) })
      ] })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mcp-field", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mcp-flabel", htmlFor: "mcpUrl", children: "URL máy chủ" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mcp-input mono", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { id: "mcpUrl", type: "text", placeholder: "https://mcp.example.com/sse", autoComplete: "off", spellCheck: false, value: url, onChange: (e_6) => setUrl(e_6.target.value) }) })
    ] });
    $[48] = args;
    $[49] = command;
    $[50] = transport;
    $[51] = url;
    $[52] = t21;
  } else {
    t21 = $[52];
  }
  const t22 = transport === "stdio" ? "Biến môi trường" : "HTTP headers";
  let t23;
  if ($[53] !== t22) {
    t23 = /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mcp-flabel", children: t22 });
    $[53] = t22;
    $[54] = t23;
  } else {
    t23 = $[54];
  }
  let t24;
  if ($[55] !== envRows) {
    let t252;
    if ($[57] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t252 = (r, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mcp-env-row", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mcp-input mono", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", placeholder: "KEY", autoComplete: "off", spellCheck: false, value: r.key, onChange: (e_7) => setEnvRows((rows) => rows.map((x, j) => j === i ? {
          ...x,
          key: e_7.target.value
        } : x)) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mcp-env-eq", children: "=" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mcp-input mono", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", placeholder: "value", autoComplete: "off", spellCheck: false, value: r.value, onChange: (e_8) => setEnvRows((rows_0) => rows_0.map((x_0, j_0) => j_0 === i ? {
          ...x_0,
          value: e_8.target.value
        } : x_0)) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "mcp-icon-btn", "aria-label": "Xóa biến", "data-tip": "Xóa biến", onClick: () => setEnvRows((rows_1) => rows_1.filter((_, j_1) => j_1 !== i)), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Close, {}) })
      ] }, i);
      $[57] = t252;
    } else {
      t252 = $[57];
    }
    t24 = envRows.map(t252);
    $[55] = envRows;
    $[56] = t24;
  } else {
    t24 = $[56];
  }
  let t25;
  if ($[58] !== t24) {
    t25 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mcp-env", children: t24 });
    $[58] = t24;
    $[59] = t25;
  } else {
    t25 = $[59];
  }
  let t26;
  let t27;
  if ($[60] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t26 = () => setEnvRows(_temp$1);
    t27 = /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, {});
    $[60] = t26;
    $[61] = t27;
  } else {
    t26 = $[60];
    t27 = $[61];
  }
  const t28 = transport === "stdio" ? "variable" : "header";
  let t29;
  if ($[62] !== t28) {
    t29 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", className: "mcp-env-add", onClick: t26, children: [
      t27,
      "Thêm ",
      t28
    ] });
    $[62] = t28;
    $[63] = t29;
  } else {
    t29 = $[63];
  }
  let t30;
  if ($[64] !== t23 || $[65] !== t25 || $[66] !== t29) {
    t30 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mcp-field", children: [
      t23,
      t25,
      t29
    ] });
    $[64] = t23;
    $[65] = t25;
    $[66] = t29;
    $[67] = t30;
  } else {
    t30 = $[67];
  }
  const t31 = !!initial.editing;
  let t32;
  if ($[68] !== scope || $[69] !== t31) {
    t32 = /* @__PURE__ */ jsxRuntimeExports.jsx(McpScopeField, { scope, fixed: t31, onChange: setScope });
    $[68] = scope;
    $[69] = t31;
    $[70] = t32;
  } else {
    t32 = $[70];
  }
  let t33;
  if ($[71] !== error) {
    t33 = error && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mcp-warn", role: "alert", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Warn, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: error })
    ] });
    $[71] = error;
    $[72] = t33;
  } else {
    t33 = $[72];
  }
  const t34 = !canSave || saving;
  const t35 = saving ? "Đang lưu…" : submitLabel;
  let t36;
  if ($[73] !== t34 || $[74] !== t35) {
    t36 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "btn primary", disabled: t34, children: t35 });
    $[73] = t34;
    $[74] = t35;
    $[75] = t36;
  } else {
    t36 = $[75];
  }
  let t37;
  if ($[76] !== onCancel) {
    t37 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { ref: cancelRef, type: "button", className: "btn", onClick: onCancel, children: "Hủy" });
    $[76] = onCancel;
    $[77] = t37;
  } else {
    t37 = $[77];
  }
  let t38;
  if ($[78] !== initial.editing || $[79] !== initial.scope || $[80] !== onRemove) {
    t38 = onRemove && initial.editing ? /* @__PURE__ */ jsxRuntimeExports.jsx(McpFormRemove, { name: initial.editing, scope: initial.scope, onRemove }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mcp-fhint", children: "Bạn là người thêm nên máy chủ đã được phê duyệt. Nó sẽ khởi chạy ở lượt tiếp theo." });
    $[78] = initial.editing;
    $[79] = initial.scope;
    $[80] = onRemove;
    $[81] = t38;
  } else {
    t38 = $[81];
  }
  let t39;
  if ($[82] !== t36 || $[83] !== t37 || $[84] !== t38) {
    t39 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mcp-form-foot", children: [
      t36,
      t37,
      t38
    ] });
    $[82] = t36;
    $[83] = t37;
    $[84] = t38;
    $[85] = t39;
  } else {
    t39 = $[85];
  }
  let t40;
  if ($[86] !== t12 || $[87] !== t15 || $[88] !== t20 || $[89] !== t21 || $[90] !== t30 || $[91] !== t32 || $[92] !== t33 || $[93] !== t39 || $[94] !== t6 || $[95] !== t7) {
    t40 = /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { className: "mcp-form-mode", onSubmit: t6, onKeyDown: t7, children: [
      t12,
      t15,
      t20,
      t21,
      t30,
      t32,
      t33,
      t39
    ] });
    $[86] = t12;
    $[87] = t15;
    $[88] = t20;
    $[89] = t21;
    $[90] = t30;
    $[91] = t32;
    $[92] = t33;
    $[93] = t39;
    $[94] = t6;
    $[95] = t7;
    $[96] = t40;
  } else {
    t40 = $[96];
  }
  return t40;
});
function _temp$1(rows_2) {
  return [...rows_2, {
    key: "",
    value: ""
  }];
}
async function saveMcpServerEdit(api2, projectId, {
  before,
  to,
  config
}) {
  const same = before?.name === to.name && before.scope === to.scope;
  const taken = !same && (await api2.listMcpServerConfigs(projectId)).some((s) => s.scope === to.scope && s.name === to.name);
  if (taken) throw new Error(`A ${to.scope} server named “${to.name}” already exists.`);
  await api2.saveMcpServer(projectId, to.scope, to.name, config);
  if (before && !same) await api2.removeMcpServer(projectId, before.scope, before.name);
}
const api = window.api;
const log = trace("mcp");
const installed = (label) => `Đã cài đặt ${label}. Máy chủ sẽ khởi chạy ở lượt tiếp theo.`;
function heading(mode, installing, editing) {
  if (mode === "catalog") return {
    eyebrow: "Duyệt danh mục MCP",
    title: "Khám phá máy chủ"
  };
  if (mode === "list") return {
    eyebrow: "Kết nối công cụ & dữ liệu",
    title: "Máy chủ MCP"
  };
  if (installing !== null) return {
    eyebrow: "Thêm thông tin xác thực để hoàn tất",
    title: `Cài đặt ${installing}`
  };
  return {
    eyebrow: "Kết nối công cụ & dữ liệu",
    title: editing ? `Chỉnh sửa ${editing}` : "Thêm máy chủ"
  };
}
function McpModal() {
  const $ = compilerRuntimeExports.c(107);
  const open = useStore(_temp);
  const close = useStore(_temp2);
  const openSettings = useStore(_temp3);
  const projectId = useStore(_temp4);
  const rosterSessionId = useStore(_temp5);
  const focus = useStore(_temp6);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = [];
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  const [servers, setServers] = reactExports.useState(t0);
  const [mode, setMode] = reactExports.useState("list");
  const fromSettings = reactExports.useRef(false);
  const [formSeed, setFormSeed] = reactExports.useState(null);
  const [formReturn, setFormReturn] = reactExports.useState("list");
  const [installLabel, setInstallLabel] = reactExports.useState("");
  const [formKey, setFormKey] = reactExports.useState(0);
  const [flash, setFlash] = reactExports.useState(null);
  const flashTimer = reactExports.useRef(null);
  let t1;
  if ($[1] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = /* @__PURE__ */ new Set();
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const acked = reactExports.useRef(t1);
  const catalogRef = reactExports.useRef(null);
  const formRef = reactExports.useRef(null);
  const [catalogSearch, setCatalogSearch] = reactExports.useState("");
  let t2;
  if ($[2] !== projectId) {
    t2 = () => projectId ? api.listMcpServerConfigs(projectId).then((list2) => (setServers(list2), list2)) : Promise.resolve([]);
    $[2] = projectId;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  const refresh = t2;
  let t3;
  if ($[4] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = (msg) => {
      setFlash(msg);
      if (flashTimer.current) {
        clearTimeout(flashTimer.current);
      }
      flashTimer.current = setTimeout(() => setFlash(null), 2600);
    };
    $[4] = t3;
  } else {
    t3 = $[4];
  }
  const flashMsg = t3;
  let t4;
  if ($[5] !== close || $[6] !== openSettings) {
    t4 = () => {
      close();
      openSettings("claude");
    };
    $[5] = close;
    $[6] = openSettings;
    $[7] = t4;
  } else {
    t4 = $[7];
  }
  const returnToSettings = t4;
  let t5;
  if ($[8] !== returnToSettings) {
    t5 = (target) => {
      if (target === "list" && fromSettings.current) {
        returnToSettings();
      } else {
        setMode(target);
      }
    };
    $[8] = returnToSettings;
    $[9] = t5;
  } else {
    t5 = $[9];
  }
  const returnTo = t5;
  let t6;
  if ($[10] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t6 = (seed, ret, label) => {
      setFormSeed(seed);
      setFormReturn(ret);
      setInstallLabel(label);
      setFormKey(_temp7);
      setMode("form");
    };
    $[10] = t6;
  } else {
    t6 = $[10];
  }
  const openForm = t6;
  let t7;
  if ($[11] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t7 = () => openForm(seedBlank(), "list", "");
    $[11] = t7;
  } else {
    t7 = $[11];
  }
  const openAdd = t7;
  let t8;
  if ($[12] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t8 = (s_5) => openForm(seedFromServer(s_5), "list", "");
    $[12] = t8;
  } else {
    t8 = $[12];
  }
  const openEdit = t8;
  let t9;
  if ($[13] !== refresh) {
    t9 = (row) => {
      refresh().then((list_0) => {
        const s_6 = list_0.find((x) => x.name === row.name && x.scope === row.source);
        if (s_6) {
          openEdit(s_6);
        }
      });
    };
    $[13] = refresh;
    $[14] = t9;
  } else {
    t9 = $[14];
  }
  const editRow = t9;
  let t10;
  if ($[15] !== refresh) {
    t10 = () => {
      setCatalogSearch("");
      setMode("catalog");
      refresh();
    };
    $[15] = refresh;
    $[16] = t10;
  } else {
    t10 = $[16];
  }
  const openCatalog = t10;
  let t11;
  if ($[17] !== open || $[18] !== openCatalog || $[19] !== projectId) {
    t11 = () => {
      if (!open || !projectId) {
        return;
      }
      let cancelled = false;
      setFlash(null);
      const init = useStore.getState().mcpInitial;
      fromSettings.current = init != null && init.mode !== "roster";
      log("open", {
        mode: init?.mode ?? "list",
        projectId,
        fromSettings: fromSettings.current
      });
      api.listMcpServerConfigs(projectId).then((list_1) => {
        if (cancelled) {
          return;
        }
        setServers(list_1);
        if (init?.mode === "add") {
          openAdd();
        } else {
          if (init?.mode === "catalog") {
            openCatalog();
          } else {
            if (init?.mode === "edit") {
              const s_7 = list_1.find((x_0) => x_0.name === init.name);
              s_7 ? openEdit(s_7) : setMode("list");
            } else {
              setMode("list");
            }
          }
        }
      });
      return () => {
        cancelled = true;
      };
    };
    $[17] = open;
    $[18] = openCatalog;
    $[19] = projectId;
    $[20] = t11;
  } else {
    t11 = $[20];
  }
  let t12;
  if ($[21] !== open || $[22] !== projectId) {
    t12 = [open, projectId];
    $[21] = open;
    $[22] = projectId;
    $[23] = t12;
  } else {
    t12 = $[23];
  }
  reactExports.useEffect(t11, t12);
  let t13;
  if ($[24] !== close || $[25] !== formReturn || $[26] !== mode || $[27] !== open || $[28] !== returnTo || $[29] !== returnToSettings) {
    t13 = () => {
      if (!open) {
        return;
      }
      const onKey = (e) => {
        if (e.key !== "Escape" || e.defaultPrevented || isComposing(e)) {
          return;
        }
        e.preventDefault();
        if (mode === "catalog" && catalogRef.current?.handleEscape()) {
          return;
        }
        if (mode === "form" && formRef.current?.handleEscape()) {
          return;
        }
        if (mode === "form") {
          returnTo(formReturn);
        } else {
          if (mode === "catalog") {
            returnTo("list");
          } else {
            if (fromSettings.current) {
              returnToSettings();
            } else {
              close();
            }
          }
        }
      };
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    };
    $[24] = close;
    $[25] = formReturn;
    $[26] = mode;
    $[27] = open;
    $[28] = returnTo;
    $[29] = returnToSettings;
    $[30] = t13;
  } else {
    t13 = $[30];
  }
  let t14;
  if ($[31] !== close || $[32] !== formReturn || $[33] !== mode || $[34] !== open) {
    t14 = [open, mode, formReturn, close];
    $[31] = close;
    $[32] = formReturn;
    $[33] = mode;
    $[34] = open;
    $[35] = t14;
  } else {
    t14 = $[35];
  }
  reactExports.useEffect(t13, t14);
  if (!open || !projectId) {
    return null;
  }
  let t15;
  if ($[36] !== formReturn || $[37] !== formSeed || $[38] !== installLabel || $[39] !== projectId || $[40] !== refresh || $[41] !== returnTo) {
    t15 = async (name, config, scope) => {
      const before = formSeed?.editing ? {
        name: formSeed.editing,
        scope: formSeed.scope
      } : null;
      log("save", {
        name,
        editing: before?.name ?? null,
        scope,
        transport: config.type,
        via: formReturn === "catalog" ? "catalog" : "form"
      });
      await saveMcpServerEdit(api, projectId, {
        before,
        to: {
          name,
          scope
        },
        config
      });
      refresh();
      if (formReturn === "catalog") {
        flashMsg(installed(installLabel));
      }
      returnTo(formReturn);
    };
    $[36] = formReturn;
    $[37] = formSeed;
    $[38] = installLabel;
    $[39] = projectId;
    $[40] = refresh;
    $[41] = returnTo;
    $[42] = t15;
  } else {
    t15 = $[42];
  }
  const onSaveForm = t15;
  let t16;
  if ($[43] !== formSeed || $[44] !== projectId || $[45] !== returnTo) {
    t16 = async () => {
      if (!formSeed?.editing) {
        return;
      }
      log("remove", {
        name: formSeed.editing,
        scope: formSeed.scope,
        via: "form"
      });
      await api.removeMcpServer(projectId, formSeed.scope, formSeed.editing);
      returnTo("list");
    };
    $[43] = formSeed;
    $[44] = projectId;
    $[45] = returnTo;
    $[46] = t16;
  } else {
    t16 = $[46];
  }
  const onRemoveForm = t16;
  const editing = formSeed?.editing ?? null;
  let t17;
  if ($[47] !== servers) {
    t17 = new Set(servers.map(_temp8));
    $[47] = servers;
    $[48] = t17;
  } else {
    t17 = $[48];
  }
  const installedNames = t17;
  const t18 = formReturn === "catalog" ? installLabel : null;
  let t19;
  if ($[49] !== editing || $[50] !== mode || $[51] !== t18) {
    t19 = heading(mode, t18, editing);
    $[49] = editing;
    $[50] = mode;
    $[51] = t18;
    $[52] = t19;
  } else {
    t19 = $[52];
  }
  const head = t19;
  const t20 = `mcp-modal${mode === "form" ? " show-form" : ""}`;
  let t21;
  if ($[53] !== formReturn || $[54] !== mode || $[55] !== returnTo) {
    t21 = mode !== "list" && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "mcp-back", onClick: () => returnTo(mode === "form" ? formReturn : "list"), "data-tip": "Quay lại", ...ownKeyTip(ESC), "aria-label": "Quay lại", children: /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { fill: "none", stroke: "currentColor", strokeWidth: "2", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M19 12H5M11 6l-6 6 6 6" }) }) });
    $[53] = formReturn;
    $[54] = mode;
    $[55] = returnTo;
    $[56] = t21;
  } else {
    t21 = $[56];
  }
  let t22;
  if ($[57] !== head.eyebrow) {
    t22 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "eyebrow", children: head.eyebrow });
    $[57] = head.eyebrow;
    $[58] = t22;
  } else {
    t22 = $[58];
  }
  let t23;
  if ($[59] !== head.title) {
    t23 = /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: head.title });
    $[59] = head.title;
    $[60] = t23;
  } else {
    t23 = $[60];
  }
  let t24;
  if ($[61] !== t22 || $[62] !== t23) {
    t24 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mcp-htitle", children: [
      t22,
      t23
    ] });
    $[61] = t22;
    $[62] = t23;
    $[63] = t24;
  } else {
    t24 = $[63];
  }
  let t25;
  let t26;
  if ($[64] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t25 = ownKeyTip(ESC);
    t26 = /* @__PURE__ */ jsxRuntimeExports.jsx(Close, {});
    $[64] = t25;
    $[65] = t26;
  } else {
    t25 = $[64];
    t26 = $[65];
  }
  let t27;
  if ($[66] !== close) {
    t27 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "x", onClick: close, "data-tip": "Đóng", ...t25, children: t26 });
    $[66] = close;
    $[67] = t27;
  } else {
    t27 = $[67];
  }
  let t28;
  if ($[68] !== t21 || $[69] !== t24 || $[70] !== t27) {
    t28 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "modal-h mcp-h", children: [
      t21,
      t24,
      t27
    ] });
    $[68] = t21;
    $[69] = t24;
    $[70] = t27;
    $[71] = t28;
  } else {
    t28 = $[71];
  }
  let t29;
  if ($[72] !== editRow || $[73] !== focus || $[74] !== mode || $[75] !== openCatalog || $[76] !== projectId || $[77] !== returnToSettings || $[78] !== rosterSessionId) {
    t29 = mode === "list" && /* @__PURE__ */ jsxRuntimeExports.jsx(McpServerList, { projectId, sessionId: rosterSessionId, focus, onAdd: openAdd, onBrowse: openCatalog, onEdit: editRow, onAppSettings: returnToSettings });
    $[72] = editRow;
    $[73] = focus;
    $[74] = mode;
    $[75] = openCatalog;
    $[76] = projectId;
    $[77] = returnToSettings;
    $[78] = rosterSessionId;
    $[79] = t29;
  } else {
    t29 = $[79];
  }
  let t30;
  if ($[80] !== catalogSearch || $[81] !== installedNames || $[82] !== mode || $[83] !== projectId || $[84] !== refresh) {
    t30 = mode === "catalog" && /* @__PURE__ */ jsxRuntimeExports.jsx(McpCatalog, { ref: catalogRef, projectId, installedNames, acked, search: catalogSearch, onSearch: setCatalogSearch, onKeyedInstall: (e_0) => openForm(seedFromEntry(e_0), "catalog", e_0.name), onInstalled: (label_0) => {
      refresh();
      flashMsg(installed(label_0));
    }, onInstallFailed: (label_1) => flashMsg(`Không thể cài đặt ${label_1}.`) });
    $[80] = catalogSearch;
    $[81] = installedNames;
    $[82] = mode;
    $[83] = projectId;
    $[84] = refresh;
    $[85] = t30;
  } else {
    t30 = $[85];
  }
  let t31;
  if ($[86] !== editing || $[87] !== formKey || $[88] !== formReturn || $[89] !== formSeed || $[90] !== mode || $[91] !== onRemoveForm || $[92] !== onSaveForm || $[93] !== returnTo) {
    t31 = mode === "form" && formSeed && /* @__PURE__ */ jsxRuntimeExports.jsx(McpServerForm, { ref: formRef, initial: formSeed, submitLabel: formReturn === "catalog" ? "Cài đặt máy chủ" : editing ? "Lưu" : "Thêm máy chủ", onSave: onSaveForm, onRemove: editing ? onRemoveForm : void 0, onCancel: () => returnTo(formReturn) }, formKey);
    $[86] = editing;
    $[87] = formKey;
    $[88] = formReturn;
    $[89] = formSeed;
    $[90] = mode;
    $[91] = onRemoveForm;
    $[92] = onSaveForm;
    $[93] = returnTo;
    $[94] = t31;
  } else {
    t31 = $[94];
  }
  let t32;
  if ($[95] !== t29 || $[96] !== t30 || $[97] !== t31) {
    t32 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "modal-body mcp-body", children: [
      t29,
      t30,
      t31
    ] });
    $[95] = t29;
    $[96] = t30;
    $[97] = t31;
    $[98] = t32;
  } else {
    t32 = $[98];
  }
  let t33;
  if ($[99] !== flash) {
    t33 = flash && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mcp-flash show", role: "status", "aria-live": "polite", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { fill: "none", stroke: "currentColor", strokeWidth: "2.2", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M20 6 9 17l-5-5" }) }),
      flash
    ] });
    $[99] = flash;
    $[100] = t33;
  } else {
    t33 = $[100];
  }
  let t34;
  if ($[101] !== close || $[102] !== t20 || $[103] !== t28 || $[104] !== t32 || $[105] !== t33) {
    t34 = /* @__PURE__ */ jsxRuntimeExports.jsxs(ModalShell, { label: "Máy chủ MCP", onScrimClick: close, overlayClass: "mcp-overlay", modalClass: t20, children: [
      t28,
      t32,
      t33
    ] });
    $[101] = close;
    $[102] = t20;
    $[103] = t28;
    $[104] = t32;
    $[105] = t33;
    $[106] = t34;
  } else {
    t34 = $[106];
  }
  return t34;
}
function _temp8(s_8) {
  return s_8.name;
}
function _temp7(k) {
  return k + 1;
}
function _temp6(s_4) {
  return s_4.mcpInitial?.mode === "roster" ? s_4.mcpInitial.focus : void 0;
}
function _temp5(s_3) {
  return s_3.mcpInitial?.mode === "roster" ? s_3.mcpInitial.sessionId : void 0;
}
function _temp4(s_2) {
  return selectMcpProject(s_2)?.id;
}
function _temp3(s_1) {
  return s_1.openSettings;
}
function _temp2(s_0) {
  return s_0.closeMcp;
}
function _temp(s) {
  return s.mcpOpen;
}
export {
  McpModal
};
