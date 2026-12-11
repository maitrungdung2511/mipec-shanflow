import { g as compilerRuntimeExports, r as reactExports, w as onEscape, j as jsxRuntimeExports, x as trace, aq as useDismiss, F as FactDot, y as keyText, E as ESC, ap as relAgo, t as Facts, l as isComposing, u as ownKeyTip, O as copyText, A as isMacPlatform, z as useCopyFeedback, ar as keyTip, m as isCmdOrCtrl, a7 as MarkdownText, as as ChevronDown } from "./index-DP_3JS2N.js";
import { v as CommitPicker, w as tipAgo, F as FilterField, x as shownDiff, g as gitMarkOf, y as dirLabel, b as gitClass, G as GitWord, z as splitGloss, A as pointRowLabel, B as fmtPointTime, D as plural, E as scopeTargets, H as scopeValueLabel, I as sameScope, J as transportKeyAction, L as stepsOf, M as CopyGlyph, N as ChangesBrowser, O as commitActionReasons, P as BranchMenu, Q as leftOutCount, R as transportReducer, S as initialTransport, U as BASE_TICK_MS, V as filterPoints, W as TmPointDiff, X as fileSteps, Y as DiffPane, Z as offBranch, _ as supportsChangePick } from "./reader-CZPzdkGn.js";
import { a as useConfirmKeys } from "./useConfirmKeys-BulFZVo3.js";
function InlineConfirm(t0) {
  const $ = compilerRuntimeExports.c(7);
  const {
    className,
    label,
    onCancel,
    children
  } = t0;
  const ref = reactExports.useRef(null);
  useConfirmKeys(ref, "inline");
  let t1;
  if ($[0] !== onCancel) {
    t1 = onEscape(onCancel);
    $[0] = onCancel;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  let t2;
  if ($[2] !== children || $[3] !== className || $[4] !== label || $[5] !== t1) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref, className, role: "group", "aria-label": label, onKeyDown: t1, children });
    $[2] = children;
    $[3] = className;
    $[4] = label;
    $[5] = t1;
    $[6] = t2;
  } else {
    t2 = $[6];
  }
  return t2;
}
const log$3 = trace("review");
function LastTurnRow(t0) {
  const $ = compilerRuntimeExports.c(15);
  const {
    turn,
    on,
    onPick
  } = t0;
  const t1 = turn.additions > 0 && `+${turn.additions}`;
  const t2 = turn.deletions > 0 && `−${turn.deletions}`;
  let t3;
  if ($[0] !== t1 || $[1] !== t2) {
    t3 = [t1, t2].filter(Boolean);
    $[0] = t1;
    $[1] = t2;
    $[2] = t3;
  } else {
    t3 = $[2];
  }
  const delta = t3.join(" ");
  let t4;
  if ($[3] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "sp-tick", viewBox: "0 0 12 12", fill: "none", strokeWidth: 1.6, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2 6.5L4.8 9 10 3.5" }) });
    $[3] = t4;
  } else {
    t4 = $[3];
  }
  const t5 = turn.files === 1 ? "" : "s";
  let t6;
  if ($[4] !== delta) {
    t6 = delta && /* @__PURE__ */ jsxRuntimeExports.jsx(FactDot, {});
    $[4] = delta;
    $[5] = t6;
  } else {
    t6 = $[5];
  }
  let t7;
  if ($[6] !== delta || $[7] !== t5 || $[8] !== t6 || $[9] !== turn.files) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "sp-sub", children: [
      turn.files,
      " tệp",
      t5,
      t6,
      delta
    ] });
    $[6] = delta;
    $[7] = t5;
    $[8] = t6;
    $[9] = turn.files;
    $[10] = t7;
  } else {
    t7 = $[10];
  }
  let t8;
  if ($[11] !== on || $[12] !== onPick || $[13] !== t7) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "sp-row", role: "menuitemradio", "aria-checked": on, onClick: onPick, children: [
      t4,
      "Lượt gần nhất",
      t7
    ] });
    $[11] = on;
    $[12] = onPick;
    $[13] = t7;
    $[14] = t8;
  } else {
    t8 = $[14];
  }
  return t8;
}
function answerOf(scope, base, turnOn, history) {
  if (history) return "history";
  if (turnOn) return "turn";
  if (scope.kind === "working") return "working";
  return scope.base === base && !scope.branch ? "base" : "branch";
}
function chipLabel(answer, scope, hash) {
  if (answer === "history") return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    "Commit ",
    /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: hash?.slice(0, 7) })
  ] });
  if (answer === "turn") return "Lượt gần nhất";
  return scope.kind === "branch" ? `${scope.branch ?? ""} so với ${scope.base}`.trimStart() : "Thay đổi đang làm việc";
}
function HistoryRow(t0) {
  const $ = compilerRuntimeExports.c(7);
  const {
    on,
    onPick
  } = t0;
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sp-sep", role: "separator" });
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  let t2;
  if ($[1] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "sp-tick", viewBox: "0 0 12 12", fill: "none", strokeWidth: 1.6, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2 6.5L4.8 9 10 3.5" }) });
    $[1] = t2;
  } else {
    t2 = $[1];
  }
  let t3;
  if ($[2] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sp-sub", children: "commits" });
    $[2] = t3;
  } else {
    t3 = $[2];
  }
  let t4;
  if ($[3] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "sp-chev", viewBox: "0 0 12 12", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M4.5 2.5 8 6l-3.5 3.5" }) });
    $[3] = t4;
  } else {
    t4 = $[3];
  }
  let t5;
  if ($[4] !== on || $[5] !== onPick) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t1,
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "sp-row", role: "menuitemradio", "aria-checked": on, onClick: onPick, children: [
        t2,
        "Lịch sử…",
        t3,
        t4
      ] })
    ] });
    $[4] = on;
    $[5] = onPick;
    $[6] = t5;
  } else {
    t5 = $[6];
  }
  return t5;
}
function BackRow(t0) {
  const $ = compilerRuntimeExports.c(3);
  const {
    onBack
  } = t0;
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 12 12", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M7.5 2.5 4 6l3.5 3.5" }) });
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  let t2;
  if ($[1] !== onBack) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "sp-back", onClick: onBack, children: [
      t1,
      "Quay lại"
    ] });
    $[1] = onBack;
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  return t2;
}
const TICK = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "sp-tick", viewBox: "0 0 12 12", fill: "none", strokeWidth: 1.6, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2 6.5L4.8 9 10 3.5" }) });
function BranchesView(t0) {
  const $ = compilerRuntimeExports.c(21);
  const {
    sessionId,
    scope,
    onPick
  } = t0;
  const [branches, setBranches] = reactExports.useState(null);
  const [query, setQuery] = reactExports.useState("");
  const searchRef = reactExports.useRef(null);
  let t1;
  let t2;
  if ($[0] !== sessionId) {
    t1 = () => {
      searchRef.current?.focus();
      window.api.listBranches(sessionId).then(setBranches).catch(() => setBranches([]));
    };
    t2 = [sessionId];
    $[0] = sessionId;
    $[1] = t1;
    $[2] = t2;
  } else {
    t1 = $[1];
    t2 = $[2];
  }
  reactExports.useEffect(t1, t2);
  let t3;
  let t4;
  let t5;
  if ($[3] !== branches || $[4] !== onPick || $[5] !== query || $[6] !== scope) {
    const q = query.trim().toLowerCase();
    const hits = (branches ?? []).filter((b) => b.name.toLowerCase().includes(q));
    let t62;
    if ($[10] !== scope) {
      t62 = (name) => scope.kind === "branch" && !scope.branch && scope.base === name;
      $[10] = scope;
      $[11] = t62;
    } else {
      t62 = $[11];
    }
    const on = t62;
    let t72;
    if ($[12] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t72 = (e) => setQuery(e.target.value);
      $[12] = t72;
    } else {
      t72 = $[12];
    }
    if ($[13] !== query) {
      t5 = /* @__PURE__ */ jsxRuntimeExports.jsx(FilterField, { icon: true, className: "branch-search", ref: searchRef, value: query, onChange: t72, placeholder: "Tìm nhánh…", "aria-label": "Tìm nhánh" });
      $[13] = query;
      $[14] = t5;
    } else {
      t5 = $[14];
    }
    t3 = "branch-list";
    t4 = branches == null ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "b-empty", children: "Đang tải danh sách nhánh…" }) : hits.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "b-empty", children: "Không có nhánh nào khớp." }) : hits.map((b_0) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: `brow${on(b_0.name) ? " on" : ""}`, role: "menuitemradio", "aria-checked": on(b_0.name), onClick: () => onPick(b_0.name), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "tick", viewBox: "0 0 12 12", fill: "none", strokeWidth: 1.6, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2 6.5L4.8 9 10 3.5" }) }),
      b_0.name,
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "meta", children: b_0.isDefault ? "default" : tipAgo(b_0.lastCommitAt) })
    ] }, b_0.name));
    $[3] = branches;
    $[4] = onPick;
    $[5] = query;
    $[6] = scope;
    $[7] = t3;
    $[8] = t4;
    $[9] = t5;
  } else {
    t3 = $[7];
    t4 = $[8];
    t5 = $[9];
  }
  let t6;
  if ($[15] !== t3 || $[16] !== t4) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: t3, children: t4 });
    $[15] = t3;
    $[16] = t4;
    $[17] = t6;
  } else {
    t6 = $[17];
  }
  let t7;
  if ($[18] !== t5 || $[19] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t5,
      t6
    ] });
    $[18] = t5;
    $[19] = t6;
    $[20] = t7;
  } else {
    t7 = $[20];
  }
  return t7;
}
function ModesView(t0) {
  const $ = compilerRuntimeExports.c(26);
  const {
    answer,
    base,
    turn,
    history,
    onWorking,
    onTurn,
    onBase,
    onBranches,
    onCommits
  } = t0;
  const t1 = answer === "working";
  let t2;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sp-sub", children: "uncommitted" });
    $[0] = t2;
  } else {
    t2 = $[0];
  }
  let t3;
  if ($[1] !== onWorking || $[2] !== t1) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "sp-row", role: "menuitemradio", "aria-checked": t1, onClick: onWorking, children: [
      TICK,
      "Thay đổi đang làm việc",
      t2
    ] });
    $[1] = onWorking;
    $[2] = t1;
    $[3] = t3;
  } else {
    t3 = $[3];
  }
  let t4;
  if ($[4] !== answer || $[5] !== onTurn || $[6] !== turn) {
    t4 = turn != null && onTurn && /* @__PURE__ */ jsxRuntimeExports.jsx(LastTurnRow, { turn, on: answer === "turn", onPick: onTurn });
    $[4] = answer;
    $[5] = onTurn;
    $[6] = turn;
    $[7] = t4;
  } else {
    t4 = $[7];
  }
  let t5;
  if ($[8] !== answer || $[9] !== base || $[10] !== onBase) {
    t5 = base != null && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "sp-row", role: "menuitemradio", "aria-checked": answer === "base", onClick: () => onBase(base), children: [
      TICK,
      "vs ",
      base,
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sp-sub", children: "mọi thay đổi trên nhánh này" })
    ] });
    $[8] = answer;
    $[9] = base;
    $[10] = onBase;
    $[11] = t5;
  } else {
    t5 = $[11];
  }
  const t6 = answer === "branch";
  let t7;
  if ($[12] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "sp-chev", viewBox: "0 0 12 12", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M4.5 2.5 8 6l-3.5 3.5" }) });
    $[12] = t7;
  } else {
    t7 = $[12];
  }
  let t8;
  if ($[13] !== onBranches || $[14] !== t6) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "sp-row", role: "menuitemradio", "aria-checked": t6, onClick: onBranches, children: [
      TICK,
      "So sánh với một nhánh…",
      t7
    ] });
    $[13] = onBranches;
    $[14] = t6;
    $[15] = t8;
  } else {
    t8 = $[15];
  }
  let t9;
  if ($[16] !== answer || $[17] !== history || $[18] !== onCommits) {
    t9 = history && /* @__PURE__ */ jsxRuntimeExports.jsx(HistoryRow, { on: answer === "history", onPick: onCommits });
    $[16] = answer;
    $[17] = history;
    $[18] = onCommits;
    $[19] = t9;
  } else {
    t9 = $[19];
  }
  let t10;
  if ($[20] !== t3 || $[21] !== t4 || $[22] !== t5 || $[23] !== t8 || $[24] !== t9) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sp-modes", children: [
      t3,
      t4,
      t5,
      t8,
      t9
    ] });
    $[20] = t3;
    $[21] = t4;
    $[22] = t5;
    $[23] = t8;
    $[24] = t9;
    $[25] = t10;
  } else {
    t10 = $[25];
  }
  return t10;
}
function CommitsView(t0) {
  const $ = compilerRuntimeExports.c(7);
  const {
    history,
    onPick
  } = t0;
  let t1;
  if ($[0] !== history.state) {
    t1 = history.state ?? {
      commits: [],
      more: false,
      loading: true,
      loaded: false
    };
    $[0] = history.state;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const t2 = history.state?.shown?.hash;
  let t3;
  if ($[2] !== history.more || $[3] !== onPick || $[4] !== t1 || $[5] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx(CommitPicker, { page: t1, shown: t2, empty: "Chưa có commit nào", onMore: history.more, onPick });
    $[2] = history.more;
    $[3] = onPick;
    $[4] = t1;
    $[5] = t2;
    $[6] = t3;
  } else {
    t3 = $[6];
  }
  return t3;
}
function ScopeChip(t0) {
  const $ = compilerRuntimeExports.c(58);
  const {
    sessionId,
    scope,
    onScope,
    base,
    turn,
    turnOn,
    onTurnScope,
    history
  } = t0;
  const [open, setOpen] = reactExports.useState(false);
  const [view, setView] = reactExports.useState("modes");
  const [cap, setCap] = reactExports.useState(void 0);
  const wrapRef = reactExports.useRef(null);
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = () => {
      setOpen(false);
      setView("modes");
    };
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  const close = t1;
  let t2;
  if ($[1] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = (go) => () => {
      close();
      go();
    };
    $[1] = t2;
  } else {
    t2 = $[1];
  }
  const pick = t2;
  let t3;
  if ($[2] !== onScope || $[3] !== sessionId) {
    t3 = (b) => {
      log$3("scope.branch", {
        sid: sessionId,
        base: b
      });
      pick(() => onScope({
        kind: "branch",
        base: b
      }))();
    };
    $[2] = onScope;
    $[3] = sessionId;
    $[4] = t3;
  } else {
    t3 = $[4];
  }
  const pickBranch = t3;
  let t4;
  if ($[5] !== history || $[6] !== sessionId) {
    t4 = () => {
      log$3("scope.history", {
        sid: sessionId
      });
      const panel = wrapRef.current?.closest(".dock-head")?.clientWidth;
      setCap(panel ? panel - 16 : void 0);
      setView("commits");
      history?.list();
    };
    $[5] = history;
    $[6] = sessionId;
    $[7] = t4;
  } else {
    t4 = $[7];
  }
  const toCommits = t4;
  useDismiss(open, wrapRef, close);
  const shown = history?.state?.shown;
  let answer;
  let t10;
  let t11;
  let t12;
  let t13;
  let t5;
  let t6;
  let t7;
  let t8;
  let t9;
  let wide;
  if ($[8] !== base || $[9] !== open || $[10] !== scope || $[11] !== shown || $[12] !== turnOn || $[13] !== view) {
    answer = answerOf(scope, base, !!turnOn, !!shown);
    wide = view === "commits";
    t12 = `scope${open ? " open" : ""}`;
    t13 = wrapRef;
    t7 = "scope-btn";
    t8 = "menu";
    t9 = open;
    t10 = "Phạm vi so sánh";
    if ($[25] !== open) {
      t11 = () => open ? close() : setOpen(true);
      $[25] = open;
      $[26] = t11;
    } else {
      t11 = $[26];
    }
    t5 = "sc-label";
    t6 = chipLabel(answer, scope, shown?.hash);
    $[8] = base;
    $[9] = open;
    $[10] = scope;
    $[11] = shown;
    $[12] = turnOn;
    $[13] = view;
    $[14] = answer;
    $[15] = t10;
    $[16] = t11;
    $[17] = t12;
    $[18] = t13;
    $[19] = t5;
    $[20] = t6;
    $[21] = t7;
    $[22] = t8;
    $[23] = t9;
    $[24] = wide;
  } else {
    answer = $[14];
    t10 = $[15];
    t11 = $[16];
    t12 = $[17];
    t13 = $[18];
    t5 = $[19];
    t6 = $[20];
    t7 = $[21];
    t8 = $[22];
    t9 = $[23];
    wide = $[24];
  }
  let t14;
  if ($[27] !== t5 || $[28] !== t6) {
    t14 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: t5, children: t6 });
    $[27] = t5;
    $[28] = t6;
    $[29] = t14;
  } else {
    t14 = $[29];
  }
  let t15;
  if ($[30] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t15 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "sc-cv", viewBox: "0 0 10 10", fill: "none", stroke: "currentColor", strokeWidth: 1.5, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2 4l3 3 3-3" }) });
    $[30] = t15;
  } else {
    t15 = $[30];
  }
  let t16;
  if ($[31] !== t10 || $[32] !== t11 || $[33] !== t14 || $[34] !== t7 || $[35] !== t8 || $[36] !== t9) {
    t16 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: t7, "aria-haspopup": t8, "aria-expanded": t9, "data-tip": t10, onClick: t11, children: [
      t14,
      t15
    ] });
    $[31] = t10;
    $[32] = t11;
    $[33] = t14;
    $[34] = t7;
    $[35] = t8;
    $[36] = t9;
    $[37] = t16;
  } else {
    t16 = $[37];
  }
  let t17;
  if ($[38] !== answer || $[39] !== base || $[40] !== cap || $[41] !== history || $[42] !== onScope || $[43] !== onTurnScope || $[44] !== open || $[45] !== pickBranch || $[46] !== scope || $[47] !== sessionId || $[48] !== toCommits || $[49] !== turn || $[50] !== view || $[51] !== wide) {
    t17 = open && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `scope-pop${wide ? " wide" : ""}`, style: wide ? {
      maxWidth: cap
    } : void 0, role: "menu", "aria-label": "Phạm vi so sánh", children: view === "modes" ? /* @__PURE__ */ jsxRuntimeExports.jsx(ModesView, { answer, base, turn, history: !!history, onWorking: pick(() => onScope({
      kind: "working"
    })), onTurn: onTurnScope && pick(onTurnScope), onBase: pickBranch, onBranches: () => setView("branches"), onCommits: toCommits }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: view === "commits" ? "sp-commits" : "sp-branches", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(BackRow, { onBack: () => setView("modes") }),
      view === "commits" && history ? /* @__PURE__ */ jsxRuntimeExports.jsx(CommitsView, { history, onPick: (c) => pick(() => history.show(c))() }) : /* @__PURE__ */ jsxRuntimeExports.jsx(BranchesView, { sessionId, scope, onPick: pickBranch })
    ] }) });
    $[38] = answer;
    $[39] = base;
    $[40] = cap;
    $[41] = history;
    $[42] = onScope;
    $[43] = onTurnScope;
    $[44] = open;
    $[45] = pickBranch;
    $[46] = scope;
    $[47] = sessionId;
    $[48] = toCommits;
    $[49] = turn;
    $[50] = view;
    $[51] = wide;
    $[52] = t17;
  } else {
    t17 = $[52];
  }
  let t18;
  if ($[53] !== t12 || $[54] !== t13 || $[55] !== t16 || $[56] !== t17) {
    t18 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t12, ref: t13, children: [
      t16,
      t17
    ] });
    $[53] = t12;
    $[54] = t13;
    $[55] = t16;
    $[56] = t17;
    $[57] = t18;
  } else {
    t18 = $[57];
  }
  return t18;
}
function HeadScope(t0) {
  const $ = compilerRuntimeExports.c(18);
  const {
    rx,
    sessionId
  } = t0;
  const {
    worktree,
    revScope,
    setRevScope,
    lastTurn,
    turnScoped,
    scopeToLastTurn
  } = rx;
  const vm = rx.history;
  let t1;
  if ($[0] !== setRevScope || $[1] !== vm) {
    t1 = (sc) => {
      vm?.leave();
      setRevScope(sc);
    };
    $[0] = setRevScope;
    $[1] = vm;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  const onScope = t1;
  let t2;
  if ($[3] !== scopeToLastTurn || $[4] !== vm) {
    t2 = scopeToLastTurn && (() => (vm?.leave(), scopeToLastTurn()));
    $[3] = scopeToLastTurn;
    $[4] = vm;
    $[5] = t2;
  } else {
    t2 = $[5];
  }
  const onTurn = t2;
  const t3 = worktree?.base;
  let t4;
  if ($[6] !== lastTurn || $[7] !== onScope || $[8] !== onTurn || $[9] !== revScope || $[10] !== sessionId || $[11] !== t3 || $[12] !== turnScoped || $[13] !== vm) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx(ScopeChip, { sessionId, scope: revScope, onScope, base: t3, turn: lastTurn, turnOn: turnScoped, onTurnScope: onTurn, history: vm });
    $[6] = lastTurn;
    $[7] = onScope;
    $[8] = onTurn;
    $[9] = revScope;
    $[10] = sessionId;
    $[11] = t3;
    $[12] = turnScoped;
    $[13] = vm;
    $[14] = t4;
  } else {
    t4 = $[14];
  }
  let t5;
  if ($[15] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sc-dot", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FactDot, {}) });
    $[15] = t5;
  } else {
    t5 = $[15];
  }
  let t6;
  if ($[16] !== t4) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t4,
      t5
    ] });
    $[16] = t4;
    $[17] = t6;
  } else {
    t6 = $[17];
  }
  return t6;
}
function HeadStats(t0) {
  const $ = compilerRuntimeExports.c(16);
  const {
    rx
  } = t0;
  const h = rx.history?.state;
  let t1;
  if ($[0] !== h || $[1] !== rx.activeSummary) {
    t1 = h?.shown ? shownDiff(h) : rx.activeSummary;
    $[0] = h;
    $[1] = rx.activeSummary;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  const sum = t1;
  const count = h?.shown ? sum?.files.length ?? 0 : rx.files.length;
  const t2 = count === 1 ? "" : "s";
  let t3;
  if ($[3] !== count || $[4] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "files", children: [
      count,
      " tệp",
      t2
    ] });
    $[3] = count;
    $[4] = t2;
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  const t4 = sum?.additions ?? 0;
  let t5;
  if ($[6] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "add", children: [
      "+",
      t4
    ] });
    $[6] = t4;
    $[7] = t5;
  } else {
    t5 = $[7];
  }
  const t6 = sum?.deletions ?? 0;
  let t7;
  if ($[8] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "del", children: [
      "−",
      t6
    ] });
    $[8] = t6;
    $[9] = t7;
  } else {
    t7 = $[9];
  }
  let t8;
  if ($[10] !== t5 || $[11] !== t7) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "delta", children: [
      t5,
      t7
    ] });
    $[10] = t5;
    $[11] = t7;
    $[12] = t8;
  } else {
    t8 = $[12];
  }
  let t9;
  if ($[13] !== t3 || $[14] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "stats", children: [
      t3,
      t8
    ] });
    $[13] = t3;
    $[14] = t8;
    $[15] = t9;
  } else {
    t9 = $[15];
  }
  return t9;
}
function DockHead(t0) {
  const $ = compilerRuntimeExports.c(17);
  const {
    rx
  } = t0;
  const {
    worktree,
    activeId,
    changes,
    toggleTm
  } = rx;
  let t1;
  if ($[0] !== worktree) {
    t1 = worktree && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rev-iso", "data-tip": "Worktree tách biệt", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "wt", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.5, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "4", y1: "2", x2: "4", y2: "10", strokeLinecap: "round" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "4", r: "2" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "4", cy: "12", r: "2" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 6a6 6 0 0 1-6 6", strokeLinecap: "round" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "br", children: worktree.branch })
    ] }) });
    $[0] = worktree;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  let t2;
  if ($[2] !== activeId || $[3] !== changes?.isGit || $[4] !== rx) {
    t2 = activeId != null && changes?.isGit && /* @__PURE__ */ jsxRuntimeExports.jsx(HeadScope, { rx, sessionId: activeId });
    $[2] = activeId;
    $[3] = changes?.isGit;
    $[4] = rx;
    $[5] = t2;
  } else {
    t2 = $[5];
  }
  let t3;
  if ($[6] !== rx) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx(HeadStats, { rx });
    $[6] = rx;
    $[7] = t3;
  } else {
    t3 = $[7];
  }
  let t4;
  if ($[8] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "dspacer" });
    $[8] = t4;
  } else {
    t4 = $[8];
  }
  let t5;
  if ($[9] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx(TmClock, {});
    $[9] = t5;
  } else {
    t5 = $[9];
  }
  let t6;
  if ($[10] !== toggleTm) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "dh-act", "data-tip": "Cỗ máy thời gian", "aria-label": "Cỗ máy thời gian", onClick: toggleTm, children: t5 });
    $[10] = toggleTm;
    $[11] = t6;
  } else {
    t6 = $[11];
  }
  let t7;
  if ($[12] !== t1 || $[13] !== t2 || $[14] !== t3 || $[15] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dock-head", children: [
      t1,
      t2,
      t3,
      t4,
      t6
    ] });
    $[12] = t1;
    $[13] = t2;
    $[14] = t3;
    $[15] = t6;
    $[16] = t7;
  } else {
    t7 = $[16];
  }
  return t7;
}
function TmClock() {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.5, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 5v3l2 1.5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M13.7 8A5.7 5.7 0 1 1 8 2.3c2.3 0 4.2 1.3 5.1 3.2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M13.5 2.5v3h-3" })
    ] });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
}
const log$2 = trace("review");
const MODES = ["brief", "files", "technical"];
const RecapMark = (t0) => {
  const $ = compilerRuntimeExports.c(3);
  const {
    className
  } = t0;
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 1.5l1.7 4.3 4.3 1.7-4.3 1.7L8 13.5 6.3 9.2 2 7.5l4.3-1.7L8 1.5z" });
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  let t2;
  if ($[1] !== className) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className, viewBox: "0 0 16 16", fill: "none", strokeWidth: 1.5, stroke: "currentColor", children: t1 });
    $[1] = className;
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  return t2;
};
const persistMode = (m) => void window.api.saveReviewViewPrefs({
  recapMode: m
});
function RecapRow(t0) {
  const $ = compilerRuntimeExports.c(57);
  const {
    sessionId,
    onModeChange: t1,
    door
  } = t0;
  const onModeChange = t1 === void 0 ? persistMode : t1;
  const [mode, setMode] = reactExports.useState("brief");
  let t2;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = {
      kind: "idle"
    };
    $[0] = t2;
  } else {
    t2 = $[0];
  }
  const [phase, setPhase] = reactExports.useState(t2);
  const seq = reactExports.useRef(0);
  let t3;
  let t4;
  if ($[1] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = () => {
      let cancelled = false;
      window.api.getSettings().then((s) => {
        if (!cancelled && s.reviewRecapMode) {
          setMode(s.reviewRecapMode);
        }
      }).catch(_temp$8);
      return () => {
        cancelled = true;
      };
    };
    t4 = [];
    $[1] = t3;
    $[2] = t4;
  } else {
    t3 = $[1];
    t4 = $[2];
  }
  reactExports.useEffect(t3, t4);
  let t5;
  if ($[3] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t5 = () => () => {
      seq.current = seq.current + 1;
    };
    $[3] = t5;
  } else {
    t5 = $[3];
  }
  let t6;
  if ($[4] !== sessionId) {
    t6 = [sessionId];
    $[4] = sessionId;
    $[5] = t6;
  } else {
    t6 = $[5];
  }
  reactExports.useEffect(t5, t6);
  let t7;
  if ($[6] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t7 = () => {
      setPhase({
        kind: "idle"
      });
    };
    $[6] = t7;
  } else {
    t7 = $[6];
  }
  let t8;
  if ($[7] !== sessionId) {
    t8 = [sessionId];
    $[7] = sessionId;
    $[8] = t8;
  } else {
    t8 = $[8];
  }
  reactExports.useEffect(t7, t8);
  let t9;
  if ($[9] !== sessionId) {
    t9 = (m) => {
      const my = seq.current = seq.current + 1;
      log$2("recap.request", {
        sid: sessionId,
        mode: m
      });
      setPhase({
        kind: "busy"
      });
      window.api.recapChanges(sessionId, m).then((res) => {
        if (seq.current !== my) {
          return;
        }
        setPhase(res ? {
          kind: "ready",
          text: res.text
        } : {
          kind: "failed"
        });
      }).catch(() => {
        if (seq.current === my) {
          setPhase({
            kind: "failed"
          });
        }
      });
    };
    $[9] = sessionId;
    $[10] = t9;
  } else {
    t9 = $[10];
  }
  const generate = t9;
  let t10;
  if ($[11] !== generate || $[12] !== mode || $[13] !== onModeChange || $[14] !== phase.kind) {
    t10 = (m_0) => {
      if (m_0 === mode) {
        return;
      }
      log$2("recap.mode", {
        mode: m_0
      });
      setMode(m_0);
      onModeChange(m_0);
      if (phase.kind === "ready" || phase.kind === "busy") {
        generate(m_0);
      }
    };
    $[11] = generate;
    $[12] = mode;
    $[13] = onModeChange;
    $[14] = phase.kind;
    $[15] = t10;
  } else {
    t10 = $[15];
  }
  const pickMode = t10;
  if (phase.kind === "ready") {
    let t112;
    if ($[16] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t112 = /* @__PURE__ */ jsxRuntimeExports.jsx(RecapMark, { className: "recap-mark" });
      $[16] = t112;
    } else {
      t112 = $[16];
    }
    let t122;
    if ($[17] !== phase.text) {
      t122 = /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "what", children: [
        t112,
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "recap-text", children: phase.text })
      ] });
      $[17] = phase.text;
      $[18] = t122;
    } else {
      t122 = $[18];
    }
    let t132;
    if ($[19] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t132 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "lbl", children: "Xem" });
      $[19] = t132;
    } else {
      t132 = $[19];
    }
    let t142;
    if ($[20] !== pickMode) {
      t142 = (e) => pickMode(e.target.value);
      $[20] = pickMode;
      $[21] = t142;
    } else {
      t142 = $[21];
    }
    let t152;
    if ($[22] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t152 = MODES.map(_temp2$1);
      $[22] = t152;
    } else {
      t152 = $[22];
    }
    let t162;
    if ($[23] !== mode || $[24] !== t142) {
      t162 = /* @__PURE__ */ jsxRuntimeExports.jsx("select", { className: "recap-mode", value: mode, onChange: t142, "aria-label": "Chế độ Tóm tắt", children: t152 });
      $[23] = mode;
      $[24] = t142;
      $[25] = t162;
    } else {
      t162 = $[25];
    }
    let t172;
    if ($[26] !== generate || $[27] !== mode) {
      t172 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "recap-regen", onClick: () => generate(mode), "data-tip": "Tạo lại", "aria-label": "Tạo lại bản tóm tắt", children: "↻" });
      $[26] = generate;
      $[27] = mode;
      $[28] = t172;
    } else {
      t172 = $[28];
    }
    let t182;
    if ($[29] !== t162 || $[30] !== t172) {
      t182 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "recap-tools", children: [
        t132,
        t162,
        t172
      ] });
      $[29] = t162;
      $[30] = t172;
      $[31] = t182;
    } else {
      t182 = $[31];
    }
    let t192;
    if ($[32] !== door) {
      t192 = door && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "crc-row", children: door });
      $[32] = door;
      $[33] = t192;
    } else {
      t192 = $[33];
    }
    let t202;
    if ($[34] !== t122 || $[35] !== t182 || $[36] !== t192) {
      t202 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "panel-recap", children: [
        t122,
        t182,
        t192
      ] });
      $[34] = t122;
      $[35] = t182;
      $[36] = t192;
      $[37] = t202;
    } else {
      t202 = $[37];
    }
    return t202;
  }
  let t11;
  if ($[38] !== phase.kind) {
    t11 = phase.kind === "failed" && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "recap-miss", children: "Không tạo được bản tóm tắt — hãy thử lại." });
    $[38] = phase.kind;
    $[39] = t11;
  } else {
    t11 = $[39];
  }
  const t12 = phase.kind === "busy";
  const t13 = phase.kind === "busy";
  let t14;
  if ($[40] !== generate || $[41] !== mode) {
    t14 = () => generate(mode);
    $[40] = generate;
    $[41] = mode;
    $[42] = t14;
  } else {
    t14 = $[42];
  }
  let t15;
  if ($[43] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t15 = /* @__PURE__ */ jsxRuntimeExports.jsx(RecapMark, {});
    $[43] = t15;
  } else {
    t15 = $[43];
  }
  const t16 = phase.kind === "busy" ? "đang tóm tắt…" : "Tóm tắt";
  let t17;
  if ($[44] !== t16) {
    t17 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t16 });
    $[44] = t16;
    $[45] = t17;
  } else {
    t17 = $[45];
  }
  let t18;
  if ($[46] !== t12 || $[47] !== t13 || $[48] !== t14 || $[49] !== t17) {
    t18 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "recap-btn", disabled: t12, "aria-disabled": t13, onClick: t14, children: [
      t15,
      t17
    ] });
    $[46] = t12;
    $[47] = t13;
    $[48] = t14;
    $[49] = t17;
    $[50] = t18;
  } else {
    t18 = $[50];
  }
  let t19;
  if ($[51] !== door || $[52] !== t18) {
    t19 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "crc-row", children: [
      t18,
      door
    ] });
    $[51] = door;
    $[52] = t18;
    $[53] = t19;
  } else {
    t19 = $[53];
  }
  let t20;
  if ($[54] !== t11 || $[55] !== t19) {
    t20 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "panel-recap", children: [
      t11,
      t19
    ] });
    $[54] = t11;
    $[55] = t19;
    $[56] = t20;
  } else {
    t20 = $[56];
  }
  return t20;
}
function _temp2$1(m_1) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: m_1, children: m_1 }, m_1);
}
function _temp$8() {
}
function PushConfirm(t0) {
  const $ = compilerRuntimeExports.c(31);
  const {
    className,
    branch,
    commits,
    busy,
    disabled,
    pushTitle,
    onPush,
    onCancel
  } = t0;
  const ref = reactExports.useRef(null);
  useConfirmKeys(ref, "inline");
  const n = commits.length;
  const t1 = `${className} xác nhận`;
  const t2 = n === 1 ? "" : "s";
  let t3;
  if ($[0] !== n || $[1] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pc-title", children: [
      "Push ",
      n,
      " commit",
      t2,
      "?"
    ] });
    $[0] = n;
    $[1] = t2;
    $[2] = t3;
  } else {
    t3 = $[2];
  }
  let t4;
  if ($[3] !== branch) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "pc-local", children: branch });
    $[3] = branch;
    $[4] = t4;
  } else {
    t4 = $[4];
  }
  const t5 = `origin/${branch}`;
  let t6;
  if ($[5] !== t5) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "pc-remote", "data-tip": t5, children: "origin" });
    $[5] = t5;
    $[6] = t6;
  } else {
    t6 = $[6];
  }
  let t7;
  if ($[7] !== t4 || $[8] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pc-ref", children: [
      t4,
      " →",
      " ",
      t6
    ] });
    $[7] = t4;
    $[8] = t6;
    $[9] = t7;
  } else {
    t7 = $[9];
  }
  let t8;
  if ($[10] !== commits) {
    t8 = commits.map(_temp$7);
    $[10] = commits;
    $[11] = t8;
  } else {
    t8 = $[11];
  }
  let t9;
  if ($[12] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pc-list", children: t8 });
    $[12] = t8;
    $[13] = t9;
  } else {
    t9 = $[13];
  }
  const t10 = busy ? "Đang push…" : "Push";
  let t11;
  if ($[14] !== disabled || $[15] !== onPush || $[16] !== pushTitle || $[17] !== t10) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn primary", autoFocus: true, disabled, "aria-disabled": disabled, "data-tip": pushTitle, onClick: onPush, children: t10 });
    $[14] = disabled;
    $[15] = onPush;
    $[16] = pushTitle;
    $[17] = t10;
    $[18] = t11;
  } else {
    t11 = $[18];
  }
  let t12;
  if ($[19] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "key", children: keyText(ESC) });
    $[19] = t12;
  } else {
    t12 = $[19];
  }
  let t13;
  if ($[20] !== onCancel) {
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", className: "btn", onClick: onCancel, children: [
      "Hủy ",
      t12
    ] });
    $[20] = onCancel;
    $[21] = t13;
  } else {
    t13 = $[21];
  }
  let t14;
  if ($[22] !== t11 || $[23] !== t13) {
    t14 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pc-actions", children: [
      t11,
      t13
    ] });
    $[22] = t11;
    $[23] = t13;
    $[24] = t14;
  } else {
    t14 = $[24];
  }
  let t15;
  if ($[25] !== t1 || $[26] !== t14 || $[27] !== t3 || $[28] !== t7 || $[29] !== t9) {
    t15 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t1, ref, role: "dialog", "aria-label": "Xác nhận push", children: [
      t3,
      t7,
      t9,
      t14
    ] });
    $[25] = t1;
    $[26] = t14;
    $[27] = t3;
    $[28] = t7;
    $[29] = t9;
    $[30] = t15;
  } else {
    t15 = $[30];
  }
  return t15;
}
function _temp$7(c) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pc-commit", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "pc-sha", children: c.hash }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "pc-sub", children: c.subject }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "pc-age", children: relAgo(c.at) })
  ] }, c.hash);
}
function HistoryBlank() {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tm-blank", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "box", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(BlankClock, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "Chưa có điểm thay đổi nào" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Dòng thời gian sẽ được lấp đầy khi tác nhân chỉnh sửa tệp — thay đổi của mỗi lượt trở thành một điểm." })
    ] }) });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
}
function BlankClock() {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.3, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 5v3l2 1.5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M13.7 8A5.7 5.7 0 1 1 8 2.3c2.3 0 4.2 1.3 5.1 3.2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M13.5 2.5v3h-3" })
    ] });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
}
function shownFile(point, pick) {
  return pick?.pointId === point.pointId ? pick.path : point.files[0]?.path ?? null;
}
function PointFiles(t0) {
  const $ = compilerRuntimeExports.c(11);
  const {
    files,
    shownPath,
    onOpen,
    onKey
  } = t0;
  let t1;
  if ($[0] !== files || $[1] !== onKey || $[2] !== onOpen || $[3] !== shownPath) {
    let t22;
    if ($[5] !== onKey || $[6] !== onOpen || $[7] !== shownPath) {
      t22 = (f) => {
        const on = f.path === shownPath;
        const mark = gitMarkOf(f);
        const dir = dirLabel(f.dir);
        const open = () => onOpen(f.path);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `rfile${on ? " sel" : ""}${f.changeType === "D" ? " del" : ""}`, role: "option", "aria-selected": on, tabIndex: -1, "data-tip": f.path, "data-path": f.path, onClick: open, onKeyDown: (e) => onKey(e, open), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: mark ? `path ${gitClass(mark)}` : "path", children: f.fileName }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(GitWord, { mark }),
          f.outside && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "fk", "data-tip": "Ngoài dự án", children: "outside" }),
          dir && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "fd", children: dir }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "delta", children: [
            f.additions > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "plus", children: [
              "+",
              f.additions
            ] }),
            f.deletions > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "minus", children: [
              "−",
              f.deletions
            ] })
          ] })
        ] }, f.path);
      };
      $[5] = onKey;
      $[6] = onOpen;
      $[7] = shownPath;
      $[8] = t22;
    } else {
      t22 = $[8];
    }
    t1 = files.map(t22);
    $[0] = files;
    $[1] = onKey;
    $[2] = onOpen;
    $[3] = shownPath;
    $[4] = t1;
  } else {
    t1 = $[4];
  }
  let t2;
  if ($[9] !== t1) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tp-files", role: "group", "aria-label": "Các tệp tại điểm này", children: t1 });
    $[9] = t1;
    $[10] = t2;
  } else {
    t2 = $[10];
  }
  return t2;
}
function PointSummary(t0) {
  const $ = compilerRuntimeExports.c(18);
  const {
    point,
    open,
    fresh,
    onSummarize
  } = t0;
  const gloss = point.gloss;
  if (gloss.state === "ready") {
    let t12;
    if ($[0] !== gloss.text) {
      t12 = splitGloss(gloss.text);
      $[0] = gloss.text;
      $[1] = t12;
    } else {
      t12 = $[1];
    }
    const {
      title,
      summary
    } = t12;
    const cls = open && fresh ? " is-new" : "";
    const t22 = `gloss${cls}`;
    let t3;
    if ($[2] !== t22 || $[3] !== title) {
      t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: t22, children: title });
      $[2] = t22;
      $[3] = title;
      $[4] = t3;
    } else {
      t3 = $[4];
    }
    let t4;
    if ($[5] !== cls || $[6] !== open || $[7] !== summary) {
      t4 = open && summary != null && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `tp-body${cls}`, children: summary });
      $[5] = cls;
      $[6] = open;
      $[7] = summary;
      $[8] = t4;
    } else {
      t4 = $[8];
    }
    let t5;
    if ($[9] !== t3 || $[10] !== t4) {
      t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        t3,
        t4
      ] });
      $[9] = t3;
      $[10] = t4;
      $[11] = t5;
    } else {
      t5 = $[11];
    }
    return t5;
  }
  if (!open) {
    return null;
  }
  let t1;
  if ($[12] !== onSummarize || $[13] !== point.pointId) {
    t1 = (e) => {
      e.stopPropagation();
      onSummarize(point.pointId);
    };
    $[12] = onSummarize;
    $[13] = point.pointId;
    $[14] = t1;
  } else {
    t1 = $[14];
  }
  const ask = t1;
  let t2;
  if ($[15] !== ask || $[16] !== gloss.state) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tp-sumrow", children: gloss.state === "pending" ? /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "tp-sum", disabled: true, children: "Đang tóm tắt…" }) : gloss.state === "failed" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Không thể tóm tắt" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "tp-sum", onClick: ask, children: "Thử lại" })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", className: "tp-sum", onClick: ask, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 16 16", strokeWidth: 1.4, strokeLinecap: "round", "aria-hidden": true, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 4.5h10M3 8h8M3 11.5h5" }) }),
      "Tóm tắt"
    ] }) });
    $[15] = ask;
    $[16] = gloss.state;
    $[17] = t2;
  } else {
    t2 = $[17];
  }
  return t2;
}
function useJustSummarized(point) {
  const [watched, setWatched] = reactExports.useState(null);
  const id = point?.pointId ?? null;
  if (point?.gloss.state === "pending" && watched !== id) {
    setWatched(id);
  } else {
    if (watched !== null && watched !== id) {
      setWatched(null);
    }
  }
  return point?.gloss.state === "ready" && watched === id;
}
function HistorySpine(t0) {
  const $ = compilerRuntimeExports.c(42);
  const {
    points,
    selIdx,
    scope,
    shownPath,
    onSelect,
    onFile,
    onSummarize
  } = t0;
  const spineRef = reactExports.useRef(null);
  let t1;
  if ($[0] !== selIdx) {
    t1 = () => {
      spineRef.current?.querySelector(`.tp-row[data-i="${selIdx}"]`)?.scrollIntoView({
        block: "nearest"
      });
    };
    $[0] = selIdx;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  let t2;
  if ($[2] !== points.length || $[3] !== selIdx) {
    t2 = [selIdx, points.length];
    $[2] = points.length;
    $[3] = selIdx;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  reactExports.useEffect(t1, t2);
  const [folded, setFolded] = reactExports.useState(null);
  const fresh = useJustSummarized(points[selIdx]);
  let t3;
  if ($[5] !== onSelect || $[6] !== points || $[7] !== selIdx) {
    t3 = (i) => {
      const id = points[i]?.pointId ?? null;
      if (i === selIdx) {
        return setFolded((f) => f === id ? null : id);
      }
      setFolded(null);
      onSelect(i);
    };
    $[5] = onSelect;
    $[6] = points;
    $[7] = selIdx;
    $[8] = t3;
  } else {
    t3 = $[8];
  }
  const pick = t3;
  let t4;
  let t5;
  let t6;
  let t7;
  let t8;
  if ($[9] !== folded || $[10] !== fresh || $[11] !== onFile || $[12] !== onSummarize || $[13] !== pick || $[14] !== points || $[15] !== scope || $[16] !== selIdx || $[17] !== shownPath) {
    const newestFirst = points.map(_temp$6).reverse();
    let t92;
    if ($[23] !== pick) {
      t92 = spineRowKeys(pick);
      $[23] = pick;
      $[24] = t92;
    } else {
      t92 = $[24];
    }
    const onRowKey = t92;
    t4 = "tm-spine";
    t5 = spineRef;
    t6 = "listbox";
    t7 = "Các điểm lịch sử";
    let t10;
    if ($[25] !== folded || $[26] !== fresh || $[27] !== onFile || $[28] !== onRowKey || $[29] !== onSummarize || $[30] !== pick || $[31] !== points.length || $[32] !== scope || $[33] !== selIdx || $[34] !== shownPath) {
      t10 = (t11) => {
        const {
          p: p_0,
          i: i_1
        } = t11;
        const cls = i_1 === selIdx ? " bật" : i_1 < selIdx ? " reached" : "";
        const open = i_1 === selIdx && folded !== p_0.pointId;
        const label = pointRowLabel(p_0, i_1, points.length, scope);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(reactExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `tp-row${cls}${open ? " open" : ""}`, "data-i": i_1, role: "option", "aria-selected": i_1 === selIdx, "aria-expanded": i_1 === selIdx ? open : void 0, tabIndex: i_1 === selIdx ? 0 : -1, "data-tip": p_0.promptPreview, onClick: () => pick(i_1), onKeyDown: (e) => onRowKey(e, i_1), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tp-dot" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "top", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "tp-chev", viewBox: "0 0 10 10", "aria-hidden": true, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3.5 2 6.5 5l-3 3" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "t", children: fmtPointTime(p_0.at) }),
              label.turn != null && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tp-turn", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Facts, { text: label.turn }) }),
              label.sess != null && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sess", "data-tip": `Phiên: ${label.sess}`, children: label.sess }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(PointCounts, { p: p_0 })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(PointSummary, { point: p_0, open, fresh, onSummarize })
          ] }),
          open && /* @__PURE__ */ jsxRuntimeExports.jsx(PointFiles, { files: p_0.files, shownPath, onOpen: onFile, onKey: fileRowKey })
        ] }, p_0.pointId);
      };
      $[25] = folded;
      $[26] = fresh;
      $[27] = onFile;
      $[28] = onRowKey;
      $[29] = onSummarize;
      $[30] = pick;
      $[31] = points.length;
      $[32] = scope;
      $[33] = selIdx;
      $[34] = shownPath;
      $[35] = t10;
    } else {
      t10 = $[35];
    }
    t8 = newestFirst.map(t10);
    $[9] = folded;
    $[10] = fresh;
    $[11] = onFile;
    $[12] = onSummarize;
    $[13] = pick;
    $[14] = points;
    $[15] = scope;
    $[16] = selIdx;
    $[17] = shownPath;
    $[18] = t4;
    $[19] = t5;
    $[20] = t6;
    $[21] = t7;
    $[22] = t8;
  } else {
    t4 = $[18];
    t5 = $[19];
    t6 = $[20];
    t7 = $[21];
    t8 = $[22];
  }
  let t9;
  if ($[36] !== t4 || $[37] !== t5 || $[38] !== t6 || $[39] !== t7 || $[40] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: t4, ref: t5, role: t6, "aria-label": t7, children: t8 });
    $[36] = t4;
    $[37] = t5;
    $[38] = t6;
    $[39] = t7;
    $[40] = t8;
    $[41] = t9;
  } else {
    t9 = $[41];
  }
  return t9;
}
function _temp$6(p, i_0) {
  return {
    p,
    i: i_0
  };
}
function PointCounts(t0) {
  const $ = compilerRuntimeExports.c(15);
  const {
    p
  } = t0;
  const {
    additions: add,
    deletions: del
  } = p;
  let t1;
  if ($[0] !== p.files.length) {
    t1 = plural(p.files.length, "file");
    $[0] = p.files.length;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  let t2;
  if ($[2] !== add || $[3] !== del) {
    t2 = (add > 0 || del > 0) && /* @__PURE__ */ jsxRuntimeExports.jsx(FactDot, {});
    $[2] = add;
    $[3] = del;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  let t3;
  if ($[5] !== add) {
    t3 = add > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "plus", children: [
      "+",
      add
    ] });
    $[5] = add;
    $[6] = t3;
  } else {
    t3 = $[6];
  }
  const t4 = add > 0 && del > 0 && " ";
  let t5;
  if ($[7] !== del) {
    t5 = del > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "minus", children: [
      "−",
      del
    ] });
    $[7] = del;
    $[8] = t5;
  } else {
    t5 = $[8];
  }
  let t6;
  if ($[9] !== t1 || $[10] !== t2 || $[11] !== t3 || $[12] !== t4 || $[13] !== t5) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "d", children: [
      t1,
      t2,
      t3,
      t4,
      t5
    ] });
    $[9] = t1;
    $[10] = t2;
    $[11] = t3;
    $[12] = t4;
    $[13] = t5;
    $[14] = t6;
  } else {
    t6 = $[14];
  }
  return t6;
}
const MOVE = {
  ArrowDown: (rows, at) => Math.min(at + 1, rows.length - 1),
  ArrowUp: (_, at) => Math.max(at - 1, 0),
  Home: () => 0,
  End: (rows) => rows.length - 1
};
function spineRowKeys(select) {
  return (e, i) => {
    if (e.target !== e.currentTarget || e.defaultPrevented || isComposing(e) || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === "Enter" || e.key === " ") select(i);
    else if (!moveFocus(e.currentTarget, e.key)) return;
    e.preventDefault();
  };
}
function moveFocus(row, key) {
  const move = MOVE[key];
  const spine = row.closest(".tm-spine");
  if (!move || !spine) return false;
  const rows = [...spine.querySelectorAll(":scope > .tp-row, :scope > .tp-files > .rfile")];
  const to = rows[move(rows, rows.indexOf(row))];
  to?.focus();
  to?.scrollIntoView({
    block: "nearest"
  });
  return true;
}
function fileRowKey(e, open) {
  if (e.target !== e.currentTarget || e.defaultPrevented || isComposing(e) || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === "Enter" || e.key === " ") open();
  else if (!moveFocus(e.currentTarget, e.key)) return;
  e.preventDefault();
}
const LEVELS = [{
  key: "project",
  label: "Dự án"
}, {
  key: "folder",
  label: "Thư mục"
}, {
  key: "file",
  label: "Tệp"
}, {
  key: "session",
  label: "Phiên"
}];
function TimelineScopePicker(t0) {
  const $ = compilerRuntimeExports.c(34);
  const {
    points,
    scope,
    onScope
  } = t0;
  const [open, setOpen] = reactExports.useState(false);
  const [level, setLevel] = reactExports.useState(scope.kind);
  const [query, setQuery] = reactExports.useState("");
  const wrapRef = reactExports.useRef(null);
  let t1;
  let t2;
  if ($[0] !== open || $[1] !== scope.kind) {
    t1 = () => {
      if (!open) {
        return;
      }
      setLevel(scope.kind);
      setQuery("");
    };
    t2 = [open, scope.kind];
    $[0] = open;
    $[1] = scope.kind;
    $[2] = t1;
    $[3] = t2;
  } else {
    t1 = $[2];
    t2 = $[3];
  }
  reactExports.useEffect(t1, t2);
  let t3;
  if ($[4] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = () => setOpen(false);
    $[4] = t3;
  } else {
    t3 = $[4];
  }
  useDismiss(open, wrapRef, t3);
  let t4;
  if ($[5] !== query) {
    t4 = query.trim().toLowerCase();
    $[5] = query;
    $[6] = t4;
  } else {
    t4 = $[6];
  }
  const q = t4;
  let t5;
  if ($[7] !== level || $[8] !== points || $[9] !== q) {
    let t62;
    if ($[11] !== q) {
      t62 = (t) => !q || t.name.toLowerCase().includes(q) || t.sub.toLowerCase().includes(q);
      $[11] = q;
      $[12] = t62;
    } else {
      t62 = $[12];
    }
    t5 = scopeTargets(points, level).filter(t62);
    $[7] = level;
    $[8] = points;
    $[9] = q;
    $[10] = t5;
  } else {
    t5 = $[10];
  }
  const targets = t5;
  const t6 = `tm-scope-wrap${open ? " open" : ""}`;
  let t7;
  if ($[13] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t7 = () => setOpen(_temp$5);
    $[13] = t7;
  } else {
    t7 = $[13];
  }
  let t8;
  if ($[14] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { className: "ts-clock", viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.5, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 5v3l2 1.5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M13.7 8A5.7 5.7 0 1 1 8 2.3c2.3 0 4.2 1.3 5.1 3.2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M13.5 2.5v3h-3" })
    ] });
    $[14] = t8;
  } else {
    t8 = $[14];
  }
  let t9;
  if ($[15] !== scope) {
    t9 = scopeValueLabel(scope);
    $[15] = scope;
    $[16] = t9;
  } else {
    t9 = $[16];
  }
  let t10;
  if ($[17] !== t9) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ts-val", children: t9 });
    $[17] = t9;
    $[18] = t10;
  } else {
    t10 = $[18];
  }
  let t11;
  if ($[19] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "ts-caret", viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M4.5 6.5 8 9.5l3.5-3" }) });
    $[19] = t11;
  } else {
    t11 = $[19];
  }
  let t12;
  if ($[20] !== open || $[21] !== t10) {
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "tm-scope", "aria-haspopup": "menu", "aria-expanded": open, "data-tip": "Phạm vi", onClick: t7, children: [
      t8,
      t10,
      t11
    ] });
    $[20] = open;
    $[21] = t10;
    $[22] = t12;
  } else {
    t12 = $[22];
  }
  let t13;
  if ($[23] !== level || $[24] !== onScope || $[25] !== open || $[26] !== query || $[27] !== scope || $[28] !== targets) {
    t13 = open && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tm-scope-menu", role: "menu", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ts-levels", role: "tablist", children: LEVELS.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: level === l.key ? "on" : "", role: "tab", "aria-selected": level === l.key, onClick: () => {
        setLevel(l.key);
        setQuery("");
      }, children: l.label }, l.key)) }),
      level !== "project" && /* @__PURE__ */ jsxRuntimeExports.jsx(FilterField, { icon: true, className: "branch-search", value: query, placeholder: "Lọc…", "aria-label": "Lọc đối tượng trong phạm vi", autoFocus: true, onChange: (e) => setQuery(e.target.value) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ts-list", children: [
        targets.map((t_0) => {
          const sel = sameScope(t_0.scope, scope);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: `ts-opt${sel ? " on" : ""}`, role: "menuitemradio", "aria-checked": sel, onClick: () => {
            setOpen(false);
            onScope(t_0.scope);
          }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "tick", viewBox: "0 0 12 12", fill: "none", stroke: "currentColor", strokeWidth: 1.6, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2 6.5L4.8 9 10 3.5" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ts-name", children: t_0.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ts-sub", children: t_0.sub })
          ] }, `${t_0.scope.kind}:${t_0.name}:${t_0.sub}`);
        }),
        targets.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ts-empty", children: "Không có kết quả khớp." })
      ] })
    ] });
    $[23] = level;
    $[24] = onScope;
    $[25] = open;
    $[26] = query;
    $[27] = scope;
    $[28] = targets;
    $[29] = t13;
  } else {
    t13 = $[29];
  }
  let t14;
  if ($[30] !== t12 || $[31] !== t13 || $[32] !== t6) {
    t14 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t6, ref: wrapRef, children: [
      t12,
      t13
    ] });
    $[30] = t12;
    $[31] = t13;
    $[32] = t6;
    $[33] = t14;
  } else {
    t14 = $[33];
  }
  return t14;
}
function _temp$5(o) {
  return !o;
}
function TmDockHead(t0) {
  const $ = compilerRuntimeExports.c(16);
  const {
    allPoints,
    count,
    scope,
    onScope,
    onExit
  } = t0;
  let t1;
  if ($[0] !== allPoints || $[1] !== onScope || $[2] !== scope) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx(TimelineScopePicker, { points: allPoints, scope, onScope });
    $[0] = allPoints;
    $[1] = onScope;
    $[2] = scope;
    $[3] = t1;
  } else {
    t1 = $[3];
  }
  let t2;
  if ($[4] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sc-dot", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FactDot, {}) });
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  const t3 = count === 1 ? "" : "s";
  let t4;
  if ($[5] !== count || $[6] !== t3) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "tm-sum", children: [
      count,
      " point",
      t3
    ] });
    $[5] = count;
    $[6] = t3;
    $[7] = t4;
  } else {
    t4 = $[7];
  }
  let t5;
  if ($[8] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "dspacer" });
    $[8] = t5;
  } else {
    t5 = $[8];
  }
  let t6;
  if ($[9] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx(TmClock, {});
    $[9] = t6;
  } else {
    t6 = $[9];
  }
  let t7;
  if ($[10] !== onExit) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "tm-exit", "data-tip": "Thoát Cỗ máy thời gian", "aria-label": "Thoát Cỗ máy thời gian", onClick: onExit, children: [
      t6,
      "Thoát"
    ] });
    $[10] = onExit;
    $[11] = t7;
  } else {
    t7 = $[11];
  }
  let t8;
  if ($[12] !== t1 || $[13] !== t4 || $[14] !== t7) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dock-head tm-head", children: [
      t1,
      t2,
      t4,
      t5,
      t7
    ] });
    $[12] = t1;
    $[13] = t4;
    $[14] = t7;
    $[15] = t8;
  } else {
    t8 = $[15];
  }
  return t8;
}
const SPEEDS = [{
  v: 0.5,
  label: "½×"
}, {
  v: 1,
  label: "1×"
}, {
  v: 2,
  label: "2×"
}];
function TransportStrip(t0) {
  const $ = compilerRuntimeExports.c(41);
  const {
    count,
    sel,
    playing,
    speed,
    live,
    onStep,
    onPlayPause,
    onSpeed,
    onLive
  } = t0;
  const atFirst = count === 0 || sel <= 0;
  const atLast = count === 0 || sel >= count - 1;
  const playTitle = playing ? "Tạm dừng (Space)" : "Phát (Space)";
  let t1;
  if ($[0] !== onPlayPause || $[1] !== onStep) {
    t1 = (e) => {
      if (e.defaultPrevented || isComposing(e)) {
        return;
      }
      const t = e.target;
      const owned = !!t.closest(".tm-speed-wrap") || e.key === " " && !!t.closest("button:not(.tm-play)");
      const a = transportKeyAction(e.key, owned, e.altKey || e.metaKey || e.ctrlKey || e.shiftKey);
      if (!a) {
        return;
      }
      e.preventDefault();
      if (a.type === "step") {
        onStep(a.delta);
      } else {
        onPlayPause();
      }
    };
    $[0] = onPlayPause;
    $[1] = onStep;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  const onKey = t1;
  const t2 = `tm-strip${live ? " at-head" : ""}`;
  let t3;
  if ($[3] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = ownKeyTip({
      key: "ArrowLeft"
    });
    $[3] = t3;
  } else {
    t3 = $[3];
  }
  let t4;
  if ($[4] !== onStep) {
    t4 = () => onStep(-1);
    $[4] = onStep;
    $[5] = t4;
  } else {
    t4 = $[5];
  }
  let t5;
  if ($[6] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 16 16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M4.5 3.5v9", stroke: "currentColor", strokeWidth: 1.6 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12.5 3.5L6.5 8l6 4.5V3.5z", fill: "currentColor" })
    ] });
    $[6] = t5;
  } else {
    t5 = $[6];
  }
  let t6;
  if ($[7] !== atFirst || $[8] !== t4) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "tp-btn tm-prev", disabled: atFirst, "data-tip": "Lùi lại", ...t3, "aria-label": "Lùi lại (cũ hơn)", onClick: t4, children: t5 });
    $[7] = atFirst;
    $[8] = t4;
    $[9] = t6;
  } else {
    t6 = $[9];
  }
  const t7 = `tp-btn tm-play${playing ? " playing" : ""}`;
  const t8 = playing ? "Tạm dừng" : "Phát";
  let t9;
  if ($[10] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t9 = ownKeyTip({
      key: " "
    });
    $[10] = t9;
  } else {
    t9 = $[10];
  }
  let t10;
  if ($[11] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "play", viewBox: "0 0 16 16", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M5 3.2v9.6L13.2 8 5 3.2z", fill: "currentColor" }) });
    $[11] = t10;
  } else {
    t10 = $[11];
  }
  let t11;
  if ($[12] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "pause", viewBox: "0 0 16 16", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M5.5 3.5v9M10.5 3.5v9", stroke: "currentColor", strokeWidth: 2 }) });
    $[12] = t11;
  } else {
    t11 = $[12];
  }
  let t12;
  if ($[13] !== onPlayPause || $[14] !== playTitle || $[15] !== t7 || $[16] !== t8) {
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: t7, "data-tip": t8, ...t9, "aria-label": playTitle, onClick: onPlayPause, children: [
      t10,
      t11
    ] });
    $[13] = onPlayPause;
    $[14] = playTitle;
    $[15] = t7;
    $[16] = t8;
    $[17] = t12;
  } else {
    t12 = $[17];
  }
  let t13;
  if ($[18] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t13 = ownKeyTip({
      key: "ArrowRight"
    });
    $[18] = t13;
  } else {
    t13 = $[18];
  }
  let t14;
  if ($[19] !== onStep) {
    t14 = () => onStep(1);
    $[19] = onStep;
    $[20] = t14;
  } else {
    t14 = $[20];
  }
  let t15;
  if ($[21] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t15 = /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 16 16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M11.5 3.5v9", stroke: "currentColor", strokeWidth: 1.6 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3.5 3.5L9.5 8l-6 4.5V3.5z", fill: "currentColor" })
    ] });
    $[21] = t15;
  } else {
    t15 = $[21];
  }
  let t16;
  if ($[22] !== atLast || $[23] !== t14) {
    t16 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "tp-btn tm-next", disabled: atLast, "data-tip": "Tiến tới", ...t13, "aria-label": "Tiến tới (mới hơn)", onClick: t14, children: t15 });
    $[22] = atLast;
    $[23] = t14;
    $[24] = t16;
  } else {
    t16 = $[24];
  }
  let t17;
  if ($[25] !== onSpeed || $[26] !== speed) {
    t17 = /* @__PURE__ */ jsxRuntimeExports.jsx(SpeedPicker, { speed, onSpeed });
    $[25] = onSpeed;
    $[26] = speed;
    $[27] = t17;
  } else {
    t17 = $[27];
  }
  const t18 = live ? "Trực tiếp" : "Về hiện tại";
  let t19;
  if ($[28] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t19 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ldot" });
    $[28] = t19;
  } else {
    t19 = $[28];
  }
  let t20;
  if ($[29] !== live || $[30] !== onLive || $[31] !== t18) {
    t20 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "tp-btn tm-live", "aria-pressed": live, "data-tip": t18, "aria-label": "Về hiện tại", onClick: onLive, children: t19 });
    $[29] = live;
    $[30] = onLive;
    $[31] = t18;
    $[32] = t20;
  } else {
    t20 = $[32];
  }
  let t21;
  if ($[33] !== onKey || $[34] !== t12 || $[35] !== t16 || $[36] !== t17 || $[37] !== t2 || $[38] !== t20 || $[39] !== t6) {
    t21 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t2, role: "group", "aria-label": "Phát lại", tabIndex: -1, onKeyDown: onKey, children: [
      t6,
      t12,
      t16,
      t17,
      t20
    ] });
    $[33] = onKey;
    $[34] = t12;
    $[35] = t16;
    $[36] = t17;
    $[37] = t2;
    $[38] = t20;
    $[39] = t6;
    $[40] = t21;
  } else {
    t21 = $[40];
  }
  return t21;
}
function SpeedPicker(t0) {
  const $ = compilerRuntimeExports.c(17);
  const {
    speed,
    onSpeed
  } = t0;
  const [open, setOpen] = reactExports.useState(false);
  const wrapRef = reactExports.useRef(null);
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = () => setOpen(false);
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  useDismiss(open, wrapRef, t1);
  const t2 = `tm-speed-wrap${open ? " open" : ""}`;
  let t3;
  if ($[1] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = () => setOpen(_temp$4);
    $[1] = t3;
  } else {
    t3 = $[1];
  }
  let t4;
  if ($[2] !== speed) {
    t4 = SPEEDS.find((s) => s.v === speed)?.label;
    $[2] = speed;
    $[3] = t4;
  } else {
    t4 = $[3];
  }
  let t5;
  if ($[4] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sp-val", children: t4 });
    $[4] = t4;
    $[5] = t5;
  } else {
    t5 = $[5];
  }
  let t6;
  if ($[6] !== open || $[7] !== t5) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "tp-btn tm-speed-btn", "aria-haspopup": "menu", "aria-expanded": open, "data-tip": "Tốc độ phát", onClick: t3, children: t5 });
    $[6] = open;
    $[7] = t5;
    $[8] = t6;
  } else {
    t6 = $[8];
  }
  let t7;
  if ($[9] !== onSpeed || $[10] !== open || $[11] !== speed) {
    t7 = open && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tm-speed-menu", role: "menu", children: SPEEDS.map((s_0) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: `sp-opt${speed === s_0.v ? " on" : ""}`, role: "menuitemradio", "aria-checked": speed === s_0.v, onClick: () => {
      setOpen(false);
      onSpeed(s_0.v);
    }, children: s_0.label }, s_0.v)) });
    $[9] = onSpeed;
    $[10] = open;
    $[11] = speed;
    $[12] = t7;
  } else {
    t7 = $[12];
  }
  let t8;
  if ($[13] !== t2 || $[14] !== t6 || $[15] !== t7) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t2, ref: wrapRef, children: [
      t6,
      t7
    ] });
    $[13] = t2;
    $[14] = t6;
    $[15] = t7;
    $[16] = t8;
  } else {
    t8 = $[16];
  }
  return t8;
}
function _temp$4(o) {
  return !o;
}
function HistoryPane(t0) {
  const $ = compilerRuntimeExports.c(19);
  const {
    allPoints,
    points,
    selIdx,
    scope,
    transport,
    shownPath,
    onSelect,
    onFile,
    onSummarize,
    onScope,
    onExit,
    blank
  } = t0;
  let t1;
  if ($[0] !== allPoints || $[1] !== onExit || $[2] !== onScope || $[3] !== points.length || $[4] !== scope) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx(TmDockHead, { allPoints, count: points.length, scope, onScope, onExit });
    $[0] = allPoints;
    $[1] = onExit;
    $[2] = onScope;
    $[3] = points.length;
    $[4] = scope;
    $[5] = t1;
  } else {
    t1 = $[5];
  }
  let t2;
  if ($[6] !== blank || $[7] !== onFile || $[8] !== onSelect || $[9] !== onSummarize || $[10] !== points || $[11] !== scope || $[12] !== selIdx || $[13] !== shownPath || $[14] !== transport) {
    t2 = blank ?? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(HistorySpine, { points, selIdx, scope, shownPath, onSelect, onFile, onSummarize }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tm-foot", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TransportStrip, { count: points.length, sel: selIdx, playing: transport.playing, speed: transport.speed, live: transport.live, onStep: transport.onStep, onPlayPause: transport.onPlayPause, onSpeed: transport.onSpeed, onLive: transport.onLive }) })
    ] });
    $[6] = blank;
    $[7] = onFile;
    $[8] = onSelect;
    $[9] = onSummarize;
    $[10] = points;
    $[11] = scope;
    $[12] = selIdx;
    $[13] = shownPath;
    $[14] = transport;
    $[15] = t2;
  } else {
    t2 = $[15];
  }
  let t3;
  if ($[16] !== t1 || $[17] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "rev-files tm-points", tabIndex: -1, children: [
      t1,
      t2
    ] });
    $[16] = t1;
    $[17] = t2;
    $[18] = t3;
  } else {
    t3 = $[18];
  }
  return t3;
}
const MONTHS = ["Thg 1", "Thg 2", "Thg 3", "Thg 4", "Thg 5", "Thg 6", "Thg 7", "Thg 8", "Thg 9", "Thg 10", "Thg 11", "Thg 12"];
function commitWhen(at, now = /* @__PURE__ */ new Date()) {
  const d = new Date(at);
  const year = d.getFullYear() === now.getFullYear() ? "" : ` ${d.getFullYear()}`;
  const hm = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  return `${d.getDate()} ${MONTHS[d.getMonth()]}${year}, ${hm}`;
}
function CopyHash(t0) {
  const $ = compilerRuntimeExports.c(9);
  const {
    hash
  } = t0;
  const [copied, setCopied] = reactExports.useState(false);
  let t1;
  let t2;
  if ($[0] !== copied) {
    t1 = () => {
      if (!copied) {
        return;
      }
      const t = setTimeout(() => setCopied(false), 1400);
      return () => clearTimeout(t);
    };
    t2 = [copied];
    $[0] = copied;
    $[1] = t1;
    $[2] = t2;
  } else {
    t1 = $[1];
    t2 = $[2];
  }
  reactExports.useEffect(t1, t2);
  if (copied) {
    let t32;
    if ($[3] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t32 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "cb-copied", children: "Đã sao chép" });
      $[3] = t32;
    } else {
      t32 = $[3];
    }
    return t32;
  }
  let t3;
  if ($[4] !== hash) {
    t3 = () => void copyText(hash).then((ok) => ok && setCopied(true));
    $[4] = hash;
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  let t4;
  if ($[6] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx(CopyGlyph, {});
    $[6] = t4;
  } else {
    t4 = $[6];
  }
  let t5;
  if ($[7] !== t3) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "cb-ib", "data-tip": "Sao chép mã hash", "aria-label": "Sao chép mã hash", onClick: t3, children: t4 });
    $[7] = t3;
    $[8] = t5;
  } else {
    t5 = $[8];
  }
  return t5;
}
function StepButton(t0) {
  const $ = compilerRuntimeExports.c(7);
  const {
    dir,
    on,
    onStep
  } = t0;
  const label = dir === -1 ? "Commit mới hơn" : "Commit cũ hơn";
  const t1 = !on;
  const t2 = dir === -1 ? "M8 12.5v-9M4.5 7 8 3.5 11.5 7" : "M8 3.5v9M4.5 9 8 12.5 11.5 9";
  let t3;
  if ($[0] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: t2 }) });
    $[0] = t2;
    $[1] = t3;
  } else {
    t3 = $[1];
  }
  let t4;
  if ($[2] !== label || $[3] !== onStep || $[4] !== t1 || $[5] !== t3) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "cb-ib", "data-tip": label, "aria-label": label, disabled: t1, onClick: onStep, children: t3 });
    $[2] = label;
    $[3] = onStep;
    $[4] = t1;
    $[5] = t3;
    $[6] = t4;
  } else {
    t4 = $[6];
  }
  return t4;
}
function CommitBlock(t0) {
  const $ = compilerRuntimeExports.c(41);
  const {
    history
  } = t0;
  const h = history.state;
  const c = h?.shown;
  const [all, setAll] = reactExports.useState(false);
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = () => setAll(false);
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  const t2 = c?.hash;
  let t3;
  if ($[1] !== t2) {
    t3 = [t2];
    $[1] = t2;
    $[2] = t3;
  } else {
    t3 = $[2];
  }
  reactExports.useEffect(t1, t3);
  if (!h || !c) {
    return null;
  }
  let t4;
  if ($[3] !== h) {
    t4 = stepsOf(h);
    $[3] = h;
    $[4] = t4;
  } else {
    t4 = $[4];
  }
  const steps = t4;
  let t5;
  if ($[5] !== c.subject) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "cb-subj", children: c.subject });
    $[5] = c.subject;
    $[6] = t5;
  } else {
    t5 = $[6];
  }
  let t6;
  if ($[7] !== c.author) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "who", children: c.author });
    $[7] = c.author;
    $[8] = t6;
  } else {
    t6 = $[8];
  }
  let t7;
  if ($[9] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(FactDot, {}) });
    $[9] = t7;
  } else {
    t7 = $[9];
  }
  let t8;
  if ($[10] !== c.at) {
    t8 = commitWhen(c.at);
    $[10] = c.at;
    $[11] = t8;
  } else {
    t8 = $[11];
  }
  let t9;
  if ($[12] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "when", children: t8 });
    $[12] = t8;
    $[13] = t9;
  } else {
    t9 = $[13];
  }
  let t10;
  if ($[14] !== c.hash) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsx(CopyHash, { hash: c.hash });
    $[14] = c.hash;
    $[15] = t10;
  } else {
    t10 = $[15];
  }
  let t11;
  if ($[16] !== history) {
    t11 = () => history.step(-1);
    $[16] = history;
    $[17] = t11;
  } else {
    t11 = $[17];
  }
  let t12;
  if ($[18] !== steps.newer || $[19] !== t11) {
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsx(StepButton, { dir: -1, on: steps.newer, onStep: t11 });
    $[18] = steps.newer;
    $[19] = t11;
    $[20] = t12;
  } else {
    t12 = $[20];
  }
  let t13;
  if ($[21] !== history) {
    t13 = () => history.step(1);
    $[21] = history;
    $[22] = t13;
  } else {
    t13 = $[22];
  }
  let t14;
  if ($[23] !== steps.older || $[24] !== t13) {
    t14 = /* @__PURE__ */ jsxRuntimeExports.jsx(StepButton, { dir: 1, on: steps.older, onStep: t13 });
    $[23] = steps.older;
    $[24] = t13;
    $[25] = t14;
  } else {
    t14 = $[25];
  }
  let t15;
  if ($[26] !== t10 || $[27] !== t12 || $[28] !== t14) {
    t15 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "cb-acts", children: [
      t10,
      t12,
      t14
    ] });
    $[26] = t10;
    $[27] = t12;
    $[28] = t14;
    $[29] = t15;
  } else {
    t15 = $[29];
  }
  let t16;
  if ($[30] !== t15 || $[31] !== t6 || $[32] !== t9) {
    t16 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "cb-meta", children: [
      t6,
      t7,
      t9,
      t15
    ] });
    $[30] = t15;
    $[31] = t6;
    $[32] = t9;
    $[33] = t16;
  } else {
    t16 = $[33];
  }
  let t17;
  if ($[34] !== all || $[35] !== c.body) {
    t17 = c.body && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `cb-body${all ? " all" : ""}`, onClick: () => setAll(_temp$3), children: c.body });
    $[34] = all;
    $[35] = c.body;
    $[36] = t17;
  } else {
    t17 = $[36];
  }
  let t18;
  if ($[37] !== t16 || $[38] !== t17 || $[39] !== t5) {
    t18 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "commit-block", children: [
      t5,
      t16,
      t17
    ] });
    $[37] = t16;
    $[38] = t17;
    $[39] = t5;
    $[40] = t18;
  } else {
    t18 = $[40];
  }
  return t18;
}
function _temp$3(a) {
  return !a;
}
function commitFileOnScreen(history) {
  const h = history.state;
  return h?.file ?? shownDiff(h)?.files[0]?.path;
}
function CommitScope(t0) {
  const $ = compilerRuntimeExports.c(16);
  const {
    history,
    selectedPath,
    onRowContext,
    marks
  } = t0;
  let t1;
  if ($[0] !== history.state) {
    t1 = shownDiff(history.state);
    $[0] = history.state;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const diff = t1;
  let t2;
  if ($[2] !== diff?.files) {
    t2 = diff?.files ?? [];
    $[2] = diff?.files;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  const files = t2;
  let t3;
  if ($[4] !== history) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx(CommitBlock, { history });
    $[4] = history;
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  let t4;
  if ($[6] !== diff || $[7] !== files || $[8] !== history || $[9] !== marks || $[10] !== onRowContext || $[11] !== selectedPath) {
    t4 = files.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChangesBrowser, { files, selectedPath, onSelect: (f) => history.openFile(f.path), onRowContext, marks }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flist", children: diff && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "empty", children: "Commit này không có thay đổi tệp nào để hiển thị." }) });
    $[6] = diff;
    $[7] = files;
    $[8] = history;
    $[9] = marks;
    $[10] = onRowContext;
    $[11] = selectedPath;
    $[12] = t4;
  } else {
    t4 = $[12];
  }
  let t5;
  if ($[13] !== t3 || $[14] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t3,
      t4
    ] });
    $[13] = t3;
    $[14] = t4;
    $[15] = t5;
  } else {
    t5 = $[15];
  }
  return t5;
}
const tlog = trace("push");
const IDLE = {
  busy: false,
  failure: null,
  note: null
};
const thrown = (e) => ({
  kind: "failed",
  failure: {
    reason: "other",
    fixes: ["retry"],
    remote: "origin",
    detail: e instanceof Error ? e.message : String(e)
  }
});
function usePushFlow(sessionId, onSettled) {
  const [state, setState] = reactExports.useState(IDLE);
  const current = reactExports.useRef(sessionId);
  reactExports.useEffect(() => {
    current.current = sessionId;
    setState(IDLE);
  }, [sessionId]);
  const run = reactExports.useCallback(async (call) => {
    const sid = sessionId;
    if (!sid) return null;
    setState((s) => ({
      ...s,
      busy: true
    }));
    const r = await call(sid).catch(thrown);
    if (current.current !== sid) return null;
    tlog({
      kind: r.kind,
      reason: r.kind === "failed" ? r.failure.reason : void 0
    });
    switch (r.kind) {
      case "ok":
        setState(IDLE);
        onSettled();
        return r;
      case "failed":
        setState({
          busy: false,
          failure: r.failure,
          note: null
        });
        onSettled();
        return r;
      case "ssh-key":
        await copyText(r.publicKey);
        setState((s_3) => ({
          ...s_3,
          busy: false,
          note: {
            kind: "key-copied"
          }
        }));
        return r;
      case "device-code":
        setState((s_2) => ({
          ...s_2,
          note: {
            kind: "device-code",
            code: r.code
          }
        }));
        void run((id_0) => window.api.runPushFix(id_0, {
          fix: "github-sign-in-wait"
        }));
        return r;
      case "signed-in":
        setState((s_1) => ({
          ...s_1,
          note: null
        }));
        void run((id) => window.api.pushBranch(id));
        return r;
      default:
        setState((s_0) => ({
          ...s_0,
          busy: false,
          note: r.kind === "cancelled" ? null : s_0.note
        }));
        return r;
    }
  }, [sessionId, onSettled]);
  const push = reactExports.useCallback(async () => void await run((sid_0) => window.api.pushBranch(sid_0)), [run]);
  const fix = reactExports.useCallback((req) => run((sid_1) => window.api.runPushFix(sid_1, req)), [run]);
  const dismiss = reactExports.useCallback(() => setState((s_4) => s_4.busy ? s_4 : IDLE), []);
  return {
    ...state,
    push,
    fix,
    dismiss
  };
}
function VcsOutput(t0) {
  const $ = compilerRuntimeExports.c(11);
  const {
    text
  } = t0;
  const [copied, setCopied] = reactExports.useState(false);
  let t1;
  if ($[0] !== text) {
    t1 = () => {
      navigator.clipboard?.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    };
    $[0] = text;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const copy = t1;
  let t2;
  if ($[2] !== text) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { className: "vcs-out", children: text });
    $[2] = text;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  let t3;
  if ($[4] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "vo-hint", children: "Đầu ra hiển thị nguyên văn" });
    $[4] = t3;
  } else {
    t3 = $[4];
  }
  const t4 = copied ? "Đã sao chép" : "Sao chép";
  let t5;
  if ($[5] !== copy || $[6] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "vcs-out-foot", children: [
      t3,
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "vcs-copy", onClick: copy, children: t4 })
    ] });
    $[5] = copy;
    $[6] = t4;
    $[7] = t5;
  } else {
    t5 = $[7];
  }
  let t6;
  if ($[8] !== t2 || $[9] !== t5) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t2,
      t5
    ] });
    $[8] = t2;
    $[9] = t5;
    $[10] = t6;
  } else {
    t6 = $[10];
  }
  return t6;
}
function Actions(t0) {
  const $ = compilerRuntimeExports.c(8);
  const {
    busy,
    label,
    busyLabel: t1,
    onCancel
  } = t0;
  const busyLabel = t1 === void 0 ? "Đang push…" : t1;
  const t2 = busy ? busyLabel : label;
  let t3;
  if ($[0] !== busy || $[1] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "btn primary", disabled: busy, children: t2 });
    $[0] = busy;
    $[1] = t2;
    $[2] = t3;
  } else {
    t3 = $[2];
  }
  let t4;
  if ($[3] !== onCancel) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn", onClick: onCancel, children: "Hủy" });
    $[3] = onCancel;
    $[4] = t4;
  } else {
    t4 = $[4];
  }
  let t5;
  if ($[5] !== t3 || $[6] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pushf-actions", children: [
      t3,
      t4
    ] });
    $[5] = t3;
    $[6] = t4;
    $[7] = t5;
  } else {
    t5 = $[7];
  }
  return t5;
}
const SECRET_FIELD = {
  type: "password",
  autoComplete: "off",
  spellCheck: false
};
function TokenForm(t0) {
  const $ = compilerRuntimeExports.c(33);
  const {
    host,
    busy,
    onSubmit,
    onCancel
  } = t0;
  const [username, setUsername] = reactExports.useState("");
  const [token, setToken] = reactExports.useState("");
  const [remember, setRemember] = reactExports.useState(false);
  let t1;
  if ($[0] !== onSubmit || $[1] !== remember || $[2] !== token || $[3] !== username) {
    t1 = (e) => {
      e.preventDefault();
      if (!username || !token) {
        return;
      }
      setToken("");
      onSubmit({
        fix: "paste-token",
        username,
        token,
        remember
      });
    };
    $[0] = onSubmit;
    $[1] = remember;
    $[2] = token;
    $[3] = username;
    $[4] = t1;
  } else {
    t1 = $[4];
  }
  const submit = t1;
  let t2;
  if ($[5] !== host) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pushf-q", children: [
      "Push lên ",
      host,
      " bằng token"
    ] });
    $[5] = host;
    $[6] = t2;
  } else {
    t2 = $[6];
  }
  let t3;
  if ($[7] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Tên người dùng" });
    $[7] = t3;
  } else {
    t3 = $[7];
  }
  let t4;
  if ($[8] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t4 = (e_0) => setUsername(e_0.target.value);
    $[8] = t4;
  } else {
    t4 = $[8];
  }
  let t5;
  if ($[9] !== username) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "pushf-field", children: [
      t3,
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { autoFocus: true, autoComplete: "off", spellCheck: false, value: username, onChange: t4 })
    ] });
    $[9] = username;
    $[10] = t5;
  } else {
    t5 = $[10];
  }
  let t6;
  if ($[11] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Token" });
    $[11] = t6;
  } else {
    t6 = $[11];
  }
  let t7;
  if ($[12] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t7 = (e_1) => setToken(e_1.target.value);
    $[12] = t7;
  } else {
    t7 = $[12];
  }
  let t8;
  if ($[13] !== token) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "pushf-field", children: [
      t6,
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { ...SECRET_FIELD, value: token, onChange: t7 })
    ] });
    $[13] = token;
    $[14] = t8;
  } else {
    t8 = $[14];
  }
  let t9;
  if ($[15] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t9 = (e_2) => setRemember(e_2.target.checked);
    $[15] = t9;
  } else {
    t9 = $[15];
  }
  let t10;
  if ($[16] !== remember) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: remember, onChange: t9 });
    $[16] = remember;
    $[17] = t10;
  } else {
    t10 = $[17];
  }
  let t11;
  if ($[18] !== t10) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "pushf-check", children: [
      t10,
      "Ghi nhớ trên ",
      isMacPlatform() ? "Mac" : "computer"
    ] });
    $[18] = t10;
    $[19] = t11;
  } else {
    t11 = $[19];
  }
  let t12;
  if ($[20] !== busy || $[21] !== onCancel) {
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsx(Actions, { busy, label: "Push", onCancel });
    $[20] = busy;
    $[21] = onCancel;
    $[22] = t12;
  } else {
    t12 = $[22];
  }
  let t13;
  if ($[23] !== submit || $[24] !== t11 || $[25] !== t12 || $[26] !== t2 || $[27] !== t5 || $[28] !== t8) {
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { className: "pushf-form", onSubmit: submit, children: [
      t2,
      t5,
      t8,
      t11,
      t12
    ] });
    $[23] = submit;
    $[24] = t11;
    $[25] = t12;
    $[26] = t2;
    $[27] = t5;
    $[28] = t8;
    $[29] = t13;
  } else {
    t13 = $[29];
  }
  let t14;
  if ($[30] !== onCancel || $[31] !== t13) {
    t14 = /* @__PURE__ */ jsxRuntimeExports.jsx(InlineConfirm, { className: "pushf-step", label: "Dán token", onCancel, children: t13 });
    $[30] = onCancel;
    $[31] = t13;
    $[32] = t14;
  } else {
    t14 = $[32];
  }
  return t14;
}
function PassphraseForm(t0) {
  const $ = compilerRuntimeExports.c(21);
  const {
    keyPath,
    busy,
    onSubmit,
    onCancel
  } = t0;
  const [passphrase, setPassphrase] = reactExports.useState("");
  let t1;
  if ($[0] !== onSubmit || $[1] !== passphrase) {
    t1 = (e) => {
      e.preventDefault();
      if (!passphrase) {
        return;
      }
      setPassphrase("");
      onSubmit({
        fix: "enter-passphrase",
        passphrase
      });
    };
    $[0] = onSubmit;
    $[1] = passphrase;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  const submit = t1;
  let t2;
  if ($[3] !== keyPath) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
      "Cụm mật khẩu cho ",
      keyPath
    ] });
    $[3] = keyPath;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  let t3;
  if ($[5] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = (e_0) => setPassphrase(e_0.target.value);
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  let t4;
  if ($[6] !== passphrase) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx("input", { ...SECRET_FIELD, autoFocus: true, value: passphrase, onChange: t3 });
    $[6] = passphrase;
    $[7] = t4;
  } else {
    t4 = $[7];
  }
  let t5;
  if ($[8] !== t2 || $[9] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "pushf-field", children: [
      t2,
      t4
    ] });
    $[8] = t2;
    $[9] = t4;
    $[10] = t5;
  } else {
    t5 = $[10];
  }
  let t6;
  if ($[11] !== busy || $[12] !== onCancel) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx(Actions, { busy, label: "Push", onCancel });
    $[11] = busy;
    $[12] = onCancel;
    $[13] = t6;
  } else {
    t6 = $[13];
  }
  let t7;
  if ($[14] !== submit || $[15] !== t5 || $[16] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { className: "pushf-form", onSubmit: submit, children: [
      t5,
      t6
    ] });
    $[14] = submit;
    $[15] = t5;
    $[16] = t6;
    $[17] = t7;
  } else {
    t7 = $[17];
  }
  let t8;
  if ($[18] !== onCancel || $[19] !== t7) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx(InlineConfirm, { className: "pushf-step", label: "Nhập cụm mật khẩu", onCancel, children: t7 });
    $[18] = onCancel;
    $[19] = t7;
    $[20] = t8;
  } else {
    t8 = $[20];
  }
  return t8;
}
function TrustHost(t0) {
  const $ = compilerRuntimeExports.c(20);
  const {
    hostKey,
    busy,
    onSubmit,
    onCancel
  } = t0;
  let t1;
  if ($[0] !== hostKey.fingerprint || $[1] !== onSubmit) {
    t1 = (e) => {
      e.preventDefault();
      onSubmit({
        fix: "trust-host",
        fingerprint: hostKey.fingerprint
      });
    };
    $[0] = hostKey.fingerprint;
    $[1] = onSubmit;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  const submit = t1;
  let t2;
  if ($[3] !== hostKey.fingerprint || $[4] !== hostKey.host || $[5] !== hostKey.type) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsxs("code", { className: "pushf-key", children: [
      hostKey.host,
      " · ",
      hostKey.type,
      " · ",
      hostKey.fingerprint
    ] });
    $[3] = hostKey.fingerprint;
    $[4] = hostKey.host;
    $[5] = hostKey.type;
    $[6] = t2;
  } else {
    t2 = $[6];
  }
  let t3;
  if ($[7] !== hostKey.published) {
    t3 = hostKey.published && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pushf-published", children: "Đây là khóa công khai của GitHub." });
    $[7] = hostKey.published;
    $[8] = t3;
  } else {
    t3 = $[8];
  }
  let t4;
  if ($[9] !== busy || $[10] !== onCancel) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx(Actions, { busy, label: "Tin cậy và push", onCancel });
    $[9] = busy;
    $[10] = onCancel;
    $[11] = t4;
  } else {
    t4 = $[11];
  }
  let t5;
  if ($[12] !== submit || $[13] !== t2 || $[14] !== t3 || $[15] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { className: "pushf-form", onSubmit: submit, children: [
      t2,
      t3,
      t4
    ] });
    $[12] = submit;
    $[13] = t2;
    $[14] = t3;
    $[15] = t4;
    $[16] = t5;
  } else {
    t5 = $[16];
  }
  let t6;
  if ($[17] !== onCancel || $[18] !== t5) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx(InlineConfirm, { className: "pushf-step", label: "Tin cậy máy chủ", onCancel, children: t5 });
    $[17] = onCancel;
    $[18] = t5;
    $[19] = t6;
  } else {
    t6 = $[19];
  }
  return t6;
}
function DeviceCode(t0) {
  const $ = compilerRuntimeExports.c(18);
  const {
    code,
    onCancel
  } = t0;
  let t1;
  if ($[0] !== code) {
    t1 = () => code;
    $[0] = code;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const {
    copied,
    copy
  } = useCopyFeedback(t1);
  let t2;
  if ($[2] !== code) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("code", { className: "pushf-code", children: code });
    $[2] = code;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  const t3 = copied ? "Đã sao chép" : "Sao chép";
  let t4;
  if ($[4] !== copy || $[5] !== t3) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "pushf-copy", autoFocus: true, onClick: copy, children: t3 });
    $[4] = copy;
    $[5] = t3;
    $[6] = t4;
  } else {
    t4 = $[6];
  }
  let t5;
  if ($[7] !== t2 || $[8] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pushf-code-row", children: [
      t2,
      t4
    ] });
    $[7] = t2;
    $[8] = t4;
    $[9] = t5;
  } else {
    t5 = $[9];
  }
  let t6;
  let t7;
  if ($[10] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pushf-note", children: "Nhập mã này trên trang GitHub vừa mở." });
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pushf-wait", role: "status", children: "Đang chờ GitHub…" });
    $[10] = t6;
    $[11] = t7;
  } else {
    t6 = $[10];
    t7 = $[11];
  }
  let t8;
  if ($[12] !== onCancel) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pushf-actions", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn", onClick: onCancel, children: "Hủy" }) });
    $[12] = onCancel;
    $[13] = t8;
  } else {
    t8 = $[13];
  }
  let t9;
  if ($[14] !== onCancel || $[15] !== t5 || $[16] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsxs(InlineConfirm, { className: "pushf-step", label: "Đăng nhập bằng GitHub", onCancel, children: [
      t5,
      t6,
      t7,
      t8
    ] });
    $[14] = onCancel;
    $[15] = t5;
    $[16] = t8;
    $[17] = t9;
  } else {
    t9 = $[17];
  }
  return t9;
}
function PublishForm(t0) {
  const $ = compilerRuntimeExports.c(22);
  const {
    defaultName,
    busy,
    onSubmit,
    onCancel
  } = t0;
  const [name, setName] = reactExports.useState(defaultName);
  const [priv, setPriv] = reactExports.useState(true);
  let t1;
  if ($[0] !== name || $[1] !== onSubmit || $[2] !== priv) {
    t1 = (e) => {
      e.preventDefault();
      if (name.trim()) {
        onSubmit({
          fix: "publish-github",
          name: name.trim(),
          private: priv
        });
      }
    };
    $[0] = name;
    $[1] = onSubmit;
    $[2] = priv;
    $[3] = t1;
  } else {
    t1 = $[3];
  }
  const submit = t1;
  let t2;
  if ($[4] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Tên repo" });
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  let t3;
  if ($[5] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = (e_0) => setName(e_0.target.value);
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  let t4;
  if ($[6] !== name) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "pushf-field", children: [
      t2,
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { autoFocus: true, autoComplete: "off", spellCheck: false, value: name, onChange: t3 })
    ] });
    $[6] = name;
    $[7] = t4;
  } else {
    t4 = $[7];
  }
  let t5;
  if ($[8] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t5 = (e_1) => setPriv(e_1.target.checked);
    $[8] = t5;
  } else {
    t5 = $[8];
  }
  let t6;
  if ($[9] !== priv) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "pushf-check", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: priv, onChange: t5 }),
      "Riêng tư"
    ] });
    $[9] = priv;
    $[10] = t6;
  } else {
    t6 = $[10];
  }
  let t7;
  if ($[11] !== busy || $[12] !== onCancel) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx(Actions, { busy, label: "Xuất bản", busyLabel: "Đang xuất bản…", onCancel });
    $[11] = busy;
    $[12] = onCancel;
    $[13] = t7;
  } else {
    t7 = $[13];
  }
  let t8;
  if ($[14] !== submit || $[15] !== t4 || $[16] !== t6 || $[17] !== t7) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { className: "pushf-form", onSubmit: submit, children: [
      t4,
      t6,
      t7
    ] });
    $[14] = submit;
    $[15] = t4;
    $[16] = t6;
    $[17] = t7;
    $[18] = t8;
  } else {
    t8 = $[18];
  }
  let t9;
  if ($[19] !== onCancel || $[20] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsx(InlineConfirm, { className: "pushf-step", label: "Xuất bản lên GitHub", onCancel, children: t8 });
    $[19] = onCancel;
    $[20] = t8;
    $[21] = t9;
  } else {
    t9 = $[21];
  }
  return t9;
}
function BranchForm(t0) {
  const $ = compilerRuntimeExports.c(17);
  const {
    busy,
    onSubmit,
    onCancel
  } = t0;
  const [name, setName] = reactExports.useState("");
  let t1;
  if ($[0] !== name || $[1] !== onSubmit) {
    t1 = (e) => {
      e.preventDefault();
      if (name.trim()) {
        onSubmit({
          fix: "create-branch",
          name: name.trim()
        });
      }
    };
    $[0] = name;
    $[1] = onSubmit;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  const submit = t1;
  let t2;
  if ($[3] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Tên nhánh" });
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  let t3;
  if ($[4] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = (e_0) => setName(e_0.target.value);
    $[4] = t3;
  } else {
    t3 = $[4];
  }
  let t4;
  if ($[5] !== name) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "pushf-field", children: [
      t2,
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { autoFocus: true, autoComplete: "off", spellCheck: false, value: name, onChange: t3 })
    ] });
    $[5] = name;
    $[6] = t4;
  } else {
    t4 = $[6];
  }
  let t5;
  if ($[7] !== busy || $[8] !== onCancel) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx(Actions, { busy, label: "Tạo và push", onCancel });
    $[7] = busy;
    $[8] = onCancel;
    $[9] = t5;
  } else {
    t5 = $[9];
  }
  let t6;
  if ($[10] !== submit || $[11] !== t4 || $[12] !== t5) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { className: "pushf-form", onSubmit: submit, children: [
      t4,
      t5
    ] });
    $[10] = submit;
    $[11] = t4;
    $[12] = t5;
    $[13] = t6;
  } else {
    t6 = $[13];
  }
  let t7;
  if ($[14] !== onCancel || $[15] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx(InlineConfirm, { className: "pushf-step", label: "Tạo nhánh", onCancel, children: t6 });
    $[14] = onCancel;
    $[15] = t6;
    $[16] = t7;
  } else {
    t7 = $[16];
  }
  return t7;
}
const FIX_LABEL = {
  retry: "Thử lại",
  "use-https": "Dùng đăng nhập HTTPS",
  "add-ssh-key": "Thêm khóa vào GitHub",
  "pull-and-push": "Pull và push",
  "paste-token": "Dán token",
  "enter-passphrase": "Nhập cụm mật khẩu",
  "trust-host": "Tin cậy và push",
  "github-sign-in": "Đăng nhập bằng GitHub",
  "publish-github": "Xuất bản lên GitHub",
  "create-branch": "Tạo nhánh"
};
function hostOf(url) {
  if (!url) return null;
  const m = /^[a-z][a-z0-9+.-]*:\/\/(?:[^@/]*@)?([^/:]+)/i.exec(url) ?? /^(?:[^@/]+@)?([^/:]{2,}):/.exec(url);
  return m?.[1] ?? null;
}
const NAMED = [[/(^|\.)github\.com$/i, "GitHub"], [/(^|\.)gitlab\.com$/i, "GitLab"], [/(^|\.)bitbucket\.org$/i, "Bitbucket"]];
function pushHost(url) {
  const host = hostOf(url);
  if (!host) return "remote";
  return NAMED.find(([re]) => re.test(host))?.[1] ?? host;
}
function sshRefusedBody(f, h) {
  if (f.fixes.includes("use-https")) return `Bạn đã đăng nhập vào ${h} qua HTTPS. Push theo cách đó nhé?`;
  if (f.fixes.includes("github-sign-in")) return `Đăng nhập bằng ${h} để push qua HTTPS, hoặc thêm khóa SSH.`;
  if (f.keyPath) return `Thêm khóa của máy tính này (${f.keyPath}) vào tài khoản ${h} của bạn, rồi thử lại.`;
  return `Thêm khóa SSH vào tài khoản ${h} của bạn, rồi thử lại.`;
}
function passphraseBody(f) {
  if (!f.fixes.includes("enter-passphrase")) return "Mở khóa bằng lệnh ssh-add trong terminal, rồi thử lại.";
  if (f.retried) return "Cụm mật khẩu đó không đúng.";
  return `Nhập cụm mật khẩu cho ${f.keyPath ?? "khóa của bạn"}. Chỉ dùng cho lần push này.`;
}
function httpsAuthBody(f, h) {
  if (f.retried) return `${h} không chấp nhận token đó.`;
  if (f.fixes.includes("github-sign-in")) return `Đăng nhập bằng ${h}, hoặc push bằng access token.`;
  if (f.fixes.includes("paste-token")) return `Push bằng access token từ tài khoản ${h} của bạn.`;
  return `Đăng nhập vào ${h} từ terminal, rồi thử lại.`;
}
function noRemoteBody(f) {
  if (f.fixes.includes("publish-github")) return "Xuất bản lên GitHub để push.";
  if (f.fixes.includes("github-sign-in")) return "Đăng nhập bằng GitHub để xuất bản lên đó.";
  return "Thêm một remote để push.";
}
function hostKeyCopy(f) {
  if (f.hostKey) return [`Lần đầu kết nối tới ${f.hostKey.host}`, "Kiểm tra dấu vân tay khóa (fingerprint) trước khi tin cậy."];
  return [`Lần đầu kết nối tới ${hostOf(f.url) ?? f.remote}`, "Kết nối một lần từ terminal để tin cậy, rồi thử lại."];
}
function failureCopy(f) {
  const h = pushHost(f.url);
  const r = f.remote;
  const error = (title, body = null) => ({
    title,
    body,
    tone: "error"
  });
  switch (f.reason) {
    case "ssh-key-refused":
      return error(`${h} didn't accept your SSH key`, sshRefusedBody(f, h));
    case "ssh-passphrase":
      return error("Your SSH key is locked", passphraseBody(f));
    case "host-key-unknown":
      return error(...hostKeyCopy(f));
    case "https-auth":
      return error(`Sign-in needed for ${h}`, httpsAuthBody(f, h));
    case "no-access":
      return error("Your account can't push to this repo");
    case "behind":
      return error(`${r} has commits you don't have`, "Pull them in, then push. Your uncommitted changes are kept.");
    case "pull-conflict":
      return error("Pull hit conflicts", "Nothing changed. Merge in a terminal or ask the agent.");
    case "hook-rejected":
      return error(`${r} rejected the push`);
    case "no-remote":
      return error("This repo has no remote", noRemoteBody(f));
    case "detached":
      return error("You're not on a branch", "Create a branch for these commits, then push.");
    case "offline":
      return {
        title: `Không thể kết nối tới ${r}`,
        body: "Bạn đang ngoại tuyến. Các commit của bạn vẫn an toàn trên máy; hãy push khi có mạng trở lại.",
        tone: "neutral"
      };
    case "other":
      return error("Push failed");
  }
}
const OfflineGlyph = () => {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { fill: "none", stroke: "currentColor", strokeWidth: 1.5, viewBox: "0 0 16 16", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2 6.5S4.5 3.5 8 3.5s6 3 6 3M4.5 9S6 7.5 8 7.5s3.5 1.5 3.5 1.5M8 12v.1M2 2l12 12" }) });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
};
const FailGlyph = () => {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { fill: "none", stroke: "currentColor", strokeWidth: 1.6, viewBox: "0 0 16 16", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M4 4l8 8M12 4l-8 8" }) });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
};
function UseHttpsConfirm(t0) {
  const $ = compilerRuntimeExports.c(34);
  const {
    failure,
    busy,
    onConfirm,
    onCancel
  } = t0;
  const undo = `git remote set-url ${failure.remote} ${failure.url ?? ""}`;
  let t1;
  if ($[0] !== undo) {
    t1 = () => undo;
    $[0] = undo;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const {
    copied,
    copy
  } = useCopyFeedback(t1);
  let t2;
  if ($[2] !== failure.remote) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pushf-q", children: [
      "Chuyển ",
      failure.remote,
      " sang HTTPS?"
    ] });
    $[2] = failure.remote;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  let t3;
  if ($[4] !== failure.url) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: failure.url });
    $[4] = failure.url;
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  let t4;
  if ($[6] !== failure.httpsUrl) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: failure.httpsUrl });
    $[6] = failure.httpsUrl;
    $[7] = t4;
  } else {
    t4 = $[7];
  }
  let t5;
  if ($[8] !== t3 || $[9] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pushf-urls", children: [
      t3,
      " → ",
      t4
    ] });
    $[8] = t3;
    $[9] = t4;
    $[10] = t5;
  } else {
    t5 = $[10];
  }
  let t6;
  if ($[11] !== undo) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: undo });
    $[11] = undo;
    $[12] = t6;
  } else {
    t6 = $[12];
  }
  const t7 = copied ? "Đã sao chép" : "Sao chép";
  let t8;
  if ($[13] !== copy || $[14] !== t7) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "pushf-copy", onClick: copy, children: t7 });
    $[13] = copy;
    $[14] = t7;
    $[15] = t8;
  } else {
    t8 = $[15];
  }
  let t9;
  if ($[16] !== t6 || $[17] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pushf-undo", children: [
      "Để hoàn tác: ",
      t6,
      t8
    ] });
    $[16] = t6;
    $[17] = t8;
    $[18] = t9;
  } else {
    t9 = $[18];
  }
  const t10 = busy ? "Đang push…" : "Chuyển và push";
  let t11;
  if ($[19] !== busy || $[20] !== onConfirm || $[21] !== t10) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn primary", autoFocus: true, disabled: busy, onClick: onConfirm, children: t10 });
    $[19] = busy;
    $[20] = onConfirm;
    $[21] = t10;
    $[22] = t11;
  } else {
    t11 = $[22];
  }
  let t12;
  if ($[23] !== onCancel) {
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn", onClick: onCancel, children: "Hủy" });
    $[23] = onCancel;
    $[24] = t12;
  } else {
    t12 = $[24];
  }
  let t13;
  if ($[25] !== t11 || $[26] !== t12) {
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pushf-actions", children: [
      t11,
      t12
    ] });
    $[25] = t11;
    $[26] = t12;
    $[27] = t13;
  } else {
    t13 = $[27];
  }
  let t14;
  if ($[28] !== onCancel || $[29] !== t13 || $[30] !== t2 || $[31] !== t5 || $[32] !== t9) {
    t14 = /* @__PURE__ */ jsxRuntimeExports.jsxs(InlineConfirm, { className: "pushf-step", label: "Chuyển sang HTTPS", onCancel, children: [
      t2,
      t5,
      t9,
      t13
    ] });
    $[28] = onCancel;
    $[29] = t13;
    $[30] = t2;
    $[31] = t5;
    $[32] = t9;
    $[33] = t14;
  } else {
    t14 = $[33];
  }
  return t14;
}
function Detail(t0) {
  const $ = compilerRuntimeExports.c(4);
  const {
    text
  } = t0;
  if (!text.includes("\n")) {
    let t12;
    if ($[0] !== text) {
      t12 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pushf-detail", children: text });
      $[0] = text;
      $[1] = t12;
    } else {
      t12 = $[1];
    }
    return t12;
  }
  let t1;
  if ($[2] !== text) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pushf-out", children: /* @__PURE__ */ jsxRuntimeExports.jsx(VcsOutput, { text }) });
    $[2] = text;
    $[3] = t1;
  } else {
    t1 = $[3];
  }
  return t1;
}
const STEPS = ["use-https", "paste-token", "enter-passphrase", "trust-host", "publish-github", "create-branch"];
const isStep = (fix) => STEPS.includes(fix);
function StepView(t0) {
  const $ = compilerRuntimeExports.c(31);
  const {
    step,
    flow,
    failure,
    close
  } = t0;
  let t1;
  if ($[0] !== close || $[1] !== flow || $[2] !== step) {
    t1 = (req) => void flow.fix(req).then((r) => {
      if (r?.kind !== "failed" || !r.failure.fixes.includes(step)) {
        close();
      }
    });
    $[0] = close;
    $[1] = flow;
    $[2] = step;
    $[3] = t1;
  } else {
    t1 = $[3];
  }
  const submit = t1;
  let t2;
  if ($[4] !== close || $[5] !== flow.busy || $[6] !== submit) {
    t2 = {
      busy: flow.busy,
      onCancel: close,
      onSubmit: submit
    };
    $[4] = close;
    $[5] = flow.busy;
    $[6] = submit;
    $[7] = t2;
  } else {
    t2 = $[7];
  }
  const props = t2;
  switch (step) {
    case "use-https": {
      let t3;
      if ($[8] !== submit) {
        t3 = () => submit({
          fix: "use-https"
        });
        $[8] = submit;
        $[9] = t3;
      } else {
        t3 = $[9];
      }
      let t4;
      if ($[10] !== close || $[11] !== failure || $[12] !== flow.busy || $[13] !== t3) {
        t4 = /* @__PURE__ */ jsxRuntimeExports.jsx(UseHttpsConfirm, { failure, busy: flow.busy, onConfirm: t3, onCancel: close });
        $[10] = close;
        $[11] = failure;
        $[12] = flow.busy;
        $[13] = t3;
        $[14] = t4;
      } else {
        t4 = $[14];
      }
      return t4;
    }
    case "paste-token": {
      let t3;
      if ($[15] !== failure.url) {
        t3 = pushHost(failure.url);
        $[15] = failure.url;
        $[16] = t3;
      } else {
        t3 = $[16];
      }
      let t4;
      if ($[17] !== props || $[18] !== t3) {
        t4 = /* @__PURE__ */ jsxRuntimeExports.jsx(TokenForm, { ...props, host: t3 });
        $[17] = props;
        $[18] = t3;
        $[19] = t4;
      } else {
        t4 = $[19];
      }
      return t4;
    }
    case "enter-passphrase": {
      const t3 = failure.keyPath ?? "khóa SSH của bạn";
      let t4;
      if ($[20] !== props || $[21] !== t3) {
        t4 = /* @__PURE__ */ jsxRuntimeExports.jsx(PassphraseForm, { ...props, keyPath: t3 });
        $[20] = props;
        $[21] = t3;
        $[22] = t4;
      } else {
        t4 = $[22];
      }
      return t4;
    }
    case "trust-host": {
      let t3;
      if ($[23] !== failure.hostKey || $[24] !== props) {
        t3 = failure.hostKey ? /* @__PURE__ */ jsxRuntimeExports.jsx(TrustHost, { ...props, hostKey: failure.hostKey }) : null;
        $[23] = failure.hostKey;
        $[24] = props;
        $[25] = t3;
      } else {
        t3 = $[25];
      }
      return t3;
    }
    case "publish-github": {
      const t3 = failure.repoName ?? "";
      let t4;
      if ($[26] !== props || $[27] !== t3) {
        t4 = /* @__PURE__ */ jsxRuntimeExports.jsx(PublishForm, { ...props, defaultName: t3 });
        $[26] = props;
        $[27] = t3;
        $[28] = t4;
      } else {
        t4 = $[28];
      }
      return t4;
    }
    case "create-branch": {
      let t3;
      if ($[29] !== props) {
        t3 = /* @__PURE__ */ jsxRuntimeExports.jsx(BranchForm, { ...props });
        $[29] = props;
        $[30] = t3;
      } else {
        t3 = $[30];
      }
      return t3;
    }
  }
}
function PushFailure(t0) {
  const $ = compilerRuntimeExports.c(34);
  const {
    flow
  } = t0;
  const [step, setStep] = reactExports.useState(null);
  const f = flow.failure;
  if (!f) {
    return null;
  }
  let t1;
  if ($[0] !== f) {
    t1 = failureCopy(f);
    $[0] = f;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const copy = t1;
  let t2;
  if ($[2] !== flow) {
    t2 = (fix) => {
      if (isStep(fix)) {
        return setStep(fix);
      }
      if (fix === "retry") {
        return void flow.push();
      }
      flow.fix({
        fix
      });
    };
    $[2] = flow;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  const choose = t2;
  const note = flow.note;
  let t3;
  if ($[4] !== choose || $[5] !== f.fixes || $[6] !== flow || $[7] !== note) {
    t3 = note?.kind === "device-code" ? /* @__PURE__ */ jsxRuntimeExports.jsx(DeviceCode, { code: note.code, onCancel: () => void flow.fix({
      fix: "github-sign-in-cancel"
    }) }) : note?.kind === "key-copied" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pushf-note", children: "Đã sao chép khóa. Hãy dán vào trang GitHub vừa mở, rồi thử lại." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pushf-actions", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn primary", disabled: flow.busy, onClick: () => void flow.push(), children: flow.busy ? "Đang push…" : "Thử lại" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn", disabled: flow.busy, onClick: flow.dismiss, children: "Đóng" })
      ] })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pushf-actions", children: [
      f.fixes.map((fix_0, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: i === 0 ? "btn primary" : "btn", disabled: flow.busy, onClick: () => choose(fix_0), children: FIX_LABEL[fix_0] }, fix_0)),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn", disabled: flow.busy, onClick: flow.dismiss, children: "Đóng" })
    ] });
    $[4] = choose;
    $[5] = f.fixes;
    $[6] = flow;
    $[7] = note;
    $[8] = t3;
  } else {
    t3 = $[8];
  }
  const actions = t3;
  const t4 = `push-failure ${copy.tone}`;
  const t5 = copy.tone === "error" ? "alert" : "status";
  let t6;
  if ($[9] !== copy.tone) {
    t6 = copy.tone === "neutral" ? /* @__PURE__ */ jsxRuntimeExports.jsx(OfflineGlyph, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(FailGlyph, {});
    $[9] = copy.tone;
    $[10] = t6;
  } else {
    t6 = $[10];
  }
  let t7;
  if ($[11] !== copy.title) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pushf-title", children: copy.title });
    $[11] = copy.title;
    $[12] = t7;
  } else {
    t7 = $[12];
  }
  let t8;
  if ($[13] !== copy.body) {
    t8 = copy.body && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pushf-body", children: copy.body });
    $[13] = copy.body;
    $[14] = t8;
  } else {
    t8 = $[14];
  }
  let t9;
  if ($[15] !== t7 || $[16] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pushf-text", children: [
      t7,
      t8
    ] });
    $[15] = t7;
    $[16] = t8;
    $[17] = t9;
  } else {
    t9 = $[17];
  }
  let t10;
  if ($[18] !== t6 || $[19] !== t9) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pushf-head", children: [
      t6,
      t9
    ] });
    $[18] = t6;
    $[19] = t9;
    $[20] = t10;
  } else {
    t10 = $[20];
  }
  let t11;
  if ($[21] !== f.detail) {
    t11 = f.detail && /* @__PURE__ */ jsxRuntimeExports.jsx(Detail, { text: f.detail });
    $[21] = f.detail;
    $[22] = t11;
  } else {
    t11 = $[22];
  }
  let t12;
  if ($[23] !== actions || $[24] !== f || $[25] !== flow || $[26] !== step) {
    t12 = step ? /* @__PURE__ */ jsxRuntimeExports.jsx(StepView, { step, flow, failure: f, close: () => setStep(null) }) : actions;
    $[23] = actions;
    $[24] = f;
    $[25] = flow;
    $[26] = step;
    $[27] = t12;
  } else {
    t12 = $[27];
  }
  let t13;
  if ($[28] !== t10 || $[29] !== t11 || $[30] !== t12 || $[31] !== t4 || $[32] !== t5) {
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t4, role: t5, children: [
      t10,
      t11,
      t12
    ] });
    $[28] = t10;
    $[29] = t11;
    $[30] = t12;
    $[31] = t4;
    $[32] = t5;
    $[33] = t13;
  } else {
    t13 = $[33];
  }
  return t13;
}
function PushControl(t0) {
  const $ = compilerRuntimeExports.c(45);
  const {
    unpushed,
    unpushedCount,
    branch,
    reason,
    gh,
    pushOpen,
    setPushOpen,
    push
  } = t0;
  const disabled = reason != null || push.busy;
  const wrapRef = reactExports.useRef(null);
  let t1;
  if ($[0] !== setPushOpen) {
    t1 = () => setPushOpen(false);
    $[0] = setPushOpen;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  useDismiss(pushOpen, wrapRef, t1);
  let t2;
  if ($[2] !== push || $[3] !== setPushOpen) {
    t2 = () => {
      push.push().finally(() => setPushOpen(false));
    };
    $[2] = push;
    $[3] = setPushOpen;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  const doPush = t2;
  if (reason === "No remote" && gh) {
    let t32;
    if ($[5] !== push) {
      t32 = () => void push.push();
      $[5] = push;
      $[6] = t32;
    } else {
      t32 = $[6];
    }
    let t42;
    if ($[7] !== push.busy || $[8] !== t32) {
      t42 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "push-wrap", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "cmt-btn", disabled: push.busy, "data-tip": "Tạo repo GitHub và push", onClick: t32, children: "Xuất bản lên GitHub…" }) });
      $[7] = push.busy;
      $[8] = t32;
      $[9] = t42;
    } else {
      t42 = $[9];
    }
    let t52;
    if ($[10] !== push) {
      t52 = /* @__PURE__ */ jsxRuntimeExports.jsx(PushFailure, { flow: push });
      $[10] = push;
      $[11] = t52;
    } else {
      t52 = $[11];
    }
    let t62;
    if ($[12] !== t42 || $[13] !== t52) {
      t62 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        t42,
        t52
      ] });
      $[12] = t42;
      $[13] = t52;
      $[14] = t62;
    } else {
      t62 = $[14];
    }
    return t62;
  }
  const t3 = `push-wrap${pushOpen ? " open" : ""}`;
  const t4 = reason ?? `Push lên origin/${branch ?? "HEAD"}`;
  let t5;
  if ($[15] !== pushOpen || $[16] !== setPushOpen) {
    t5 = () => setPushOpen(!pushOpen);
    $[15] = pushOpen;
    $[16] = setPushOpen;
    $[17] = t5;
  } else {
    t5 = $[17];
  }
  let t6;
  if ($[18] !== unpushedCount) {
    t6 = unpushedCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ahead", children: [
      " ↑",
      unpushedCount
    ] });
    $[18] = unpushedCount;
    $[19] = t6;
  } else {
    t6 = $[19];
  }
  let t7;
  if ($[20] !== disabled || $[21] !== pushOpen || $[22] !== t4 || $[23] !== t5 || $[24] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "cmt-btn", disabled, "aria-disabled": disabled, "aria-expanded": pushOpen, "data-tip": t4, onClick: t5, children: [
      "Push",
      t6
    ] });
    $[20] = disabled;
    $[21] = pushOpen;
    $[22] = t4;
    $[23] = t5;
    $[24] = t6;
    $[25] = t7;
  } else {
    t7 = $[25];
  }
  let t8;
  if ($[26] !== branch || $[27] !== disabled || $[28] !== doPush || $[29] !== push.busy || $[30] !== pushOpen || $[31] !== reason || $[32] !== setPushOpen || $[33] !== unpushed) {
    t8 = pushOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(PushConfirm, { className: "push-confirm", branch: branch ?? "HEAD", commits: unpushed, busy: push.busy, disabled, pushTitle: reason ?? void 0, onPush: doPush, onCancel: () => setPushOpen(false) });
    $[26] = branch;
    $[27] = disabled;
    $[28] = doPush;
    $[29] = push.busy;
    $[30] = pushOpen;
    $[31] = reason;
    $[32] = setPushOpen;
    $[33] = unpushed;
    $[34] = t8;
  } else {
    t8 = $[34];
  }
  let t9;
  if ($[35] !== t3 || $[36] !== t7 || $[37] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t3, ref: wrapRef, children: [
      t7,
      t8
    ] });
    $[35] = t3;
    $[36] = t7;
    $[37] = t8;
    $[38] = t9;
  } else {
    t9 = $[38];
  }
  let t10;
  if ($[39] !== push || $[40] !== pushOpen) {
    t10 = !pushOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(PushFailure, { flow: push });
    $[39] = push;
    $[40] = pushOpen;
    $[41] = t10;
  } else {
    t10 = $[41];
  }
  let t11;
  if ($[42] !== t10 || $[43] !== t9) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t9,
      t10
    ] });
    $[42] = t10;
    $[43] = t9;
    $[44] = t11;
  } else {
    t11 = $[44];
  }
  return t11;
}
const log$1 = trace("vcs");
const SUBJECT_GUIDELINE = 50;
const GenerateGlyph$1 = () => {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinejoin: "round", strokeLinecap: "round", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { fill: "currentColor", stroke: "none", d: "M4 0.6L5.05 3.35L7.8 4.4L5.05 5.45L4 8.2L2.95 5.45L0.2 4.4L2.95 3.35Z" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M11.2 5.9l2.5 2.5L6.6 14l-3 .5.5-3z" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M10.4 7.1l2.5 2.5" })
    ] });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
};
const Caution = () => {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { fill: "none", stroke: "currentColor", strokeWidth: 1.5, viewBox: "0 0 16 16", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 5.5v3.5M8 11.2v.1M2.8 13h10.4a1 1 0 0 0 .87-1.5L8.87 2.5a1 1 0 0 0-1.74 0L1.93 11.5A1 1 0 0 0 2.8 13z" }) });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
};
function CommitBox(t0) {
  const $ = compilerRuntimeExports.c(82);
  const {
    active: t1,
    lastCommit,
    includedCount,
    hasRemote,
    gh,
    branch,
    unpushed,
    unpushedCount,
    turnRunning,
    message,
    setMessage,
    onDraft,
    onCommit,
    onOpenPr,
    draftBusy,
    commitBusy,
    prBusy,
    buildNote,
    pushOpen,
    setPushOpen,
    push
  } = t0;
  const active = t1 === void 0 ? false : t1;
  const t2 = includedCount === 0;
  let t3;
  if ($[0] !== message) {
    t3 = message.trim();
    $[0] = message;
    $[1] = t3;
  } else {
    t3 = $[1];
  }
  const t4 = t3.length === 0;
  let t5;
  if ($[2] !== branch || $[3] !== gh || $[4] !== hasRemote || $[5] !== t2 || $[6] !== t4 || $[7] !== turnRunning || $[8] !== unpushedCount) {
    t5 = commitActionReasons({
      turnRunning,
      noneSelected: t2,
      emptyMessage: t4,
      hasRemote,
      gh,
      branch,
      unpushedCount
    });
    $[2] = branch;
    $[3] = gh;
    $[4] = hasRemote;
    $[5] = t2;
    $[6] = t4;
    $[7] = turnRunning;
    $[8] = unpushedCount;
    $[9] = t5;
  } else {
    t5 = $[9];
  }
  const reasons = t5;
  const commitDisabled = reasons.commit != null || commitBusy;
  const draftDisabled = draftBusy || includedCount === 0 || turnRunning;
  reasons.pr != null || prBusy;
  let t6;
  if ($[10] !== message) {
    t6 = message.split("\n");
    $[10] = message;
    $[11] = t6;
  } else {
    t6 = $[11];
  }
  const firstLineLen = t6[0].length;
  let t7;
  if ($[12] !== commitDisabled || $[13] !== includedCount || $[14] !== onCommit) {
    t7 = (e) => {
      if (isComposing(e) || !isCmdOrCtrl(e) || e.key !== "Enter") {
        return;
      }
      e.preventDefault();
      if (commitDisabled) {
        return;
      }
      log$1("commit", {
        files: includedCount,
        via: "chord"
      });
      onCommit(false);
    };
    $[12] = commitDisabled;
    $[13] = includedCount;
    $[14] = onCommit;
    $[15] = t7;
  } else {
    t7 = $[15];
  }
  const onMsgKey = t7;
  const shipping = lastCommit != null;
  const msgRef = reactExports.useRef(null);
  let t8;
  let t9;
  if ($[16] !== active || $[17] !== shipping) {
    t8 = () => {
      if (active && !shipping) {
        msgRef.current?.focus();
      }
    };
    t9 = [active, shipping];
    $[16] = active;
    $[17] = shipping;
    $[18] = t8;
    $[19] = t9;
  } else {
    t8 = $[18];
    t9 = $[19];
  }
  reactExports.useEffect(t8, t9);
  if (lastCommit != null) {
    let t102;
    if ($[20] !== branch || $[21] !== gh || $[22] !== lastCommit || $[23] !== onOpenPr || $[24] !== prBusy || $[25] !== push || $[26] !== pushOpen || $[27] !== reasons.pr || $[28] !== reasons.push || $[29] !== setPushOpen || $[30] !== unpushed || $[31] !== unpushedCount) {
      t102 = /* @__PURE__ */ jsxRuntimeExports.jsx(ShipStep, { receipt: lastCommit, unpushed, unpushedCount, branch, pushReason: reasons.push, gh, pushOpen, setPushOpen, push, prReason: reasons.pr, prBusy, onOpenPr });
      $[20] = branch;
      $[21] = gh;
      $[22] = lastCommit;
      $[23] = onOpenPr;
      $[24] = prBusy;
      $[25] = push;
      $[26] = pushOpen;
      $[27] = reasons.pr;
      $[28] = reasons.push;
      $[29] = setPushOpen;
      $[30] = unpushed;
      $[31] = unpushedCount;
      $[32] = t102;
    } else {
      t102 = $[32];
    }
    return t102;
  }
  if (pushOpen || push.failure) {
    let t102;
    if ($[33] !== branch || $[34] !== gh || $[35] !== push || $[36] !== pushOpen || $[37] !== reasons.push || $[38] !== setPushOpen || $[39] !== unpushed || $[40] !== unpushedCount) {
      t102 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "commit-row", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "commit-actions", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PushControl, { unpushed, unpushedCount, branch, reason: reasons.push, gh, pushOpen, setPushOpen, push }) }) });
      $[33] = branch;
      $[34] = gh;
      $[35] = push;
      $[36] = pushOpen;
      $[37] = reasons.push;
      $[38] = setPushOpen;
      $[39] = unpushed;
      $[40] = unpushedCount;
      $[41] = t102;
    } else {
      t102 = $[41];
    }
    return t102;
  }
  let t10;
  if ($[42] !== setMessage) {
    t10 = (e_0) => setMessage(e_0.target.value);
    $[42] = setMessage;
    $[43] = t10;
  } else {
    t10 = $[43];
  }
  let t11;
  if ($[44] !== message || $[45] !== onMsgKey || $[46] !== t10) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { ref: msgRef, rows: 3, value: message, onChange: t10, onKeyDown: onMsgKey, placeholder: "Thông điệp commit — một dòng tóm tắt ngắn gọn; mô tả chi tiết đặt trong PR", "aria-label": "Thông điệp commit" });
    $[44] = message;
    $[45] = onMsgKey;
    $[46] = t10;
    $[47] = t11;
  } else {
    t11 = $[47];
  }
  const t12 = `cm-count${firstLineLen > SUBJECT_GUIDELINE ? " over" : ""}`;
  let t13;
  if ($[48] !== firstLineLen || $[49] !== t12) {
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: t12, children: firstLineLen });
    $[48] = firstLineLen;
    $[49] = t12;
    $[50] = t13;
  } else {
    t13 = $[50];
  }
  let t14;
  if ($[51] !== t11 || $[52] !== t13) {
    t14 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "cm-summary", children: [
      t11,
      t13
    ] });
    $[51] = t11;
    $[52] = t13;
    $[53] = t14;
  } else {
    t14 = $[53];
  }
  const t15 = `cm-gen${draftBusy ? " busy" : ""}`;
  let t16;
  if ($[54] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t16 = /* @__PURE__ */ jsxRuntimeExports.jsx(GenerateGlyph$1, {});
    $[54] = t16;
  } else {
    t16 = $[54];
  }
  let t17;
  if ($[55] !== draftBusy || $[56] !== draftDisabled || $[57] !== onDraft || $[58] !== t15) {
    t17 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: t15, disabled: draftDisabled, "aria-disabled": draftDisabled, "aria-busy": draftBusy, onClick: onDraft, "data-tip": "Soạn thông điệp", "aria-label": "Tạo thông điệp commit", children: t16 });
    $[55] = draftBusy;
    $[56] = draftDisabled;
    $[57] = onDraft;
    $[58] = t15;
    $[59] = t17;
  } else {
    t17 = $[59];
  }
  let t18;
  if ($[60] !== t14 || $[61] !== t17) {
    t18 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "commit-msg", children: [
      t14,
      t17
    ] });
    $[60] = t14;
    $[61] = t17;
    $[62] = t18;
  } else {
    t18 = $[62];
  }
  const t19 = reasons.commit ?? "Commit";
  let t20;
  if ($[63] !== reasons.commit) {
    t20 = reasons.commit ? {} : keyTip("commit");
    $[63] = reasons.commit;
    $[64] = t20;
  } else {
    t20 = $[64];
  }
  let t21;
  if ($[65] !== includedCount || $[66] !== onCommit) {
    t21 = () => {
      log$1("commit", {
        files: includedCount
      });
      onCommit(false);
    };
    $[65] = includedCount;
    $[66] = onCommit;
    $[67] = t21;
  } else {
    t21 = $[67];
  }
  const t22 = includedCount > 0 ? ` ${includedCount} tệp${includedCount === 1 ? "" : "s"}` : "";
  let t23;
  if ($[68] !== commitDisabled || $[69] !== t19 || $[70] !== t20 || $[71] !== t21 || $[72] !== t22) {
    t23 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "cmt-btn primary", disabled: commitDisabled, "aria-disabled": commitDisabled, "data-tip": t19, ...t20, onClick: t21, children: [
      "Commit",
      t22
    ] });
    $[68] = commitDisabled;
    $[69] = t19;
    $[70] = t20;
    $[71] = t21;
    $[72] = t22;
    $[73] = t23;
  } else {
    t23 = $[73];
  }
  let t24;
  if ($[74] !== buildNote) {
    t24 = buildNote && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "build-note", role: "status", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Caution, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        "Đã giữ ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: buildNote.kept }),
        " tham chiếu tới ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: buildNote.leftOut }),
        ", tệp mà bạn đã bỏ ra — commit này có thể tự nó không build được."
      ] })
    ] });
    $[74] = buildNote;
    $[75] = t24;
  } else {
    t24 = $[75];
  }
  let t25;
  if ($[76] !== t23 || $[77] !== t24) {
    t25 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "commit-actions", children: [
      t23,
      t24
    ] });
    $[76] = t23;
    $[77] = t24;
    $[78] = t25;
  } else {
    t25 = $[78];
  }
  let t26;
  if ($[79] !== t18 || $[80] !== t25) {
    t26 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "commit-fit", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "commit-row", children: [
      t18,
      t25
    ] }) });
    $[79] = t18;
    $[80] = t25;
    $[81] = t26;
  } else {
    t26 = $[81];
  }
  return t26;
}
function ShipStep(t0) {
  const $ = compilerRuntimeExports.c(28);
  const {
    receipt,
    unpushed,
    unpushedCount,
    branch,
    pushReason,
    gh,
    pushOpen,
    setPushOpen,
    push,
    prReason,
    prBusy,
    onOpenPr
  } = t0;
  const prDisabled = prReason != null || prBusy;
  const files = `${receipt.count} tệp${receipt.count === 1 ? "" : "s"}`;
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "cs-check", viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 8.5L6.5 12 13 4.5" }) });
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  let t2;
  if ($[1] !== files) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: files });
    $[1] = files;
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  let t3;
  if ($[3] !== receipt.sha) {
    t3 = receipt.sha && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(FactDot, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "cs-sha", children: receipt.sha })
    ] });
    $[3] = receipt.sha;
    $[4] = t3;
  } else {
    t3 = $[4];
  }
  let t4;
  if ($[5] !== t2 || $[6] !== t3) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "commit-saved", role: "status", children: [
      t1,
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        "Đã commit ",
        t2,
        t3,
        " ",
        "— đẩy lên luôn chứ?"
      ] })
    ] });
    $[5] = t2;
    $[6] = t3;
    $[7] = t4;
  } else {
    t4 = $[7];
  }
  let t5;
  if ($[8] !== branch || $[9] !== gh || $[10] !== push || $[11] !== pushOpen || $[12] !== pushReason || $[13] !== setPushOpen || $[14] !== unpushed || $[15] !== unpushedCount) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx(PushControl, { unpushed, unpushedCount, branch, reason: pushReason, gh, pushOpen, setPushOpen, push });
    $[8] = branch;
    $[9] = gh;
    $[10] = push;
    $[11] = pushOpen;
    $[12] = pushReason;
    $[13] = setPushOpen;
    $[14] = unpushed;
    $[15] = unpushedCount;
    $[16] = t5;
  } else {
    t5 = $[16];
  }
  const t6 = prReason ?? void 0;
  const t7 = prBusy ? "Đang mở PR…" : "Mở pull request";
  let t8;
  if ($[17] !== onOpenPr || $[18] !== prDisabled || $[19] !== t6 || $[20] !== t7) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pr-wrap", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "cmt-btn", disabled: prDisabled, "aria-disabled": prDisabled, "data-tip": t6, onClick: onOpenPr, children: t7 }) });
    $[17] = onOpenPr;
    $[18] = prDisabled;
    $[19] = t6;
    $[20] = t7;
    $[21] = t8;
  } else {
    t8 = $[21];
  }
  let t9;
  if ($[22] !== t5 || $[23] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "commit-actions", children: [
      t5,
      t8
    ] });
    $[22] = t5;
    $[23] = t8;
    $[24] = t9;
  } else {
    t9 = $[24];
  }
  let t10;
  if ($[25] !== t4 || $[26] !== t9) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "commit-fit", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "commit-row", children: [
      t4,
      t9
    ] }) });
    $[25] = t4;
    $[26] = t9;
    $[27] = t10;
  } else {
    t10 = $[27];
  }
  return t10;
}
function initials(source) {
  const [first, second] = source.trim().split(/[\s\-_.]+/).filter(Boolean);
  const mono = first && second ? first.charAt(0) + second.charAt(0) : source.replace(/[^a-zA-Z0-9]/g, "").slice(0, 2);
  return mono.toUpperCase() || "?";
}
const PlusGlyph = () => {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 12 12", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M6 2v8M2 6h8" }) });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
};
const CheckGlyph = () => {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "pf-pcheck", viewBox: "0 0 12 12", fill: "none", stroke: "currentColor", strokeWidth: 1.6, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2 6.5L4.8 9 10 3.5" }) });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
};
function PrPeoplePicker(t0) {
  const $ = compilerRuntimeExports.c(45);
  const {
    label,
    noun,
    participants,
    selected,
    onToggle
  } = t0;
  const [open, setOpen] = reactExports.useState(false);
  const [query, setQuery] = reactExports.useState("");
  const wrapRef = reactExports.useRef(null);
  const inputRef = reactExports.useRef(null);
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = () => setOpen(false);
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  useDismiss(open, wrapRef, t1);
  let t2;
  let t3;
  if ($[1] !== open) {
    t2 = () => {
      if (open) {
        inputRef.current?.focus();
      }
    };
    t3 = [open];
    $[1] = open;
    $[2] = t2;
    $[3] = t3;
  } else {
    t2 = $[2];
    t3 = $[3];
  }
  reactExports.useEffect(t2, t3);
  let t10;
  let t4;
  let t5;
  let t6;
  let t7;
  let t8;
  let t9;
  if ($[4] !== label || $[5] !== noun || $[6] !== onToggle || $[7] !== open || $[8] !== participants || $[9] !== query || $[10] !== selected) {
    const q = query.trim().toLowerCase();
    const hits = (participants ?? []).filter((p) => p.login.toLowerCase().includes(q) || (p.name?.toLowerCase().includes(q) ?? false));
    let t112;
    if ($[18] !== participants) {
      t112 = (login) => {
        const p_0 = participants?.find((x) => x.login === login);
        return initials(p_0?.name ?? login);
      };
      $[18] = participants;
      $[19] = t112;
    } else {
      t112 = $[19];
    }
    const monogramFor = t112;
    if ($[20] !== label) {
      t10 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pf-lbl", children: label });
      $[20] = label;
      $[21] = t10;
    } else {
      t10 = $[21];
    }
    t8 = "pf-people";
    if ($[22] !== monogramFor || $[23] !== onToggle || $[24] !== selected) {
      let t123;
      if ($[26] !== monogramFor || $[27] !== onToggle) {
        t123 = (login_0) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "pf-person", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "pf-av", children: monogramFor(login_0) }),
          login_0,
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "pf-person-x", "data-tip": "Gỡ bỏ", "aria-label": `Gỡ ${login_0}`, onClick: () => onToggle(login_0), children: "×" })
        ] }, login_0);
        $[26] = monogramFor;
        $[27] = onToggle;
        $[28] = t123;
      } else {
        t123 = $[28];
      }
      t9 = selected.map(t123);
      $[22] = monogramFor;
      $[23] = onToggle;
      $[24] = selected;
      $[25] = t9;
    } else {
      t9 = $[25];
    }
    t4 = "pf-add-wrap";
    t5 = wrapRef;
    let t122;
    let t132;
    if ($[29] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t122 = () => setOpen(_temp$2);
      t132 = /* @__PURE__ */ jsxRuntimeExports.jsx(PlusGlyph, {});
      $[29] = t122;
      $[30] = t132;
    } else {
      t122 = $[29];
      t132 = $[30];
    }
    if ($[31] !== open) {
      t6 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", className: "pf-add", "aria-haspopup": "menu", "aria-expanded": open, onClick: t122, children: [
        t132,
        "Thêm"
      ] });
      $[31] = open;
      $[32] = t6;
    } else {
      t6 = $[32];
    }
    t7 = open && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "branch-menu pf-people-menu", role: "menu", "aria-label": `Thêm ${noun === "assignee" ? "an" : "a"} ${noun}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(FilterField, { icon: true, className: "branch-search", ref: inputRef, value: query, onChange: (e) => setQuery(e.target.value), placeholder: "Tìm người…", "aria-label": "Tìm người" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "branch-list", children: participants == null ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "b-empty", children: "Đang tải danh sách người…" }) : hits.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "b-empty", children: participants.length === 0 ? "Không tìm thấy cộng tác viên nào." : "Không có ai khớp." }) : hits.map((p_1) => {
        const on = selected.includes(p_1.login);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: `pf-prow${on ? " on" : ""}`, role: "menuitemcheckbox", "aria-checked": on, onClick: () => onToggle(p_1.login), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CheckGlyph, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "pf-av", children: initials(p_1.name ?? p_1.login) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "pf-nm", children: p_1.login }),
          p_1.name && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "meta", children: p_1.name })
        ] }, p_1.login);
      }) })
    ] });
    $[4] = label;
    $[5] = noun;
    $[6] = onToggle;
    $[7] = open;
    $[8] = participants;
    $[9] = query;
    $[10] = selected;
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
  if ($[33] !== t4 || $[34] !== t5 || $[35] !== t6 || $[36] !== t7) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t4, ref: t5, children: [
      t6,
      t7
    ] });
    $[33] = t4;
    $[34] = t5;
    $[35] = t6;
    $[36] = t7;
    $[37] = t11;
  } else {
    t11 = $[37];
  }
  let t12;
  if ($[38] !== t11 || $[39] !== t8 || $[40] !== t9) {
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t8, children: [
      t9,
      t11
    ] });
    $[38] = t11;
    $[39] = t8;
    $[40] = t9;
    $[41] = t12;
  } else {
    t12 = $[41];
  }
  let t13;
  if ($[42] !== t10 || $[43] !== t12) {
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t10,
      t12
    ] });
    $[42] = t10;
    $[43] = t12;
    $[44] = t13;
  } else {
    t13 = $[44];
  }
  return t13;
}
function _temp$2(v) {
  return !v;
}
const BranchGlyph = () => {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "4.5", cy: "4.2", r: "1.5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "4.5", cy: "11.8", r: "1.5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "11.5", cy: "4.2", r: "1.5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M4.5 5.7v4.6M11.5 5.7v1a3.3 3.3 0 0 1-3.3 3.3H4.5" })
    ] });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
};
const GenerateGlyph = () => {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinejoin: "round", strokeLinecap: "round", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { fill: "currentColor", stroke: "none", d: "M4 0.6L5.05 3.35L7.8 4.4L5.05 5.45L4 8.2L2.95 5.45L0.2 4.4L2.95 3.35Z" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M11.2 5.9l2.5 2.5L6.6 14l-3 .5.5-3z" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M10.4 7.1l2.5 2.5" })
    ] });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
};
const EyeIcon = () => {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.5, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M1.5 8Q8 2.5 14.5 8Q8 13.5 1.5 8Z" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "8", cy: "8", r: "2" })
    ] });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
};
const CodeIcon = () => {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M5.5 5 2.5 8l3 3" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M10.5 5 13.5 8l-3 3" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M9.3 4.2 6.7 11.8" })
    ] });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
};
const Caret = () => {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "ic-caret", viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M4.5 9.5 8 6.5l3.5 3" }) });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
};
function titleFromBranch(branch) {
  if (!branch) return "";
  const leaf = (branch.split("/").pop() ?? branch).replace(/[-_]+/g, " ").trim();
  return leaf ? leaf.charAt(0).toUpperCase() + leaf.slice(1) : "";
}
function PrForm(t0) {
  const $ = compilerRuntimeExports.c(102);
  const {
    branch,
    branches,
    busy,
    draftBusy,
    participants,
    onSubmit,
    onCancel,
    onGenerate,
    onLoadBranches,
    onLoadParticipants
  } = t0;
  let t1;
  if ($[0] !== branch) {
    t1 = () => titleFromBranch(branch);
    $[0] = branch;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const [title, setTitle] = reactExports.useState(t1);
  const [body, setBody] = reactExports.useState("");
  const [base, setBase] = reactExports.useState(null);
  const [draft, setDraft] = reactExports.useState(true);
  let t2;
  if ($[2] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = [];
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  const [reviewers, setReviewers] = reactExports.useState(t2);
  let t3;
  if ($[3] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = [];
    $[3] = t3;
  } else {
    t3 = $[3];
  }
  const [assignees, setAssignees] = reactExports.useState(t3);
  const [previewOn, setPreviewOn] = reactExports.useState(false);
  const [baseOpen, setBaseOpen] = reactExports.useState(false);
  const baseWrapRef = reactExports.useRef(null);
  let t4;
  if ($[4] !== onLoadBranches) {
    t4 = () => onLoadBranches();
    $[4] = onLoadBranches;
    $[5] = t4;
  } else {
    t4 = $[5];
  }
  let t5;
  if ($[6] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t5 = [];
    $[6] = t5;
  } else {
    t5 = $[6];
  }
  reactExports.useEffect(t4, t5);
  let t6;
  if ($[7] !== onLoadParticipants) {
    t6 = () => onLoadParticipants();
    $[7] = onLoadParticipants;
    $[8] = t6;
  } else {
    t6 = $[8];
  }
  let t7;
  if ($[9] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t7 = [];
    $[9] = t7;
  } else {
    t7 = $[9];
  }
  reactExports.useEffect(t6, t7);
  let t8;
  let t9;
  if ($[10] !== base || $[11] !== branches) {
    t8 = () => {
      if (base != null || !branches?.length) {
        return;
      }
      setBase((branches.find(_temp$1) ?? branches[0]).name);
    };
    t9 = [branches, base];
    $[10] = base;
    $[11] = branches;
    $[12] = t8;
    $[13] = t9;
  } else {
    t8 = $[12];
    t9 = $[13];
  }
  reactExports.useEffect(t8, t9);
  let t10;
  if ($[14] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t10 = () => setBaseOpen(false);
    $[14] = t10;
  } else {
    t10 = $[14];
  }
  useDismiss(baseOpen, baseWrapRef, t10);
  const toggleIn = _temp2;
  let t11;
  if ($[15] !== base || $[16] !== onGenerate) {
    t11 = async () => {
      const res = await onGenerate(base ?? void 0);
      if (res) {
        setTitle(res.title);
        setBody(res.body);
      }
    };
    $[15] = base;
    $[16] = onGenerate;
    $[17] = t11;
  } else {
    t11 = $[17];
  }
  const generate = t11;
  let t12;
  if ($[18] !== assignees || $[19] !== base || $[20] !== body || $[21] !== draft || $[22] !== onSubmit || $[23] !== reviewers || $[24] !== title) {
    t12 = () => {
      onSubmit({
        title: title.trim(),
        body,
        draft,
        ...base ? {
          base
        } : {},
        ...reviewers.length ? {
          reviewers
        } : {},
        ...assignees.length ? {
          assignees
        } : {}
      });
    };
    $[18] = assignees;
    $[19] = base;
    $[20] = body;
    $[21] = draft;
    $[22] = onSubmit;
    $[23] = reviewers;
    $[24] = title;
    $[25] = t12;
  } else {
    t12 = $[25];
  }
  const submit = t12;
  let t13;
  if ($[26] !== busy || $[27] !== title) {
    t13 = !busy && title.trim() !== "";
    $[26] = busy;
    $[27] = title;
    $[28] = t13;
  } else {
    t13 = $[28];
  }
  const canSubmit = t13;
  let t14;
  if ($[29] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t14 = /* @__PURE__ */ jsxRuntimeExports.jsx(GenerateGlyph, {});
    $[29] = t14;
  } else {
    t14 = $[29];
  }
  const t15 = draftBusy ? "Đang tạo…" : "Tạo";
  let t16;
  if ($[30] !== draftBusy || $[31] !== generate || $[32] !== t15) {
    t16 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pf-lbl", children: [
      "Tiêu đề",
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", className: "pf-gen", disabled: draftBusy, "aria-disabled": draftBusy, onClick: generate, "data-tip": "Soạn nội dung PR", "aria-label": "Tạo tiêu đề và mô tả PR", children: [
        t14,
        t15
      ] })
    ] });
    $[30] = draftBusy;
    $[31] = generate;
    $[32] = t15;
    $[33] = t16;
  } else {
    t16 = $[33];
  }
  let t17;
  if ($[34] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t17 = (e) => setTitle(e.target.value);
    $[34] = t17;
  } else {
    t17 = $[34];
  }
  let t18;
  if ($[35] !== title) {
    t18 = /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "pf-in", value: title, onChange: t17, placeholder: "Tiêu đề pull request", "aria-label": "Tiêu đề pull request" });
    $[35] = title;
    $[36] = t18;
  } else {
    t18 = $[36];
  }
  let t19;
  if ($[37] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t19 = () => setPreviewOn(_temp3);
    $[37] = t19;
  } else {
    t19 = $[37];
  }
  const t20 = previewOn ? "Xem mã nguồn" : "Xem trước";
  let t21;
  if ($[38] !== previewOn) {
    t21 = previewOn ? /* @__PURE__ */ jsxRuntimeExports.jsx(CodeIcon, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(EyeIcon, {});
    $[38] = previewOn;
    $[39] = t21;
  } else {
    t21 = $[39];
  }
  let t22;
  if ($[40] !== previewOn || $[41] !== t20 || $[42] !== t21) {
    t22 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pf-lbl", children: [
      "Mô tả",
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "pf-preview", "aria-pressed": previewOn, onClick: t19, "data-tip": t20, "aria-label": "Bật/tắt xem trước Markdown", children: t21 })
    ] });
    $[40] = previewOn;
    $[41] = t20;
    $[42] = t21;
    $[43] = t22;
  } else {
    t22 = $[43];
  }
  let t23;
  if ($[44] !== body || $[45] !== previewOn) {
    t23 = previewOn ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pf-in pf-rendered", children: body.trim() ? /* @__PURE__ */ jsxRuntimeExports.jsx(MarkdownText, { text: body }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "pf-empty", children: "Chưa có gì để xem trước." }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { className: "pf-in pf-src", rows: 6, value: body, onChange: (e_0) => setBody(e_0.target.value), placeholder: "PR này làm gì…", "aria-label": "Mô tả pull request" });
    $[44] = body;
    $[45] = previewOn;
    $[46] = t23;
  } else {
    t23 = $[46];
  }
  let t24;
  if ($[47] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t24 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pf-lbl", children: "Đích" });
    $[47] = t24;
  } else {
    t24 = $[47];
  }
  let t25;
  if ($[48] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t25 = /* @__PURE__ */ jsxRuntimeExports.jsx(BranchGlyph, {});
    $[48] = t25;
  } else {
    t25 = $[48];
  }
  const t26 = branch ?? "HEAD";
  let t27;
  if ($[49] !== t26) {
    t27 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "pf-head", children: t26 });
    $[49] = t26;
    $[50] = t27;
  } else {
    t27 = $[50];
  }
  let t28;
  let t29;
  if ($[51] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t28 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "pf-arrow", children: "→" });
    t29 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "pf-remote", children: "origin" });
    $[51] = t28;
    $[52] = t29;
  } else {
    t28 = $[51];
    t29 = $[52];
  }
  let t30;
  if ($[53] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t30 = () => setBaseOpen(_temp4);
    $[53] = t30;
  } else {
    t30 = $[53];
  }
  const t31 = base ?? "nhánh mặc định";
  let t32;
  if ($[54] !== t31) {
    t32 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t31 });
    $[54] = t31;
    $[55] = t32;
  } else {
    t32 = $[55];
  }
  let t33;
  if ($[56] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t33 = /* @__PURE__ */ jsxRuntimeExports.jsx(Caret, {});
    $[56] = t33;
  } else {
    t33 = $[56];
  }
  let t34;
  if ($[57] !== baseOpen || $[58] !== t32) {
    t34 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", className: "pf-base-btn", "aria-haspopup": "menu", "aria-expanded": baseOpen, onClick: t30, children: [
      t32,
      t33
    ] });
    $[57] = baseOpen;
    $[58] = t32;
    $[59] = t34;
  } else {
    t34 = $[59];
  }
  let t35;
  if ($[60] !== base || $[61] !== baseOpen || $[62] !== branches) {
    t35 = baseOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(BranchMenu, { branches, selected: base, onPick: (name) => {
      setBase(name);
      setBaseOpen(false);
    }, className: "pf-base-menu" });
    $[60] = base;
    $[61] = baseOpen;
    $[62] = branches;
    $[63] = t35;
  } else {
    t35 = $[63];
  }
  let t36;
  if ($[64] !== t34 || $[65] !== t35) {
    t36 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "pf-base-wrap", ref: baseWrapRef, children: [
      t34,
      t35
    ] });
    $[64] = t34;
    $[65] = t35;
    $[66] = t36;
  } else {
    t36 = $[66];
  }
  let t37;
  if ($[67] !== t27 || $[68] !== t36) {
    t37 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pf-dest", children: [
      t25,
      t27,
      t28,
      t29,
      t36
    ] });
    $[67] = t27;
    $[68] = t36;
    $[69] = t37;
  } else {
    t37 = $[69];
  }
  let t38;
  if ($[70] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t38 = toggleIn(setReviewers);
    $[70] = t38;
  } else {
    t38 = $[70];
  }
  let t39;
  if ($[71] !== participants || $[72] !== reviewers) {
    t39 = /* @__PURE__ */ jsxRuntimeExports.jsx(PrPeoplePicker, { label: "Người duyệt", noun: "reviewer", participants, selected: reviewers, onToggle: t38 });
    $[71] = participants;
    $[72] = reviewers;
    $[73] = t39;
  } else {
    t39 = $[73];
  }
  let t40;
  if ($[74] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t40 = toggleIn(setAssignees);
    $[74] = t40;
  } else {
    t40 = $[74];
  }
  let t41;
  if ($[75] !== assignees || $[76] !== participants) {
    t41 = /* @__PURE__ */ jsxRuntimeExports.jsx(PrPeoplePicker, { label: "Người phụ trách", noun: "assignee", participants, selected: assignees, onToggle: t40 });
    $[75] = assignees;
    $[76] = participants;
    $[77] = t41;
  } else {
    t41 = $[77];
  }
  let t42;
  if ($[78] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t42 = (e_1) => setDraft(e_1.target.checked);
    $[78] = t42;
  } else {
    t42 = $[78];
  }
  let t43;
  if ($[79] !== draft) {
    t43 = /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "pf-draft", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: draft, onChange: t42 }),
      "Mở dạng bản nháp"
    ] });
    $[79] = draft;
    $[80] = t43;
  } else {
    t43 = $[80];
  }
  let t44;
  if ($[81] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t44 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "key", children: keyText(ESC) });
    $[81] = t44;
  } else {
    t44 = $[81];
  }
  let t45;
  if ($[82] !== onCancel) {
    t45 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "cmt-btn", onClick: onCancel, children: [
      "Hủy ",
      t44
    ] });
    $[82] = onCancel;
    $[83] = t45;
  } else {
    t45 = $[83];
  }
  const t46 = !canSubmit;
  const t47 = !canSubmit;
  const t48 = busy ? "Đang mở…" : draft ? "Tạo PR nháp" : "Mở pull request";
  let t49;
  if ($[84] !== submit || $[85] !== t46 || $[86] !== t47 || $[87] !== t48) {
    t49 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "cmt-btn primary", disabled: t46, "aria-disabled": t47, onClick: submit, children: t48 });
    $[84] = submit;
    $[85] = t46;
    $[86] = t47;
    $[87] = t48;
    $[88] = t49;
  } else {
    t49 = $[88];
  }
  let t50;
  if ($[89] !== t45 || $[90] !== t49) {
    t50 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pf-actions", children: [
      t45,
      t49
    ] });
    $[89] = t45;
    $[90] = t49;
    $[91] = t50;
  } else {
    t50 = $[91];
  }
  let t51;
  if ($[92] !== t16 || $[93] !== t18 || $[94] !== t22 || $[95] !== t23 || $[96] !== t37 || $[97] !== t39 || $[98] !== t41 || $[99] !== t43 || $[100] !== t50) {
    t51 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pr-form", role: "dialog", "aria-label": "Mở pull request", children: [
      t16,
      t18,
      t22,
      t23,
      t24,
      t37,
      t39,
      t41,
      t43,
      t50
    ] });
    $[92] = t16;
    $[93] = t18;
    $[94] = t22;
    $[95] = t23;
    $[96] = t37;
    $[97] = t39;
    $[98] = t41;
    $[99] = t43;
    $[100] = t50;
    $[101] = t51;
  } else {
    t51 = $[101];
  }
  return t51;
}
function _temp4(v_0) {
  return !v_0;
}
function _temp3(v) {
  return !v;
}
function _temp2(set) {
  return (login) => set((cur) => cur.includes(login) ? cur.filter((x) => x !== login) : [...cur, login]);
}
function _temp$1(b) {
  return b.isDefault;
}
const CloseX = () => {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { fill: "none", stroke: "currentColor", strokeWidth: 1.6, viewBox: "0 0 16 16", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M4 4l8 8M12 4l-8 8" }) });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
};
const Clock = () => {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { fill: "none", stroke: "currentColor", strokeWidth: 1.5, viewBox: "0 0 16 16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 5v3l2 1.5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M13.7 8A5.7 5.7 0 1 1 8 2.3c2.3 0 4.2 1.3 5.1 3.2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M13.5 2.5v3h-3" })
    ] });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
};
function CommitDock(t0) {
  const $ = compilerRuntimeExports.c(77);
  const {
    fileCount,
    includedCount,
    leftOut: t1,
    hasRemote,
    gh,
    branch,
    branches,
    participants,
    unpushedCount,
    turnRunning,
    open,
    setOpen,
    message,
    setMessage,
    onDraft,
    onCommit,
    onCreatePr,
    onLoadBranches,
    onLoadParticipants,
    onGeneratePr,
    draftBusy,
    commitBusy,
    prBusy,
    prDraftBusy,
    flash,
    error,
    lastCommit,
    newSinceOpen,
    onRefresh,
    buildNote,
    unpushed,
    pushOpen,
    setPushOpen,
    push
  } = t0;
  const leftOut = t1 === void 0 ? 0 : t1;
  const [prOpen, setPrOpen] = reactExports.useState(false);
  let t2;
  if ($[0] !== prOpen) {
    t2 = (e) => {
      if (!prOpen || e.key !== "Escape" || e.defaultPrevented || isComposing(e)) {
        return;
      }
      e.preventDefault();
      setPrOpen(false);
    };
    $[0] = prOpen;
    $[1] = t2;
  } else {
    t2 = $[1];
  }
  const onDockKey = t2;
  let t3;
  if ($[2] !== setOpen) {
    t3 = (next) => {
      if (!next) {
        setPrOpen(false);
      }
      setOpen(next);
    };
    $[2] = setOpen;
    $[3] = t3;
  } else {
    t3 = $[3];
  }
  const toggleDock = t3;
  const t4 = lastCommit != null;
  let t5;
  if ($[4] !== fileCount || $[5] !== flash || $[6] !== includedCount || $[7] !== leftOut || $[8] !== t4) {
    t5 = headLine({
      flash,
      shipping: t4,
      included: includedCount,
      files: fileCount,
      leftOut
    });
    $[4] = fileCount;
    $[5] = flash;
    $[6] = includedCount;
    $[7] = leftOut;
    $[8] = t4;
    $[9] = t5;
  } else {
    t5 = $[9];
  }
  const head = t5;
  const t6 = `rw-commit${open ? " open" : ""}${prOpen ? " pr-open" : ""}`;
  let t7;
  if ($[10] !== open || $[11] !== toggleDock) {
    t7 = () => toggleDock(!open);
    $[10] = open;
    $[11] = toggleDock;
    $[12] = t7;
  } else {
    t7 = $[12];
  }
  let t8;
  if ($[13] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx("b", { className: "ct-commit", children: "Commit" });
    $[13] = t8;
  } else {
    t8 = $[13];
  }
  const t9 = `ct-sum${flash ? " ok" : ""}`;
  let t10;
  if ($[14] !== head) {
    t10 = head != null && /* @__PURE__ */ jsxRuntimeExports.jsx(Facts, { text: head });
    $[14] = head;
    $[15] = t10;
  } else {
    t10 = $[15];
  }
  let t11;
  if ($[16] !== t10 || $[17] !== t9) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: t9, children: t10 });
    $[16] = t10;
    $[17] = t9;
    $[18] = t11;
  } else {
    t11 = $[18];
  }
  let t12;
  let t13;
  if ($[19] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsx("b", { className: "ct-pr", children: "Mở pull request" });
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "chev" });
    $[19] = t12;
    $[20] = t13;
  } else {
    t12 = $[19];
    t13 = $[20];
  }
  let t14;
  if ($[21] !== open || $[22] !== t11 || $[23] !== t7) {
    t14 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "commit-toggle", "aria-expanded": open, "aria-controls": "commit-body", onClick: t7, children: [
      t8,
      t11,
      t12,
      t13
    ] });
    $[21] = open;
    $[22] = t11;
    $[23] = t7;
    $[24] = t14;
  } else {
    t14 = $[24];
  }
  let t15;
  if ($[25] !== open || $[26] !== toggleDock) {
    t15 = open && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "commit-close", "aria-label": "Đóng hộp commit", "data-tip": "Đóng", onClick: () => toggleDock(false), children: /* @__PURE__ */ jsxRuntimeExports.jsx(CloseX, {}) });
    $[25] = open;
    $[26] = toggleDock;
    $[27] = t15;
  } else {
    t15 = $[27];
  }
  let t16;
  if ($[28] !== prOpen || $[29] !== turnRunning) {
    t16 = !prOpen && turnRunning && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "cmt-hold", role: "status", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "dot" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Lượt đang chạy — các thao tác Git đang chờ" })
    ] });
    $[28] = prOpen;
    $[29] = turnRunning;
    $[30] = t16;
  } else {
    t16 = $[30];
  }
  let t17;
  if ($[31] !== newSinceOpen || $[32] !== onRefresh || $[33] !== prOpen) {
    t17 = !prOpen && (newSinceOpen ?? 0) > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "commit-nudge", role: "status", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("b", { children: [
          newSinceOpen,
          " thay đổi mới",
          newSinceOpen === 1 ? "" : "s"
        ] }),
        " ",
        "kể từ khi bạn mở Commit — bản nháp và lựa chọn có thể đã cũ."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onRefresh, children: "Làm mới" })
    ] });
    $[31] = newSinceOpen;
    $[32] = onRefresh;
    $[33] = prOpen;
    $[34] = t17;
  } else {
    t17 = $[34];
  }
  let t18;
  if ($[35] !== error) {
    t18 = error && /* @__PURE__ */ jsxRuntimeExports.jsx(CommitError, { error });
    $[35] = error;
    $[36] = t18;
  } else {
    t18 = $[36];
  }
  let t19;
  if ($[37] !== branch || $[38] !== branches || $[39] !== buildNote || $[40] !== commitBusy || $[41] !== draftBusy || $[42] !== gh || $[43] !== hasRemote || $[44] !== includedCount || $[45] !== lastCommit || $[46] !== message || $[47] !== onCommit || $[48] !== onCreatePr || $[49] !== onDraft || $[50] !== onGeneratePr || $[51] !== onLoadBranches || $[52] !== onLoadParticipants || $[53] !== open || $[54] !== participants || $[55] !== prBusy || $[56] !== prDraftBusy || $[57] !== prOpen || $[58] !== push || $[59] !== pushOpen || $[60] !== setMessage || $[61] !== setPushOpen || $[62] !== turnRunning || $[63] !== unpushed || $[64] !== unpushedCount) {
    t19 = prOpen ? /* @__PURE__ */ jsxRuntimeExports.jsx(PrForm, { branch, branches, participants, busy: prBusy, draftBusy: prDraftBusy, onSubmit: onCreatePr, onCancel: () => setPrOpen(false), onGenerate: onGeneratePr, onLoadBranches, onLoadParticipants }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CommitBox, { active: open, lastCommit, includedCount, hasRemote, gh, branch, unpushed, unpushedCount, turnRunning, message, setMessage, onDraft, onCommit, onOpenPr: () => setPrOpen(true), draftBusy, commitBusy, prBusy, buildNote: buildNote ?? null, pushOpen, setPushOpen, push });
    $[37] = branch;
    $[38] = branches;
    $[39] = buildNote;
    $[40] = commitBusy;
    $[41] = draftBusy;
    $[42] = gh;
    $[43] = hasRemote;
    $[44] = includedCount;
    $[45] = lastCommit;
    $[46] = message;
    $[47] = onCommit;
    $[48] = onCreatePr;
    $[49] = onDraft;
    $[50] = onGeneratePr;
    $[51] = onLoadBranches;
    $[52] = onLoadParticipants;
    $[53] = open;
    $[54] = participants;
    $[55] = prBusy;
    $[56] = prDraftBusy;
    $[57] = prOpen;
    $[58] = push;
    $[59] = pushOpen;
    $[60] = setMessage;
    $[61] = setPushOpen;
    $[62] = turnRunning;
    $[63] = unpushed;
    $[64] = unpushedCount;
    $[65] = t19;
  } else {
    t19 = $[65];
  }
  let t20;
  if ($[66] !== t16 || $[67] !== t17 || $[68] !== t18 || $[69] !== t19) {
    t20 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "commit-body", id: "commit-body", role: "region", "aria-label": "Commit", children: [
      t16,
      t17,
      t18,
      t19
    ] });
    $[66] = t16;
    $[67] = t17;
    $[68] = t18;
    $[69] = t19;
    $[70] = t20;
  } else {
    t20 = $[70];
  }
  let t21;
  if ($[71] !== onDockKey || $[72] !== t14 || $[73] !== t15 || $[74] !== t20 || $[75] !== t6) {
    t21 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t6, onKeyDown: onDockKey, children: [
      t14,
      t15,
      t20
    ] });
    $[71] = onDockKey;
    $[72] = t14;
    $[73] = t15;
    $[74] = t20;
    $[75] = t6;
    $[76] = t21;
  } else {
    t21 = $[76];
  }
  return t21;
}
function headLine(o) {
  if (o.flash) return o.flash;
  if (o.shipping) return null;
  if (o.files === 0) return "Không có gì để commit";
  const held = o.leftOut > 0 ? ` · ${o.leftOut} thay đổi${o.leftOut === 1 ? "" : "s"} bị bỏ qua` : "";
  return `${o.included} trên ${o.files} tệp${o.files === 1 ? "" : "s"}${held}`;
}
function CommitError(t0) {
  const $ = compilerRuntimeExports.c(12);
  const {
    error
  } = t0;
  let t1;
  if ($[0] !== error) {
    t1 = error.split("\n", 1);
    $[0] = error;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const headline = t1[0];
  const multiline = error.length > headline.length;
  let t2;
  if ($[2] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "x", children: "✕" });
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  let t3;
  if ($[3] !== headline) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "cmt-err-txt", children: headline });
    $[3] = headline;
    $[4] = t3;
  } else {
    t3 = $[4];
  }
  let t4;
  if ($[5] !== error || $[6] !== multiline) {
    t4 = multiline && /* @__PURE__ */ jsxRuntimeExports.jsx(VcsOutput, { text: error });
    $[5] = error;
    $[6] = multiline;
    $[7] = t4;
  } else {
    t4 = $[7];
  }
  let t5;
  if ($[8] !== error || $[9] !== t3 || $[10] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "cmt-err", role: "alert", "data-tip": error, children: [
      t2,
      t3,
      t4
    ] });
    $[8] = error;
    $[9] = t3;
    $[10] = t4;
    $[11] = t5;
  } else {
    t5 = $[11];
  }
  return t5;
}
function CommitFoot(t0) {
  const $ = compilerRuntimeExports.c(37);
  const {
    cv,
    vcs
  } = t0;
  const t1 = cv.workingFiles.length;
  const t2 = cv.selectedPaths.length;
  let t3;
  if ($[0] !== cv.included || $[1] !== cv.leftOutChanges) {
    t3 = leftOutCount(cv.leftOutChanges, cv.included);
    $[0] = cv.included;
    $[1] = cv.leftOutChanges;
    $[2] = t3;
  } else {
    t3 = $[2];
  }
  let t4;
  if ($[3] !== cv.branches || $[4] !== cv.buildNote || $[5] !== cv.commitBusy || $[6] !== cv.commitError || $[7] !== cv.commitFlash || $[8] !== cv.doCreatePr || $[9] !== cv.dockOpen || $[10] !== cv.draftBusy || $[11] !== cv.generatePr || $[12] !== cv.lastCommit || $[13] !== cv.loadBranches || $[14] !== cv.loadParticipants || $[15] !== cv.message || $[16] !== cv.newSinceCommitOpen || $[17] !== cv.onCommit || $[18] !== cv.onDraft || $[19] !== cv.openDock || $[20] !== cv.participants || $[21] !== cv.prBusy || $[22] !== cv.prDraftBusy || $[23] !== cv.push || $[24] !== cv.pushOpen || $[25] !== cv.refreshCommitDock || $[26] !== cv.selectedPaths.length || $[27] !== cv.setMessage || $[28] !== cv.setPushOpen || $[29] !== cv.turnRunning || $[30] !== cv.workingFiles.length || $[31] !== t3 || $[32] !== vcs.branch || $[33] !== vcs.gh || $[34] !== vcs.remote || $[35] !== vcs.unpushed) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx(CommitDock, { fileCount: t1, includedCount: t2, leftOut: t3, hasRemote: vcs.remote, gh: vcs.gh, branch: vcs.branch, branches: cv.branches, participants: cv.participants, unpushed: vcs.unpushed, unpushedCount: vcs.unpushed.length, turnRunning: cv.turnRunning, open: cv.dockOpen, setOpen: cv.openDock, message: cv.message, setMessage: cv.setMessage, onDraft: cv.onDraft, onCommit: cv.onCommit, onCreatePr: cv.doCreatePr, onLoadBranches: cv.loadBranches, onLoadParticipants: cv.loadParticipants, onGeneratePr: cv.generatePr, draftBusy: cv.draftBusy, commitBusy: cv.commitBusy, prBusy: cv.prBusy, prDraftBusy: cv.prDraftBusy, flash: cv.commitFlash, error: cv.commitError, lastCommit: cv.lastCommit, newSinceOpen: cv.newSinceCommitOpen, onRefresh: cv.refreshCommitDock, buildNote: cv.buildNote, pushOpen: cv.pushOpen, setPushOpen: cv.setPushOpen, push: cv.push });
    $[3] = cv.branches;
    $[4] = cv.buildNote;
    $[5] = cv.commitBusy;
    $[6] = cv.commitError;
    $[7] = cv.commitFlash;
    $[8] = cv.doCreatePr;
    $[9] = cv.dockOpen;
    $[10] = cv.draftBusy;
    $[11] = cv.generatePr;
    $[12] = cv.lastCommit;
    $[13] = cv.loadBranches;
    $[14] = cv.loadParticipants;
    $[15] = cv.message;
    $[16] = cv.newSinceCommitOpen;
    $[17] = cv.onCommit;
    $[18] = cv.onDraft;
    $[19] = cv.openDock;
    $[20] = cv.participants;
    $[21] = cv.prBusy;
    $[22] = cv.prDraftBusy;
    $[23] = cv.push;
    $[24] = cv.pushOpen;
    $[25] = cv.refreshCommitDock;
    $[26] = cv.selectedPaths.length;
    $[27] = cv.setMessage;
    $[28] = cv.setPushOpen;
    $[29] = cv.turnRunning;
    $[30] = cv.workingFiles.length;
    $[31] = t3;
    $[32] = vcs.branch;
    $[33] = vcs.gh;
    $[34] = vcs.remote;
    $[35] = vcs.unpushed;
    $[36] = t4;
  } else {
    t4 = $[36];
  }
  return t4;
}
function tmApi() {
  const api = window.api;
  return typeof api.onTimeline === "function" ? api : null;
}
function lines(tuples) {
  return tuples.map(([type, oldNo, newNo, text]) => ({
    type,
    ...oldNo ? {
      oldNo
    } : {},
    ...newNo ? {
      newNo
    } : {},
    text
  }));
}
function fileMeta(path) {
  const i = path.lastIndexOf("/");
  return {
    path,
    fileName: i < 0 ? path : path.slice(i + 1),
    dir: i < 0 ? "" : path.slice(0, i + 1)
  };
}
const SESSIONS = {
  csv: {
    sessionId: "fx-sess-csv",
    sessionName: "Thêm xuất CSV"
  },
  pricing: {
    sessionId: "fx-sess-pricing",
    sessionName: "Tái cấu trúc phần bảng giá"
  }
};
const RAW = [{
  h: 13,
  m: 2,
  sess: "csv",
  add: 11,
  del: 0,
  files: [{
    p: "app/src/lib/csv.ts",
    k: "A"
  }],
  gloss: "Khi thêm tính năng xuất CSV, đã tạo bộ tuần tự hóa làm nền tảng — hàm hỗ trợ toCSV ghép hàng tiêu đề và các hàng dữ liệu thành một chuỗi.",
  diff: [["add", 0, 1, "export function toCSV(rows: Row[]): string {"], ["add", 0, 2, "  const head = Object.keys(rows[0] ?? {}).join(',');"], ["add", 0, 3, "  const body = rows.map(r => Object.values(r).join(',')).join('\\n');"], ["add", 0, 4, "  return `${head}\\n${body}`;"], ["add", 0, 5, "}"]]
}, {
  h: 13,
  m: 6,
  sess: "csv",
  add: 9,
  del: 1,
  files: [{
    p: "app/src/pages/Reports.tsx",
    k: "M"
  }],
  gloss: "Đã gắn nút \"Download CSV\" vào thanh công cụ Reports, gọi trình xử lý xuất mới.",
  diff: [["ctx", 42, 42, "  const rows = useReportRows(range);"], ["del", 47, 0, "    <Toolbar>"], ["add", 0, 47, '    <Toolbar><Button variant="secondary" onClick={handleExport}>Download CSV</Button>'], ["ctx", 48, 48, "      <RangePicker value={range} />"]]
}, {
  h: 13,
  m: 11,
  sess: "pricing",
  add: 6,
  del: 2,
  files: [{
    p: "app/src/main/agent/turn/runner.ts",
    k: "M"
  }],
  gloss: "Trình chạy lượt giờ truyền thêm đầu vào điều hướng qua q.send thay vì chỉ gửi mỗi prompt.",
  diff: [["ctx", 40, 40, "  async runTurn(input: TurnInput): Promise<void> {"], ["del", 42, 0, "    q.send(input.prompt)"], ["add", 0, 42, "    q.send(input.prompt, { steering: input.steer })"], ["ctx", 43, 43, "    for await (const msg of q.stream) this.route(msg)"]]
}, {
  h: 13,
  m: 17,
  sess: "csv",
  add: 4,
  del: 4,
  files: [{
    p: "app/src/renderer/src/components/ChangesPanel.tsx",
    k: "M"
  }],
  gloss: "Đã đảo thứ tự tên tệp và thư mục trong các hàng của bảng thay đổi — tên tệp giờ đứng trước.",
  diff: [["del", 93, 0, '                    {f.dir && <span className="fdir">{f.dir}</span>}'], ["del", 94, 0, '                    <span className="fbase">{f.fileName}</span>'], ["add", 0, 93, '                    <span className="fbase">{f.fileName}</span>'], ["add", 0, 94, '                    {f.dir && <span className="fdir">{f.dir}</span>}']]
}, {
  h: 13,
  m: 22,
  sess: "pricing",
  add: 14,
  del: 2,
  files: [{
    p: "app/src/renderer/src/index.css",
    k: "M"
  }],
  gloss: "Đã thiết kế lại ô tên trong tiêu đề tệp thành bố cục cột hai dòng để đường dẫn dài tự xuống dòng thay vì bị cắt.",
  diff: [["ctx", 5338, 5338, ".file-h .fname {"], ["del", 5342, 0, "  white-space: nowrap; overflow: hidden;"], ["add", 0, 5342, "  display: flex; flex-direction: column; gap: 1px;"], ["add", 0, 5343, "  overflow: hidden;"], ["ctx", 5348, 5349, "}"]]
}, {
  h: 13,
  m: 28,
  sess: "pricing",
  add: 21,
  del: 0,
  files: [{
    p: "app/src/renderer/src/components/thread/turn/TurnStat.tsx",
    k: "A"
  }],
  gloss: "Khi tái cấu trúc thống kê bảng giá, đã thêm component TurnStat — đọc bản ghi công việc của một lượt từ store và hiển thị thời lượng + số token.",
  diff: [["add", 0, 1, "import { useStore } from '../../state'"], ["add", 0, 2, "import { fmtDuration, fmtTokens } from './workFormat'"], ["add", 0, 4, "export function TurnStat({ anchorId }: { anchorId: string }) {"], ["add", 0, 5, "  const work = useStore((s) => s.turnWork[anchorId])"], ["add", 0, 6, "  if (!work) return null"]]
}, {
  h: 13,
  m: 34,
  sess: "csv",
  add: 3,
  del: 1,
  files: [{
    p: "documents/product/backlog.md",
    k: "M"
  }],
  gloss: "Dọn dẹp backlog — đánh dấu tính năng xuất CSV đã hoàn tất, đưa lượt tinh chỉnh diff hiển thị vào hàng đợi.",
  diff: [["ctx", 12, 12, "## Next"], ["del", 14, 0, "- CSV export (in design)"], ["add", 0, 14, "- CSV export (landed 13:06 — verify with PM)"], ["add", 0, 15, "- Rendered-diff polish pass"]]
}, {
  h: 13,
  m: 41,
  sess: "pricing",
  add: 0,
  del: 18,
  files: [{
    p: "app/src/renderer/src/components/thread/LegacyStat.tsx",
    k: "D"
  }],
  gloss: "Đã xóa LegacyStat — hoàn toàn được thay thế bởi component TurnStat mới; không còn nơi nào import.",
  diff: [["del", 1, 0, "import { legacyFmt } from './legacy'"], ["del", 3, 0, "export function LegacyStat() {"], ["del", 4, 0, "  // superseded by TurnStat — removed"], ["del", 5, 0, "}"]]
}, {
  h: 13,
  m: 47,
  sess: "csv",
  add: 7,
  del: 0,
  files: [{
    p: "app/src/pages/Reports.tsx",
    k: "M"
  }, {
    p: "documents/design/screens/changes.md",
    k: "M"
  }],
  gloss: "Đã nối biến thể xuất toàn bộ qua trang Reports và đặc tả thay đổi trong một bước — phần tiếp nối \"tải tất cả\" cho tính năng xuất theo khoảng.",
  diff: [["ctx", 60, 60, "  const handleExport = () => downloadCSV(toCSV(rows), name);"], ["add", 0, 61, "  const handleExportAll = () => downloadCSV(toCSV(allRows), `${name}-full`);"], ["ctx", 62, 62, "  return ("]]
}, {
  h: 13,
  m: 55,
  sess: "pricing",
  add: 7,
  del: 3,
  files: [{
    p: "app/src/main/agent/turn/runner.ts",
    k: "M"
  }],
  gloss: "Đã tách route() — thông điệp assistant và result giờ đi vào các phương thức emit riêng thay vì chung một luồng văn bản.",
  diff: [["ctx", 78, 78, "  private route(msg: SDKMessage): void {"], ["del", 79, 0, "    if (msg.type === 'assistant') this.emitText(msg)"], ["add", 0, 79, "    if (msg.type === 'assistant') this.emitAssistant(msg)"], ["add", 0, 80, "    if (msg.type === 'result') this.emitResult(msg)"], ["ctx", 81, 82, "  }"]]
}];
function build(raw, idx) {
  const pointId = `fx-${idx + 1}`;
  const sess = SESSIONS[raw.sess];
  const files = raw.files.map((f, i) => ({
    ...fileMeta(f.p),
    changeType: f.k,
    additions: i === 0 ? raw.add : 0,
    deletions: i === 0 ? raw.del : 0
  }));
  const diffFiles = files.map((f, i) => ({
    ...f,
    hunks: i === 0 ? lines(raw.diff) : []
  }));
  return {
    point: {
      pointId,
      ...sess,
      at: new Date(2026, 6, 5, raw.h, raw.m).getTime(),
      files,
      additions: raw.add,
      deletions: raw.del,
      promptPreview: raw.gloss.slice(0, 60),
      gloss: {
        state: "none"
      }
    },
    diff: {
      pointId,
      files: diffFiles
    },
    gloss: raw.gloss
  };
}
const BUILT = RAW.map(build);
const FIXTURE_POINTS = BUILT.map((b) => b.point);
const FIXTURE_DIFFS = Object.fromEntries(BUILT.map((b) => [b.point.pointId, b.diff]));
const FIXTURE_GLOSSES = Object.fromEntries(BUILT.map((b) => [b.point.pointId, b.gloss]));
const SIM = [{
  h: 14,
  m: 2,
  sess: "pricing",
  add: 5,
  del: 1,
  files: [{
    p: "app/src/main/agent/turn/runner.ts",
    k: "M"
  }],
  gloss: "emitResult giờ gắn dấu thời gian từ clock và ghi nhận mức sử dụng vào metrics.",
  diff: [["ctx", 90, 90, "  private emitResult(msg: SDKResult): void {"], ["del", 91, 0, "    this.events.push(toResult(msg))"], ["add", 0, 91, "    this.events.push(toResult(msg, this.clock.now()))"], ["add", 0, 92, "    this.metrics.record(msg.usage)"]]
}, {
  h: 14,
  m: 5,
  sess: "csv",
  add: 8,
  del: 0,
  files: [{
    p: "app/src/renderer/src/components/ChangesPanel.tsx",
    k: "M"
  }],
  gloss: "Đã thêm ExportChip vào chân bảng thay đổi, tái sử dụng trình xử lý xuất của thanh công cụ.",
  diff: [["ctx", 120, 120, '      <footer className="panel-foot">'], ["add", 0, 121, "        <ExportChip onClick={handleExport} />"], ["ctx", 122, 122, "      </footer>"]]
}, {
  h: 14,
  m: 8,
  sess: "pricing",
  add: 12,
  del: 4,
  files: [{
    p: "app/src/renderer/src/index.css",
    k: "M"
  }, {
    p: "app/src/pages/Reports.tsx",
    k: "M"
  }],
  gloss: "Đã nới rộng và căn giữa khoảng cách chân bảng; điều chỉnh Reports để khớp với bố cục chân trang mới.",
  diff: [["ctx", 610, 610, ".panel-foot {"], ["del", 612, 0, "  gap: 4px;"], ["add", 0, 612, "  gap: 7px; align-items: center;"], ["ctx", 613, 614, "}"]]
}];
function fixtureTmApi() {
  let handler = null;
  let timer;
  let simN = 0;
  const points = [...FIXTURE_POINTS];
  const diffs = {
    ...FIXTURE_DIFFS
  };
  const glosses = {
    ...FIXTURE_GLOSSES
  };
  return {
    onTimeline(h) {
      handler = h;
      return () => {
        if (handler === h) handler = null;
      };
    },
    async enterTimeMachine(sessionId) {
      setTimeout(() => {
        handler?.({
          kind: "snapshot",
          sessionId,
          projectName: "fixture",
          points: [...points]
        });
      }, 0);
      timer = setInterval(() => {
        const built = build(SIM[simN % SIM.length], 100 + simN);
        built.point.at = Date.now();
        simN++;
        points.push(built.point);
        diffs[built.point.pointId] = built.diff;
        glosses[built.point.pointId] = built.gloss;
        handler?.({
          kind: "append",
          sessionId,
          point: built.point
        });
      }, 2500);
    },
    async leaveTimeMachine() {
      clearInterval(timer);
    },
    async readTimelinePointDiff(_sessionId, pointId) {
      return diffs[pointId] ?? {
        pointId,
        files: []
      };
    },
    async requestPointGloss(sessionId, pointId) {
      setTimeout(() => {
        const text = glosses[pointId];
        const gloss = text ? {
          state: "ready",
          text
        } : {
          state: "failed"
        };
        handler?.({
          kind: "gloss",
          sessionId,
          pointId,
          gloss
        });
      }, 1100);
      return {
        accepted: true
      };
    }
  };
}
function useTransport(count) {
  const countRef = reactExports.useRef(count);
  countRef.current = count;
  const [state, dispatch] = reactExports.useReducer((s, a) => transportReducer(s, a, countRef.current), count, initialTransport);
  const prevCount = reactExports.useRef(count);
  reactExports.useEffect(() => {
    if (count === prevCount.current) return;
    prevCount.current = count;
    dispatch({
      type: "countChanged"
    });
  }, [count]);
  reactExports.useEffect(() => {
    if (!state.playing) return;
    const id = setInterval(() => dispatch({
      type: "tick"
    }), BASE_TICK_MS / state.speed);
    return () => clearInterval(id);
  }, [state.playing, state.speed]);
  return {
    state,
    dispatch
  };
}
const log = trace("tm");
function TimeMachine(t0) {
  const $ = compilerRuntimeExports.c(77);
  const {
    sessionId,
    prefs,
    onExit
  } = t0;
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = tmApi() ?? (window.location.protocol === "http:" ? fixtureTmApi() : null);
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  const api = t1;
  let t2;
  if ($[1] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = [];
    $[1] = t2;
  } else {
    t2 = $[1];
  }
  const [points, setPoints] = reactExports.useState(t2);
  let t3;
  if ($[2] !== sessionId) {
    t3 = {
      kind: "session",
      sessionId,
      name: "This session"
    };
    $[2] = sessionId;
    $[3] = t3;
  } else {
    t3 = $[3];
  }
  const [scope, setScope] = reactExports.useState(t3);
  let t4;
  if ($[4] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t4 = {};
    $[4] = t4;
  } else {
    t4 = $[4];
  }
  const [diffCache, setDiffCache] = reactExports.useState(t4);
  let t5;
  if ($[5] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t5 = /* @__PURE__ */ new Set();
    $[5] = t5;
  } else {
    t5 = $[5];
  }
  const requested = reactExports.useRef(t5);
  let t6;
  let t7;
  if ($[6] !== sessionId) {
    t6 = () => {
      if (!api) {
        return;
      }
      const off = api.onTimeline((push) => {
        if (push.sessionId !== sessionId) {
          return;
        }
        if (push.kind === "snapshot") {
          setPoints(push.points);
        } else {
          if (push.kind === "append") {
            setPoints((prev) => [...prev, push.point]);
          } else {
            if (push.gloss.state === "failed") {
              requested.current.delete(push.pointId);
            }
            setPoints((prev_0) => prev_0.map((p) => p.pointId === push.pointId ? {
              ...p,
              gloss: push.gloss
            } : p));
          }
        }
      });
      log("enter", {
        sessionId
      });
      api.enterTimeMachine(sessionId);
      return () => {
        off();
        log("leave", {
          sessionId
        });
        api.leaveTimeMachine(sessionId);
      };
    };
    t7 = [api, sessionId];
    $[6] = sessionId;
    $[7] = t6;
    $[8] = t7;
  } else {
    t6 = $[7];
    t7 = $[8];
  }
  reactExports.useEffect(t6, t7);
  let t8;
  if ($[9] !== points || $[10] !== scope) {
    t8 = filterPoints(points, scope);
    $[9] = points;
    $[10] = scope;
    $[11] = t8;
  } else {
    t8 = $[11];
  }
  const filtered = t8;
  const {
    state,
    dispatch
  } = useTransport(filtered.length);
  const selected = filtered[state.sel];
  let t9;
  if ($[12] !== diffCache || $[13] !== selected?.pointId || $[14] !== sessionId) {
    t9 = () => {
      const id = selected?.pointId;
      if (!api || !id || diffCache[id]) {
        return;
      }
      let cancelled = false;
      log("point.fetch", {
        pointId: id
      });
      api.readTimelinePointDiff(sessionId, id).then((d) => {
        if (!cancelled) {
          setDiffCache((prev_1) => ({
            ...prev_1,
            [id]: d
          }));
        }
      }).catch(() => {
        if (!cancelled) {
          setDiffCache((prev_2) => ({
            ...prev_2,
            [id]: {
              pointId: id,
              files: []
            }
          }));
        }
      });
      return () => {
        cancelled = true;
      };
    };
    $[12] = diffCache;
    $[13] = selected?.pointId;
    $[14] = sessionId;
    $[15] = t9;
  } else {
    t9 = $[15];
  }
  const t10 = selected?.pointId;
  let t11;
  if ($[16] !== diffCache || $[17] !== sessionId || $[18] !== t10) {
    t11 = [api, sessionId, t10, diffCache];
    $[16] = diffCache;
    $[17] = sessionId;
    $[18] = t10;
    $[19] = t11;
  } else {
    t11 = $[19];
  }
  reactExports.useEffect(t9, t11);
  let t12;
  if ($[20] !== sessionId) {
    t12 = (pointId) => {
      if (!api || requested.current.has(pointId)) {
        return;
      }
      requested.current.add(pointId);
      log("gloss.fetch", {
        pointId
      });
      api.requestPointGloss(sessionId, pointId);
    };
    $[20] = sessionId;
    $[21] = t12;
  } else {
    t12 = $[21];
  }
  const summarize = t12;
  let t13;
  if ($[22] !== state.sel) {
    t13 = [state.sel];
    $[22] = state.sel;
    $[23] = t13;
  } else {
    t13 = $[23];
  }
  reactExports.useEffect(_temp, t13);
  const diff = selected ? diffCache[selected.pointId] : void 0;
  const [pick, setPick] = reactExports.useState(null);
  let t14;
  if ($[24] !== selected) {
    t14 = (path) => {
      if (selected) {
        setPick({
          pointId: selected.pointId,
          path
        });
      }
    };
    $[24] = selected;
    $[25] = t14;
  } else {
    t14 = $[25];
  }
  const show = t14;
  let t15;
  if ($[26] !== pick || $[27] !== selected) {
    t15 = selected ? shownFile(selected, pick) : null;
    $[26] = pick;
    $[27] = selected;
    $[28] = t15;
  } else {
    t15 = $[28];
  }
  let t16;
  if ($[29] !== dispatch) {
    t16 = (delta) => {
      log("step", {
        dir: delta > 0 ? "next" : "prev"
      });
      dispatch({
        type: "step",
        delta
      });
    };
    $[29] = dispatch;
    $[30] = t16;
  } else {
    t16 = $[30];
  }
  let t17;
  if ($[31] !== dispatch || $[32] !== state.playing) {
    t17 = () => {
      log("playPause", {
        wasPlaying: state.playing
      });
      dispatch({
        type: "playPause"
      });
    };
    $[31] = dispatch;
    $[32] = state.playing;
    $[33] = t17;
  } else {
    t17 = $[33];
  }
  let t18;
  let t19;
  if ($[34] !== dispatch) {
    t18 = (speed) => {
      log("speed", {
        speed
      });
      dispatch({
        type: "setSpeed",
        speed
      });
    };
    t19 = () => {
      log("goLive");
      dispatch({
        type: "goLive"
      });
    };
    $[34] = dispatch;
    $[35] = t18;
    $[36] = t19;
  } else {
    t18 = $[35];
    t19 = $[36];
  }
  let t20;
  if ($[37] !== state.live || $[38] !== state.playing || $[39] !== state.speed || $[40] !== t16 || $[41] !== t17 || $[42] !== t18 || $[43] !== t19) {
    t20 = {
      playing: state.playing,
      speed: state.speed,
      live: state.live,
      onStep: t16,
      onPlayPause: t17,
      onSpeed: t18,
      onLive: t19
    };
    $[37] = state.live;
    $[38] = state.playing;
    $[39] = state.speed;
    $[40] = t16;
    $[41] = t17;
    $[42] = t18;
    $[43] = t19;
    $[44] = t20;
  } else {
    t20 = $[44];
  }
  let t21;
  if ($[45] !== dispatch || $[46] !== filtered.length) {
    t21 = (i) => {
      log("scrub", {
        index: i,
        total: filtered.length
      });
      dispatch({
        type: "select",
        index: i,
        user: true
      });
    };
    $[45] = dispatch;
    $[46] = filtered.length;
    $[47] = t21;
  } else {
    t21 = $[47];
  }
  let t22;
  if ($[48] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t22 = (s) => {
      log("scope.filter", {
        kind: s.kind
      });
      setScope(s);
    };
    $[48] = t22;
  } else {
    t22 = $[48];
  }
  let t23;
  if ($[49] !== points.length) {
    t23 = points.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(HistoryBlank, {}) : void 0;
    $[49] = points.length;
    $[50] = t23;
  } else {
    t23 = $[50];
  }
  let t24;
  if ($[51] !== filtered || $[52] !== onExit || $[53] !== points || $[54] !== scope || $[55] !== show || $[56] !== state.sel || $[57] !== summarize || $[58] !== t15 || $[59] !== t20 || $[60] !== t21 || $[61] !== t23) {
    t24 = /* @__PURE__ */ jsxRuntimeExports.jsx(HistoryPane, { allPoints: points, points: filtered, selIdx: state.sel, scope, shownPath: t15, onFile: show, onSummarize: summarize, transport: t20, onSelect: t21, onScope: t22, onExit, blank: t23 });
    $[51] = filtered;
    $[52] = onExit;
    $[53] = points;
    $[54] = scope;
    $[55] = show;
    $[56] = state.sel;
    $[57] = summarize;
    $[58] = t15;
    $[59] = t20;
    $[60] = t21;
    $[61] = t23;
    $[62] = t24;
  } else {
    t24 = $[62];
  }
  let t25;
  if ($[63] !== diff || $[64] !== filtered || $[65] !== pick || $[66] !== prefs || $[67] !== scope || $[68] !== selected || $[69] !== show || $[70] !== state.sel) {
    t25 = selected && /* @__PURE__ */ jsxRuntimeExports.jsx(TmPointDiff, { point: selected, prev: filtered[state.sel - 1], turn: scope.kind === "session" ? state.sel + 1 : null, diff, shownPath: selected ? shownFile(selected, pick) : null, onShow: show, prefs });
    $[63] = diff;
    $[64] = filtered;
    $[65] = pick;
    $[66] = prefs;
    $[67] = scope;
    $[68] = selected;
    $[69] = show;
    $[70] = state.sel;
    $[71] = t25;
  } else {
    t25 = $[71];
  }
  let t26;
  if ($[72] !== t25) {
    t26 = /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "review-diff tm-reader", children: t25 });
    $[72] = t25;
    $[73] = t26;
  } else {
    t26 = $[73];
  }
  let t27;
  if ($[74] !== t24 || $[75] !== t26) {
    t27 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rev-body", children: [
      t24,
      t26
    ] });
    $[74] = t24;
    $[75] = t26;
    $[76] = t27;
  } else {
    t27 = $[76];
  }
  return t27;
}
function _temp() {
  const row = document.activeElement;
  if (!row?.matches(".tm-spine .tp-row")) {
    return;
  }
  row.parentElement?.querySelector(".tp-row.on")?.focus({
    preventScroll: true
  });
}
function titles(c) {
  return {
    base: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Gốc" }),
      c.parent && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ref", children: c.parent.slice(0, 7) })
    ] }),
    current: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Commit" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ref", children: c.hash.slice(0, 7) })
    ] })
  };
}
function commitFile(h) {
  const files = shownDiff(h)?.files ?? [];
  return files.find((f) => f.path === h?.file) ?? files[0];
}
function CommitReader(t0) {
  const $ = compilerRuntimeExports.c(22);
  const {
    history,
    prefs,
    findings,
    fullText
  } = t0;
  const h = history.state;
  const commit = h?.shown;
  if (!h || !commit) {
    return null;
  }
  let diff;
  let file;
  let t1;
  let t2;
  if ($[0] !== findings || $[1] !== h || $[2] !== history) {
    t2 = /* @__PURE__ */ Symbol.for("react.early_return_sentinel");
    bb0: {
      diff = shownDiff(h);
      const files = diff?.files ?? [];
      if (findings?.alone) {
        let t33;
        if ($[7] !== findings.alone) {
          t33 = /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: findings.alone });
          $[7] = findings.alone;
          $[8] = t33;
        } else {
          t33 = $[8];
        }
        t2 = t33;
        break bb0;
      }
      file = commitFile(h);
      if (!file) {
        t2 = diff ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "review-empty", children: "Commit này không có thay đổi tệp nào để hiển thị." }) : null;
        break bb0;
      }
      let t32;
      if ($[9] !== history) {
        t32 = (f) => history.openFile(f.path);
        $[9] = history;
        $[10] = t32;
      } else {
        t32 = $[10];
      }
      t1 = fileSteps(files, file, t32);
    }
    $[0] = findings;
    $[1] = h;
    $[2] = history;
    $[3] = diff;
    $[4] = file;
    $[5] = t1;
    $[6] = t2;
  } else {
    diff = $[3];
    file = $[4];
    t1 = $[5];
    t2 = $[6];
  }
  if (t2 !== /* @__PURE__ */ Symbol.for("react.early_return_sentinel")) {
    return t2;
  }
  const steps = t1;
  const t3 = steps.nav;
  const t4 = steps.step;
  let t5;
  if ($[11] !== commit) {
    t5 = titles(commit);
    $[11] = commit;
    $[12] = t5;
  } else {
    t5 = $[12];
  }
  let t6;
  if ($[13] !== diff || $[14] !== file || $[15] !== findings || $[16] !== fullText || $[17] !== prefs || $[18] !== steps.nav || $[19] !== steps.step || $[20] !== t5) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx(DiffPane, { ...prefs, sessionId: null, selected: file, summary: diff, fileNav: t3, files: t4, titles: t5, ownHead: true, fullText, findings });
    $[13] = diff;
    $[14] = file;
    $[15] = findings;
    $[16] = fullText;
    $[17] = prefs;
    $[18] = steps.nav;
    $[19] = steps.step;
    $[20] = t5;
    $[21] = t6;
  } else {
    t6 = $[21];
  }
  return t6;
}
function HistoryBody(t0) {
  const $ = compilerRuntimeExports.c(23);
  const {
    rx,
    history
  } = t0;
  let t1;
  if ($[0] !== rx.layout || $[1] !== rx.mdView || $[2] !== rx.readerOpts || $[3] !== rx.setLayoutPersist || $[4] !== rx.setMdViewPersist || $[5] !== rx.toggleReaderOpt) {
    t1 = {
      layout: rx.layout,
      mdView: rx.mdView,
      opts: rx.readerOpts,
      onLayout: rx.setLayoutPersist,
      onMdView: rx.setMdViewPersist,
      onOpt: rx.toggleReaderOpt
    };
    $[0] = rx.layout;
    $[1] = rx.mdView;
    $[2] = rx.readerOpts;
    $[3] = rx.setLayoutPersist;
    $[4] = rx.setMdViewPersist;
    $[5] = rx.toggleReaderOpt;
    $[6] = t1;
  } else {
    t1 = $[6];
  }
  const prefs = t1;
  let t2;
  if ($[7] !== rx) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx(DockHead, { rx });
    $[7] = rx;
    $[8] = t2;
  } else {
    t2 = $[8];
  }
  let t3;
  if ($[9] !== history) {
    t3 = commitFileOnScreen(history);
    $[9] = history;
    $[10] = t3;
  } else {
    t3 = $[10];
  }
  let t4;
  if ($[11] !== history || $[12] !== t3) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx(CommitScope, { history, selectedPath: t3 });
    $[11] = history;
    $[12] = t3;
    $[13] = t4;
  } else {
    t4 = $[13];
  }
  let t5;
  if ($[14] !== t2 || $[15] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "rev-files", children: [
      t2,
      t4
    ] });
    $[14] = t2;
    $[15] = t4;
    $[16] = t5;
  } else {
    t5 = $[16];
  }
  let t6;
  if ($[17] !== history || $[18] !== prefs) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "review-diff tm-reader", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CommitReader, { history, prefs }) });
    $[17] = history;
    $[18] = prefs;
    $[19] = t6;
  } else {
    t6 = $[19];
  }
  let t7;
  if ($[20] !== t5 || $[21] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rev-body", children: [
      t5,
      t6
    ] });
    $[20] = t5;
    $[21] = t6;
    $[22] = t7;
  } else {
    t7 = $[22];
  }
  return t7;
}
function useTextAtRef(sessionId, ref, path) {
  const $ = compilerRuntimeExports.c(5);
  const [got, setGot] = reactExports.useState(null);
  const key = sessionId && ref && path ? `${sessionId}\0${ref}\0${path}` : null;
  let t0;
  let t1;
  if ($[0] !== path || $[1] !== ref || $[2] !== sessionId) {
    t0 = () => {
      if (!sessionId || !ref || !path) {
        return;
      }
      let live = true;
      const done = (text) => {
        if (live) {
          setGot({
            key: `${sessionId}\0${ref}\0${path}`,
            text
          });
        }
      };
      window.api.readFileAtRef(sessionId, ref, path).then(done, () => done(null));
      return () => {
        live = false;
      };
    };
    t1 = [sessionId, ref, path];
    $[0] = path;
    $[1] = ref;
    $[2] = sessionId;
    $[3] = t0;
    $[4] = t1;
  } else {
    t0 = $[3];
    t1 = $[4];
  }
  reactExports.useEffect(t0, t1);
  return key != null && got?.key === key ? got.text : void 0;
}
function ReviewBody(t0) {
  const $ = compilerRuntimeExports.c(63);
  const {
    rx,
    dock: t1,
    maximized: t2,
    boxBelow: t3,
    openRef
  } = t0;
  const dock = t1 === void 0 ? false : t1;
  const maximized = t2 === void 0 ? false : t2;
  const boxBelow = t3 === void 0 ? true : t3;
  const {
    activeId,
    layout,
    setLayoutPersist,
    files,
    selected,
    selectFile,
    branchScoped,
    vcs,
    dockOpen,
    included,
    leftOutChanges,
    toggleChange,
    activeSummary,
    mdView,
    ignore,
    readerOpts,
    toggleReaderOpt,
    setMdViewPersist,
    setIgnorePersist,
    notice
  } = rx;
  const source = useReaderSource(rx);
  let t4;
  if ($[0] !== files || $[1] !== selectFile || $[2] !== selected) {
    t4 = fileSteps(files, selected, selectFile);
    $[0] = files;
    $[1] = selectFile;
    $[2] = selected;
    $[3] = t4;
  } else {
    t4 = $[3];
  }
  const steps = t4;
  const commitActive = !branchScoped && !!vcs?.git && dockOpen;
  let t5;
  if ($[4] !== included || $[5] !== leftOutChanges) {
    t5 = (path, b) => !included.has(path) || (leftOutChanges[path]?.includes(b) ?? false);
    $[4] = included;
    $[5] = leftOutChanges;
    $[6] = t5;
  } else {
    t5 = $[6];
  }
  const isOut = t5;
  let t6;
  if ($[7] !== ignore) {
    t6 = (f) => ignore === "none" && supportsChangePick(f);
    $[7] = ignore;
    $[8] = t6;
  } else {
    t6 = $[8];
  }
  const perChange = t6;
  let t7;
  if ($[9] !== commitActive || $[10] !== isOut || $[11] !== perChange || $[12] !== toggleChange) {
    t7 = {
      active: commitActive,
      isOut,
      toggle: toggleChange,
      perChange
    };
    $[9] = commitActive;
    $[10] = isOut;
    $[11] = perChange;
    $[12] = toggleChange;
    $[13] = t7;
  } else {
    t7 = $[13];
  }
  const picking = t7;
  let t8;
  if ($[14] !== branchScoped || $[15] !== rx || $[16] !== vcs) {
    t8 = !branchScoped && vcs?.git ? /* @__PURE__ */ jsxRuntimeExports.jsx(CommitFoot, { cv: rx, vcs }) : null;
    $[14] = branchScoped;
    $[15] = rx;
    $[16] = vcs;
    $[17] = t8;
  } else {
    t8 = $[17];
  }
  const box = t8;
  let t9;
  if ($[18] !== dock || $[19] !== rx) {
    t9 = pastBody(rx, dock);
    $[18] = dock;
    $[19] = rx;
    $[20] = t9;
  } else {
    t9 = $[20];
  }
  const past = t9;
  if (past) {
    return past;
  }
  let t10;
  if ($[21] !== rx) {
    t10 = bodyState(rx);
    $[21] = rx;
    $[22] = t10;
  } else {
    t10 = $[22];
  }
  const {
    alone,
    receipt,
    blank
  } = t10;
  if (blank != null) {
    let t112;
    if ($[23] !== blank || $[24] !== dock || $[25] !== rx) {
      t112 = /* @__PURE__ */ jsxRuntimeExports.jsx(BlankBody, { rx, dock, line: blank });
      $[23] = blank;
      $[24] = dock;
      $[25] = rx;
      $[26] = t112;
    } else {
      t112 = $[26];
    }
    return t112;
  }
  let t11;
  if ($[27] !== notice) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "vh", role: "status", "aria-live": "polite", children: notice });
    $[27] = notice;
    $[28] = t11;
  } else {
    t11 = $[28];
  }
  const t12 = !!receipt;
  let t13;
  if ($[29] !== dock || $[30] !== maximized || $[31] !== t12) {
    t13 = bodyClass({
      dock,
      maximized,
      done: t12
    });
    $[29] = dock;
    $[30] = maximized;
    $[31] = t12;
    $[32] = t13;
  } else {
    t13 = $[32];
  }
  let t14;
  if ($[33] !== activeId || $[34] !== activeSummary || $[35] !== alone || $[36] !== box || $[37] !== branchScoped || $[38] !== dock || $[39] !== ignore || $[40] !== layout || $[41] !== mdView || $[42] !== openRef || $[43] !== picking || $[44] !== readerOpts || $[45] !== receipt || $[46] !== rx || $[47] !== selected || $[48] !== setIgnorePersist || $[49] !== setLayoutPersist || $[50] !== setMdViewPersist || $[51] !== source || $[52] !== steps || $[53] !== toggleReaderOpt || $[54] !== vcs?.head) {
    t14 = receipt ? /* @__PURE__ */ jsxRuntimeExports.jsx(CommitDone, { receipt }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      !dock && /* @__PURE__ */ jsxRuntimeExports.jsx(WindowList, { rx, box }),
      activeId != null && (alone ?? /* @__PURE__ */ jsxRuntimeExports.jsx(DiffPane, { sessionId: source.sessionId, fullText: source.fullText, selected, summary: activeSummary, layout, mdView, ignore, opts: readerOpts, onLayout: setLayoutPersist, onMdView: setMdViewPersist, onIgnore: setIgnorePersist, onOpt: toggleReaderOpt, picking: branchScoped ? void 0 : picking, fileNav: steps.nav, files: steps.step, startAt: rx.startAt, titles: sideTitles(rx), openFile: rx.openFile, srcCommit: vcs?.head, ownHead: !dock, openRef, findings: rx.findings }))
    ] });
    $[33] = activeId;
    $[34] = activeSummary;
    $[35] = alone;
    $[36] = box;
    $[37] = branchScoped;
    $[38] = dock;
    $[39] = ignore;
    $[40] = layout;
    $[41] = mdView;
    $[42] = openRef;
    $[43] = picking;
    $[44] = readerOpts;
    $[45] = receipt;
    $[46] = rx;
    $[47] = selected;
    $[48] = setIgnorePersist;
    $[49] = setLayoutPersist;
    $[50] = setMdViewPersist;
    $[51] = source;
    $[52] = steps;
    $[53] = toggleReaderOpt;
    $[54] = vcs?.head;
    $[55] = t14;
  } else {
    t14 = $[55];
  }
  let t15;
  if ($[56] !== t13 || $[57] !== t14) {
    t15 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: t13, children: t14 });
    $[56] = t13;
    $[57] = t14;
    $[58] = t15;
  } else {
    t15 = $[58];
  }
  const t16 = (dock ? boxBelow : !!receipt) && box;
  let t17;
  if ($[59] !== t11 || $[60] !== t15 || $[61] !== t16) {
    t17 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t11,
      t15,
      t16
    ] });
    $[59] = t11;
    $[60] = t15;
    $[61] = t16;
    $[62] = t17;
  } else {
    t17 = $[62];
  }
  return t17;
}
function WindowList(t0) {
  const $ = compilerRuntimeExports.c(19);
  const {
    rx,
    box
  } = t0;
  let t1;
  if ($[0] !== rx) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx(DockHead, { rx });
    $[0] = rx;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const t2 = rx.files;
  const t3 = rx.selected?.path;
  const t4 = rx.selectFile;
  let t5;
  if ($[2] !== rx) {
    t5 = commitPick(rx);
    $[2] = rx;
    $[3] = t5;
  } else {
    t5 = $[3];
  }
  let t6;
  if ($[4] !== rx.files || $[5] !== rx.selectFile || $[6] !== t3 || $[7] !== t5) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx(ChangesBrowser, { files: t2, selectedPath: t3, onSelect: t4, commit: t5 });
    $[4] = rx.files;
    $[5] = rx.selectFile;
    $[6] = t3;
    $[7] = t5;
    $[8] = t6;
  } else {
    t6 = $[8];
  }
  let t7;
  if ($[9] !== rx.activeId || $[10] !== rx.branchScoped || $[11] !== rx.dockOpen || $[12] !== rx.saveRecapMode) {
    t7 = !rx.branchScoped && !rx.dockOpen && rx.activeId != null && /* @__PURE__ */ jsxRuntimeExports.jsx(RecapRow, { sessionId: rx.activeId, onModeChange: rx.saveRecapMode });
    $[9] = rx.activeId;
    $[10] = rx.branchScoped;
    $[11] = rx.dockOpen;
    $[12] = rx.saveRecapMode;
    $[13] = t7;
  } else {
    t7 = $[13];
  }
  let t8;
  if ($[14] !== box || $[15] !== t1 || $[16] !== t6 || $[17] !== t7) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "rev-files", children: [
      t1,
      t6,
      t7,
      box
    ] });
    $[14] = box;
    $[15] = t1;
    $[16] = t6;
    $[17] = t7;
    $[18] = t8;
  } else {
    t8 = $[18];
  }
  return t8;
}
function bodyState(rx) {
  const alone = rx.findings?.alone;
  if (alone) return {
    alone,
    receipt: null,
    blank: null
  };
  return {
    alone,
    receipt: rx.committed,
    blank: rx.committed == null ? rx.emptyLine : null
  };
}
function BlankBody(t0) {
  const $ = compilerRuntimeExports.c(9);
  const {
    rx,
    dock,
    line
  } = t0;
  let t1;
  if ($[0] !== dock || $[1] !== rx) {
    t1 = !dock && /* @__PURE__ */ jsxRuntimeExports.jsx("aside", { className: "rev-files", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DockHead, { rx }) });
    $[0] = dock;
    $[1] = rx;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  let t2;
  if ($[3] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.4, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M4 2.5h5.5L13 6v7.5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-10a1 1 0 0 1 1-1z" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M9 2.5V6h4" })
    ] });
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  let t3;
  if ($[4] !== line) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "changes-blank", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "box", children: [
      t2,
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "review-empty", children: line })
    ] }) });
    $[4] = line;
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  let t4;
  if ($[6] !== t1 || $[7] !== t3) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rev-body", children: [
      t1,
      t3
    ] });
    $[6] = t1;
    $[7] = t3;
    $[8] = t4;
  } else {
    t4 = $[8];
  }
  return t4;
}
function pastBody(rx, dock) {
  if (rx.history?.state?.shown && !dock) return /* @__PURE__ */ jsxRuntimeExports.jsx(HistoryBody, { rx, history: rx.history });
  if (!rx.tmOn || rx.activeId == null) return null;
  const prefs = {
    layout: rx.layout,
    mdView: rx.mdView,
    opts: rx.readerOpts,
    onLayout: rx.setLayoutPersist,
    onMdView: rx.setMdViewPersist,
    onOpt: rx.toggleReaderOpt
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(TimeMachine, { sessionId: rx.activeId, prefs, onExit: rx.toggleTm });
}
function bodyClass(s) {
  return ["rev-body", !s.done && s.dock && "md-pane", s.maximized && "maximized"].filter(Boolean).join(" ");
}
function commitPick(rx) {
  if (rx.branchScoped || !rx.vcs?.git || !rx.dockOpen) return null;
  return {
    included: rx.included,
    onToggle: rx.toggleInclude,
    partial: (p) => (rx.leftOutChanges[p]?.length ?? 0) > 0,
    setAll: rx.setAllIncluded,
    onTrack: (p) => rx.trackFiles([p])
  };
}
const foldsWithText = (f) => !!f && !f.binary && (f.changeType === "M" || f.changeType === "R");
function useReaderSource(rx) {
  const $ = compilerRuntimeExports.c(6);
  let t0;
  if ($[0] !== rx.revScope) {
    t0 = offBranch(rx.revScope);
    $[0] = rx.revScope;
    $[1] = t0;
  } else {
    t0 = $[1];
  }
  const away = t0;
  const text = useTextAtRef(rx.activeId, away, foldsWithText(rx.selected) ? rx.selected?.path : void 0);
  let t1;
  if ($[2] !== away || $[3] !== rx.activeId || $[4] !== text) {
    t1 = away ? {
      sessionId: null,
      fullText: text ?? null
    } : {
      sessionId: rx.activeId,
      fullText: void 0
    };
    $[2] = away;
    $[3] = rx.activeId;
    $[4] = text;
    $[5] = t1;
  } else {
    t1 = $[5];
  }
  return t1;
}
function sideTitles(rx) {
  const away = offBranch(rx.revScope);
  const ref = rx.branchScoped ? rx.branchChanges?.mergeBase?.slice(0, 7) : rx.vcs?.head;
  const named = rx.branchChanges?.base ?? "base";
  const base = away ? named : rx.branchScoped ? `${named} · merge base` : "HEAD";
  return {
    base: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: base }),
      ref && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ref", children: ref })
    ] }),
    current: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "now", children: away ?? "Hiện tại" })
  };
}
function CommitDone(t0) {
  const $ = compilerRuntimeExports.c(5);
  const {
    receipt
  } = t0;
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "Không có gì để commit" });
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  let t2;
  if ($[1] !== receipt.sha) {
    t2 = receipt.sha && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
      "Công việc của bạn được lưu trong ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: receipt.sha })
    ] });
    $[1] = receipt.sha;
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  let t3;
  if ($[3] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "commit-done", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "box", children: [
      t1,
      t2
    ] }) });
    $[3] = t2;
    $[4] = t3;
  } else {
    t3 = $[4];
  }
  return t3;
}
export {
  CommitScope as C,
  DockHead as D,
  HistoryBlank as H,
  InlineConfirm as I,
  PushConfirm as P,
  ReviewBody as R,
  HistoryPane as a,
  PushFailure as b,
  commitFileOnScreen as c,
  CommitFoot as d,
  RecapRow as e,
  commitFile as f,
  useTextAtRef as g,
  CommitReader as h,
  shownFile as s,
  usePushFlow as u
};
