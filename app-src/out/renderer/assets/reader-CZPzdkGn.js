import { j as jsxRuntimeExports, g as compilerRuntimeExports, r as reactExports, N as docZoom, u as ownKeyTip, l as isComposing, at as Search, L as ENTER, E as ESC, au as isAltGraph, f as fromDomEvent, p as platform, Z as SHORTCUTS, d as chordsFor, e as chordMatches, x as trace, J as Close, ap as relAgo, F as FactDot, a7 as MarkdownText, av as toLines, v as FileTypeIcon, t as Facts, m as isCmdOrCtrl, K as useFindTarget, M as focusFindField, aw as VmMenu, ar as keyTip, ax as Gear, ay as isEditableTarget, az as useHighlightReady, aA as Code, aB as Image } from "./index-DP_3JS2N.js";
const EXT_LANG = {
  ts: "typescript",
  tsx: "typescript",
  mts: "typescript",
  cts: "typescript",
  js: "javascript",
  jsx: "javascript",
  mjs: "javascript",
  cjs: "javascript",
  json: "json",
  java: "java",
  html: "xml",
  htm: "xml",
  xml: "xml",
  svg: "xml",
  css: "css",
  scss: "scss",
  less: "less",
  py: "python",
  sh: "bash",
  bash: "bash",
  zsh: "bash",
  yml: "yaml",
  yaml: "yaml",
  go: "go",
  rs: "rust",
  c: "c",
  h: "c",
  cc: "cpp",
  cpp: "cpp",
  cxx: "cpp",
  hpp: "cpp",
  rb: "ruby",
  php: "php",
  swift: "swift",
  kt: "kotlin",
  kts: "kotlin",
  sql: "sql",
  md: "markdown",
  markdown: "markdown"
};
function langFromExt(path) {
  const dot = path.lastIndexOf(".");
  if (dot < 0) return "plain";
  const ext = path.slice(dot + 1).toLowerCase();
  return EXT_LANG[ext] ?? "plain";
}
function markLine(tokens, ranges, base = "fm") {
  const out = [];
  let offset = 0;
  let key = 0;
  for (const tok of tokens) {
    const tokStart = offset;
    const tokEnd = offset + tok.text.length;
    const cuts = /* @__PURE__ */ new Set([tokStart, tokEnd]);
    for (const r of ranges) {
      const s = r.start;
      const e = r.start + r.len;
      if (s > tokStart && s < tokEnd) cuts.add(s);
      if (e > tokStart && e < tokEnd) cuts.add(e);
    }
    const points = [...cuts].sort((a, b) => a - b);
    for (let k = 0; k < points.length - 1; k++) {
      const a = points[k];
      const b = points[k + 1];
      const text = tok.text.slice(a - tokStart, b - tokStart);
      if (!text) continue;
      const hit = ranges.find((r) => r.start <= a && a < r.start + r.len);
      const inner = tok.cls ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: tok.cls, children: text }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: text });
      out.push(hit ? /* @__PURE__ */ jsxRuntimeExports.jsx("mark", { className: hit.cur ? `${base} cur` : base, children: inner }, key++) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: inner }, key++));
    }
    offset = tokEnd;
  }
  return out;
}
const INITIAL_ROWS = 60;
function computeRowWindow(scrollTop, clientHeight, rowCount, rowHeight, overscan = 8) {
  if (rowHeight <= 0 || rowCount <= 0) {
    return {
      first: 0,
      end: rowCount,
      padTop: 0,
      padBottom: 0
    };
  }
  const first = Math.max(0, Math.floor(scrollTop / rowHeight) - overscan);
  const visible = Math.ceil(clientHeight / rowHeight);
  const end = Math.min(rowCount, first + visible + overscan * 2);
  return {
    first,
    end,
    padTop: first * rowHeight,
    padBottom: Math.max(0, rowCount - end) * rowHeight
  };
}
function useMeasuredRowHeight(ref) {
  const $ = compilerRuntimeExports.c(3);
  const [height, setHeight] = reactExports.useState(0);
  let t0;
  let t1;
  if ($[0] !== ref) {
    t0 = () => {
      const el = ref.current;
      if (!el) {
        return;
      }
      const measure = () => {
        const next = el.getBoundingClientRect().height / docZoom();
        if (next > 0) {
          setHeight((prev) => Math.abs(prev - next) < 0.5 ? prev : next);
        }
      };
      measure();
      const ro = new ResizeObserver(measure);
      ro.observe(el);
      return () => ro.disconnect();
    };
    t1 = [ref];
    $[0] = ref;
    $[1] = t0;
    $[2] = t1;
  } else {
    t0 = $[1];
    t1 = $[2];
  }
  reactExports.useEffect(t0, t1);
  return height;
}
function useRowWindow(opts) {
  const $ = compilerRuntimeExports.c(13);
  const {
    scrollRef,
    rowCount,
    rowHeight,
    overscan: t0
  } = opts;
  const overscan = t0 === void 0 ? 8 : t0;
  const t1 = Math.min(rowCount, INITIAL_ROWS);
  let t2;
  if ($[0] !== t1) {
    t2 = {
      first: 0,
      end: t1
    };
    $[0] = t1;
    $[1] = t2;
  } else {
    t2 = $[1];
  }
  const [range, setRange] = reactExports.useState(t2);
  let t3;
  let t4;
  if ($[2] !== overscan || $[3] !== rowCount || $[4] !== rowHeight || $[5] !== scrollRef) {
    t3 = () => {
      const el = scrollRef.current;
      if (!el || rowHeight <= 0) {
        setRange({
          first: 0,
          end: el ? Math.min(rowCount, INITIAL_ROWS) : rowCount
        });
        return;
      }
      const recompute = () => {
        const w = computeRowWindow(el.scrollTop, el.clientHeight, rowCount, rowHeight, overscan);
        setRange((r) => r.first === w.first && r.end === w.end ? r : {
          first: w.first,
          end: w.end
        });
      };
      recompute();
      el.addEventListener("scroll", recompute, {
        passive: true
      });
      const ro = new ResizeObserver(recompute);
      ro.observe(el);
      return () => {
        el.removeEventListener("scroll", recompute);
        ro.disconnect();
      };
    };
    t4 = [scrollRef, rowCount, rowHeight, overscan];
    $[2] = overscan;
    $[3] = rowCount;
    $[4] = rowHeight;
    $[5] = scrollRef;
    $[6] = t3;
    $[7] = t4;
  } else {
    t3 = $[6];
    t4 = $[7];
  }
  reactExports.useEffect(t3, t4);
  const first = Math.min(range.first, Math.max(0, rowCount));
  const end = Math.min(range.end, rowCount);
  const t5 = first * rowHeight;
  const t6 = Math.max(0, rowCount - end) * rowHeight;
  let t7;
  if ($[8] !== end || $[9] !== first || $[10] !== t5 || $[11] !== t6) {
    t7 = {
      first,
      end,
      padTop: t5,
      padBottom: t6
    };
    $[8] = end;
    $[9] = first;
    $[10] = t5;
    $[11] = t6;
    $[12] = t7;
  } else {
    t7 = $[12];
  }
  return t7;
}
function useVirtualRows(opts) {
  const $ = compilerRuntimeExports.c(8);
  const {
    scrollRef,
    probeRef,
    rowCount,
    overscan
  } = opts;
  const noScroll = reactExports.useRef(null);
  const rowHeight = useMeasuredRowHeight(probeRef);
  const t0 = scrollRef ?? noScroll;
  let t1;
  if ($[0] !== overscan || $[1] !== rowCount || $[2] !== rowHeight || $[3] !== t0) {
    t1 = {
      scrollRef: t0,
      rowCount,
      rowHeight,
      overscan
    };
    $[0] = overscan;
    $[1] = rowCount;
    $[2] = rowHeight;
    $[3] = t0;
    $[4] = t1;
  } else {
    t1 = $[4];
  }
  const win = useRowWindow(t1);
  const t2 = !!scrollRef;
  let t3;
  if ($[5] !== t2 || $[6] !== win) {
    t3 = {
      ...win,
      windowing: t2
    };
    $[5] = t2;
    $[6] = win;
    $[7] = t3;
  } else {
    t3 = $[7];
  }
  return t3;
}
function FileFindBar(t0) {
  const $ = compilerRuntimeExports.c(34);
  const {
    query,
    count,
    onQuery,
    onNext,
    onPrev,
    onClose,
    label: t1
  } = t0;
  const placeholder = t1 === void 0 ? "Tìm trong tệp" : t1;
  const inputRef = reactExports.useRef(null);
  const opener = reactExports.useRef(null);
  let t2;
  let t3;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = () => {
      const el = inputRef.current;
      opener.current = document.activeElement;
      el.focus();
      const n = el.value.length;
      el.setSelectionRange(n, n);
    };
    t3 = [];
    $[0] = t2;
    $[1] = t3;
  } else {
    t2 = $[0];
    t3 = $[1];
  }
  reactExports.useEffect(t2, t3);
  let t4;
  if ($[2] !== onClose || $[3] !== onNext || $[4] !== onPrev) {
    t4 = (e) => {
      if (e.defaultPrevented || isComposing(e)) {
        return;
      }
      if (e.key === "Enter") {
        e.preventDefault();
        if (e.shiftKey) {
          onPrev();
        } else {
          onNext();
        }
      } else {
        if (e.key === "Escape") {
          e.preventDefault();
          const back = opener.current;
          onClose();
          if (back instanceof HTMLElement && back.isConnected) {
            back.focus({
              preventScroll: true
            });
          }
        }
      }
    };
    $[2] = onClose;
    $[3] = onNext;
    $[4] = onPrev;
    $[5] = t4;
  } else {
    t4 = $[5];
  }
  const onKeyDown = t4;
  const label = count.total ? `${count.cur}/${count.total}` : query ? "0" : "";
  let t5;
  if ($[6] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "qo-find-icon", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Search, {}) });
    $[6] = t5;
  } else {
    t5 = $[6];
  }
  let t6;
  if ($[7] !== onQuery) {
    t6 = (e_0) => onQuery(e_0.target.value);
    $[7] = onQuery;
    $[8] = t6;
  } else {
    t6 = $[8];
  }
  let t7;
  if ($[9] !== onKeyDown || $[10] !== placeholder || $[11] !== query || $[12] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx("input", { ref: inputRef, className: "qo-find-input", type: "text", placeholder, "aria-label": placeholder, autoComplete: "off", spellCheck: false, value: query, onChange: t6, onKeyDown });
    $[9] = onKeyDown;
    $[10] = placeholder;
    $[11] = query;
    $[12] = t6;
    $[13] = t7;
  } else {
    t7 = $[13];
  }
  let t8;
  if ($[14] !== label) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "qo-find-count", "aria-live": "polite", children: label });
    $[14] = label;
    $[15] = t8;
  } else {
    t8 = $[15];
  }
  let t9;
  if ($[16] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t9 = ownKeyTip({
      key: "Enter",
      shift: true
    });
    $[16] = t9;
  } else {
    t9 = $[16];
  }
  let t10;
  if ($[17] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { fill: "none", stroke: "currentColor", strokeWidth: "2.2", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m15 18-6-6 6-6" }) });
    $[17] = t10;
  } else {
    t10 = $[17];
  }
  let t11;
  if ($[18] !== onPrev) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "qo-find-btn", "aria-label": "Kết quả trước", "data-tip": "Trước", ...t9, onClick: onPrev, children: t10 });
    $[18] = onPrev;
    $[19] = t11;
  } else {
    t11 = $[19];
  }
  let t12;
  if ($[20] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t12 = ownKeyTip(ENTER);
    $[20] = t12;
  } else {
    t12 = $[20];
  }
  let t13;
  if ($[21] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { fill: "none", stroke: "currentColor", strokeWidth: "2.2", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m9 6 6 6-6 6" }) });
    $[21] = t13;
  } else {
    t13 = $[21];
  }
  let t14;
  if ($[22] !== onNext) {
    t14 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "qo-find-btn", "aria-label": "Kết quả tiếp theo", "data-tip": "Tiếp theo", ...t12, onClick: onNext, children: t13 });
    $[22] = onNext;
    $[23] = t14;
  } else {
    t14 = $[23];
  }
  let t15;
  if ($[24] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t15 = ownKeyTip(ESC);
    $[24] = t15;
  } else {
    t15 = $[24];
  }
  let t16;
  if ($[25] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t16 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { fill: "none", stroke: "currentColor", strokeWidth: "2.2", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m6 6 12 12M18 6 6 18" }) });
    $[25] = t16;
  } else {
    t16 = $[25];
  }
  let t17;
  if ($[26] !== onClose) {
    t17 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "qo-find-btn", "aria-label": "Đóng tìm kiếm", "data-tip": "Đóng", ...t15, onClick: onClose, children: t16 });
    $[26] = onClose;
    $[27] = t17;
  } else {
    t17 = $[27];
  }
  let t18;
  if ($[28] !== t11 || $[29] !== t14 || $[30] !== t17 || $[31] !== t7 || $[32] !== t8) {
    t18 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "qo-find", role: "search", children: [
      t5,
      t7,
      t8,
      t11,
      t14,
      t17
    ] });
    $[28] = t11;
    $[29] = t14;
    $[30] = t17;
    $[31] = t7;
    $[32] = t8;
    $[33] = t18;
  } else {
    t18 = $[33];
  }
  return t18;
}
const log$5 = trace("app");
function commandFor(bindings, press) {
  const p = platform();
  return SHORTCUTS.find((d) => bindings[d.id] !== void 0 && chordsFor(d, p).some((c) => chordMatches(c, press, p)))?.id;
}
class KeyRouter {
  constructor(spec) {
    this.spec = spec;
  }
  spec;
  dispatch(e, s = this.spec.state()) {
    if (e.defaultPrevented || isComposing(e) || isAltGraph(e)) return;
    if (e.key === "Escape") return this.spec.escape?.(e, s);
    const id = commandFor(this.spec.bindings, fromDomEvent(e));
    if (!id) return;
    const b = this.spec.bindings[id];
    const runs = !b.when || b.when(s);
    if (runs || !b.scoped) e.preventDefault();
    log$5("chord", {
      id,
      runs
    });
    if (runs) b.run(s, e);
  }
  run(id, s = this.spec.state()) {
    const b = this.spec.bindings[id];
    const runs = !!b && (!b.when || b.when(s));
    log$5("command", {
      id,
      runs
    });
    if (runs) b?.run(s);
    return runs;
  }
  install() {
    const onKey = (e) => this.dispatch(e);
    window.addEventListener("keydown", onKey);
    active = this;
    return () => {
      window.removeEventListener("keydown", onKey);
      if (active === this) active = void 0;
    };
  }
}
let active;
function runCommand(id) {
  return active?.run(id) ?? false;
}
function keepDigits(e) {
  if (/^\d$/.test(e.key) && !e.metaKey && !e.ctrlKey && !e.altKey) e.stopPropagation();
}
function FilterField(t0) {
  const $ = compilerRuntimeExports.c(28);
  let className;
  let icon;
  let input;
  let onClear;
  let onKeyDown;
  let t1;
  if ($[0] !== t0) {
    ({
      icon,
      onClear,
      clearTitle: t1,
      className,
      onKeyDown,
      ...input
    } = t0);
    $[0] = t0;
    $[1] = className;
    $[2] = icon;
    $[3] = input;
    $[4] = onClear;
    $[5] = onKeyDown;
    $[6] = t1;
  } else {
    className = $[1];
    icon = $[2];
    input = $[3];
    onClear = $[4];
    onKeyDown = $[5];
    t1 = $[6];
  }
  const clearTitle = t1 === void 0 ? "Xóa bộ lọc" : t1;
  const cls = `filter-field${icon ? " has-icon" : ""}${className ? ` ${className}` : ""}`;
  let t2;
  if ($[7] !== onKeyDown) {
    t2 = (e) => {
      onKeyDown?.(e);
      keepDigits(e);
    };
    $[7] = onKeyDown;
    $[8] = t2;
  } else {
    t2 = $[8];
  }
  const keys = t2;
  if (!icon) {
    let t32;
    if ($[9] !== cls || $[10] !== input || $[11] !== keys) {
      t32 = /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", spellCheck: false, autoComplete: "off", ...input, className: cls, onKeyDown: keys });
      $[9] = cls;
      $[10] = input;
      $[11] = keys;
      $[12] = t32;
    } else {
      t32 = $[12];
    }
    return t32;
  }
  let t3;
  if ($[13] !== onClear) {
    t3 = (e_0) => {
      onClear?.();
      e_0.currentTarget.previousElementSibling.focus();
    };
    $[13] = onClear;
    $[14] = t3;
  } else {
    t3 = $[14];
  }
  const clear = t3;
  let t4;
  if ($[15] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { "aria-hidden": true });
    $[15] = t4;
  } else {
    t4 = $[15];
  }
  let t5;
  if ($[16] !== input || $[17] !== keys) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", spellCheck: false, autoComplete: "off", ...input, onKeyDown: keys });
    $[16] = input;
    $[17] = keys;
    $[18] = t5;
  } else {
    t5 = $[18];
  }
  let t6;
  if ($[19] !== clear || $[20] !== clearTitle || $[21] !== input || $[22] !== onClear) {
    t6 = onClear && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "ff-clear", "data-tip": clearTitle, "aria-label": "Xóa bộ lọc", hidden: !input.value, onClick: clear, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Close, {}) });
    $[19] = clear;
    $[20] = clearTitle;
    $[21] = input;
    $[22] = onClear;
    $[23] = t6;
  } else {
    t6 = $[23];
  }
  let t7;
  if ($[24] !== cls || $[25] !== t5 || $[26] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cls, children: [
      t4,
      t5,
      t6
    ] });
    $[24] = cls;
    $[25] = t5;
    $[26] = t6;
    $[27] = t7;
  } else {
    t7 = $[27];
  }
  return t7;
}
const TIP = {
  mod: "Đã sửa",
  add: "Đã thêm",
  new: "Chưa theo dõi",
  conf: "Xung đột",
  ign: "Đã bỏ qua"
};
const WORD = {
  mod: "modified",
  add: "added",
  new: "untracked",
  conf: "conflicted",
  ign: "ignored"
};
function gitMarkOf(f) {
  if (!f) return null;
  if (f.conflicted) return "conf";
  if (f.changeType === "D") return null;
  return f.changeType === "A" ? "add" : f.changeType === "N" ? "new" : "mod";
}
const gitClass = (m) => m ? `git-${m}` : void 0;
const gitTip = (m) => TIP[m];
const gitPathTip = (path, m) => m ? `${path} — ${TIP[m]}` : path;
function GitWord(t0) {
  const $ = compilerRuntimeExports.c(2);
  const {
    mark
  } = t0;
  let t1;
  if ($[0] !== mark) {
    t1 = mark ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "vh", children: [
      " ",
      WORD[mark]
    ] }) : null;
    $[0] = mark;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  return t1;
}
function sameLine(a, b) {
  return a.type === b.type && a.text === b.text && a.oldNo === b.oldNo && a.newNo === b.newNo;
}
function sameFile(a, b) {
  if (a.path !== b.path || a.changeType !== b.changeType || a.conflicted !== b.conflicted || a.oldPath !== b.oldPath || a.additions !== b.additions || a.deletions !== b.deletions || a.binary !== b.binary || a.sizeDelta !== b.sizeDelta || a.truncated !== b.truncated || a.hunks.length !== b.hunks.length) return false;
  for (let i = 0; i < a.hunks.length; i++) if (!sameLine(a.hunks[i], b.hunks[i])) return false;
  return true;
}
function reconcileSummary(prev, next) {
  if (!prev) return next;
  const byPath = new Map(prev.files.map((f) => [f.path, f]));
  let identical = prev.files.length === next.files.length;
  const files = next.files.map((f, i) => {
    const old = byPath.get(f.path);
    if (old && sameFile(old, f)) {
      if (prev.files[i] !== old) identical = false;
      return old;
    }
    identical = false;
    return f;
  });
  if (identical && prev.isGit === next.isGit && prev.additions === next.additions && prev.deletions === next.deletions) return prev;
  return {
    ...next,
    files
  };
}
const offBranch = (scope) => scope.kind === "branch" ? scope.branch : void 0;
function commitReceipt(count, vcs, show) {
  if (count == null || !show) return null;
  return {
    count,
    sha: vcs?.unpushed[0]?.hash ?? vcs?.head ?? null,
    branch: vcs?.branch ?? null
  };
}
function receiptLine(count, head) {
  return `Đã commit ${count} tệp${count === 1 ? "" : "s"}${head ? ` · ${head}` : ""}`;
}
function reviewEmptyLine(o) {
  if (!o.branchScoped) {
    if (o.workingSummary && !o.workingSummary.isGit) return "Dự án này chưa dùng quản lý phiên bản — tính năng thay đổi cần có Git.";
    return o.fileCount === 0 ? "Chưa có thay đổi nào — diff sẽ xuất hiện khi agent làm việc." : null;
  }
  if (o.branchChanges == null) return o.branch ? `Đang so sánh ${o.branch} với ${o.base}…` : `Đang so sánh với ${o.base}…`;
  if (o.branchChanges.mergeBase == null) {
    return o.branchChanges.reason === "unknown-ref" ? "Không tìm thấy nhánh — có thể nhánh đã bị xóa." : `Không có lịch sử chung với ${o.branchChanges.base} — không có gì để so sánh.`;
  }
  return o.fileCount === 0 ? `Chưa có thay đổi nào trên ${o.branch ?? "nhánh này"}.` : null;
}
function changeRuns(f) {
  const runs = [];
  let run = null;
  for (const h of f.hunks) {
    if (h.type !== "del" && h.type !== "add") {
      if (run) runs.push(run);
      run = null;
      continue;
    }
    run ??= [-1, 0, -1, 0];
    if (h.type === "del") {
      if (run[1]++ === 0) run[0] = h.oldNo ?? -1;
    } else if (run[3]++ === 0) run[2] = h.newNo ?? -1;
  }
  if (run) runs.push(run);
  return runs;
}
const countChanges = (f) => changeRuns(f).length;
function supportsChangePick(f) {
  if (f.binary || f.truncated || f.changeType !== "M") return false;
  return countChanges(f) > 0;
}
function changeSig(f) {
  return changeRuns(f).map((r) => r.join(":")).join(" ");
}
function pruneChangeCuration(leftOut, sigs, files) {
  const freshSig = new Map(files.map((f) => [f.path, changeSig(f)]));
  const nextLeftOut = {};
  const nextSigs = {};
  for (const [path, out] of Object.entries(leftOut)) {
    const now = freshSig.get(path);
    if (now !== void 0 && now === sigs[path]) {
      nextLeftOut[path] = out;
      nextSigs[path] = now;
    }
  }
  return {
    leftOutChanges: nextLeftOut,
    changeSigs: nextSigs
  };
}
function toggleChangeState({
  included,
  leftOutChanges
}, path, index, total) {
  const out = new Set(included.has(path) ? leftOutChanges[path] ?? [] : Array.from({
    length: total
  }, (_, i) => i));
  out.has(index) ? out.delete(index) : out.add(index);
  const nextIncluded = new Set(included);
  const next = {
    ...leftOutChanges
  };
  if (out.size >= total) {
    nextIncluded.delete(path);
    delete next[path];
  } else if (out.size === 0) {
    nextIncluded.add(path);
    delete next[path];
  } else {
    nextIncluded.add(path);
    next[path] = [...out].sort((a, b) => a - b);
  }
  return {
    included: nextIncluded,
    leftOutChanges: next
  };
}
function leftOutCount(leftOut, included) {
  let n = 0;
  for (const [path, out] of Object.entries(leftOut)) if (included.has(path)) n += out.length;
  return n;
}
function changePicks(workingFiles, includedPaths, leftOut, ignore = "none") {
  if (ignore !== "none") {
    return {
      picks: includedPaths.map((path) => ({
        path,
        changes: "all"
      })),
      partial: false
    };
  }
  const byPath = new Map(workingFiles.map((f) => [f.path, f]));
  const picks = [];
  let partial = false;
  for (const path of includedPaths) {
    const file = byPath.get(path);
    const out = leftOut[path] ?? [];
    const total = file ? countChanges(file) : 0;
    if (out.length === 0 || total === 0 || !file || !supportsChangePick(file)) {
      picks.push({
        path,
        changes: "all"
      });
      continue;
    }
    const kept = [];
    for (let i = 0; i < total; i++) if (!out.includes(i)) kept.push(i);
    if (kept.length === 0) continue;
    picks.push({
      path,
      changes: kept,
      total
    });
    partial = true;
  }
  return {
    picks,
    partial
  };
}
function reconcileIncluded(knownPaths, included, paths) {
  const next = /* @__PURE__ */ new Set();
  for (const p of paths) if (!knownPaths.has(p) || included.has(p)) next.add(p);
  return {
    knownPaths: new Set(paths),
    included: next
  };
}
const TURN_REASON = "Lượt vẫn đang chạy";
function commitActionReasons(o) {
  const commit = o.turnRunning ? TURN_REASON : o.noneSelected ? "Chưa chọn tệp nào" : o.emptyMessage ? "Chưa có nội dung commit" : null;
  const push = o.turnRunning ? TURN_REASON : !o.hasRemote ? "Chưa có remote" : o.unpushedCount === 0 ? "Không có gì để đẩy lên" : null;
  const pr = o.turnRunning ? TURN_REASON : !o.hasRemote ? "Chưa có remote" : !o.gh ? "Chưa cài đặt gh" : o.branch == null ? "HEAD tách rời" : o.unpushedCount > 0 ? "Hãy push nhánh trước" : null;
  return {
    commit,
    push,
    pr
  };
}
const CODE_EXT = /\.(?:tsx?|jsx?|mjs|cjs|mts|cts)$/;
const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function computeBuildNote(workingFiles, included) {
  const kept = workingFiles.filter((f) => included.has(f.path) && CODE_EXT.test(f.fileName));
  const left = workingFiles.filter((f) => !included.has(f.path) && CODE_EXT.test(f.fileName));
  if (kept.length === 0 || left.length === 0) return null;
  for (const out of left) {
    const base = out.fileName.replace(CODE_EXT, "");
    if (base.length < 3) continue;
    const ref = new RegExp(`(?:import|require|from)\\b[^'"\`]*['"\`][^'"\`]*(?:^|/)${escapeRegExp(base)}(?:\\.[a-z]+)?['"\`]`);
    for (const k of kept) {
      if (k.hunks.some((h) => (h.type === "add" || h.type === "ctx") && ref.test(h.text))) return {
        kept: k.fileName,
        leftOut: out.fileName
      };
    }
  }
  return null;
}
function filterPoints(points, scope) {
  switch (scope.kind) {
    case "project":
      return points;
    case "folder":
      return points.filter((p) => p.files.some((f) => f.path.startsWith(scope.dir)));
    case "session":
      return points.filter((p) => p.sessionId === scope.sessionId);
    case "file":
      return points.filter((p) => p.files.some((f) => f.path === scope.path));
  }
}
function sameScope(a, b) {
  if (a.kind !== b.kind) return false;
  if (a.kind === "folder" && b.kind === "folder") return a.dir === b.dir;
  if (a.kind === "session" && b.kind === "session") return a.sessionId === b.sessionId;
  if (a.kind === "file" && b.kind === "file") return a.path === b.path;
  return true;
}
function scopeValueLabel(scope) {
  switch (scope.kind) {
    case "project":
      return "Toàn bộ dự án";
    case "folder":
      return scope.dir;
    case "file":
      return scope.fileName;
    case "session":
      return scope.sessionId === "" ? "Thay đổi từ bên ngoài" : scope.name;
  }
}
function scopeTargets(points, level) {
  switch (level) {
    case "project":
      return [{
        scope: {
          kind: "project"
        },
        name: "Whole project",
        sub: "tất cả tệp đã ghi lại"
      }];
    case "folder":
      return folderTargets(points);
    case "file":
      return fileTargets(points);
    case "session":
      return sessionTargets(points);
  }
}
const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;
function ancestorDirs(path) {
  const parts = path.split("/");
  parts.pop();
  const dirs = [];
  let acc = "";
  for (const part of parts) {
    acc += `${part}/`;
    dirs.push(acc);
  }
  return dirs;
}
function folderTargets(points) {
  const filesByDir = /* @__PURE__ */ new Map();
  for (const p of points) for (const f of p.files) for (const dir of ancestorDirs(f.path)) {
    const set = filesByDir.get(dir) ?? /* @__PURE__ */ new Set();
    set.add(f.path);
    filesByDir.set(dir, set);
  }
  return [...filesByDir.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([dir, set]) => ({
    scope: {
      kind: "folder",
      dir
    },
    name: dir,
    sub: plural(set.size, "file")
  }));
}
function fileTargets(points) {
  const seen = /* @__PURE__ */ new Map();
  for (const p of points) for (const f of p.files) if (!seen.has(f.path)) seen.set(f.path, f);
  return [...seen.values()].sort((a, b) => a.fileName.localeCompare(b.fileName)).map((f) => ({
    scope: {
      kind: "file",
      path: f.path,
      fileName: f.fileName
    },
    name: f.fileName,
    sub: f.dir || "root"
  }));
}
function sessionTargets(points) {
  const byId = /* @__PURE__ */ new Map();
  for (const p of points) {
    const cur = byId.get(p.sessionId) ?? {
      name: p.sessionName,
      count: 0,
      last: 0
    };
    cur.count += 1;
    cur.last = Math.max(cur.last, p.at);
    byId.set(p.sessionId, cur);
  }
  return [...byId.entries()].sort((a, b) => b[1].last - a[1].last).map(([sessionId, s]) => ({
    scope: {
      kind: "session",
      sessionId,
      name: s.name
    },
    name: sessionId === "" ? "External change" : s.name,
    sub: plural(s.count, "point")
  }));
}
function pointRowLabel(p, index, count, scope) {
  const head = index === count - 1;
  if (scope.kind === "session") return {
    turn: `lượt ${index + 1}${head ? " · hiện tại" : ""}`,
    sess: null
  };
  if (head) return {
    turn: "now",
    sess: null
  };
  return {
    turn: null,
    sess: scope.kind === "project" ? p.sessionName : null
  };
}
function fmtPointTime(at) {
  const d = new Date(at);
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}
function splitGloss(text) {
  const m = /^(.+?[.!?])\s+(\S[\s\S]*)$/.exec(text);
  return m ? {
    title: m[1],
    summary: m[2]
  } : {
    title: text,
    summary: null
  };
}
const BASE_TICK_MS = 800;
function initialTransport(count) {
  return {
    sel: Math.max(0, count - 1),
    live: true,
    playing: false,
    speed: 1
  };
}
function transportReducer(s, a, count) {
  const clamp = (i) => Math.min(Math.max(0, count - 1), Math.max(0, i));
  switch (a.type) {
    case "select":
      return a.user ? {
        ...s,
        sel: clamp(a.index),
        live: false,
        playing: false
      } : {
        ...s,
        sel: clamp(a.index)
      };
    case "step":
      return {
        ...s,
        sel: clamp(s.sel + a.delta),
        live: false,
        playing: false
      };
    case "playPause":
      if (s.playing) return {
        ...s,
        playing: false
      };
      return {
        ...s,
        playing: true,
        live: false,
        sel: s.sel >= count - 1 ? 0 : s.sel
      };
    case "tick":
      if (s.sel >= count - 1) return {
        ...s,
        playing: false
      };
      return {
        ...s,
        sel: s.sel + 1
      };
    case "setSpeed":
      return {
        ...s,
        speed: a.speed
      };
    case "goLive":
      return {
        ...s,
        live: true,
        playing: false,
        sel: clamp(count - 1)
      };
    case "countChanged":
      return {
        ...s,
        sel: s.live ? clamp(count - 1) : clamp(s.sel)
      };
  }
}
function transportKeyAction(key, owned, modified = false) {
  if (owned || modified) return null;
  if (key === "ArrowLeft") return {
    type: "step",
    delta: -1
  };
  if (key === "ArrowRight") return {
    type: "step",
    delta: 1
  };
  if (key === " ") return {
    type: "playPause"
  };
  return null;
}
const log$4 = trace("review");
const SEEK_PAGES = 20;
let gens = 0;
const shownDiff = (h) => h?.shown ? h.diffs[h.shown.hash] : void 0;
function stepsOf(h) {
  const i = h.shown ? h.commits.findIndex((c) => c.hash === h.shown.hash) : -1;
  return {
    newer: i > 0,
    older: i >= 0 && h.shown.parent != null
  };
}
const fresh = (sessionId) => ({
  gen: ++gens,
  sessionId,
  commits: [],
  more: false,
  loading: false,
  loaded: false,
  shown: null,
  file: null,
  diffs: {}
});
function current(cell, sessionId) {
  const h = cell.get();
  if (h?.sessionId === sessionId) return h;
  const next = fresh(sessionId);
  cell.set(next);
  return next;
}
function loadMore({
  cell,
  git
}) {
  const h = cell.get();
  if (!h || h.loading || h.loaded && !h.more) return Promise.resolve();
  cell.set({
    ...h,
    loading: true
  });
  return git.gitLog(h.sessionId, h.commits.length).then((page) => {
    const cur = cell.get();
    if (cur?.gen !== h.gen) return;
    const known = new Set(cur.commits.map((c) => c.hash));
    const added = page.commits.filter((c) => !known.has(c.hash));
    cell.set({
      ...cur,
      commits: [...cur.commits, ...added],
      more: page.more && added.length > 0,
      loading: false,
      loaded: true
    });
    log$4("history.page", {
      n: page.commits.length,
      more: page.more
    });
  }).catch(() => {
    const cur = cell.get();
    if (cur?.gen === h.gen) cell.set({
      ...cur,
      loading: false,
      loaded: true,
      more: false
    });
  });
}
function listHistory(ports, sessionId) {
  const h = ports.cell.get();
  if (h?.sessionId === sessionId && (h.shown || h.loading)) return;
  ports.cell.set(fresh(sessionId));
  void loadMore(ports);
}
async function seek(ports, hash) {
  for (let i = 0; i < SEEK_PAGES; i++) {
    const h = ports.cell.get();
    if (!h || h.shown?.hash !== hash || h.commits.some((c) => c.hash === hash) || h.loaded && !h.more) return;
    await loadMore(ports);
  }
}
function loadDiff({
  cell,
  git
}, h, hash) {
  if (h.diffs[hash]) return;
  git.gitCommitChanges(h.sessionId, hash).then((d) => {
    const cur = cell.get();
    if (cur?.gen === h.gen) cell.set({
      ...cur,
      diffs: {
        ...cur.diffs,
        [hash]: d
      }
    });
  }).catch(() => {
  });
}
function showCommit(ports, sessionId, commit, file = null) {
  const h = current(ports.cell, sessionId);
  log$4("history.show", {
    file: !!file
  });
  ports.cell.set({
    ...h,
    shown: commit,
    file
  });
  loadDiff(ports, h, commit.hash);
  if (!h.loaded && !h.loading) void loadMore(ports).then(() => seek(ports, commit.hash));
  else void seek(ports, commit.hash);
}
function stepCommit(ports, dir) {
  const h = ports.cell.get();
  if (!h?.shown) return;
  const i = h.commits.findIndex((c) => c.hash === h.shown.hash);
  if (i < 0) return;
  const next = h.commits[i + dir];
  if (next) return showCommit(ports, h.sessionId, next);
  if (dir === 1 && h.more) void loadMore(ports).then(() => stepCommit(ports, 1));
}
function leaveHistory({
  cell
}) {
  const h = cell.get();
  if (h?.shown) cell.set({
    ...h,
    shown: null,
    file: null
  });
}
function showFile({
  cell
}, path) {
  const h = cell.get();
  if (h?.shown) cell.set({
    ...h,
    file: path
  });
}
function G(t0) {
  const $ = compilerRuntimeExports.c(5);
  const {
    round,
    sw: t1,
    className,
    children
  } = t0;
  const sw = t1 === void 0 ? 1.4 : t1;
  const t2 = round ? "round" : void 0;
  let t3;
  if ($[0] !== children || $[1] !== className || $[2] !== sw || $[3] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className, viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: sw, strokeLinecap: t2, "aria-hidden": "true", children });
    $[0] = children;
    $[1] = className;
    $[2] = sw;
    $[3] = t2;
    $[4] = t3;
  } else {
    t3 = $[4];
  }
  return t3;
}
const TAG = "M2.5 7l4.2-4.2a1 1 0 01.7-.3H12a1.5 1.5 0 011.5 1.5v4.6a1 1 0 01-.3.7L9 13.5a1 1 0 01-1.4 0L2.5 8.4a1 1 0 010-1.4z";
const RenameGlyph = () => {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsx(G, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M11.5 2.5l2 2L5 13H3v-2l8.5-8.5z" }) });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
};
const ScheduleGlyph = () => {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsxs(G, { round: true, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "8", cy: "8", r: "5.5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 5v3.2l2 1.3" })
    ] });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
};
const TagGlyph = (t0) => {
  const $ = compilerRuntimeExports.c(4);
  const {
    className
  } = t0;
  let t1;
  let t2;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: TAG });
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "10.5", cy: "5.5", r: ".9", fill: "currentColor", stroke: "none" });
    $[0] = t1;
    $[1] = t2;
  } else {
    t1 = $[0];
    t2 = $[1];
  }
  let t3;
  if ($[2] !== className) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsxs(G, { className, children: [
      t1,
      t2
    ] });
    $[2] = className;
    $[3] = t3;
  } else {
    t3 = $[3];
  }
  return t3;
};
const RemoveGroupGlyph = () => {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsxs(G, { round: true, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: TAG }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2 2l12 12" })
    ] });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
};
const NewSessionGlyph = () => {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsx(G, { round: true, sw: 1.5, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 3v10M3 8h10" }) });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
};
const FolderGlyph = () => {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsx(G, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2 4.5A1 1 0 013 3.5h3l1.5 1.5H13a1 1 0 011 1V12a1 1 0 01-1 1H3a1 1 0 01-1-1z" }) });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
};
const TerminalGlyph = () => {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsxs(G, { round: true, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "2", y: "3", width: "12", height: "10", rx: "1.5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M5 6.5l2 1.5-2 1.5M8.5 10H11", strokeLinejoin: "round" })
    ] });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
};
const CopyGlyph = () => {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsxs(G, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "5", y: "5", width: "8.5", height: "8.5", rx: "1.5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M11 5V3.5A1 1 0 0010 2.5H3.5a1 1 0 00-1 1V10a1 1 0 001 1H5" })
    ] });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
};
const MoveToWorkspaceGlyph = () => {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsxs(G, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "2.5", y: "2.5", width: "11", height: "11", rx: "2.5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M6 8h4M8 6l2 2-2 2", strokeLinecap: "round", strokeLinejoin: "round" })
    ] });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
};
const RemoveProjectGlyph = () => {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsxs(G, { round: true, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 8h10" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "8", cy: "8", r: "5.5" })
    ] });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
};
const UngroupedGlyph = () => {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsx(G, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 8h10" }) });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
};
const PlusGlyph = () => {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsx(G, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 3.5v9M3.5 8h9" }) });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
};
const MoveUpGlyph = () => {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsxs(G, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 12.5V3.8" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M4.5 7.3L8 3.8l3.5 3.5" })
    ] });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
};
const MoveDownGlyph = () => {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsxs(G, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 3.5v8.7" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M4.5 8.7L8 12.2l3.5-3.5" })
    ] });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
};
const CompactGlyph = () => {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsxs(G, { round: true, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 8h10" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M6 4.7L8 6.7l2-2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M6 11.3L8 9.3l2 2" })
    ] });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
};
const ArchiveGlyph = () => {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsxs(G, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2.5 4h11v2.5h-11z" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3.7 6.5v7h8.6v-7" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M6.5 9.5h3" })
    ] });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
};
const DeleteGlyph = () => {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsx(G, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 4.5h10M6.4 4.5V3h3.2v1.5M4.8 4.5l.5 9h5.4l.5-9" }) });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
};
const Tick$1 = (t0) => {
  const $ = compilerRuntimeExports.c(3);
  const {
    on,
    held
  } = t0;
  let t1;
  if ($[0] !== held || $[1] !== on) {
    t1 = on || held ? /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: on ? "rm-tick on" : "rm-tick", viewBox: "0 0 12 12", fill: "none", stroke: "currentColor", strokeWidth: 1.8, "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2 6.5L4.8 9 10 3.5" }) }) : null;
    $[0] = held;
    $[1] = on;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  return t1;
};
const OpenFileGlyph = () => {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsxs(G, { round: true, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M9.5 2H4.5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1V5z", strokeLinejoin: "round" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M9.5 2v3h3", strokeLinejoin: "round" })
    ] });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
};
const EditorGlyph = () => {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsxs(G, { round: true, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M9 3.5H4a1 1 0 0 0-1 1V12a1 1 0 0 0 1 1h7.5a1 1 0 0 0 1-1V7.5", strokeLinejoin: "round" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M11.8 3 6.6 8.2v1.9h1.9l5.2-5.2z", strokeLinejoin: "round" })
    ] });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
};
const CompareGlyph = (t0) => {
  const $ = compilerRuntimeExports.c(4);
  const {
    className
  } = t0;
  let t1;
  let t2;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 2.5h3.5v11H3zM9.5 2.5H13v11H9.5z", strokeLinejoin: "round" });
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M4.4 6h.7M4.4 8.5h.7M10.9 6h.7M10.9 10h.7" });
    $[0] = t1;
    $[1] = t2;
  } else {
    t1 = $[0];
    t2 = $[1];
  }
  let t3;
  if ($[2] !== className) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsxs(G, { round: true, className, children: [
      t1,
      t2
    ] });
    $[2] = className;
    $[3] = t3;
  } else {
    t3 = $[3];
  }
  return t3;
};
const HistoryGlyph = () => {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsxs(G, { round: true, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "8", cy: "8", r: "2.6" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 1.5v3.9M8 10.6v3.9" })
    ] });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
};
const IgnoreGlyph = () => {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsxs(G, { round: true, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "8", cy: "8", r: "5.6" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m4.1 4.1 7.8 7.8" })
    ] });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
};
function tipAgo(ts) {
  const m = Math.floor((Date.now() - ts) / 6e4);
  if (m < 1) return "now";
  if (m < 60) return `${m} phút trước`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} giờ trước`;
  return `${Math.floor(h / 24)} ngày trước`;
}
const Tick = () => {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "tick", viewBox: "0 0 12 12", fill: "none", strokeWidth: 1.6, stroke: "currentColor", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2 6.5L4.8 9 10 3.5" }) });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
};
function BranchMenu(t0) {
  const $ = compilerRuntimeExports.c(23);
  const {
    branches,
    selected,
    onPick,
    className
  } = t0;
  const [query, setQuery] = reactExports.useState("");
  const inputRef = reactExports.useRef(null);
  let t1;
  let t2;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = () => inputRef.current?.focus();
    t2 = [];
    $[0] = t1;
    $[1] = t2;
  } else {
    t1 = $[0];
    t2 = $[1];
  }
  reactExports.useEffect(t1, t2);
  let t3;
  let t4;
  let t5;
  let t6;
  let t7;
  if ($[2] !== branches || $[3] !== className || $[4] !== onPick || $[5] !== query || $[6] !== selected) {
    const q = query.trim().toLowerCase();
    const hits = (branches ?? []).filter((b) => b.name.toLowerCase().includes(q));
    t5 = `branch-menu${className ? ` ${className}` : ""}`;
    t6 = "menu";
    let t82;
    if ($[12] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t82 = (e) => setQuery(e.target.value);
      $[12] = t82;
    } else {
      t82 = $[12];
    }
    if ($[13] !== query) {
      t7 = /* @__PURE__ */ jsxRuntimeExports.jsx(FilterField, { icon: true, className: "branch-search", ref: inputRef, value: query, onChange: t82, placeholder: "Tìm nhánh…", "aria-label": "Tìm nhánh" });
      $[13] = query;
      $[14] = t7;
    } else {
      t7 = $[14];
    }
    t3 = "branch-list";
    t4 = branches == null ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "b-empty", children: "Đang tải danh sách nhánh…" }) : hits.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "b-empty", children: "Không có nhánh nào khớp." }) : hits.map((b_0) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: `brow${selected === b_0.name ? " on" : ""}`, role: "menuitem", onClick: () => onPick(b_0.name), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Tick, {}),
      b_0.name,
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "meta", children: b_0.isDefault ? "default" : tipAgo(b_0.lastCommitAt) })
    ] }, b_0.name));
    $[2] = branches;
    $[3] = className;
    $[4] = onPick;
    $[5] = query;
    $[6] = selected;
    $[7] = t3;
    $[8] = t4;
    $[9] = t5;
    $[10] = t6;
    $[11] = t7;
  } else {
    t3 = $[7];
    t4 = $[8];
    t5 = $[9];
    t6 = $[10];
    t7 = $[11];
  }
  let t8;
  if ($[15] !== t3 || $[16] !== t4) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: t3, children: t4 });
    $[15] = t3;
    $[16] = t4;
    $[17] = t8;
  } else {
    t8 = $[17];
  }
  let t9;
  if ($[18] !== t5 || $[19] !== t6 || $[20] !== t7 || $[21] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t5, role: t6, children: [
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
const MORE_PX = 120;
const matches = (c, q) => !q || c.subject.toLowerCase().includes(q) || c.author.toLowerCase().includes(q) || c.hash.startsWith(q);
function CommitRow(t0) {
  const $ = compilerRuntimeExports.c(28);
  const {
    c,
    on,
    hot,
    onHover,
    onPick
  } = t0;
  const t1 = `cp-row${on ? " bật" : ""}${hot ? " hot" : ""}`;
  let t2;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "tick", viewBox: "0 0 12 12", fill: "none", strokeWidth: 1.6, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2 6.5L4.8 9 10 3.5" }) });
    $[0] = t2;
  } else {
    t2 = $[0];
  }
  let t3;
  if ($[1] !== c.subject) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "s", children: c.subject });
    $[1] = c.subject;
    $[2] = t3;
  } else {
    t3 = $[2];
  }
  let t4;
  if ($[3] !== c.author) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "who", children: c.author });
    $[3] = c.author;
    $[4] = t4;
  } else {
    t4 = $[4];
  }
  let t5;
  if ($[5] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(FactDot, {}) });
    $[5] = t5;
  } else {
    t5 = $[5];
  }
  let t6;
  if ($[6] !== c.at) {
    t6 = relAgo(c.at);
    $[6] = c.at;
    $[7] = t6;
  } else {
    t6 = $[7];
  }
  let t7;
  if ($[8] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t6 });
    $[8] = t6;
    $[9] = t7;
  } else {
    t7 = $[9];
  }
  let t8;
  if ($[10] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(FactDot, {}) });
    $[10] = t8;
  } else {
    t8 = $[10];
  }
  let t9;
  if ($[11] !== c.hash) {
    t9 = c.hash.slice(0, 7);
    $[11] = c.hash;
    $[12] = t9;
  } else {
    t9 = $[12];
  }
  let t10;
  if ($[13] !== t9) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: t9 });
    $[13] = t9;
    $[14] = t10;
  } else {
    t10 = $[14];
  }
  let t11;
  if ($[15] !== t10 || $[16] !== t4 || $[17] !== t7) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "m", children: [
      t4,
      t5,
      t7,
      t8,
      t10
    ] });
    $[15] = t10;
    $[16] = t4;
    $[17] = t7;
    $[18] = t11;
  } else {
    t11 = $[18];
  }
  let t12;
  if ($[19] !== t11 || $[20] !== t3) {
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "t", children: [
      t3,
      t11
    ] });
    $[19] = t11;
    $[20] = t3;
    $[21] = t12;
  } else {
    t12 = $[21];
  }
  let t13;
  if ($[22] !== hot || $[23] !== onHover || $[24] !== onPick || $[25] !== t1 || $[26] !== t12) {
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t1, role: "option", "aria-selected": hot, onMouseEnter: onHover, onMouseDown: _temp$8, onClick: onPick, children: [
      t2,
      t12
    ] });
    $[22] = hot;
    $[23] = onHover;
    $[24] = onPick;
    $[25] = t1;
    $[26] = t12;
    $[27] = t13;
  } else {
    t13 = $[27];
  }
  return t13;
}
function _temp$8(e) {
  return e.preventDefault();
}
function CommitPicker(t0) {
  const $ = compilerRuntimeExports.c(45);
  const {
    page,
    shown: shown2,
    empty,
    onMore,
    onPick
  } = t0;
  const [query, setQuery] = reactExports.useState("");
  const [hot, setHot] = reactExports.useState(0);
  const listRef = reactExports.useRef(null);
  let q;
  let t1;
  if ($[0] !== page.commits || $[1] !== query) {
    q = query.trim().toLowerCase();
    t1 = page.commits.filter((c) => matches(c, q));
    $[0] = page.commits;
    $[1] = query;
    $[2] = q;
    $[3] = t1;
  } else {
    q = $[2];
    t1 = $[3];
  }
  const hits = t1;
  let t2;
  if ($[4] !== onMore || $[5] !== page.loading || $[6] !== page.more) {
    t2 = () => {
      const el = listRef.current;
      if (el && page.more && !page.loading && el.scrollTop + el.clientHeight > el.scrollHeight - MORE_PX) {
        onMore();
      }
    };
    $[4] = onMore;
    $[5] = page.loading;
    $[6] = page.more;
    $[7] = t2;
  } else {
    t2 = $[7];
  }
  const near = t2;
  let t3;
  if ($[8] !== page.commits.length || $[9] !== page.loading || $[10] !== page.more) {
    t3 = [page.commits.length, page.more, page.loading];
    $[8] = page.commits.length;
    $[9] = page.loading;
    $[10] = page.more;
    $[11] = t3;
  } else {
    t3 = $[11];
  }
  reactExports.useEffect(near, t3);
  let t4;
  if ($[12] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t4 = () => setHot(0);
    $[12] = t4;
  } else {
    t4 = $[12];
  }
  let t5;
  if ($[13] !== q) {
    t5 = [q];
    $[13] = q;
    $[14] = t5;
  } else {
    t5 = $[14];
  }
  reactExports.useEffect(t4, t5);
  let t6;
  if ($[15] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t6 = () => {
      listRef.current?.querySelector(".cp-row.hot")?.scrollIntoView?.({
        block: "nearest"
      });
    };
    $[15] = t6;
  } else {
    t6 = $[15];
  }
  let t7;
  if ($[16] !== hot) {
    t7 = [hot];
    $[16] = hot;
    $[17] = t7;
  } else {
    t7 = $[17];
  }
  reactExports.useEffect(t6, t7);
  let t8;
  if ($[18] !== hits || $[19] !== hot || $[20] !== onPick) {
    t8 = (e) => {
      if (isComposing(e)) {
        return;
      }
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        e.stopPropagation();
        const step = e.key === "ArrowDown" ? 1 : -1;
        setHot((h) => Math.max(0, Math.min(hits.length - 1, h + step)));
      } else {
        if (e.key === "Enter") {
          e.preventDefault();
          e.stopPropagation();
          const c_0 = hits[hot];
          if (c_0) {
            onPick(c_0);
          }
        }
      }
    };
    $[18] = hits;
    $[19] = hot;
    $[20] = onPick;
    $[21] = t8;
  } else {
    t8 = $[21];
  }
  const onKey = t8;
  const blank = page.loaded && page.commits.length === 0;
  let t9;
  if ($[22] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t9 = (e_1) => setQuery(e_1.target.value);
    $[22] = t9;
  } else {
    t9 = $[22];
  }
  let t10;
  if ($[23] !== onKey || $[24] !== query) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsx(FilterField, { icon: true, className: "cp-find", autoFocus: true, value: query, onChange: t9, onKeyDown: onKey, placeholder: "Tìm commit…", "aria-label": "Tìm commit" });
    $[23] = onKey;
    $[24] = query;
    $[25] = t10;
  } else {
    t10 = $[25];
  }
  let t11;
  if ($[26] !== blank || $[27] !== empty || $[28] !== hits || $[29] !== hot || $[30] !== onPick || $[31] !== page.loaded || $[32] !== page.more || $[33] !== shown2) {
    t11 = blank ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "cp-none", children: empty }) : page.loaded && hits.length === 0 && !page.more ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "cp-none", children: "Không có commit nào khớp." }) : hits.map((c_1, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(CommitRow, { c: c_1, on: c_1.hash === shown2, hot: i === hot, onHover: () => setHot(i), onPick: () => onPick(c_1) }, c_1.hash));
    $[26] = blank;
    $[27] = empty;
    $[28] = hits;
    $[29] = hot;
    $[30] = onPick;
    $[31] = page.loaded;
    $[32] = page.more;
    $[33] = shown2;
    $[34] = t11;
  } else {
    t11 = $[34];
  }
  let t12;
  if ($[35] !== page.loaded || $[36] !== page.loading) {
    t12 = (page.loading || !page.loaded) && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "cp-none", children: "Đang tải…" });
    $[35] = page.loaded;
    $[36] = page.loading;
    $[37] = t12;
  } else {
    t12 = $[37];
  }
  let t13;
  if ($[38] !== near || $[39] !== t11 || $[40] !== t12) {
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "cp-list", ref: listRef, role: "listbox", "aria-label": "Các commit", onScroll: near, children: [
      t11,
      t12
    ] });
    $[38] = near;
    $[39] = t11;
    $[40] = t12;
    $[41] = t13;
  } else {
    t13 = $[41];
  }
  let t14;
  if ($[42] !== t10 || $[43] !== t13) {
    t14 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "cp", onKeyDown: _temp2$3, children: [
      t10,
      t13
    ] });
    $[42] = t10;
    $[43] = t13;
    $[44] = t14;
  } else {
    t14 = $[44];
  }
  return t14;
}
function _temp2$3(e_0) {
  return e_0.key !== "Escape" && e_0.stopPropagation();
}
function useFileCommits(path) {
  const $ = compilerRuntimeExports.c(13);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = {
      commits: [],
      more: false,
      loading: false,
      loaded: false
    };
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  const [page, setPage] = reactExports.useState(t0);
  const busy = reactExports.useRef(false);
  let t1;
  if ($[1] !== path) {
    t1 = (from) => {
      if (busy.current || from.loaded && !from.more) {
        return;
      }
      busy.current = true;
      setPage({
        ...from,
        loading: true
      });
      window.api.gitFileLog(path, from.commits.length).then((p) => setPage({
        commits: [...from.commits, ...p.commits],
        more: p.more && p.commits.length > 0,
        loading: false,
        loaded: true
      })).catch(() => setPage({
        ...from,
        more: false,
        loading: false,
        loaded: true
      })).finally(() => busy.current = false);
    };
    $[1] = path;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  const load = t1;
  let t2;
  if ($[3] !== load) {
    t2 = () => load({
      commits: [],
      more: false,
      loading: false,
      loaded: false
    });
    $[3] = load;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  let t3;
  if ($[5] !== path) {
    t3 = [path];
    $[5] = path;
    $[6] = t3;
  } else {
    t3 = $[6];
  }
  reactExports.useEffect(t2, t3);
  let t4;
  if ($[7] !== load || $[8] !== page) {
    t4 = () => load(page);
    $[7] = load;
    $[8] = page;
    $[9] = t4;
  } else {
    t4 = $[9];
  }
  let t5;
  if ($[10] !== page || $[11] !== t4) {
    t5 = {
      page,
      more: t4
    };
    $[10] = page;
    $[11] = t4;
    $[12] = t5;
  } else {
    t5 = $[12];
  }
  return t5;
}
function pathAncestors(path) {
  const parts = path.split("/").filter(Boolean);
  parts.pop();
  return parts.map((_, i) => parts.slice(0, i + 1).join("/"));
}
const folderOf = (file, ancestors = pathAncestors) => file ? ancestors(file).at(-1) : void 0;
function collapseStep(expanded, anchor, ancestors = pathAncestors) {
  const open = [...expanded];
  const depth = (dir) => ancestors(dir).length + 1;
  const shown2 = (dir) => expanded.has(dir) && ancestors(dir).every((a) => expanded.has(a));
  const chain = anchor ? [...ancestors(anchor), anchor] : [];
  const lit = chain.filter(shown2);
  if (anchor && lit.length === chain.length) return new Set(open.filter((p) => p !== anchor && !p.startsWith(`${anchor}/`)));
  const level = lit.length ? depth(lit.at(-1)) : Math.max(0, ...open.filter(shown2).map(depth));
  return new Set(open.filter((p) => depth(p) < level));
}
function expandStep(expanded, anchor, folders, ancestors = pathAncestors) {
  if (anchor) {
    const chain = [...ancestors(anchor), anchor];
    if (chain.some((d) => !expanded.has(d))) return /* @__PURE__ */ new Set([...expanded, ...chain]);
  }
  const shut = folders.filter((d) => !expanded.has(d) && (!anchor || d.startsWith(`${anchor}/`)) && ancestors(d).every((a) => expanded.has(a)));
  if (!shut.length) return new Set(expanded);
  const depth = (d) => ancestors(d).length;
  const next = Math.min(...shut.map(depth));
  return /* @__PURE__ */ new Set([...expanded, ...shut.filter((d) => depth(d) === next)]);
}
function selectSplitSide(e) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const onLeft = e.clientX < rect.left + rect.width / 2;
  el.classList.toggle("sel-l", onLeft);
  el.classList.toggle("sel-r", !onLeft);
}
const FENCE = /^\s*(```|~~~)/;
const STARTS_BLOCK = /^\s*([-*+]|\d+[.)])\s|^\s*#{1,6}\s/;
const HEADING = /^\s*#{1,6}\s/;
const indentOf = (s) => s.length - s.trimStart().length;
function block(lines) {
  const indent = Math.min(...lines.filter((l) => l.text.trim()).map((l) => indentOf(l.text)));
  const text = (keep) => lines.filter(keep).map((l) => l.text.slice(Math.min(indent, indentOf(l.text)))).join("\n");
  if (lines.every((l) => l.type === "ctx")) return {
    kind: "ctx",
    text: text(() => true),
    indent
  };
  return {
    kind: "chg",
    old: text((l) => l.type !== "add"),
    new: text((l) => l.type !== "del"),
    indent
  };
}
function mdBlocks(rows) {
  const out = [];
  let cur = [];
  let fenced = false;
  const flush = () => {
    if (cur.some((l) => l.text.trim())) out.push(block(cur));
    cur = [];
  };
  for (const l of rows) {
    if (l.type === "hunk") {
      flush();
      out.push({
        kind: "hunk",
        text: l.text
      });
      continue;
    }
    const inRun = l.type !== "ctx" && cur.length > 0 && cur[cur.length - 1].type !== "ctx";
    if (!fenced && !inRun && (!l.text.trim() || STARTS_BLOCK.test(l.text))) flush();
    if (FENCE.test(l.text)) fenced = !fenced;
    cur.push(l);
    if (!fenced && l.type === "ctx" && HEADING.test(l.text)) flush();
  }
  flush();
  return out;
}
function MdBody$1(t0) {
  const $ = compilerRuntimeExports.c(7);
  const {
    text,
    indent
  } = t0;
  let t1;
  if ($[0] !== indent) {
    t1 = indent ? {
      "--mdd-in": indent
    } : void 0;
    $[0] = indent;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const style = t1;
  let t2;
  if ($[2] !== text) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx(MarkdownText, { text, doc: true });
    $[2] = text;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  let t3;
  if ($[4] !== style || $[5] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mdd-md", style, children: t2 });
    $[4] = style;
    $[5] = t2;
    $[6] = t3;
  } else {
    t3 = $[6];
  }
  return t3;
}
function Row(t0) {
  const $ = compilerRuntimeExports.c(9);
  const {
    kind,
    text,
    indent
  } = t0;
  const t1 = `mdd-row ${kind}`;
  const t2 = kind === "add" ? "+" : kind === "del" ? "−" : "";
  let t3;
  if ($[0] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mdd-sign", children: t2 });
    $[0] = t2;
    $[1] = t3;
  } else {
    t3 = $[1];
  }
  let t4;
  if ($[2] !== indent || $[3] !== text) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mdd-body", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MdBody$1, { text, indent }) });
    $[2] = indent;
    $[3] = text;
    $[4] = t4;
  } else {
    t4 = $[4];
  }
  let t5;
  if ($[5] !== t1 || $[6] !== t3 || $[7] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t1, children: [
      t3,
      t4
    ] });
    $[5] = t1;
    $[6] = t3;
    $[7] = t4;
    $[8] = t5;
  } else {
    t5 = $[8];
  }
  return t5;
}
const shown = (text) => text.trim() !== "";
function MdDiff(t0) {
  const $ = compilerRuntimeExports.c(6);
  const {
    hunks
  } = t0;
  let t1;
  if ($[0] !== hunks) {
    t1 = mdBlocks(hunks);
    $[0] = hunks;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const blocks = t1;
  let t2;
  if ($[2] !== blocks) {
    t2 = blocks.map(_temp$7);
    $[2] = blocks;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  let t3;
  if ($[4] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "md-preview md-rich", children: t2 });
    $[4] = t2;
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  return t3;
}
function _temp$7(b, i) {
  return b.kind === "hunk" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mdd-row hunk", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mdd-sign" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mdd-body", children: b.text })
  ] }, i) : b.kind === "ctx" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { kind: "ctx", text: b.text, indent: b.indent }, i) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    shown(b.old) && /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { kind: "del", text: b.old, indent: b.indent }),
    shown(b.new) && /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { kind: "add", text: b.new, indent: b.indent })
  ] }, i);
}
function Cell(t0) {
  const $ = compilerRuntimeExports.c(6);
  const {
    side: side2,
    kind,
    text,
    indent
  } = t0;
  const t1 = `mdd-scell ${side2} ${shown(text) ? kind : "blank"}`;
  let t2;
  if ($[0] !== indent || $[1] !== text) {
    t2 = shown(text) && /* @__PURE__ */ jsxRuntimeExports.jsx(MdBody$1, { text, indent });
    $[0] = indent;
    $[1] = text;
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  let t3;
  if ($[3] !== t1 || $[4] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: t1, children: t2 });
    $[3] = t1;
    $[4] = t2;
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  return t3;
}
function MdSplitDiff(t0) {
  const $ = compilerRuntimeExports.c(6);
  const {
    hunks
  } = t0;
  let t1;
  if ($[0] !== hunks) {
    t1 = mdBlocks(hunks);
    $[0] = hunks;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const blocks = t1;
  let t2;
  if ($[2] !== blocks) {
    t2 = blocks.map(_temp2$2);
    $[2] = blocks;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  let t3;
  if ($[4] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "md-preview md-rich split", onMouseDown: selectSplitSide, children: t2 });
    $[4] = t2;
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  return t3;
}
function _temp2$2(b, i) {
  return b.kind === "hunk" ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mdd-srow hunk", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mdd-scell full", children: b.text }) }, i) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mdd-srow", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Cell, { side: "l", kind: b.kind === "chg" ? "del" : "", text: b.kind === "chg" ? b.old : b.text, indent: b.indent }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Cell, { side: "r", kind: b.kind === "chg" ? "add" : "", text: b.kind === "chg" ? b.new : b.text, indent: b.indent })
  ] }, i);
}
function bodyLines(body) {
  const parts = body.split("\n");
  if (parts.length > 1 && parts[parts.length - 1] === "") parts.pop();
  return parts;
}
function fullFileDiff(body, hunks) {
  const lines = bodyLines(body);
  const addNewNos = /* @__PURE__ */ new Set();
  const delsAfter = /* @__PURE__ */ new Map();
  let cursor = 0;
  for (const h of hunks) {
    if (h.type === "add") {
      if (h.newNo) addNewNos.add(h.newNo);
      cursor = h.newNo ?? cursor;
    } else if (h.type === "ctx") {
      cursor = h.newNo ?? cursor;
    } else if (h.type === "del") {
      const arr = delsAfter.get(cursor) ?? [];
      arr.push(h);
      delsAfter.set(cursor, arr);
    }
  }
  const out = [];
  let oldNo = 1;
  const flushDels = (anchor) => {
    const arr = delsAfter.get(anchor);
    if (!arr) return;
    for (const d of arr) out.push({
      type: "del",
      oldNo: oldNo++,
      text: d.text
    });
  };
  flushDels(0);
  for (let i = 0; i < lines.length; i++) {
    const newNo = i + 1;
    const line = lines[i];
    if (addNewNos.has(newNo)) {
      out.push({
        type: "add",
        newNo,
        text: line
      });
    } else {
      out.push({
        type: "ctx",
        oldNo,
        newNo,
        text: line
      });
      oldNo++;
    }
    flushDels(newNo);
  }
  return out;
}
function lineTokens(text, lang) {
  return toLines(text, lang)[0] ?? [];
}
const TOKEN_CACHE_MAX = 2e4;
const tokenCache = /* @__PURE__ */ new Map();
const isAlwaysPlain = (lang) => !lang || lang === "plain" || lang === "markdown";
function cacheToken(key, toks) {
  tokenCache.set(key, toks);
  for (const k of tokenCache.keys()) {
    if (tokenCache.size <= TOKEN_CACHE_MAX) break;
    tokenCache.delete(k);
  }
}
function makeLineTokenizer(lang, ready) {
  return (text) => {
    const key = `${lang}\0${text}`;
    const cached = tokenCache.get(key);
    if (cached) return cached;
    const toks = lineTokens(text, lang);
    if (isAlwaysPlain(lang) || ready) cacheToken(key, toks);
    return toks;
  };
}
function DiffText(t0) {
  const $ = compilerRuntimeExports.c(15);
  const {
    tokens,
    marks,
    emph
  } = t0;
  if (tokens.length === 0) {
    let t12;
    if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t12 = /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: " " });
      $[0] = t12;
    } else {
      t12 = $[0];
    }
    return t12;
  }
  if (marks && marks.length) {
    let t12;
    if ($[1] !== marks || $[2] !== tokens) {
      t12 = markLine(tokens, marks);
      $[1] = marks;
      $[2] = tokens;
      $[3] = t12;
    } else {
      t12 = $[3];
    }
    let t22;
    if ($[4] !== t12) {
      t22 = /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: t12 });
      $[4] = t12;
      $[5] = t22;
    } else {
      t22 = $[5];
    }
    return t22;
  }
  if (emph && emph.length) {
    let t12;
    if ($[6] !== emph || $[7] !== tokens) {
      t12 = markLine(tokens, emph, "ild");
      $[6] = emph;
      $[7] = tokens;
      $[8] = t12;
    } else {
      t12 = $[8];
    }
    let t22;
    if ($[9] !== t12) {
      t22 = /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: t12 });
      $[9] = t12;
      $[10] = t22;
    } else {
      t22 = $[10];
    }
    return t22;
  }
  let t1;
  if ($[11] !== tokens) {
    t1 = tokens.map(_temp$6);
    $[11] = tokens;
    $[12] = t1;
  } else {
    t1 = $[12];
  }
  let t2;
  if ($[13] !== t1) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: t1 });
    $[13] = t1;
    $[14] = t2;
  } else {
    t2 = $[14];
  }
  return t2;
}
function _temp$6(t, i) {
  return t.cls ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: t.cls, children: t.text }, i) : /* @__PURE__ */ jsxRuntimeExports.jsx(reactExports.Fragment, { children: t.text }, i);
}
function buildChangesTree(files, opts = {}) {
  const compactChains = opts.compact ?? true;
  const root = {
    path: "",
    folders: /* @__PURE__ */ new Map(),
    files: []
  };
  for (const f of files) {
    const segs = f.dir.split("/").filter(Boolean);
    let node = root;
    for (const seg of segs) {
      let child = node.folders.get(seg);
      if (!child) {
        child = {
          seg,
          path: node.path ? `${node.path}/${seg}` : seg,
          folders: /* @__PURE__ */ new Map(),
          files: []
        };
        node.folders.set(seg, child);
      }
      node = child;
    }
    node.files.push(f);
  }
  return convert(root, compactChains).children;
}
function collectFiles(node) {
  return node.files;
}
function collectFolderPaths(nodes) {
  const out = [];
  for (const n of nodes) {
    if (n.kind === "folder") {
      out.push(n.path);
      out.push(...collectFolderPaths(n.children));
    }
  }
  return out;
}
function convert(b, compactChains) {
  const folders = [...b.folders.values()].map((child) => {
    const node = toFolderNode(child, compactChains);
    return compactChains ? compact(node) : node;
  }).sort((a, z) => a.name.localeCompare(z.name));
  const fileNodes = b.files.slice().sort((a, z) => a.fileName.localeCompare(z.fileName)).map((file) => ({
    kind: "file",
    file
  }));
  const additions = folders.reduce((s, n) => s + n.additions, 0) + b.files.reduce((s, f) => s + f.additions, 0);
  const deletions = folders.reduce((s, n) => s + n.deletions, 0) + b.files.reduce((s, f) => s + f.deletions, 0);
  const files = [...folders.flatMap((n) => n.files), ...fileNodes.map((n) => n.file)];
  return {
    children: [...folders, ...fileNodes],
    additions,
    deletions,
    files
  };
}
function toFolderNode(b, compactChains) {
  const {
    children,
    additions,
    deletions,
    files
  } = convert(b, compactChains);
  return {
    kind: "folder",
    name: b.seg,
    path: b.path,
    additions,
    deletions,
    children,
    files
  };
}
function compact(node) {
  let out = node;
  while (out.children.length === 1) {
    const only = out.children[0];
    if (!only || only.kind !== "folder") break;
    out = {
      kind: "folder",
      name: `${out.name}/${only.name}`,
      path: only.path,
      additions: only.additions,
      deletions: only.deletions,
      children: only.children,
      files: only.files
    };
  }
  return out;
}
const FindingMarks = reactExports.createContext(void 0);
function FindingGlyph(t0) {
  const $ = compilerRuntimeExports.c(5);
  const {
    fixing
  } = t0;
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "6", cy: "6", r: "4.6" });
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  let t2;
  if ($[1] !== fixing) {
    t2 = fixing && /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M6 3.6V6l1.6 1.1" });
    $[1] = fixing;
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  let t3;
  if ($[3] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 12 12", fill: "none", stroke: "currentColor", strokeWidth: 1.6, "aria-hidden": "true", children: [
      t1,
      t2
    ] });
    $[3] = t2;
    $[4] = t3;
  } else {
    t3 = $[4];
  }
  return t3;
}
function FindingCount(t0) {
  const $ = compilerRuntimeExports.c(5);
  const {
    path
  } = t0;
  const m = reactExports.useContext(FindingMarks)?.get(path);
  if (!m) {
    return null;
  }
  if (!m.open) {
    let t12;
    if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t12 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "crc-fnd fixing", "data-tip": "Đang được sửa", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FindingGlyph, { fixing: true }) });
      $[0] = t12;
    } else {
      t12 = $[0];
    }
    return t12;
  }
  const t1 = m.open === 1 ? "1 phát hiện đang mở" : `${m.open} phát hiện đang mở`;
  let t2;
  if ($[1] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx(FindingGlyph, {});
    $[1] = t2;
  } else {
    t2 = $[1];
  }
  let t3;
  if ($[2] !== m.open || $[3] !== t1) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "crc-fnd", "data-tip": t1, children: [
      t2,
      m.open
    ] });
    $[2] = m.open;
    $[3] = t1;
    $[4] = t3;
  } else {
    t3 = $[4];
  }
  return t3;
}
const vcsLog = trace("vcs");
const modClass = {
  M: "m",
  A: "a",
  D: "d",
  N: "n",
  R: "r"
};
const modName = {
  M: "Đã sửa",
  A: "Mới · đã theo dõi",
  D: "Đã xóa",
  N: "Mới · chưa theo dõi",
  R: "Đã đổi tên"
};
function formatSizeDelta(bytes = 0) {
  const sign = bytes < 0 ? "−" : "+";
  const kb = Math.abs(bytes) / 1024;
  const val = kb >= 10 ? Math.round(kb) : Math.round(kb * 10) / 10;
  return `${sign}${val} KB`;
}
function useActiveRowRef(active2) {
  const $ = compilerRuntimeExports.c(3);
  const ref = reactExports.useRef(null);
  let t0;
  let t1;
  if ($[0] !== active2) {
    t0 = () => {
      if (active2) {
        ref.current?.scrollIntoView?.({
          block: "nearest"
        });
      }
    };
    t1 = [active2];
    $[0] = active2;
    $[1] = t0;
    $[2] = t1;
  } else {
    t0 = $[1];
    t1 = $[2];
  }
  reactExports.useEffect(t0, t1);
  return ref;
}
const depthStyle = (depth) => ({
  ["--d"]: depth
});
const Mod = (t0) => {
  const $ = compilerRuntimeExports.c(5);
  const {
    f
  } = t0;
  const base = f.conflicted ? "Xung đột" : modName[f.changeType];
  const t1 = `mod ${modClass[f.changeType]}`;
  const t2 = f.binary ? `${base} · nhị phân` : base;
  let t3;
  if ($[0] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx(Facts, { text: t2 });
    $[0] = t2;
    $[1] = t3;
  } else {
    t3 = $[1];
  }
  let t4;
  if ($[2] !== t1 || $[3] !== t3) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: t1, children: t3 });
    $[2] = t1;
    $[3] = t3;
    $[4] = t4;
  } else {
    t4 = $[4];
  }
  return t4;
};
const statusClass = (t) => t === "A" ? " a" : t === "N" ? " n" : t === "D" ? " del" : "";
const rowTitle = (f) => f.changeType === "R" && f.oldPath ? `Đổi tên từ ${f.oldPath}` : f.path;
const PathLabel = (t0) => {
  const $ = compilerRuntimeExports.c(11);
  const {
    f,
    flat
  } = t0;
  let t1;
  let t2;
  if ($[0] !== f) {
    const mark = gitMarkOf(f);
    if ($[3] !== f.fileName) {
      t2 = /* @__PURE__ */ jsxRuntimeExports.jsx(FileTypeIcon, { name: f.fileName });
      $[3] = f.fileName;
      $[4] = t2;
    } else {
      t2 = $[4];
    }
    t1 = mark ? `path ${gitClass(mark)}` : "path";
    $[0] = f;
    $[1] = t1;
    $[2] = t2;
  } else {
    t1 = $[1];
    t2 = $[2];
  }
  const t3 = flat ? f.path : f.fileName;
  let t4;
  if ($[5] !== t1 || $[6] !== t3) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: t1, children: t3 });
    $[5] = t1;
    $[6] = t3;
    $[7] = t4;
  } else {
    t4 = $[7];
  }
  let t5;
  if ($[8] !== t2 || $[9] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t2,
      t4
    ] });
    $[8] = t2;
    $[9] = t4;
    $[10] = t5;
  } else {
    t5 = $[10];
  }
  return t5;
};
function RfileAdd(t0) {
  const $ = compilerRuntimeExports.c(7);
  const {
    path,
    onTrack
  } = t0;
  const t1 = `Thêm ${path} vào quản lý phiên bản`;
  let t2;
  if ($[0] !== onTrack || $[1] !== path) {
    t2 = (e) => {
      e.stopPropagation();
      onTrack(path);
    };
    $[0] = onTrack;
    $[1] = path;
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  let t3;
  if ($[3] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.9, strokeLinecap: "round", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 3.4v9.2M3.4 8h9.2" }) });
    $[3] = t3;
  } else {
    t3 = $[3];
  }
  let t4;
  if ($[4] !== t1 || $[5] !== t2) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "rfile-add", type: "button", "data-tip": "Theo dõi tệp", "aria-label": t1, onClick: t2, children: t3 });
    $[4] = t1;
    $[5] = t2;
    $[6] = t4;
  } else {
    t4 = $[6];
  }
  return t4;
}
const Delta = (t0) => {
  const $ = compilerRuntimeExports.c(5);
  const {
    f
  } = t0;
  let t1;
  if ($[0] !== f.additions || $[1] !== f.binary || $[2] !== f.deletions || $[3] !== f.sizeDelta) {
    t1 = f.binary ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "delta bin", "data-tip": "Thay đổi kích thước", children: formatSizeDelta(f.sizeDelta) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "delta", children: [
      f.additions > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "plus", children: [
        "+",
        f.additions
      ] }),
      f.deletions > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "minus", children: [
        "−",
        f.deletions
      ] })
    ] });
    $[0] = f.additions;
    $[1] = f.binary;
    $[2] = f.deletions;
    $[3] = f.sizeDelta;
    $[4] = t1;
  } else {
    t1 = $[4];
  }
  return t1;
};
function Keep$1(t0) {
  const $ = compilerRuntimeExports.c(21);
  const {
    path,
    commit
  } = t0;
  let t1;
  if ($[0] !== commit.included || $[1] !== path) {
    t1 = commit.included.has(path);
    $[0] = commit.included;
    $[1] = path;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  const inc = t1;
  let t2;
  if ($[3] !== commit || $[4] !== inc || $[5] !== path) {
    t2 = inc && (commit.partial?.(path) ?? false);
    $[3] = commit;
    $[4] = inc;
    $[5] = path;
    $[6] = t2;
  } else {
    t2 = $[6];
  }
  const mixed = t2;
  const on = inc && !mixed;
  let t3;
  if ($[7] !== commit || $[8] !== inc || $[9] !== path) {
    t3 = () => {
      vcsLog("stage.file", {
        path,
        include: !inc
      });
      commit.onToggle(path);
    };
    $[7] = commit;
    $[8] = inc;
    $[9] = path;
    $[10] = t3;
  } else {
    t3 = $[10];
  }
  const toggle = t3;
  const t4 = `keep${on ? " bật" : mixed ? " mixed" : ""}`;
  const t5 = mixed ? "mixed" : on;
  const t6 = `Đưa ${path} vào commit`;
  let t7;
  let t8;
  if ($[11] !== toggle) {
    t7 = (e) => {
      e.stopPropagation();
      toggle();
    };
    t8 = (e_0) => {
      if (e_0.key === "Enter" || e_0.key === " ") {
        e_0.preventDefault();
        e_0.stopPropagation();
        toggle();
      }
    };
    $[11] = toggle;
    $[12] = t7;
    $[13] = t8;
  } else {
    t7 = $[12];
    t8 = $[13];
  }
  let t9;
  if ($[14] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 12 12", fill: "none", stroke: "currentColor", strokeWidth: 2.2, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2 6.5L4.8 9 10 3.5" }) });
    $[14] = t9;
  } else {
    t9 = $[14];
  }
  let t10;
  if ($[15] !== t4 || $[16] !== t5 || $[17] !== t6 || $[18] !== t7 || $[19] !== t8) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: t4, role: "checkbox", "aria-checked": t5, "data-tip": "Đưa vào commit", "aria-label": t6, tabIndex: 0, onClick: t7, onKeyDown: t8, children: t9 });
    $[15] = t4;
    $[16] = t5;
    $[17] = t6;
    $[18] = t7;
    $[19] = t8;
    $[20] = t10;
  } else {
    t10 = $[20];
  }
  return t10;
}
function FolderKeep(t0) {
  const $ = compilerRuntimeExports.c(16);
  const {
    files,
    label,
    commit
  } = t0;
  const included = files.reduce((n, f) => n + (commit.included.has(f.path) ? 1 : 0), 0);
  const state = included === 0 ? "off" : included === files.length ? "on" : "mixed";
  let t1;
  if ($[0] !== commit || $[1] !== files || $[2] !== label || $[3] !== state) {
    t1 = () => {
      const turnOn = state !== "on";
      vcsLog("stage.folder", {
        label,
        count: files.length,
        include: turnOn
      });
      for (const f_0 of files) {
        if (commit.included.has(f_0.path) !== turnOn) {
          commit.onToggle(f_0.path);
        }
      }
    };
    $[0] = commit;
    $[1] = files;
    $[2] = label;
    $[3] = state;
    $[4] = t1;
  } else {
    t1 = $[4];
  }
  const toggle = t1;
  const t2 = `keep${state === "on" ? " bật" : state === "mixed" ? " mixed" : ""}`;
  const t3 = state === "mixed" ? "mixed" : state === "on";
  const t4 = `Stage tất cả trong ${label}`;
  const t5 = `Stage toàn bộ trong ${label}`;
  let t6;
  let t7;
  if ($[5] !== toggle) {
    t6 = (e) => {
      e.stopPropagation();
      toggle();
    };
    t7 = (e_0) => {
      if (e_0.key === "Enter" || e_0.key === " ") {
        e_0.preventDefault();
        e_0.stopPropagation();
        toggle();
      }
    };
    $[5] = toggle;
    $[6] = t6;
    $[7] = t7;
  } else {
    t6 = $[6];
    t7 = $[7];
  }
  let t8;
  if ($[8] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 12 12", fill: "none", stroke: "currentColor", strokeWidth: 2.2, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2 6.5L4.8 9 10 3.5" }) });
    $[8] = t8;
  } else {
    t8 = $[8];
  }
  let t9;
  if ($[9] !== t2 || $[10] !== t3 || $[11] !== t4 || $[12] !== t5 || $[13] !== t6 || $[14] !== t7) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: t2, role: "checkbox", "aria-checked": t3, "data-tip": t4, "aria-label": t5, tabIndex: 0, onClick: t6, onKeyDown: t7, children: t8 });
    $[9] = t2;
    $[10] = t3;
    $[11] = t4;
    $[12] = t5;
    $[13] = t6;
    $[14] = t7;
    $[15] = t9;
  } else {
    t9 = $[15];
  }
  return t9;
}
function fileRowKey(e, path, onOpen, commit) {
  if (e.target !== e.currentTarget || e.key !== "Enter" && e.key !== " ") return;
  e.preventDefault();
  if (e.key === " " && commit) {
    vcsLog("stage.file", {
      path,
      include: !commit.included.has(path),
      via: "space"
    });
    commit.onToggle(path);
  } else onOpen();
}
function FlatRow(t0) {
  const $ = compilerRuntimeExports.c(37);
  const {
    f,
    active: active2,
    onOpen,
    commit
  } = t0;
  const ref = useActiveRowRef(active2);
  const left = commit != null && !commit.included.has(f.path);
  let t1;
  if ($[0] !== f.changeType) {
    t1 = statusClass(f.changeType);
    $[0] = f.changeType;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const cls = `rfile flat${active2 ? " sel" : ""}${t1}${left ? " out" : ""}`;
  const t2 = active2 ? 0 : -1;
  const t3 = f.path;
  let t4;
  if ($[2] !== commit || $[3] !== f.path || $[4] !== onOpen) {
    t4 = (e) => fileRowKey(e, f.path, onOpen, commit);
    $[2] = commit;
    $[3] = f.path;
    $[4] = onOpen;
    $[5] = t4;
  } else {
    t4 = $[5];
  }
  let t5;
  if ($[6] !== f) {
    t5 = rowTitle(f);
    $[6] = f;
    $[7] = t5;
  } else {
    t5 = $[7];
  }
  let t6;
  if ($[8] !== commit || $[9] !== f.path) {
    t6 = commit && /* @__PURE__ */ jsxRuntimeExports.jsx(Keep$1, { path: f.path, commit });
    $[8] = commit;
    $[9] = f.path;
    $[10] = t6;
  } else {
    t6 = $[10];
  }
  let t7;
  let t8;
  if ($[11] !== f) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx(Mod, { f });
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx(PathLabel, { f, flat: true });
    $[11] = f;
    $[12] = t7;
    $[13] = t8;
  } else {
    t7 = $[12];
    t8 = $[13];
  }
  let t9;
  if ($[14] !== f.path) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsx(FindingCount, { path: f.path });
    $[14] = f.path;
    $[15] = t9;
  } else {
    t9 = $[15];
  }
  let t10;
  if ($[16] !== f) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsx(Delta, { f });
    $[16] = f;
    $[17] = t10;
  } else {
    t10 = $[17];
  }
  let t11;
  if ($[18] !== commit || $[19] !== f.changeType || $[20] !== f.path) {
    t11 = commit?.onTrack && f.changeType === "N" && /* @__PURE__ */ jsxRuntimeExports.jsx(RfileAdd, { path: f.path, onTrack: commit.onTrack });
    $[18] = commit;
    $[19] = f.changeType;
    $[20] = f.path;
    $[21] = t11;
  } else {
    t11 = $[21];
  }
  let t12;
  if ($[22] !== active2 || $[23] !== cls || $[24] !== f.path || $[25] !== onOpen || $[26] !== ref || $[27] !== t10 || $[28] !== t11 || $[29] !== t2 || $[30] !== t4 || $[31] !== t5 || $[32] !== t6 || $[33] !== t7 || $[34] !== t8 || $[35] !== t9) {
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref, className: cls, role: "option", "aria-selected": active2, tabIndex: t2, "data-path": t3, onClick: onOpen, onKeyDown: t4, "data-tip": t5, children: [
      t6,
      t7,
      t8,
      t9,
      t10,
      t11
    ] });
    $[22] = active2;
    $[23] = cls;
    $[24] = f.path;
    $[25] = onOpen;
    $[26] = ref;
    $[27] = t10;
    $[28] = t11;
    $[29] = t2;
    $[30] = t4;
    $[31] = t5;
    $[32] = t6;
    $[33] = t7;
    $[34] = t8;
    $[35] = t9;
    $[36] = t12;
  } else {
    t12 = $[36];
  }
  return t12;
}
function TreeFileRow(t0) {
  const $ = compilerRuntimeExports.c(41);
  const {
    f,
    depth,
    active: active2,
    onOpen,
    commit
  } = t0;
  const ref = useActiveRowRef(active2);
  const left = commit != null && !commit.included.has(f.path);
  let t1;
  if ($[0] !== f.changeType) {
    t1 = statusClass(f.changeType);
    $[0] = f.changeType;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const cls = `rfile${active2 ? " sel" : ""}${t1}${left ? " out" : ""}`;
  const t2 = depth + 1;
  const t3 = active2 ? 0 : -1;
  const t4 = f.path;
  let t5;
  if ($[2] !== depth) {
    t5 = depthStyle(depth);
    $[2] = depth;
    $[3] = t5;
  } else {
    t5 = $[3];
  }
  let t6;
  if ($[4] !== commit || $[5] !== f.path || $[6] !== onOpen) {
    t6 = (e) => fileRowKey(e, f.path, onOpen, commit);
    $[4] = commit;
    $[5] = f.path;
    $[6] = onOpen;
    $[7] = t6;
  } else {
    t6 = $[7];
  }
  let t7;
  if ($[8] !== f) {
    t7 = rowTitle(f);
    $[8] = f;
    $[9] = t7;
  } else {
    t7 = $[9];
  }
  let t8;
  if ($[10] !== commit || $[11] !== f.path) {
    t8 = commit && /* @__PURE__ */ jsxRuntimeExports.jsx(Keep$1, { path: f.path, commit });
    $[10] = commit;
    $[11] = f.path;
    $[12] = t8;
  } else {
    t8 = $[12];
  }
  let t10;
  let t9;
  if ($[13] !== f) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsx(Mod, { f });
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsx(PathLabel, { f, flat: false });
    $[13] = f;
    $[14] = t10;
    $[15] = t9;
  } else {
    t10 = $[14];
    t9 = $[15];
  }
  let t11;
  if ($[16] !== f.path) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsx(FindingCount, { path: f.path });
    $[16] = f.path;
    $[17] = t11;
  } else {
    t11 = $[17];
  }
  let t12;
  if ($[18] !== f) {
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsx(Delta, { f });
    $[18] = f;
    $[19] = t12;
  } else {
    t12 = $[19];
  }
  let t13;
  if ($[20] !== commit || $[21] !== f.changeType || $[22] !== f.path) {
    t13 = commit?.onTrack && f.changeType === "N" && /* @__PURE__ */ jsxRuntimeExports.jsx(RfileAdd, { path: f.path, onTrack: commit.onTrack });
    $[20] = commit;
    $[21] = f.changeType;
    $[22] = f.path;
    $[23] = t13;
  } else {
    t13 = $[23];
  }
  let t14;
  if ($[24] !== active2 || $[25] !== cls || $[26] !== f.path || $[27] !== onOpen || $[28] !== ref || $[29] !== t10 || $[30] !== t11 || $[31] !== t12 || $[32] !== t13 || $[33] !== t2 || $[34] !== t3 || $[35] !== t5 || $[36] !== t6 || $[37] !== t7 || $[38] !== t8 || $[39] !== t9) {
    t14 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref, className: cls, role: "treeitem", "aria-level": t2, "aria-selected": active2, tabIndex: t3, "data-path": t4, style: t5, onClick: onOpen, onKeyDown: t6, "data-tip": t7, children: [
      t8,
      t9,
      t10,
      t11,
      t12,
      t13
    ] });
    $[24] = active2;
    $[25] = cls;
    $[26] = f.path;
    $[27] = onOpen;
    $[28] = ref;
    $[29] = t10;
    $[30] = t11;
    $[31] = t12;
    $[32] = t13;
    $[33] = t2;
    $[34] = t3;
    $[35] = t5;
    $[36] = t6;
    $[37] = t7;
    $[38] = t8;
    $[39] = t9;
    $[40] = t14;
  } else {
    t14 = $[40];
  }
  return t14;
}
function FolderRow(t0) {
  const $ = compilerRuntimeExports.c(67);
  const {
    node,
    depth,
    collapsed,
    toggle,
    selectedPath,
    onSelect,
    commit
  } = t0;
  let t1;
  if ($[0] !== collapsed || $[1] !== node.path) {
    t1 = collapsed.has(node.path);
    $[0] = collapsed;
    $[1] = node.path;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  const open = !t1;
  const picked = selectedPath === node.path;
  let leaf;
  let t10;
  let t11;
  let t12;
  let t13;
  let t14;
  let t15;
  let t16;
  let t2;
  let t3;
  let t4;
  let t5;
  let t6;
  let t7;
  let t8;
  let t9;
  if ($[3] !== commit || $[4] !== depth || $[5] !== node || $[6] !== open || $[7] !== picked || $[8] !== toggle) {
    const segs = node.name.split("/");
    leaf = segs.pop() ?? node.name;
    t2 = `dir-row${open ? " open" : ""}${picked ? " sel" : ""}`;
    t3 = "treeitem";
    t4 = open;
    t5 = picked;
    t6 = depth + 1;
    t7 = -1;
    t8 = node.path;
    if ($[25] !== depth) {
      t9 = depthStyle(depth);
      $[25] = depth;
      $[26] = t9;
    } else {
      t9 = $[26];
    }
    if ($[27] !== node.path || $[28] !== toggle) {
      t10 = () => toggle(node.path);
      t11 = (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle(node.path);
        }
      };
      $[27] = node.path;
      $[28] = toggle;
      $[29] = t10;
      $[30] = t11;
    } else {
      t10 = $[29];
      t11 = $[30];
    }
    t12 = node.path;
    if ($[31] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t13 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 10 10", fill: "none", stroke: "currentColor", strokeWidth: 1.5, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 1.5L7 5l-4 3.5" }) });
      $[31] = t13;
    } else {
      t13 = $[31];
    }
    if ($[32] !== commit || $[33] !== node) {
      t14 = commit && /* @__PURE__ */ jsxRuntimeExports.jsx(FolderKeep, { files: collectFiles(node), label: node.path, commit });
      $[32] = commit;
      $[33] = node;
      $[34] = t14;
    } else {
      t14 = $[34];
    }
    if ($[35] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t15 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "dir-ico", viewBox: "0 0 14 14", fill: "none", stroke: "currentColor", strokeWidth: 1.2, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2 4.2h3.2l1.1 1.3H12v6.3H2z" }) });
      $[35] = t15;
    } else {
      t15 = $[35];
    }
    t16 = segs.map(_temp$5);
    $[3] = commit;
    $[4] = depth;
    $[5] = node;
    $[6] = open;
    $[7] = picked;
    $[8] = toggle;
    $[9] = leaf;
    $[10] = t10;
    $[11] = t11;
    $[12] = t12;
    $[13] = t13;
    $[14] = t14;
    $[15] = t15;
    $[16] = t16;
    $[17] = t2;
    $[18] = t3;
    $[19] = t4;
    $[20] = t5;
    $[21] = t6;
    $[22] = t7;
    $[23] = t8;
    $[24] = t9;
  } else {
    leaf = $[9];
    t10 = $[10];
    t11 = $[11];
    t12 = $[12];
    t13 = $[13];
    t14 = $[14];
    t15 = $[15];
    t16 = $[16];
    t2 = $[17];
    t3 = $[18];
    t4 = $[19];
    t5 = $[20];
    t6 = $[21];
    t7 = $[22];
    t8 = $[23];
    t9 = $[24];
  }
  let t17;
  if ($[36] !== leaf) {
    t17 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "fc-leaf", children: leaf });
    $[36] = leaf;
    $[37] = t17;
  } else {
    t17 = $[37];
  }
  let t18;
  if ($[38] !== t10 || $[39] !== t11 || $[40] !== t12 || $[41] !== t13 || $[42] !== t14 || $[43] !== t15 || $[44] !== t16 || $[45] !== t17 || $[46] !== t2 || $[47] !== t3 || $[48] !== t4 || $[49] !== t5 || $[50] !== t6 || $[51] !== t7 || $[52] !== t8 || $[53] !== t9) {
    t18 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t2, role: t3, "aria-expanded": t4, "aria-selected": t5, "aria-level": t6, tabIndex: t7, "data-dir": t8, style: t9, onClick: t10, onKeyDown: t11, "data-tip": t12, children: [
      t13,
      t14,
      t15,
      t16,
      t17
    ] });
    $[38] = t10;
    $[39] = t11;
    $[40] = t12;
    $[41] = t13;
    $[42] = t14;
    $[43] = t15;
    $[44] = t16;
    $[45] = t17;
    $[46] = t2;
    $[47] = t3;
    $[48] = t4;
    $[49] = t5;
    $[50] = t6;
    $[51] = t7;
    $[52] = t8;
    $[53] = t9;
    $[54] = t18;
  } else {
    t18 = $[54];
  }
  let t19;
  if ($[55] !== collapsed || $[56] !== commit || $[57] !== depth || $[58] !== node.children || $[59] !== onSelect || $[60] !== open || $[61] !== selectedPath || $[62] !== toggle) {
    t19 = open && node.children.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { role: "group", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TreeNodes, { nodes: node.children, depth: depth + 1, collapsed, toggle, selectedPath, onSelect, commit }) });
    $[55] = collapsed;
    $[56] = commit;
    $[57] = depth;
    $[58] = node.children;
    $[59] = onSelect;
    $[60] = open;
    $[61] = selectedPath;
    $[62] = toggle;
    $[63] = t19;
  } else {
    t19 = $[63];
  }
  let t20;
  if ($[64] !== t18 || $[65] !== t19) {
    t20 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t18,
      t19
    ] });
    $[64] = t18;
    $[65] = t19;
    $[66] = t20;
  } else {
    t20 = $[66];
  }
  return t20;
}
function _temp$5(s, i) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(reactExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "fc-dim", children: s }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "fc-sep", children: "/" })
  ] }, i);
}
function TreeNodes(t0) {
  const $ = compilerRuntimeExports.c(17);
  const {
    nodes,
    depth,
    collapsed,
    toggle,
    selectedPath,
    onSelect,
    commit
  } = t0;
  let t1;
  if ($[0] !== collapsed || $[1] !== commit || $[2] !== depth || $[3] !== nodes || $[4] !== onSelect || $[5] !== selectedPath || $[6] !== toggle) {
    let t22;
    if ($[8] !== collapsed || $[9] !== commit || $[10] !== depth || $[11] !== onSelect || $[12] !== selectedPath || $[13] !== toggle) {
      t22 = (node) => node.kind === "folder" ? /* @__PURE__ */ jsxRuntimeExports.jsx(FolderRow, { node, depth, collapsed, toggle, selectedPath, onSelect, commit }, `d:${node.path}`) : /* @__PURE__ */ jsxRuntimeExports.jsx(TreeFileRow, { f: node.file, depth, active: selectedPath === node.file.path, onOpen: () => onSelect(node.file), commit }, node.file.path);
      $[8] = collapsed;
      $[9] = commit;
      $[10] = depth;
      $[11] = onSelect;
      $[12] = selectedPath;
      $[13] = toggle;
      $[14] = t22;
    } else {
      t22 = $[14];
    }
    t1 = nodes.map(t22);
    $[0] = collapsed;
    $[1] = commit;
    $[2] = depth;
    $[3] = nodes;
    $[4] = onSelect;
    $[5] = selectedPath;
    $[6] = toggle;
    $[7] = t1;
  } else {
    t1 = $[7];
  }
  let t2;
  if ($[15] !== t1) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: t1 });
    $[15] = t1;
    $[16] = t2;
  } else {
    t2 = $[16];
  }
  return t2;
}
function TreeControls(t0) {
  const $ = compilerRuntimeExports.c(30);
  const {
    view,
    onView,
    folders,
    filter,
    untracked
  } = t0;
  const btn = reactExports.useRef(null);
  const refocus = reactExports.useRef(false);
  let t1;
  let t2;
  if ($[0] !== filter.open) {
    t1 = () => {
      if (filter.open || !refocus.current) {
        return;
      }
      refocus.current = false;
      btn.current?.focus();
    };
    t2 = [filter.open];
    $[0] = filter.open;
    $[1] = t1;
    $[2] = t2;
  } else {
    t1 = $[1];
    t2 = $[2];
  }
  reactExports.useEffect(t1, t2);
  let t3;
  if ($[3] !== filter) {
    t3 = (returnFocus) => {
      refocus.current = returnFocus;
      filter.close();
    };
    $[3] = filter;
    $[4] = t3;
  } else {
    t3 = $[4];
  }
  const close = t3;
  const t4 = view === "folder" ? "on" : "";
  const t5 = view === "folder";
  let t6;
  if ($[5] !== onView) {
    t6 = () => onView("folder");
    $[5] = onView;
    $[6] = t6;
  } else {
    t6 = $[6];
  }
  let t7;
  if ($[7] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.35, strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2 4.6h4l1.4 1.6H14v7.2H2z" }) });
    $[7] = t7;
  } else {
    t7 = $[7];
  }
  let t8;
  if ($[8] !== t4 || $[9] !== t5 || $[10] !== t6) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: t4, "aria-pressed": t5, "data-tip": "Cây thư mục", "aria-label": "Cây thư mục", onClick: t6, children: t7 });
    $[8] = t4;
    $[9] = t5;
    $[10] = t6;
    $[11] = t8;
  } else {
    t8 = $[11];
  }
  const t9 = view === "flat" ? "on" : "";
  const t10 = view === "flat";
  let t11;
  if ($[12] !== onView) {
    t11 = () => onView("flat");
    $[12] = onView;
    $[13] = t11;
  } else {
    t11 = $[13];
  }
  let t12;
  if ($[14] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2.7 4.5h10.6M2.7 8h10.6M2.7 11.5h10.6" }) });
    $[14] = t12;
  } else {
    t12 = $[14];
  }
  let t13;
  if ($[15] !== t10 || $[16] !== t11 || $[17] !== t9) {
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: t9, "aria-pressed": t10, "data-tip": "Danh sách phẳng", "aria-label": "Danh sách phẳng", onClick: t11, children: t12 });
    $[15] = t10;
    $[16] = t11;
    $[17] = t9;
    $[18] = t13;
  } else {
    t13 = $[18];
  }
  let t14;
  if ($[19] !== t13 || $[20] !== t8) {
    t14 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "seg tree-view", role: "group", "aria-label": "Chế độ xem danh sách tệp", children: [
      t8,
      t13
    ] });
    $[19] = t13;
    $[20] = t8;
    $[21] = t14;
  } else {
    t14 = $[21];
  }
  let t15;
  if ($[22] !== close || $[23] !== filter || $[24] !== folders || $[25] !== untracked) {
    t15 = filter.open ? /* @__PURE__ */ jsxRuntimeExports.jsx(FilterField, { icon: true, className: "tree-filter", autoFocus: true, value: filter.query, placeholder: "Lọc theo tên…", "aria-label": "Lọc tệp và thư mục theo tên", onChange: (e) => filter.setQuery(e.target.value), onKeyDown: (e_0) => {
      if (e_0.key !== "Escape" || isComposing(e_0)) {
        return;
      }
      e_0.preventDefault();
      e_0.stopPropagation();
      close(true);
    }, onClear: () => close(true), onBlur: () => !filter.query.trim() && close(false) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tree-tools", children: [
      untracked.has && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "tree-collapse untracked-btn", "aria-pressed": untracked.hidden, "data-tip": untracked.hidden ? "Hiện tệp chưa theo dõi" : "Ẩn tệp chưa theo dõi", "aria-label": untracked.hidden ? "Hiện tệp chưa theo dõi (tệp mới)" : "Ẩn tệp chưa theo dõi (tệp mới)", onClick: untracked.toggle, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M4 2h5l3 3v9H4z" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M6.3 9.3h3.4M8 7.6v3.4" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { className: "uf-slash", d: "M2.6 13.4 13.4 2.6" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { ref: btn, className: "tree-collapse tree-filter-btn", "data-tip": "Lọc theo tên", "aria-label": "Lọc tệp và thư mục theo tên", onClick: filter.onOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "7", cy: "7", r: "4.3" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M10.2 10.2 14 14" })
      ] }) }),
      folders.show && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "tree-collapse tree-fold", "data-tip": "Thu gọn", "aria-label": "Thu gọn", disabled: !folders.canCollapse, onClick: folders.onCollapse, children: /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M4 3l4 3 4-3M4 13l4-3 4 3" }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "tree-collapse tree-unfold", "data-tip": "Mở rộng", "aria-label": "Mở rộng", disabled: !folders.canExpand, onClick: folders.onExpand, children: /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M4 6l4-3 4 3M4 10l4 3 4-3" }) }) })
      ] })
    ] });
    $[22] = close;
    $[23] = filter;
    $[24] = folders;
    $[25] = untracked;
    $[26] = t15;
  } else {
    t15 = $[26];
  }
  let t16;
  if ($[27] !== t14 || $[28] !== t15) {
    t16 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tree-view-row", children: [
      t14,
      t15
    ] });
    $[27] = t14;
    $[28] = t15;
    $[29] = t16;
  } else {
    t16 = $[29];
  }
  return t16;
}
const log$3 = trace("changes");
const VIEW_KEY = "changesFileView";
const loadView = () => localStorage.getItem(VIEW_KEY) === "folder" ? "folder" : "flat";
const NO_COLLAPSE = /* @__PURE__ */ new Set();
function ChangesBrowser(t0) {
  const $ = compilerRuntimeExports.c(103);
  const {
    files,
    selectedPath,
    onSelect: onSelectProp,
    commit: t1,
    onRowContext,
    marks
  } = t0;
  const commit = t1 === void 0 ? null : t1;
  const [view, setView] = reactExports.useState(loadView);
  let t2;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = /* @__PURE__ */ new Set();
    $[0] = t2;
  } else {
    t2 = $[0];
  }
  const [collapsed, setCollapsed] = reactExports.useState(t2);
  const [filterOpen, setFilterOpen] = reactExports.useState(false);
  const [query, setQuery] = reactExports.useState("");
  const [hideUntracked, setHideUntracked] = reactExports.useState(false);
  const [selectedDir, setSelectedDir] = reactExports.useState(void 0);
  let t3;
  if ($[1] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = () => setSelectedDir(void 0);
    $[1] = t3;
  } else {
    t3 = $[1];
  }
  let t4;
  if ($[2] !== selectedPath) {
    t4 = [selectedPath];
    $[2] = selectedPath;
    $[3] = t4;
  } else {
    t4 = $[3];
  }
  reactExports.useEffect(t3, t4);
  let t5;
  if ($[4] !== onSelectProp || $[5] !== view) {
    t5 = (f) => {
      log$3("file.open", {
        path: f.path,
        view
      });
      setSelectedDir(void 0);
      onSelectProp(f);
    };
    $[4] = onSelectProp;
    $[5] = view;
    $[6] = t5;
  } else {
    t5 = $[6];
  }
  const onSelect = t5;
  let t6;
  if ($[7] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t6 = (v) => {
      log$3("view.toggle", {
        view: v
      });
      setView(v);
      localStorage.setItem(VIEW_KEY, v);
    };
    $[7] = t6;
  } else {
    t6 = $[7];
  }
  const setViewPersist = t6;
  let t7;
  if ($[8] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t7 = (path) => setCollapsed((prev) => {
      const next = new Set(prev);
      const collapsing = !next.has(path);
      next.has(path) ? next.delete(path) : next.add(path);
      log$3("folder.toggle", {
        path,
        collapsed: collapsing
      });
      return next;
    });
    $[8] = t7;
  } else {
    t7 = $[8];
  }
  const toggleFolder = t7;
  let t8;
  if ($[9] !== query) {
    t8 = query.trim().toLowerCase();
    $[9] = query;
    $[10] = t8;
  } else {
    t8 = $[10];
  }
  const q = t8;
  let t9;
  if ($[11] !== files) {
    t9 = files.some(_temp$4);
    $[11] = files;
    $[12] = t9;
  } else {
    t9 = $[12];
  }
  const hasUntracked = t9;
  let t10;
  if ($[13] !== files || $[14] !== hideUntracked) {
    t10 = hideUntracked ? files.filter(_temp2$1) : files;
    $[13] = files;
    $[14] = hideUntracked;
    $[15] = t10;
  } else {
    t10 = $[15];
  }
  let list = t10;
  if (q) {
    let t112;
    if ($[16] !== list || $[17] !== q) {
      let t122;
      if ($[19] !== q) {
        t122 = (f_2) => f_2.path.toLowerCase().includes(q);
        $[19] = q;
        $[20] = t122;
      } else {
        t122 = $[20];
      }
      t112 = list.filter(t122);
      $[16] = list;
      $[17] = q;
      $[18] = t112;
    } else {
      t112 = $[18];
    }
    list = t112;
  }
  const shownFiles = list;
  let t11;
  if ($[21] !== shownFiles || $[22] !== view) {
    t11 = view === "folder" ? buildChangesTree(shownFiles, {
      compact: true
    }) : [];
    $[21] = shownFiles;
    $[22] = view;
    $[23] = t11;
  } else {
    t11 = $[23];
  }
  const tree = t11;
  let t12;
  if ($[24] !== tree) {
    t12 = collectFolderPaths(tree);
    $[24] = tree;
    $[25] = t12;
  } else {
    t12 = $[25];
  }
  const allFolders = t12;
  let t13;
  if ($[26] !== commit || $[27] !== files) {
    t13 = commit ? files.filter((f_3) => commit.included.has(f_3.path)).length : 0;
    $[26] = commit;
    $[27] = files;
    $[28] = t13;
  } else {
    t13 = $[28];
  }
  const includedCount = t13;
  const treeCollapsed = q ? NO_COLLAPSE : collapsed;
  const noMatch = !!q && shownFiles.length === 0;
  let ancestors;
  let open;
  let t14;
  if ($[29] !== allFolders || $[30] !== collapsed || $[31] !== selectedDir) {
    let t152;
    if ($[35] !== collapsed) {
      t152 = (d) => !collapsed.has(d);
      $[35] = collapsed;
      $[36] = t152;
    } else {
      t152 = $[36];
    }
    open = new Set(allFolders.filter(t152));
    let t162;
    if ($[37] !== allFolders) {
      t162 = (p) => allFolders.filter((d_0) => p.startsWith(`${d_0}/`));
      $[37] = allFolders;
      $[38] = t162;
    } else {
      t162 = $[38];
    }
    ancestors = t162;
    t14 = expandStep(open, selectedDir, allFolders, ancestors);
    $[29] = allFolders;
    $[30] = collapsed;
    $[31] = selectedDir;
    $[32] = ancestors;
    $[33] = open;
    $[34] = t14;
  } else {
    ancestors = $[32];
    open = $[33];
    t14 = $[34];
  }
  const toExpand = t14;
  let t15;
  if ($[39] !== allFolders) {
    t15 = (keep) => setCollapsed(new Set(allFolders.filter((d_1) => !keep.has(d_1))));
    $[39] = allFolders;
    $[40] = t15;
  } else {
    t15 = $[40];
  }
  const openOnly = t15;
  let t16;
  if ($[41] !== ancestors || $[42] !== open || $[43] !== openOnly || $[44] !== selectedDir || $[45] !== selectedPath) {
    t16 = () => {
      log$3("folder.collapse", {
        open: open.size
      });
      openOnly(collapseStep(open, selectedDir ?? folderOf(selectedPath, ancestors), ancestors));
    };
    $[41] = ancestors;
    $[42] = open;
    $[43] = openOnly;
    $[44] = selectedDir;
    $[45] = selectedPath;
    $[46] = t16;
  } else {
    t16 = $[46];
  }
  const collapseFolders = t16;
  let t17;
  if ($[47] !== open.size || $[48] !== openOnly || $[49] !== toExpand) {
    t17 = () => {
      log$3("folder.expand", {
        open: open.size
      });
      openOnly(toExpand);
    };
    $[47] = open.size;
    $[48] = openOnly;
    $[49] = toExpand;
    $[50] = t17;
  } else {
    t17 = $[50];
  }
  const expandFolders = t17;
  let t18;
  if ($[51] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t18 = () => {
      log$3("filter.toggle", {
        open: true
      });
      setFilterOpen(true);
    };
    $[51] = t18;
  } else {
    t18 = $[51];
  }
  const openFilter = t18;
  let t19;
  if ($[52] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t19 = () => {
      log$3("filter.toggle", {
        open: false
      });
      setQuery("");
      setFilterOpen(false);
    };
    $[52] = t19;
  } else {
    t19 = $[52];
  }
  const closeFilter = t19;
  let t20;
  if ($[53] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t20 = () => setHideUntracked(_temp3);
    $[53] = t20;
  } else {
    t20 = $[53];
  }
  const toggleUntracked = t20;
  let t21;
  if ($[54] !== onRowContext) {
    t21 = (e) => {
      if (!onRowContext) {
        return;
      }
      const row = e.target.closest(".rfile, .dir-row");
      const path_0 = row?.dataset.path ?? row?.dataset.dir;
      if (!row || path_0 === void 0) {
        return;
      }
      e.preventDefault();
      onRowContext({
        pos: {
          x: e.clientX,
          y: e.clientY
        },
        path: path_0,
        kind: row.classList.contains("dir-row") ? "dir" : "file"
      });
    };
    $[54] = onRowContext;
    $[55] = t21;
  } else {
    t21 = $[55];
  }
  const onCtx = t21;
  const railRef = reactExports.useRef(null);
  let t22;
  if ($[56] !== files) {
    t22 = new Map(files.map(_temp4));
    $[56] = files;
    $[57] = t22;
  } else {
    t22 = $[57];
  }
  const byPath = t22;
  let t23;
  if ($[58] !== byPath || $[59] !== onSelect) {
    t23 = (e_0) => {
      const rail = railRef.current;
      if (!rail || e_0.altKey || isCmdOrCtrl(e_0)) {
        return;
      }
      if (e_0.key === "ArrowLeft" || e_0.key === "ArrowRight") {
        foldKey(e_0, toggleFolder);
      } else {
        travelKey(e_0, rail, (path_1) => {
          const f_5 = byPath.get(path_1);
          if (f_5) {
            onSelect(f_5);
          }
        });
      }
    };
    $[58] = byPath;
    $[59] = onSelect;
    $[60] = t23;
  } else {
    t23 = $[60];
  }
  const onRailKey = t23;
  const t24 = view === "folder" && allFolders.length > 0;
  const t25 = open.size > 0;
  const t26 = toExpand.size > open.size;
  let t27;
  if ($[61] !== collapseFolders || $[62] !== expandFolders || $[63] !== t24 || $[64] !== t25 || $[65] !== t26) {
    t27 = {
      show: t24,
      canCollapse: t25,
      canExpand: t26,
      onCollapse: collapseFolders,
      onExpand: expandFolders
    };
    $[61] = collapseFolders;
    $[62] = expandFolders;
    $[63] = t24;
    $[64] = t25;
    $[65] = t26;
    $[66] = t27;
  } else {
    t27 = $[66];
  }
  let t28;
  if ($[67] !== filterOpen || $[68] !== query) {
    t28 = {
      open: filterOpen,
      query,
      setQuery,
      onOpen: openFilter,
      close: closeFilter
    };
    $[67] = filterOpen;
    $[68] = query;
    $[69] = t28;
  } else {
    t28 = $[69];
  }
  let t29;
  if ($[70] !== hasUntracked || $[71] !== hideUntracked) {
    t29 = {
      has: hasUntracked,
      hidden: hideUntracked,
      toggle: toggleUntracked
    };
    $[70] = hasUntracked;
    $[71] = hideUntracked;
    $[72] = t29;
  } else {
    t29 = $[72];
  }
  let t30;
  if ($[73] !== t27 || $[74] !== t28 || $[75] !== t29 || $[76] !== view) {
    t30 = /* @__PURE__ */ jsxRuntimeExports.jsx(TreeControls, { view, onView: setViewPersist, folders: t27, filter: t28, untracked: t29 });
    $[73] = t27;
    $[74] = t28;
    $[75] = t29;
    $[76] = view;
    $[77] = t30;
  } else {
    t30 = $[77];
  }
  let t31;
  if ($[78] !== commit || $[79] !== files.length || $[80] !== includedCount) {
    t31 = commit && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tree-lbl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "lbl", children: "Đưa vào commit" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "n", children: [
        includedCount,
        " trên ",
        files.length
      ] }),
      commit.setAll && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "keep-bulk", onClick: () => commit.setAll(includedCount < files.length), "data-tip": includedCount < files.length ? "Chọn tất cả" : "Bỏ chọn tất cả", children: includedCount < files.length ? "all" : "none" })
    ] });
    $[78] = commit;
    $[79] = files.length;
    $[80] = includedCount;
    $[81] = t31;
  } else {
    t31 = $[81];
  }
  let t32;
  if ($[82] !== commit || $[83] !== noMatch || $[84] !== onRailKey || $[85] !== onSelect || $[86] !== selectedDir || $[87] !== selectedPath || $[88] !== shownFiles || $[89] !== tree || $[90] !== treeCollapsed || $[91] !== view) {
    t32 = noMatch ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tf-none", children: "Không có tệp hoặc thư mục nào khớp." }) : view === "folder" ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rfiles tree", role: "tree", "aria-label": "Tệp thay đổi theo thư mục", ref: railRef, onKeyDown: onRailKey, children: /* @__PURE__ */ jsxRuntimeExports.jsx(TreeNodes, { nodes: tree, depth: 0, collapsed: treeCollapsed, toggle: (path_2) => {
      toggleFolder(path_2);
      setSelectedDir(path_2);
    }, selectedPath: selectedDir ?? selectedPath, onSelect, commit }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rfiles", role: "listbox", "aria-label": "Các tệp đã thay đổi", ref: railRef, onKeyDown: onRailKey, children: shownFiles.map((f_6) => /* @__PURE__ */ jsxRuntimeExports.jsx(FlatRow, { f: f_6, active: selectedPath === f_6.path, onOpen: () => onSelect(f_6), commit }, f_6.path)) });
    $[82] = commit;
    $[83] = noMatch;
    $[84] = onRailKey;
    $[85] = onSelect;
    $[86] = selectedDir;
    $[87] = selectedPath;
    $[88] = shownFiles;
    $[89] = tree;
    $[90] = treeCollapsed;
    $[91] = view;
    $[92] = t32;
  } else {
    t32 = $[92];
  }
  let t33;
  if ($[93] !== onCtx || $[94] !== t32) {
    t33 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tree-scroll", onContextMenu: onCtx, children: t32 });
    $[93] = onCtx;
    $[94] = t32;
    $[95] = t33;
  } else {
    t33 = $[95];
  }
  let t34;
  if ($[96] !== marks || $[97] !== t33) {
    t34 = /* @__PURE__ */ jsxRuntimeExports.jsx(FindingMarks, { value: marks, children: t33 });
    $[96] = marks;
    $[97] = t33;
    $[98] = t34;
  } else {
    t34 = $[98];
  }
  let t35;
  if ($[99] !== t30 || $[100] !== t31 || $[101] !== t34) {
    t35 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t30,
      t31,
      t34
    ] });
    $[99] = t30;
    $[100] = t31;
    $[101] = t34;
    $[102] = t35;
  } else {
    t35 = $[102];
  }
  return t35;
}
function _temp4(f_4) {
  return [f_4.path, f_4];
}
function _temp3(hide) {
  log$3("untracked.toggle", {
    hide: !hide
  });
  return !hide;
}
function _temp2$1(f_1) {
  return f_1.changeType !== "N";
}
function _temp$4(f_0) {
  return f_0.changeType === "N";
}
function foldKey(e, toggle) {
  const dir = e.target.closest(".dir-row");
  const path = dir?.dataset["dir"];
  if (!dir || path === void 0) return;
  const open = dir.classList.contains("open");
  if (e.key === "ArrowRight" && !open || e.key === "ArrowLeft" && open) {
    e.preventDefault();
    toggle(path);
  }
}
function travelKey(e, rail, selectPath) {
  const key = e.key;
  if (key !== "ArrowDown" && key !== "ArrowUp" && key !== "Home" && key !== "End") return;
  const rows = [...rail.querySelectorAll(".rfile, .dir-row")];
  if (rows.length === 0) return;
  e.preventDefault();
  const at = rows.indexOf(document.activeElement);
  const next = key === "Home" ? 0 : key === "End" ? rows.length - 1 : at === -1 ? 0 : Math.min(rows.length - 1, Math.max(0, at + (key === "ArrowDown" ? 1 : -1)));
  const row = rows[next];
  row.focus();
  const path = row.dataset["path"];
  if (path !== void 0) selectPath(path);
}
const log$2 = trace("review");
function computeDiffMatches(lines, query) {
  if (!query) return [];
  const q = query.toLowerCase();
  const out = [];
  for (const {
    row,
    text
  } of lines) {
    const hay = text.toLowerCase();
    let from = 0;
    let idx;
    while ((idx = hay.indexOf(q, from)) !== -1) {
      out.push({
        row,
        col: idx,
        len: query.length
      });
      from = idx + q.length;
    }
  }
  return out;
}
function useDiffFind(lines, resetKey) {
  const $ = compilerRuntimeExports.c(30);
  const [open, setOpen] = reactExports.useState(false);
  const [query, setQuery] = reactExports.useState("");
  const [activeIdx, setActiveIdx] = reactExports.useState(0);
  let t0;
  if ($[0] !== lines || $[1] !== open || $[2] !== query) {
    t0 = open && query ? computeDiffMatches(lines, query) : [];
    $[0] = lines;
    $[1] = open;
    $[2] = query;
    $[3] = t0;
  } else {
    t0 = $[3];
  }
  const matches2 = t0;
  let t1;
  if ($[4] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = () => setActiveIdx(0);
    $[4] = t1;
  } else {
    t1 = $[4];
  }
  let t2;
  if ($[5] !== lines || $[6] !== query) {
    t2 = [query, lines];
    $[5] = lines;
    $[6] = query;
    $[7] = t2;
  } else {
    t2 = $[7];
  }
  reactExports.useEffect(t1, t2);
  let t3;
  if ($[8] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = () => {
      setOpen(false);
      setQuery("");
    };
    $[8] = t3;
  } else {
    t3 = $[8];
  }
  let t4;
  if ($[9] !== resetKey) {
    t4 = [resetKey];
    $[9] = resetKey;
    $[10] = t4;
  } else {
    t4 = $[10];
  }
  reactExports.useEffect(t3, t4);
  const total = matches2.length;
  const active2 = total ? Math.min(activeIdx, total - 1) : 0;
  let m;
  if ($[11] !== active2 || $[12] !== matches2) {
    m = /* @__PURE__ */ new Map();
    matches2.forEach((mt, i) => {
      const arr = m.get(mt.row) ?? [];
      arr.push({
        start: mt.col,
        len: mt.len,
        cur: i === active2
      });
      m.set(mt.row, arr);
    });
    $[11] = active2;
    $[12] = matches2;
    $[13] = m;
  } else {
    m = $[13];
  }
  const byRow = m;
  const t5 = total ? active2 + 1 : 0;
  let t6;
  if ($[14] !== t5 || $[15] !== total) {
    t6 = {
      cur: t5,
      total
    };
    $[14] = t5;
    $[15] = total;
    $[16] = t6;
  } else {
    t6 = $[16];
  }
  const t7 = total ? matches2[active2].row : void 0;
  let t8;
  if ($[17] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t8 = (seed) => {
      log$2("diff-find-open", {
        seeded: seed.length > 0
      });
      setOpen(true);
      setQuery(seed);
    };
    $[17] = t8;
  } else {
    t8 = $[17];
  }
  let t10;
  let t9;
  if ($[18] !== total) {
    t9 = () => total && (log$2("diff-find-step", {
      dir: "next"
    }), setActiveIdx((i_0) => (i_0 + 1) % total));
    t10 = () => total && (log$2("diff-find-step", {
      dir: "prev"
    }), setActiveIdx((i_1) => (i_1 - 1 + total) % total));
    $[18] = total;
    $[19] = t10;
    $[20] = t9;
  } else {
    t10 = $[19];
    t9 = $[20];
  }
  let t11;
  if ($[21] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t11 = () => {
      log$2("diff-find-close");
      setOpen(false);
      setQuery("");
    };
    $[21] = t11;
  } else {
    t11 = $[21];
  }
  let t12;
  if ($[22] !== byRow || $[23] !== open || $[24] !== query || $[25] !== t10 || $[26] !== t6 || $[27] !== t7 || $[28] !== t9) {
    t12 = {
      open,
      query,
      count: t6,
      byRow,
      activeRow: t7,
      openWith: t8,
      setQuery,
      next: t9,
      prev: t10,
      close: t11
    };
    $[22] = byRow;
    $[23] = open;
    $[24] = query;
    $[25] = t10;
    $[26] = t6;
    $[27] = t7;
    $[28] = t9;
    $[29] = t12;
  } else {
    t12 = $[29];
  }
  return t12;
}
const inRegion = (reader) => !!(reader?.closest(".review-view") ?? reader)?.contains(document.activeElement);
function useDiffFindKeys(findable, find, findBarRef, reader) {
  const $ = compilerRuntimeExports.c(14);
  let t0;
  if ($[0] !== reader) {
    t0 = () => inRegion(reader);
    $[0] = reader;
    $[1] = t0;
  } else {
    t0 = $[1];
  }
  let t1;
  if ($[2] !== find.open) {
    t1 = () => find.open;
    $[2] = find.open;
    $[3] = t1;
  } else {
    t1 = $[3];
  }
  let t2;
  if ($[4] !== find || $[5] !== findBarRef || $[6] !== findable) {
    t2 = () => {
      if (find.open) {
        return focusFindField(findBarRef.current?.querySelector("input"));
      }
      if (findable) {
        find.openWith(window.getSelection()?.toString().split("\n")[0] ?? "");
      }
    };
    $[4] = find;
    $[5] = findBarRef;
    $[6] = findable;
    $[7] = t2;
  } else {
    t2 = $[7];
  }
  let t3;
  if ($[8] !== find.next || $[9] !== find.prev || $[10] !== t0 || $[11] !== t1 || $[12] !== t2) {
    t3 = {
      holds: t0,
      isOpen: t1,
      open: t2,
      next: find.next,
      prev: find.prev
    };
    $[8] = find.next;
    $[9] = find.prev;
    $[10] = t0;
    $[11] = t1;
    $[12] = t2;
    $[13] = t3;
  } else {
    t3 = $[13];
  }
  useFindTarget(t3);
}
const HEAD = /^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@ ?(.*)$/;
const kindOf = (del, add) => del && add ? "mod" : add ? "add" : "del";
function segmentDiff(lines) {
  const segs = [];
  const scopes = /* @__PURE__ */ new Map();
  const changes = [];
  let dels = [];
  let adds = [];
  let lastOld = 0;
  let lastNew = 0;
  const flush = () => {
    if (!dels.length && !adds.length) return;
    const c = {
      index: changes.length,
      kind: kindOf(dels.length, adds.length),
      del: dels,
      add: adds,
      newAt: adds[0]?.n ?? lastNew + 1
    };
    changes.push(c);
    segs.push({
      t: "chg",
      c
    });
    dels = [];
    adds = [];
  };
  for (const l of lines) {
    if (l.type === "del") {
      lastOld = l.oldNo ?? lastOld + 1;
      dels.push({
        o: lastOld,
        text: l.text
      });
      continue;
    }
    if (l.type === "add") {
      lastNew = l.newNo ?? lastNew + 1;
      adds.push({
        n: lastNew,
        text: l.text
      });
      continue;
    }
    flush();
    if (l.type === "hunk") {
      const h = hunkHead(l.text);
      if (!h) continue;
      scopes.set(h.newStart, h.scope);
      const gap = h.oldStart - lastOld - 1;
      if (gap > 0) segs.push({
        t: "fold",
        key: `g${h.oldStart}`,
        count: gap,
        scope: h.scope,
        expandable: false
      });
      lastOld = h.oldStart - 1;
      lastNew = h.newStart - 1;
      continue;
    }
    lastOld = l.oldNo ?? lastOld + 1;
    lastNew = l.newNo ?? lastNew + 1;
    segs.push({
      t: "ctx",
      o: lastOld,
      n: lastNew,
      text: l.text
    });
  }
  flush();
  return {
    segs,
    scopes,
    changes
  };
}
function hunkHead(text) {
  const m = HEAD.exec(text);
  return m ? {
    oldStart: Number(m[1]),
    newStart: Number(m[3]),
    scope: (m[5] ?? "").trim()
  } : null;
}
const K = 3;
const FOLD_STEP = 5;
const foldStep = (count) => count - FOLD_STEP < 4 ? count : FOLD_STEP;
const stretch = (lines, scope) => lines.length < 4 ? lines : [{
  t: "fold",
  key: `r${lines[0].o}`,
  count: lines.length,
  scope,
  expandable: true
}];
function revealRun(run, [head, end], o, scope) {
  if (!o.reveal) return null;
  const [a, b] = o.reveal;
  const hidden = run.slice(head, end);
  const i0 = hidden.findIndex((l) => l.n >= a && l.n <= b);
  if (i0 < 0) return null;
  const i1 = hidden.findLastIndex((l) => l.n >= a && l.n <= b);
  const from = head + Math.max(0, i0 - K);
  const to = head + Math.min(hidden.length - 1, i1 + K);
  const before = run.slice(head, from);
  const after = run.slice(to + 1, end);
  if ([before[0], after[0]].some((l) => l && o.opened.has(`r${l.o}`))) return run;
  return [...run.slice(0, head), ...stretch(before, ""), ...run.slice(from, to + 1), ...stretch(after, scope), ...run.slice(end)];
}
function folded(run, [head, end], shown2, fold2) {
  const up = head === 0 && end < run.length;
  return [...run.slice(0, head + (up ? 0 : shown2)), fold2, ...run.slice(end - (up ? shown2 : 0))];
}
function foldSegs(segs, scopes, o) {
  const out = [];
  const q = o.query.toLowerCase();
  let run = [];
  let runStart = 0;
  const flushRun = (isLast) => {
    if (!run.length) return;
    const L = run.length;
    const head = runStart === 0 ? 0 : K;
    const tail = isLast ? 0 : K;
    const hidden = run.slice(head, L - tail);
    const key = `r${hidden[0]?.o ?? 0}`;
    const hit = q !== "" && hidden.some((l) => l.text.toLowerCase().includes(q));
    const shown2 = o.opened.get(key) ?? 0;
    const left = hidden.length - shown2;
    const scope = scopes.get(run[L - tail]?.n ?? -1) ?? "";
    const span = [head, L - tail];
    const revealed = !o.collapse || left < 4 || hit ? run : revealRun(run, span, o, scope);
    out.push(...revealed ?? folded(run, span, shown2, {
      t: "fold",
      key,
      count: left,
      scope,
      expandable: true
    }));
    run = [];
  };
  segs.forEach((s, i) => {
    if (s.t === "ctx") {
      if (!run.length) runStart = i;
      run.push(s);
      return;
    }
    flushRun(false);
    out.push(s);
  });
  flushRun(true);
  return out;
}
function lastLineDigits(segs) {
  let max = 1;
  for (const s of segs) {
    if (s.t === "ctx") max = Math.max(max, s.o, s.n);
    else if (s.t === "chg") max = Math.max(max, s.c.del.at(-1)?.o ?? 0, s.c.add.at(-1)?.n ?? 0);
  }
  return String(max).length;
}
function buildModel(lines, full, o) {
  const parsed = segmentDiff(lines);
  if (full == null) {
    const segs2 = foldSegs(parsed.segs, parsed.scopes, o);
    return {
      segs: segs2,
      changes: parsed.changes,
      whole: false,
      digits: lastLineDigits(parsed.segs)
    };
  }
  const whole = segmentDiff(fullFileDiff(full, lines));
  const segs = foldSegs(whole.segs, parsed.scopes, o);
  return {
    segs,
    changes: whole.changes,
    whole: true,
    digits: lastLineDigits(whole.segs)
  };
}
class Diff {
  diff(oldStr, newStr, options = {}) {
    let callback;
    if (typeof options === "function") {
      callback = options;
      options = {};
    } else if ("callback" in options) {
      callback = options.callback;
    }
    const oldString = this.castInput(oldStr, options);
    const newString = this.castInput(newStr, options);
    const oldTokens = this.removeEmpty(this.tokenize(oldString, options));
    const newTokens = this.removeEmpty(this.tokenize(newString, options));
    return this.diffWithOptionsObj(oldTokens, newTokens, options, callback);
  }
  diffWithOptionsObj(oldTokens, newTokens, options, callback) {
    var _a;
    const done = (value) => {
      value = this.postProcess(value, options);
      if (callback) {
        setTimeout(function() {
          callback(value);
        }, 0);
        return void 0;
      } else {
        return value;
      }
    };
    const newLen = newTokens.length, oldLen = oldTokens.length;
    let editLength = 1;
    let maxEditLength = newLen + oldLen;
    if (options.maxEditLength != null) {
      maxEditLength = Math.min(maxEditLength, options.maxEditLength);
    }
    const maxExecutionTime = (_a = options.timeout) !== null && _a !== void 0 ? _a : Infinity;
    const abortAfterTimestamp = Date.now() + maxExecutionTime;
    const bestPath = [{ oldPos: -1, lastComponent: void 0 }];
    let newPos = this.extractCommon(bestPath[0], newTokens, oldTokens, 0, options);
    if (bestPath[0].oldPos + 1 >= oldLen && newPos + 1 >= newLen) {
      return done(this.buildValues(bestPath[0].lastComponent, newTokens, oldTokens));
    }
    let minDiagonalToConsider = -Infinity, maxDiagonalToConsider = Infinity;
    const execEditLength = () => {
      for (let diagonalPath = Math.max(minDiagonalToConsider, -editLength); diagonalPath <= Math.min(maxDiagonalToConsider, editLength); diagonalPath += 2) {
        let basePath;
        const removePath = bestPath[diagonalPath - 1], addPath = bestPath[diagonalPath + 1];
        if (removePath) {
          bestPath[diagonalPath - 1] = void 0;
        }
        let canAdd = false;
        if (addPath) {
          const addPathNewPos = addPath.oldPos - diagonalPath;
          canAdd = addPath && 0 <= addPathNewPos && addPathNewPos < newLen;
        }
        const canRemove = removePath && removePath.oldPos + 1 < oldLen;
        if (!canAdd && !canRemove) {
          bestPath[diagonalPath] = void 0;
          continue;
        }
        if (!canRemove || canAdd && removePath.oldPos < addPath.oldPos) {
          basePath = this.addToPath(addPath, true, false, 0, options);
        } else {
          basePath = this.addToPath(removePath, false, true, 1, options);
        }
        newPos = this.extractCommon(basePath, newTokens, oldTokens, diagonalPath, options);
        if (basePath.oldPos + 1 >= oldLen && newPos + 1 >= newLen) {
          return done(this.buildValues(basePath.lastComponent, newTokens, oldTokens)) || true;
        } else {
          bestPath[diagonalPath] = basePath;
          if (basePath.oldPos + 1 >= oldLen) {
            maxDiagonalToConsider = Math.min(maxDiagonalToConsider, diagonalPath - 1);
          }
          if (newPos + 1 >= newLen) {
            minDiagonalToConsider = Math.max(minDiagonalToConsider, diagonalPath + 1);
          }
        }
      }
      editLength++;
    };
    if (callback) {
      (function exec() {
        setTimeout(function() {
          if (editLength > maxEditLength || Date.now() > abortAfterTimestamp) {
            return callback(void 0);
          }
          if (!execEditLength()) {
            exec();
          }
        }, 0);
      })();
    } else {
      while (editLength <= maxEditLength && Date.now() <= abortAfterTimestamp) {
        const ret = execEditLength();
        if (ret) {
          return ret;
        }
      }
    }
  }
  addToPath(path, added, removed, oldPosInc, options) {
    const last = path.lastComponent;
    if (last && !options.oneChangePerToken && last.added === added && last.removed === removed) {
      return {
        oldPos: path.oldPos + oldPosInc,
        lastComponent: { count: last.count + 1, added, removed, previousComponent: last.previousComponent }
      };
    } else {
      return {
        oldPos: path.oldPos + oldPosInc,
        lastComponent: { count: 1, added, removed, previousComponent: last }
      };
    }
  }
  extractCommon(basePath, newTokens, oldTokens, diagonalPath, options) {
    const newLen = newTokens.length, oldLen = oldTokens.length;
    let oldPos = basePath.oldPos, newPos = oldPos - diagonalPath, commonCount = 0;
    while (newPos + 1 < newLen && oldPos + 1 < oldLen && this.equals(oldTokens[oldPos + 1], newTokens[newPos + 1], options)) {
      newPos++;
      oldPos++;
      commonCount++;
      if (options.oneChangePerToken) {
        basePath.lastComponent = { count: 1, previousComponent: basePath.lastComponent, added: false, removed: false };
      }
    }
    if (commonCount && !options.oneChangePerToken) {
      basePath.lastComponent = { count: commonCount, previousComponent: basePath.lastComponent, added: false, removed: false };
    }
    basePath.oldPos = oldPos;
    return newPos;
  }
  equals(left, right, options) {
    if (options.comparator) {
      return options.comparator(left, right);
    } else {
      return left === right || !!options.ignoreCase && left.toLowerCase() === right.toLowerCase();
    }
  }
  removeEmpty(array) {
    const ret = [];
    for (let i = 0; i < array.length; i++) {
      if (array[i]) {
        ret.push(array[i]);
      }
    }
    return ret;
  }
  castInput(value, options) {
    return value;
  }
  tokenize(value, options) {
    return Array.from(value);
  }
  join(chars) {
    return chars.join("");
  }
  postProcess(changeObjects, options) {
    return changeObjects;
  }
  get useLongestToken() {
    return false;
  }
  buildValues(lastComponent, newTokens, oldTokens) {
    const components = [];
    let nextComponent;
    while (lastComponent) {
      components.push(lastComponent);
      nextComponent = lastComponent.previousComponent;
      delete lastComponent.previousComponent;
      lastComponent = nextComponent;
    }
    components.reverse();
    const componentLen = components.length;
    let componentPos = 0, newPos = 0, oldPos = 0;
    for (; componentPos < componentLen; componentPos++) {
      const component = components[componentPos];
      if (!component.removed) {
        if (!component.added && this.useLongestToken) {
          let value = newTokens.slice(newPos, newPos + component.count);
          value = value.map(function(value2, i) {
            const oldValue = oldTokens[oldPos + i];
            return oldValue.length > value2.length ? oldValue : value2;
          });
          component.value = this.join(value);
        } else {
          component.value = this.join(newTokens.slice(newPos, newPos + component.count));
        }
        newPos += component.count;
        if (!component.added) {
          oldPos += component.count;
        }
      } else {
        component.value = this.join(oldTokens.slice(oldPos, oldPos + component.count));
        oldPos += component.count;
      }
    }
    return components;
  }
}
class ArrayDiff extends Diff {
  tokenize(value) {
    return value.slice();
  }
  join(value) {
    return value;
  }
  removeEmpty(value) {
    return value;
  }
}
const arrayDiff = new ArrayDiff();
function diffArrays(oldArr, newArr, options) {
  return arrayDiff.diff(oldArr, newArr, options);
}
const MAX_EDITS = 400;
const MAX_CHARS = 2e4;
const REWRITE_RATIO = 0.65;
const TOKEN = /[A-Za-z0-9_]+|[^A-Za-z0-9_]/g;
const NL = "\n";
function changeWords(del, add) {
  const none = {
    del: del.map(() => void 0),
    add: add.map(() => void 0)
  };
  if (!del.length || !add.length || size(del) > MAX_CHARS || size(add) > MAX_CHARS) return none;
  const a = tokenize(del);
  const b = tokenize(add);
  const parts = diffArrays(a.map((t) => t.text), b.map((t) => t.text), {
    maxEditLength: MAX_EDITS
  });
  if (!parts) return none;
  const changedA = new Array(a.length).fill(false);
  const changedB = new Array(b.length).fill(false);
  let i = 0;
  let j = 0;
  for (const p of parts) {
    if (p.removed) changedA.fill(true, i, i + p.count);
    if (p.added) changedB.fill(true, j, j + p.count);
    if (!p.added) i += p.count;
    if (!p.removed) j += p.count;
  }
  return {
    del: perLine(del, a, changedA),
    add: perLine(add, b, changedB)
  };
}
function wordMarks(rows) {
  const out = /* @__PURE__ */ new Map();
  let dels = [];
  let adds = [];
  const flush = () => {
    const w = changeWords(dels.map((r) => rows[r].text), adds.map((r) => rows[r].text));
    dels.forEach((r, k) => w.del[k] && out.set(r, w.del[k]));
    adds.forEach((r, k) => w.add[k] && out.set(r, w.add[k]));
    dels = [];
    adds = [];
  };
  rows.forEach((row, i) => {
    if (row.type === "del") dels.push(i);
    else if (row.type === "add") adds.push(i);
    else flush();
  });
  flush();
  return out;
}
const size = (lines) => lines.reduce((n, l) => n + l.length + 1, 0);
function tokenize(lines) {
  const out = [];
  lines.forEach((text, line) => {
    if (line) out.push({
      text: NL,
      line: -1,
      start: 0
    });
    for (const m of text.matchAll(TOKEN)) out.push({
      text: m[0],
      line,
      start: m.index
    });
  });
  return out;
}
function perLine(lines, tokens, changed) {
  const out = lines.map(() => []);
  tokens.forEach((t, k) => {
    if (!changed[k] || t.line < 0) return;
    const ranges = out[t.line];
    const last = ranges[ranges.length - 1];
    if (last && changed[k - 1] && last.start + last.len === t.start) last.len += t.text.length;
    else ranges.push({
      start: t.start,
      len: t.text.length,
      cur: false
    });
  });
  return out.map((ranges, l) => {
    const total = nonWs(lines[l]);
    const marked = ranges.reduce((n, r) => n + nonWs(lines[l].slice(r.start, r.start + r.len)), 0);
    return ranges.length && !(total > 0 && marked / total > REWRITE_RATIO) ? ranges : void 0;
  });
}
const nonWs = (s) => s.replace(/\s/g, "").length;
const fold = (s) => ({
  k: "fold",
  key: s.key,
  count: s.count,
  scope: s.scope,
  expandable: s.expandable
});
const words = (c) => c.kind === "mod" ? changeWords(c.del.map((d) => d.text), c.add.map((a) => a.text)) : void 0;
function splitRows(segs, changes) {
  const l = {
    rows: [],
    spans: new Array(changes)
  };
  const r = {
    rows: [],
    spans: new Array(changes)
  };
  for (const s of segs) {
    if (s.t === "ctx") {
      l.rows.push({
        k: "line",
        o: s.o,
        text: s.text
      });
      r.rows.push({
        k: "line",
        n: s.n,
        text: s.text
      });
    } else if (s.t === "fold") {
      l.rows.push(fold(s));
      r.rows.push(fold(s));
    } else {
      const c = s.c;
      const w = words(c);
      side(l, c, () => c.del.map((d, i) => ({
        k: "line",
        o: d.o,
        text: d.text,
        band: c.kind,
        b: c.index,
        emph: w?.del[i]
      })));
      side(r, c, () => c.add.map((a, j) => ({
        k: "line",
        n: a.n,
        text: a.text,
        band: c.kind,
        b: c.index,
        emph: w?.add[j]
      })));
    }
  }
  return {
    l,
    r
  };
}
function side(p, c, make) {
  const lines = make();
  const start = p.rows.length;
  if (!lines.length) p.rows.push({
    k: "nil",
    b: c.index,
    band: c.kind
  });
  else {
    lines[0] = {
      ...lines[0],
      top: true
    };
    p.rows.push(...lines);
  }
  p.spans[c.index] = [start, p.rows.length - 1];
}
function unifiedRows(segs, changes) {
  const p = {
    rows: [],
    spans: new Array(changes)
  };
  for (const s of segs) {
    if (s.t === "ctx") p.rows.push({
      k: "line",
      o: s.o,
      n: s.n,
      text: s.text
    });
    else if (s.t === "fold") p.rows.push(fold(s));
    else {
      const c = s.c;
      const w = words(c);
      const start = p.rows.length;
      c.del.forEach((d, i) => p.rows.push({
        k: "line",
        o: d.o,
        text: d.text,
        band: "del",
        sign: "−",
        b: c.index,
        emph: w?.del[i]
      }));
      c.add.forEach((a, j) => p.rows.push({
        k: "line",
        n: a.n,
        text: a.text,
        band: "add",
        sign: "+",
        b: c.index,
        emph: w?.add[j]
      }));
      p.rows[start] = {
        ...p.rows[start],
        top: true
      };
      p.spans[c.index] = [start, p.rows.length - 1];
    }
  }
  return p;
}
const rowKey = (pane, row) => pane * 1e7 + row;
function searchLines(panes) {
  const out = [];
  const [first, second] = panes;
  if (second) {
    second.rows.forEach((r, i) => {
      if (r.k === "line") out.push({
        row: rowKey(1, i),
        text: r.text
      });
    });
    first.rows.forEach((r, i) => {
      if (r.k === "line" && r.b != null) out.push({
        row: rowKey(0, i),
        text: r.text
      });
    });
    return out.sort((a, b) => order(panes, a.row) - order(panes, b.row));
  }
  first.rows.forEach((r, i) => {
    if (r.k === "line") out.push({
      row: rowKey(0, i),
      text: r.text
    });
  });
  return out;
}
function order(panes, key) {
  const pane = Math.floor(key / 1e7);
  const row = key % 1e7;
  if (pane === 1) return row * 2 + 1;
  const r = panes[0].rows[row];
  const b = r?.k === "line" ? r.b : void 0;
  const span = b != null ? panes[1].spans[b] : void 0;
  return span ? span[0] * 2 : row * 2;
}
const FoldIcon = () => {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 12 12", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 4.5 6 2l3 2.5M3 7.5 6 10l3-2.5" }) });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
};
function Keep(t0) {
  const $ = compilerRuntimeExports.c(18);
  const {
    b,
    ctx
  } = t0;
  if (!ctx.keep) {
    return null;
  }
  let t1;
  if ($[0] !== b || $[1] !== ctx.keep) {
    t1 = ctx.keep.isOut(b);
    $[0] = b;
    $[1] = ctx.keep;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  const out = t1;
  const t2 = `keep hk${out ? "" : " bật"}`;
  const t3 = !out;
  const t4 = `Đưa thay đổi ${b + 1} vào commit`;
  let t5;
  if ($[3] !== b || $[4] !== ctx.keep) {
    t5 = (e_0) => {
      e_0.stopPropagation();
      ctx.keep.toggle(b);
    };
    $[3] = b;
    $[4] = ctx.keep;
    $[5] = t5;
  } else {
    t5 = $[5];
  }
  let t6;
  if ($[6] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 12 12", fill: "none", stroke: "currentColor", strokeWidth: 2.2, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2 6.5L4.8 9 10 3.5" }) });
    $[6] = t6;
  } else {
    t6 = $[6];
  }
  let t7;
  if ($[7] !== t2 || $[8] !== t3 || $[9] !== t4 || $[10] !== t5) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: t2, role: "checkbox", "aria-checked": t3, "data-tip": "Đưa thay đổi vào commit", "aria-label": t4, onMouseDown: _temp$3, onClick: t5, children: t6 });
    $[7] = t2;
    $[8] = t3;
    $[9] = t4;
    $[10] = t5;
    $[11] = t7;
  } else {
    t7 = $[11];
  }
  let t8;
  if ($[12] !== ctx.side || $[13] !== out) {
    t8 = out && ctx.side === "l" && /* @__PURE__ */ jsxRuntimeExports.jsx(LeftOut, {});
    $[12] = ctx.side;
    $[13] = out;
    $[14] = t8;
  } else {
    t8 = $[14];
  }
  let t9;
  if ($[15] !== t7 || $[16] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t7,
      t8
    ] });
    $[15] = t7;
    $[16] = t8;
    $[17] = t9;
  } else {
    t9 = $[17];
  }
  return t9;
}
function _temp$3(e) {
  return e.stopPropagation();
}
const LeftOut = () => {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "lo-tag", children: "Đã lược bỏ" });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
};
function Num(t0) {
  const $ = compilerRuntimeExports.c(9);
  const {
    n,
    ctx
  } = t0;
  if (n == null || !ctx.openAt) {
    const t12 = n ?? "";
    let t22;
    if ($[0] !== t12) {
      t22 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "g", children: t12 });
      $[0] = t12;
      $[1] = t22;
    } else {
      t22 = $[1];
    }
    return t22;
  }
  const t1 = `Mở tại dòng ${n}`;
  let t2;
  if ($[2] !== ctx.openAt || $[3] !== n) {
    t2 = (e) => {
      e.stopPropagation();
      ctx.openAt(n);
    };
    $[2] = ctx.openAt;
    $[3] = n;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  let t3;
  if ($[5] !== n || $[6] !== t1 || $[7] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "g open", "data-tip": t1, onClick: t2, children: n });
    $[5] = n;
    $[6] = t1;
    $[7] = t2;
    $[8] = t3;
  } else {
    t3 = $[8];
  }
  return t3;
}
function rowClass(r, ctx) {
  if (r.k === "fold") return `r fold${r.expandable ? "" : " fixed"}`;
  const b = r.b;
  const base = r.k === "nil" ? `r z nil k-${r.band}` : `r${r.band ? ` ${r.band}` : ""}`;
  if (b == null) return base;
  return `${base} blk${b === ctx.cur ? " cur" : ""}${ctx.isOut(b) ? " left-out" : ""}`;
}
const PaneRow = reactExports.memo(function PaneRow2(t0) {
  const $ = compilerRuntimeExports.c(20);
  const {
    r,
    ctx,
    marks,
    hit
  } = t0;
  let t1;
  if ($[0] !== ctx || $[1] !== hit || $[2] !== r) {
    t1 = hit ? `${rowClass(r, ctx)} ${hit}` : rowClass(r, ctx);
    $[0] = ctx;
    $[1] = hit;
    $[2] = r;
    $[3] = t1;
  } else {
    t1 = $[3];
  }
  const cls = t1;
  if (r.k === "fold") {
    let t22;
    if ($[4] !== cls || $[5] !== ctx || $[6] !== r) {
      t22 = /* @__PURE__ */ jsxRuntimeExports.jsx(FoldRow, { r, cls, ctx });
      $[4] = cls;
      $[5] = ctx;
      $[6] = r;
      $[7] = t22;
    } else {
      t22 = $[7];
    }
    return t22;
  }
  if (r.k === "nil") {
    let t22;
    if ($[8] !== ctx || $[9] !== r.b) {
      t22 = ctx.side === "l" && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "gut", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "chk", children: ctx.keep && /* @__PURE__ */ jsxRuntimeExports.jsx(Keep, { b: r.b, ctx }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "g" })
      ] });
      $[8] = ctx;
      $[9] = r.b;
      $[10] = t22;
    } else {
      t22 = $[10];
    }
    let t3;
    if ($[11] !== cls || $[12] !== r.b || $[13] !== t22) {
      t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cls, "data-b": r.b, children: t22 });
      $[11] = cls;
      $[12] = r.b;
      $[13] = t22;
      $[14] = t3;
    } else {
      t3 = $[14];
    }
    return t3;
  }
  let t2;
  if ($[15] !== cls || $[16] !== ctx || $[17] !== marks || $[18] !== r) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx(CodeRow, { r, cls, ctx, marks });
    $[15] = cls;
    $[16] = ctx;
    $[17] = marks;
    $[18] = r;
    $[19] = t2;
  } else {
    t2 = $[19];
  }
  return t2;
});
function EmptyGut(t0) {
  const $ = compilerRuntimeExports.c(9);
  const {
    side: side2,
    className: t1
  } = t0;
  const className = t1 === void 0 ? "" : t1;
  const t2 = `gut${className && ` ${className}`}`;
  let t3;
  if ($[0] !== side2) {
    t3 = side2 !== "r" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "chk" });
    $[0] = side2;
    $[1] = t3;
  } else {
    t3 = $[1];
  }
  let t4;
  if ($[2] !== side2) {
    t4 = side2 === "u" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "g o" });
    $[2] = side2;
    $[3] = t4;
  } else {
    t4 = $[3];
  }
  let t5;
  if ($[4] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "g" });
    $[4] = t5;
  } else {
    t5 = $[4];
  }
  let t6;
  if ($[5] !== t2 || $[6] !== t3 || $[7] !== t4) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: t2, children: [
      t3,
      t4,
      t5
    ] });
    $[5] = t2;
    $[6] = t3;
    $[7] = t4;
    $[8] = t6;
  } else {
    t6 = $[8];
  }
  return t6;
}
function TailRow(t0) {
  const $ = compilerRuntimeExports.c(10);
  const {
    side: side2
  } = t0;
  let t1;
  if ($[0] !== side2) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyGut, { side: side2 });
    $[0] = side2;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const gut = t1;
  let t2;
  if ($[2] !== side2) {
    t2 = side2 === "l" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tx" });
    $[2] = side2;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  let t3;
  if ($[4] !== side2) {
    t3 = side2 !== "l" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tx" });
    $[4] = side2;
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  let t4;
  if ($[6] !== gut || $[7] !== t2 || $[8] !== t3) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "r tail", "aria-hidden": true, children: [
      t2,
      gut,
      t3
    ] });
    $[6] = gut;
    $[7] = t2;
    $[8] = t3;
    $[9] = t4;
  } else {
    t4 = $[9];
  }
  return t4;
}
function FoldRow(t0) {
  const $ = compilerRuntimeExports.c(33);
  const {
    r,
    cls,
    ctx
  } = t0;
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx(FoldIcon, {});
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  const t2 = r.count === 1 ? "" : "s";
  let t3;
  if ($[1] !== r.scope) {
    t3 = r.scope && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(FactDot, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "fold-scope", children: r.scope })
    ] });
    $[1] = r.scope;
    $[2] = t3;
  } else {
    t3 = $[2];
  }
  let t4;
  if ($[3] !== r.count || $[4] !== t2 || $[5] !== t3) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "tx", children: [
      t1,
      r.count,
      " dòng không đổi",
      t2,
      t3
    ] });
    $[3] = r.count;
    $[4] = t2;
    $[5] = t3;
    $[6] = t4;
  } else {
    t4 = $[6];
  }
  const label = t4;
  let t5;
  if ($[7] !== ctx.side) {
    t5 = ctx.side === "u" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "g o" });
    $[7] = ctx.side;
    $[8] = t5;
  } else {
    t5 = $[8];
  }
  let t6;
  if ($[9] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "g" });
    $[9] = t6;
  } else {
    t6 = $[9];
  }
  let t7;
  if ($[10] !== t5) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "gut", children: [
      t5,
      t6
    ] });
    $[10] = t5;
    $[11] = t7;
  } else {
    t7 = $[11];
  }
  const gut = t7;
  const t8 = ctx.side === "l" ? label : gut;
  const t9 = ctx.side === "l" ? gut : label;
  let t10;
  if ($[12] !== t8 || $[13] !== t9) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t8,
      t9
    ] });
    $[12] = t8;
    $[13] = t9;
    $[14] = t10;
  } else {
    t10 = $[14];
  }
  const row = t10;
  if (!r.expandable) {
    let t112;
    if ($[15] !== cls || $[16] !== row) {
      t112 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cls, children: row });
      $[15] = cls;
      $[16] = row;
      $[17] = t112;
    } else {
      t112 = $[17];
    }
    return t112;
  }
  const step = foldStep(r.count);
  let t11;
  if ($[18] !== ctx || $[19] !== r.count || $[20] !== r.key) {
    t11 = (el) => {
      el.closest(".pane")?.focus({
        preventScroll: true
      });
      ctx.onFold(r.key, r.count);
    };
    $[18] = ctx;
    $[19] = r.count;
    $[20] = r.key;
    $[21] = t11;
  } else {
    t11 = $[21];
  }
  const open = t11;
  const t12 = ctx.side === "l" ? -1 : 0;
  const t13 = `Hiển thị ${step} dòng không đổi${step === 1 ? "" : "s"}`;
  const t14 = step < r.count ? `Hiển thị thêm ${step} dòng` : "Hiển thị các dòng";
  let t15;
  let t16;
  if ($[22] !== open) {
    t15 = (e) => open(e.currentTarget);
    t16 = (e_0) => {
      if (e_0.key !== "Enter" && e_0.key !== " " || e_0.metaKey || e_0.ctrlKey || e_0.altKey || e_0.shiftKey) {
        return;
      }
      e_0.preventDefault();
      open(e_0.currentTarget);
    };
    $[22] = open;
    $[23] = t15;
    $[24] = t16;
  } else {
    t15 = $[23];
    t16 = $[24];
  }
  let t17;
  if ($[25] !== cls || $[26] !== row || $[27] !== t12 || $[28] !== t13 || $[29] !== t14 || $[30] !== t15 || $[31] !== t16) {
    t17 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cls, role: "button", tabIndex: t12, "aria-label": t13, "data-tip": t14, onClick: t15, onKeyDown: t16, children: row });
    $[25] = cls;
    $[26] = row;
    $[27] = t12;
    $[28] = t13;
    $[29] = t14;
    $[30] = t15;
    $[31] = t16;
    $[32] = t17;
  } else {
    t17 = $[32];
  }
  return t17;
}
function CodeRow(t0) {
  const $ = compilerRuntimeExports.c(61);
  const {
    r,
    cls,
    ctx,
    marks
  } = t0;
  const b = r.b;
  let t1;
  if ($[0] !== b || $[1] !== ctx) {
    t1 = b != null ? () => ctx.onPick(b) : void 0;
    $[0] = b;
    $[1] = ctx;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  const pick = t1;
  let t2;
  if ($[3] !== b || $[4] !== ctx || $[5] !== r.top) {
    t2 = r.top && b != null && ctx.keep && /* @__PURE__ */ jsxRuntimeExports.jsx(Keep, { b, ctx });
    $[3] = b;
    $[4] = ctx;
    $[5] = r.top;
    $[6] = t2;
  } else {
    t2 = $[6];
  }
  let t3;
  if ($[7] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "chk", children: t2 });
    $[7] = t2;
    $[8] = t3;
  } else {
    t3 = $[8];
  }
  const chk = t3;
  let t4;
  if ($[9] !== r.sign) {
    t4 = r.sign && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sg", children: r.sign });
    $[9] = r.sign;
    $[10] = t4;
  } else {
    t4 = $[10];
  }
  let t5;
  if ($[11] !== ctx || $[12] !== r.text) {
    t5 = ctx.tok(r.text);
    $[11] = ctx;
    $[12] = r.text;
    $[13] = t5;
  } else {
    t5 = $[13];
  }
  let t6;
  if ($[14] !== marks || $[15] !== r.emph || $[16] !== t5) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx(DiffText, { tokens: t5, marks, emph: r.emph });
    $[14] = marks;
    $[15] = r.emph;
    $[16] = t5;
    $[17] = t6;
  } else {
    t6 = $[17];
  }
  let t7;
  if ($[18] !== t4 || $[19] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "tx", children: [
      t4,
      t6
    ] });
    $[18] = t4;
    $[19] = t6;
    $[20] = t7;
  } else {
    t7 = $[20];
  }
  const tx = t7;
  if (ctx.side === "l") {
    const t82 = r.o ?? "";
    let t92;
    if ($[21] !== t82) {
      t92 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "g", children: t82 });
      $[21] = t82;
      $[22] = t92;
    } else {
      t92 = $[22];
    }
    let t102;
    if ($[23] !== chk || $[24] !== t92) {
      t102 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "gut", children: [
        chk,
        t92
      ] });
      $[23] = chk;
      $[24] = t92;
      $[25] = t102;
    } else {
      t102 = $[25];
    }
    let t112;
    if ($[26] !== b || $[27] !== cls || $[28] !== pick || $[29] !== t102 || $[30] !== tx) {
      t112 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cls, "data-b": b, onClick: pick, children: [
        tx,
        t102
      ] });
      $[26] = b;
      $[27] = cls;
      $[28] = pick;
      $[29] = t102;
      $[30] = tx;
      $[31] = t112;
    } else {
      t112 = $[31];
    }
    return t112;
  }
  if (ctx.side === "r") {
    let t82;
    if ($[32] !== ctx || $[33] !== r.n) {
      t82 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gut", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Num, { n: r.n, ctx }) });
      $[32] = ctx;
      $[33] = r.n;
      $[34] = t82;
    } else {
      t82 = $[34];
    }
    let t92;
    if ($[35] !== b || $[36] !== cls || $[37] !== pick || $[38] !== t82 || $[39] !== tx) {
      t92 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cls, "data-b": b, onClick: pick, children: [
        t82,
        tx
      ] });
      $[35] = b;
      $[36] = cls;
      $[37] = pick;
      $[38] = t82;
      $[39] = tx;
      $[40] = t92;
    } else {
      t92 = $[40];
    }
    return t92;
  }
  const t8 = r.o ?? "";
  let t9;
  if ($[41] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "g o", children: t8 });
    $[41] = t8;
    $[42] = t9;
  } else {
    t9 = $[42];
  }
  let t10;
  if ($[43] !== ctx || $[44] !== r.n) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsx(Num, { n: r.n, ctx });
    $[43] = ctx;
    $[44] = r.n;
    $[45] = t10;
  } else {
    t10 = $[45];
  }
  let t11;
  if ($[46] !== chk || $[47] !== t10 || $[48] !== t9) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "gut", children: [
      chk,
      t9,
      t10
    ] });
    $[46] = chk;
    $[47] = t10;
    $[48] = t9;
    $[49] = t11;
  } else {
    t11 = $[49];
  }
  let t12;
  if ($[50] !== b || $[51] !== ctx.keep || $[52] !== r.top) {
    t12 = r.top && b != null && ctx.keep?.isOut(b) && /* @__PURE__ */ jsxRuntimeExports.jsx(LeftOut, {});
    $[50] = b;
    $[51] = ctx.keep;
    $[52] = r.top;
    $[53] = t12;
  } else {
    t12 = $[53];
  }
  let t13;
  if ($[54] !== b || $[55] !== cls || $[56] !== pick || $[57] !== t11 || $[58] !== t12 || $[59] !== tx) {
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cls, "data-b": b, onClick: pick, children: [
      t11,
      tx,
      t12
    ] });
    $[54] = b;
    $[55] = cls;
    $[56] = pick;
    $[57] = t11;
    $[58] = t12;
    $[59] = tx;
    $[60] = t13;
  } else {
    t13 = $[60];
  }
  return t13;
}
function arithmeticTops(rows, lineH, foldH, extra) {
  const top = new Float64Array(rows.length + 1);
  const ends = new Float64Array(rows.length);
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i];
    ends[i] = top[i] + (r.k === "line" ? lineH : r.k === "fold" ? foldH : 0);
    top[i + 1] = ends[i] + (extra?.get(i) ?? 0);
  }
  return Object.assign(top, {
    ends
  });
}
function measuredTops(container, count) {
  const top = new Float64Array(count + 1);
  const ends = new Float64Array(count);
  const kids = container.querySelectorAll(":scope > .r");
  for (let i = 0; i < count; i++) {
    const el = kids[i];
    top[i] = el ? el.offsetTop : top[i - 1] ?? 0;
    ends[i] = el ? el.offsetTop + el.offsetHeight : top[i];
  }
  top[count] = count ? ends[count - 1] : 0;
  return Object.assign(top, {
    ends
  });
}
function rowAt(top, y) {
  let lo = 0;
  let hi = top.length - 2;
  while (lo < hi) {
    const mid = lo + hi >> 1;
    if (top[mid + 1] <= y) lo = mid + 1;
    else hi = mid;
  }
  return Math.max(0, lo);
}
function visibleRange(top, scrollTop, height, overscan = 24) {
  const n = top.length - 1;
  if (n <= 0) return [0, 0];
  const lo = Math.max(0, rowAt(top, scrollTop) - overscan);
  const hi = Math.min(n, rowAt(top, scrollTop + height) + 1 + overscan);
  return [lo, hi];
}
const spanY = (top, s) => [top[s[0]], top.ends?.[s[1]] ?? top[s[1] + 1]];
function anchors(tl, tr, sl, sr) {
  const a = [[0, 0]];
  for (let i = 0; i < sl.length; i++) {
    const l = sl[i];
    const r = sr[i];
    if (!l || !r) continue;
    const [l0, l1] = spanY(tl, l);
    const [r0, r1] = spanY(tr, r);
    a.push([l0, r0], [l1, r1]);
  }
  a.push([tl[tl.length - 1], tr[tr.length - 1]]);
  return a;
}
function mapY(a, y, from) {
  const to = from === 0 ? 1 : 0;
  for (let k = 1; k < a.length; k++) {
    const p = a[k - 1];
    const q = a[k];
    if (y <= q[from] || k === a.length - 1) {
      const span = q[from] - p[from];
      return span > 0 ? p[to] + (y - p[from]) / span * (q[to] - p[to]) : q[to];
    }
  }
  return y;
}
function bandPath(w, [y0, y1], [z0, z1]) {
  const c = w / 2;
  return {
    fill: `M0 ${y0}C${c} ${y0} ${c} ${z0} ${w} ${z0}L${w} ${z1}C${c} ${z1} ${c} ${y1} 0 ${y1}Z`,
    edge: `M0 ${y0}C${c} ${y0} ${c} ${z0} ${w} ${z0}M0 ${y1}C${c} ${y1} ${c} ${z1} ${w} ${z1}`
  };
}
const WINDOW_FROM = 150;
const SLOT_H = 30;
function useSlotHeights(linesRef, below, shown2) {
  const $ = compilerRuntimeExports.c(12);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ new Map();
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  const [heights, setHeights] = reactExports.useState(t0);
  let t1;
  if ($[1] !== below) {
    t1 = below?.size ? [...below.keys()].join() : "";
    $[1] = below;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  const keys = t1;
  let t2;
  if ($[3] !== keys || $[4] !== linesRef) {
    t2 = () => {
      const el = linesRef.current;
      if (!el || !keys) {
        return;
      }
      const slots = [...el.querySelectorAll(":scope > .crc-slot")];
      const measure = () => setHeights((prev) => {
        const next = new Map(prev);
        for (const s of slots) {
          next.set(Number(s.dataset.row), s.getBoundingClientRect().height / docZoom());
        }
        return [...next].every((t32) => {
          const [i, h] = t32;
          return Math.abs((prev.get(i) ?? -1) - h) < 0.5;
        }) ? prev : next;
      });
      measure();
      const ro = new ResizeObserver(measure);
      for (const s_0 of slots) {
        ro.observe(s_0);
      }
      return () => ro.disconnect();
    };
    $[3] = keys;
    $[4] = linesRef;
    $[5] = t2;
  } else {
    t2 = $[5];
  }
  let t3;
  if ($[6] !== keys || $[7] !== shown2) {
    t3 = [keys, shown2];
    $[6] = keys;
    $[7] = shown2;
    $[8] = t3;
  } else {
    t3 = $[8];
  }
  reactExports.useLayoutEffect(t2, t3);
  let t4;
  if ($[9] !== heights || $[10] !== keys) {
    t4 = keys ? new Map(keys.split(",").map((k) => [Number(k), heights.get(Number(k)) ?? SLOT_H])) : void 0;
    $[9] = heights;
    $[10] = keys;
    $[11] = t4;
  } else {
    t4 = $[11];
  }
  return t4;
}
function ReaderPane({
  pane,
  rows,
  ctx,
  marks,
  hits,
  below,
  wrap,
  lineH,
  foldH,
  scrollRef,
  topsRef,
  onScroll,
  onLead,
  onLayout,
  className
}) {
  const linesRef = reactExports.useRef(null);
  const windowed = !wrap && lineH > 0 && rows.length > WINDOW_FROM;
  const [range, setRange] = reactExports.useState([0, Math.min(rows.length, 120)]);
  const extra = useSlotHeights(linesRef, below, windowed ? range.join() : "");
  const arith = reactExports.useMemo(() => wrap || lineH <= 0 ? null : arithmeticTops(rows, lineH, foldH, extra), [rows, wrap, lineH, foldH, extra]);
  if (arith) topsRef.current = arith;
  const recompute = () => {
    const el = scrollRef.current;
    if (!el || !windowed || !arith) return;
    const next = visibleRange(arith, el.scrollTop, el.clientHeight);
    setRange((prev) => prev[0] === next[0] && prev[1] === next[1] ? prev : next);
  };
  reactExports.useLayoutEffect(recompute, [windowed, arith]);
  reactExports.useLayoutEffect(() => {
    if (arith) {
      onLayout();
      return;
    }
    const el_0 = linesRef.current;
    if (!el_0) return;
    const measure = () => {
      topsRef.current = measuredTops(el_0, rows.length);
      onLayout();
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el_0);
    return () => ro.disconnect();
  }, [arith, rows, ctx, below]);
  const scroll = reactExports.useEffectEvent(() => {
    recompute();
    onScroll();
  });
  const lead = reactExports.useEffectEvent(onLead);
  reactExports.useEffect(() => {
    const el_1 = scrollRef.current;
    if (!el_1) return;
    el_1.addEventListener("scroll", scroll, {
      passive: true
    });
    el_1.addEventListener("wheel", lead, {
      passive: true
    });
    el_1.addEventListener("pointerdown", lead, {
      passive: true
    });
    el_1.addEventListener("keydown", lead);
    return () => {
      el_1.removeEventListener("scroll", scroll);
      el_1.removeEventListener("wheel", lead);
      el_1.removeEventListener("pointerdown", lead);
      el_1.removeEventListener("keydown", lead);
    };
  }, [scrollRef]);
  const [lo, hi] = windowed ? range : [0, rows.length];
  const padTop = windowed && arith ? arith[lo] : 0;
  const padBottom = windowed && arith ? arith[rows.length] - arith[hi] : 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `pane ${className}`, ref: scrollRef, tabIndex: -1, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lines", ref: linesRef, children: [
    padTop > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, style: {
      height: padTop
    } }),
    rows.slice(lo, hi).map((r, k) => {
      const slot = below?.get(lo + k);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(reactExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(PaneRow, { r, ctx, marks: marks?.get(rowKey(pane, lo + k)), hit: hits?.get(lo + k) }),
        slot && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "crc-slot", "data-row": lo + k, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyGut, { side: ctx.side, className: "crc-gut" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "crc-slot-in", children: slot })
        ] })
      ] }, lo + k);
    }),
    padBottom > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, style: {
      height: padBottom
    } }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TailRow, { side: ctx.side })
  ] }) });
}
function drawSeam(svg, changes, l, r) {
  const w = svg.clientWidth;
  const h = svg.clientHeight;
  let s = "";
  changes.forEach((c, i) => {
    const sl = l.spans[i];
    const sr = r.spans[i];
    if (!sl || !sr) return;
    const [a0, a1] = spanY(l.tops, sl);
    const [b0, b1] = spanY(r.tops, sr);
    const y0 = a0 - l.scroll;
    const y1 = a1 - l.scroll;
    const z0 = b0 - r.scroll;
    const z1 = b1 - r.scroll;
    if (Math.max(y1, z1) < 0 || Math.min(y0, z0) > h) return;
    const p = bandPath(w, [y0, y1], [z0, z1]);
    const out = c.out ? " left-out" : "";
    s += `<path class="f-${c.kind}${out}" d="${p.fill}"/><path class="e e-${c.kind}${out}" d="${p.edge}"/>`;
  });
  svg.innerHTML = s;
}
function drawStrip(ov, pane, changes, side2) {
  const cur = side2.cur;
  const H = ov.clientHeight;
  const total = Math.max(side2.tops[side2.tops.length - 1], pane.clientHeight, 1);
  let s = "";
  if (pane.scrollHeight > pane.clientHeight + 1) {
    const top = pane.scrollTop / pane.scrollHeight * H;
    const height = pane.clientHeight / pane.scrollHeight * H;
    s += `<span class="th" style="top:${top}px;height:${height}px"></span>`;
  }
  changes.forEach((c, i) => {
    const sp = side2.spans[i];
    if (!sp) return;
    const [y0, y1] = spanY(side2.tops, sp);
    const cls = `${c.kind}${i === cur ? " cur" : ""}${c.out ? " left-out" : ""}${y1 === y0 ? " z" : ""}`;
    s += `<i class="${cls}" data-go="${i}" data-tip="Change ${i + 1}" style="top:${y0 / total * H}px;height:${(y1 - y0) / total * H}px"></i>`;
  });
  for (const t of side2.ticks ?? []) {
    const y = (side2.tops[t.row] ?? 0) / total * H;
    s += `<b class="crc-tick${t.cur ? " cur" : ""}" data-find="${t.id}" data-tip="Finding ${t.n}" style="top:${y}px"></b>`;
  }
  ov.innerHTML = s;
}
const isRuled = (f) => f.status === "open" || f.status === "skipped" || f.status === "fixing";
function findingRows(rows, line, endLine) {
  const end = Math.max(line, endLine ?? line);
  let first = -1;
  let last = -1;
  rows.forEach((r, i) => {
    if (r.k !== "line" || r.n == null || r.n < line || r.n > end) return;
    if (first < 0) first = i;
    last = i;
  });
  return first < 0 ? null : [first, last];
}
function slotAnchor(rows, line) {
  let at = 0;
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i];
    const n = r.k === "line" ? r.n : void 0;
    if (n != null && n > line) break;
    if (r.k === "fold" || n != null) at = i;
  }
  return at;
}
const findingRow = (rows, f) => findingRows(rows, f.line, f.endLine)?.[1] ?? slotAnchor(rows, f.line);
function hitClasses(rows, findings, curId) {
  const out = /* @__PURE__ */ new Map();
  for (const f of findings.filter(isRuled)) {
    const span = findingRows(rows, f.line, f.endLine);
    if (!span) continue;
    const cls = `crc-hit${f.id === curId ? " crc-cur" : ""}${f.status === "fixing" ? " crc-fixing" : ""}`;
    for (let i = span[0]; i <= span[1]; i++) if (!out.get(i)?.includes("crc-cur")) out.set(i, cls);
  }
  return out;
}
const tickRows = (rows, findings, curId) => findings.filter(isRuled).map((f) => ({
  row: findingRows(rows, f.line, f.endLine)?.[0] ?? slotAnchor(rows, f.line),
  id: f.id,
  n: f.n,
  cur: f.id === curId
}));
function changeAt(changes, line) {
  const at = changes.findLastIndex((c) => c.newAt <= line);
  return Math.max(0, at);
}
function slotRows(rows, findings) {
  const out = /* @__PURE__ */ new Map();
  for (const f of findings) {
    const at = findingRow(rows, f);
    out.set(at, [...out.get(at) ?? [], f]);
  }
  return out;
}
function scrollPaneTo(pane, y) {
  pane.scrollTop = Math.max(0, y - pane.clientHeight * 0.3);
}
function stripClick(e, pane, on) {
  const tick = e.target.closest("[data-find]");
  if (tick && on.find) return on.find(tick.dataset["find"]);
  const mark = e.target.closest("[data-go]");
  if (mark) return on.go(Number(mark.dataset["go"]));
  if (!pane) return;
  const box = e.currentTarget.getBoundingClientRect();
  const y = (e.clientY - box.top) / box.height * pane.scrollHeight;
  on.lead();
  pane.scrollTop = Math.max(0, y - pane.clientHeight / 2);
}
function useFrame(fn) {
  const fnRef = reactExports.useRef(fn);
  fnRef.current = fn;
  const queued = reactExports.useRef(0);
  reactExports.useEffect(() => () => {
    cancelAnimationFrame(queued.current);
    queued.current = 0;
  }, []);
  return reactExports.useCallback(() => {
    if (queued.current) return;
    queued.current = requestAnimationFrame(() => {
      queued.current = 0;
      fnRef.current();
    });
  }, []);
}
function useFindingMarks(rows, f, toRow) {
  const $ = compilerRuntimeExports.c(23);
  const items = f?.items;
  const curId = f?.curId;
  const slot = f && !f.hidden ? f.slot : void 0;
  let t0;
  if ($[0] !== curId || $[1] !== items || $[2] !== rows) {
    t0 = items && hitClasses(rows, items, curId);
    $[0] = curId;
    $[1] = items;
    $[2] = rows;
    $[3] = t0;
  } else {
    t0 = $[3];
  }
  const hits = t0;
  let t1;
  if ($[4] !== curId || $[5] !== items || $[6] !== rows) {
    t1 = items && tickRows(rows, items, curId);
    $[4] = curId;
    $[5] = items;
    $[6] = rows;
    $[7] = t1;
  } else {
    t1 = $[7];
  }
  const ticks = t1;
  let t2;
  bb0: {
    if (!items || !slot) {
      t2 = void 0;
      break bb0;
    }
    let out;
    if ($[8] !== curId || $[9] !== items || $[10] !== rows || $[11] !== slot) {
      out = /* @__PURE__ */ new Map();
      for (const [row, fs] of slotRows(rows, items)) {
        const nodes = fs.map((x) => slot(x, x.id === curId)).filter(_temp$2);
        if (nodes.length) {
          out.set(row, nodes);
        }
      }
      $[8] = curId;
      $[9] = items;
      $[10] = rows;
      $[11] = slot;
      $[12] = out;
    } else {
      out = $[12];
    }
    t2 = out;
  }
  const below = t2;
  const went = reactExports.useRef(null);
  const key = f?.scrollKey ?? null;
  let t3;
  if ($[13] !== curId || $[14] !== items || $[15] !== key || $[16] !== rows || $[17] !== toRow) {
    t3 = () => {
      const cur = items?.find((x_0) => x_0.id === curId);
      if (!key || went.current === key || !cur) {
        return;
      }
      went.current = key;
      const row_0 = findingRow(rows, cur);
      requestAnimationFrame(() => toRow(row_0));
    };
    $[13] = curId;
    $[14] = items;
    $[15] = key;
    $[16] = rows;
    $[17] = toRow;
    $[18] = t3;
  } else {
    t3 = $[18];
  }
  reactExports.useLayoutEffect(t3);
  let t4;
  if ($[19] !== below || $[20] !== hits || $[21] !== ticks) {
    t4 = {
      hits,
      ticks,
      below
    };
    $[19] = below;
    $[20] = hits;
    $[21] = ticks;
    $[22] = t4;
  } else {
    t4 = $[22];
  }
  return t4;
}
function _temp$2(n) {
  return n != null;
}
const LINE_H = 20;
const FOLD_H = 24;
const PROBE = {
  position: "absolute",
  visibility: "hidden",
  pointerEvents: "none",
  left: 0,
  top: 0
};
function useRowHeights() {
  const $ = compilerRuntimeExports.c(5);
  const lineRef = reactExports.useRef(null);
  const foldRef = reactExports.useRef(null);
  const lineH = useMeasuredRowHeight(lineRef) || LINE_H;
  const foldH = useMeasuredRowHeight(foldRef) || FOLD_H;
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "r probe", ref: lineRef, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tx", children: "0" }) });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  let t1;
  if ($[1] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lines", "aria-hidden": true, style: PROBE, children: [
      t0,
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "r fold probe", ref: foldRef, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tx", children: "0" }) })
    ] });
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const probe = t1;
  let t2;
  if ($[2] !== foldH || $[3] !== lineH) {
    t2 = {
      probe,
      lineH,
      foldH
    };
    $[2] = foldH;
    $[3] = lineH;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  return t2;
}
function SideBySide({
  model,
  tok,
  wrap,
  sync,
  cur,
  onCur,
  keep,
  isOut,
  openAt,
  onFold,
  marks,
  navRef,
  findings
}) {
  const {
    l,
    r
  } = reactExports.useMemo(() => splitRows(model.segs, model.changes.length), [model]);
  const {
    probe,
    lineH,
    foldH
  } = useRowHeights();
  const paneL = reactExports.useRef(null);
  const paneR = reactExports.useRef(null);
  const topsL = reactExports.useRef(new Float64Array(1));
  const topsR = reactExports.useRef(new Float64Array(1));
  const seamRef = reactExports.useRef(null);
  const ovL = reactExports.useRef(null);
  const ovR = reactExports.useRef(null);
  const leader = reactExports.useRef("r");
  const draws = reactExports.useMemo(() => model.changes.map((c) => ({
    kind: c.kind,
    out: isOut(c.index)
  })), [model, isOut]);
  const pane = (s) => s === "l" ? paneL.current : paneR.current;
  const geo = (s_0) => s_0 === "l" ? {
    tops: topsL.current,
    spans: l.spans
  } : {
    tops: topsR.current,
    spans: r.spans
  };
  const {
    hits,
    ticks,
    below
  } = useFindingMarks(r.rows, findings, (row) => navRef.current?.toRow(rowKey(1, row)));
  const draw = useFrame(() => {
    const pl = paneL.current;
    const pr = paneR.current;
    if (!pl || !pr) return;
    if (seamRef.current) drawSeam(seamRef.current, draws, {
      ...geo("l"),
      scroll: pl.scrollTop
    }, {
      ...geo("r"),
      scroll: pr.scrollTop
    });
    if (ovL.current) drawStrip(ovL.current, pl, draws, {
      ...geo("l"),
      cur
    });
    if (ovR.current) drawStrip(ovR.current, pr, draws, {
      ...geo("r"),
      cur,
      ticks
    });
  });
  const follow = (from) => {
    const src = pane(from);
    const dst = pane(from === "l" ? "r" : "l");
    if (!src || !dst) return;
    const a = anchors(topsL.current, topsR.current, l.spans, r.spans);
    const y = mapY(a, src.scrollTop + src.clientHeight / 2, from === "l" ? 0 : 1);
    dst.scrollTop = y - dst.clientHeight / 2;
  };
  const onScroll = (s_1) => {
    const src_0 = pane(s_1);
    const dst_0 = pane(s_1 === "l" ? "r" : "l");
    if (src_0 && dst_0 && dst_0.scrollLeft !== src_0.scrollLeft) dst_0.scrollLeft = src_0.scrollLeft;
    if (sync && s_1 === leader.current) follow(s_1);
    draw();
  };
  const onLayout = () => {
    if (sync) follow(leader.current);
    draw();
  };
  reactExports.useEffect(draw, [draws, cur, ticks]);
  const layout = reactExports.useEffectEvent(onLayout);
  reactExports.useEffect(() => {
    const ro = new ResizeObserver(() => layout());
    if (paneR.current) ro.observe(paneR.current);
    return () => ro.disconnect();
  }, []);
  navRef.current = {
    toChange: (b) => {
      const c_0 = model.changes[b];
      if (!c_0) return;
      const s_2 = c_0.add.length ? "r" : "l";
      leader.current = s_2;
      const p = pane(s_2);
      if (p) scrollPaneTo(p, spanY(geo(s_2).tops, geo(s_2).spans[b])[0]);
      const o = pane(s_2 === "l" ? "r" : "l");
      if (!sync && o) scrollPaneTo(o, spanY(geo(s_2 === "l" ? "r" : "l").tops, geo(s_2 === "l" ? "r" : "l").spans[b])[0]);
    },
    toRow: (key) => {
      const s_3 = key >= 1e7 ? "r" : "l";
      const p_0 = pane(s_3);
      if (!p_0) return;
      leader.current = s_3;
      const t = geo(s_3).tops;
      const row_0 = key % 1e7;
      p_0.scrollTop = Math.max(0, (t[row_0] ?? 0) - p_0.clientHeight * 0.4);
    }
  };
  const base = {
    tok,
    cur,
    isOut,
    onFold,
    onPick: onCur
  };
  const ctxL = reactExports.useMemo(() => ({
    ...base,
    side: "l",
    keep
  }), [tok, cur, isOut, onFold, onCur, keep]);
  const ctxR = reactExports.useMemo(() => ({
    ...base,
    side: "r",
    openAt
  }), [tok, cur, isOut, onFold, onCur, openAt]);
  const go = (b_0) => {
    onCur(b_0);
    navRef.current?.toChange(b_0);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dbody split", children: [
    probe,
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ov l", ref: ovL, "aria-hidden": true, onClick: (e) => stripClick(e, paneL.current, {
      go,
      lead: () => leader.current = "l"
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ReaderPane, { pane: 0, rows: l.rows, ctx: ctxL, marks, wrap, lineH, foldH, scrollRef: paneL, topsRef: topsL, onScroll: () => onScroll("l"), onLead: () => leader.current = "l", onLayout, className: "pl" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "seam", ref: seamRef, "aria-hidden": true, onWheel: (e_0) => {
      leader.current = "r";
      paneR.current?.scrollBy(e_0.deltaX, e_0.deltaY);
    } }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ReaderPane, { pane: 1, rows: r.rows, ctx: ctxR, marks, hits, below, wrap, lineH, foldH, scrollRef: paneR, topsRef: topsR, onScroll: () => onScroll("r"), onLead: () => leader.current = "r", onLayout, className: "pr" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ov r", ref: ovR, "aria-hidden": true, onClick: (e_1) => stripClick(e_1, paneR.current, {
      go,
      lead: () => leader.current = "r",
      find: findings?.onPick
    }) })
  ] });
}
function Unified({
  model,
  tok,
  wrap,
  cur,
  onCur,
  keep,
  isOut,
  openAt,
  onFold,
  marks,
  navRef,
  findings
}) {
  const p = reactExports.useMemo(() => unifiedRows(model.segs, model.changes.length), [model]);
  const {
    probe,
    lineH,
    foldH
  } = useRowHeights();
  const paneRef = reactExports.useRef(null);
  const tops = reactExports.useRef(new Float64Array(1));
  const ov = reactExports.useRef(null);
  const draws = reactExports.useMemo(() => model.changes.map((c) => ({
    kind: c.kind,
    out: isOut(c.index)
  })), [model, isOut]);
  const {
    hits,
    ticks,
    below
  } = useFindingMarks(p.rows, findings, (row) => navRef.current?.toRow(rowKey(0, row)));
  const draw = useFrame(() => {
    if (ov.current && paneRef.current) drawStrip(ov.current, paneRef.current, draws, {
      tops: tops.current,
      spans: p.spans,
      cur,
      ticks
    });
  });
  reactExports.useEffect(draw, [draws, cur, ticks]);
  reactExports.useEffect(() => {
    const ro = new ResizeObserver(draw);
    if (paneRef.current) ro.observe(paneRef.current);
    return () => ro.disconnect();
  }, [draw]);
  navRef.current = {
    toChange: (b) => {
      const s = p.spans[b];
      if (s && paneRef.current) scrollPaneTo(paneRef.current, spanY(tops.current, s)[0]);
    },
    toRow: (key) => {
      const el = paneRef.current;
      if (el) el.scrollTop = Math.max(0, (tops.current[key % 1e7] ?? 0) - el.clientHeight * 0.4);
    }
  };
  const ctx = reactExports.useMemo(() => ({
    side: "u",
    tok,
    cur,
    isOut,
    onFold,
    onPick: onCur,
    keep,
    openAt
  }), [tok, cur, isOut, onFold, onCur, keep, openAt]);
  const go = (b_0) => {
    onCur(b_0);
    navRef.current?.toChange(b_0);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `dbody uni${keep ? " keeping" : ""}`, children: [
    probe,
    /* @__PURE__ */ jsxRuntimeExports.jsx(ReaderPane, { pane: 0, rows: p.rows, ctx, marks, hits, below, wrap, lineH, foldH, scrollRef: paneRef, topsRef: tops, onScroll: draw, onLead: () => {
    }, onLayout: draw, className: "pu" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ov r", ref: ov, "aria-hidden": true, onClick: (e) => stripClick(e, paneRef.current, {
      go,
      lead: () => {
      },
      find: findings?.onPick
    }) })
  ] });
}
const IGNORE_VALUE = {
  none: "Không",
  space: "Khoảng trắng",
  blank: "Dòng trống",
  all: "Khoảng trắng & Dòng trống"
};
function IgnoreWhitespaceMenu(t0) {
  const $ = compilerRuntimeExports.c(16);
  const {
    ignore,
    onIgnore
  } = t0;
  const space = ignore === "space" || ignore === "all";
  const blank = ignore === "blank" || ignore === "all";
  const combine = _temp$1;
  const t1 = `ws-dd${ignore !== "none" ? " bật" : ""}`;
  const t2 = IGNORE_VALUE[ignore];
  let t3;
  if ($[0] !== space) {
    t3 = {
      id: "space",
      label: "Khoảng trắng",
      checked: space
    };
    $[0] = space;
    $[1] = t3;
  } else {
    t3 = $[1];
  }
  let t4;
  if ($[2] !== blank) {
    t4 = {
      id: "blank",
      label: "Dòng trống",
      checked: blank
    };
    $[2] = blank;
    $[3] = t4;
  } else {
    t4 = $[3];
  }
  let t5;
  if ($[4] !== t3 || $[5] !== t4) {
    t5 = [t3, t4];
    $[4] = t3;
    $[5] = t4;
    $[6] = t5;
  } else {
    t5 = $[6];
  }
  let t6;
  if ($[7] !== blank || $[8] !== onIgnore || $[9] !== space) {
    t6 = (id) => onIgnore(id === "space" ? combine(!space, blank) : combine(space, !blank));
    $[7] = blank;
    $[8] = onIgnore;
    $[9] = space;
    $[10] = t6;
  } else {
    t6 = $[10];
  }
  let t7;
  if ($[11] !== t1 || $[12] !== t2 || $[13] !== t5 || $[14] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx(VmMenu, { multi: true, className: t1, tag: "Bỏ qua:", buttonLabel: t2, rungs: t5, title: "Bỏ qua khoảng trắng", label: "Bỏ qua khoảng trắng", onPick: t6 });
    $[11] = t1;
    $[12] = t2;
    $[13] = t5;
    $[14] = t6;
    $[15] = t7;
  } else {
    t7 = $[15];
  }
  return t7;
}
function _temp$1(sp, bl) {
  return sp && bl ? "all" : sp ? "space" : bl ? "blank" : "none";
}
const Ic = (t0) => {
  const $ = compilerRuntimeExports.c(2);
  const {
    d
  } = t0;
  let t1;
  if ($[0] !== d) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d }) });
    $[0] = d;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  return t1;
};
const OPEN = "M9 2.5h4.5V7M13.5 2.5 8 8M11.5 9.5v3a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1h3";
const PREV_FILE = "M13.5 8h-11M6.5 4 2.5 8l4 4";
const NEXT_FILE = "M2.5 8h11M9.5 4l4 4-4 4";
const PREV_CHG = "M8 13.5v-11M4 6.5l4-4 4 4";
const NEXT_CHG = "M8 2.5v11M4 9.5l4 4 4-4";
const COLLAPSE = "M4 3l4 3 4-3M4 13l4-3 4 3";
const EXPAND = "M4 6l4-3 4 3M4 10l4 3 4-3";
const SYNC = "M4.5 2.5v11M2.8 4.2l1.7-1.7 1.7 1.7M2.8 11.8l1.7 1.7 1.7-1.7M11.5 2.5v11M9.8 4.2l1.7-1.7 1.7 1.7M9.8 11.8l1.7 1.7 1.7-1.7M4.5 8h7";
function IconBtn(t0) {
  const $ = compilerRuntimeExports.c(15);
  const {
    d,
    label,
    keys,
    tip,
    onClick,
    disabled,
    pressed,
    className
  } = t0;
  const t1 = `icon-btn rd-btn${className ? ` ${className}` : ""}`;
  let t2;
  if ($[0] !== keys || $[1] !== tip) {
    t2 = keys ? ownKeyTip(keys) : tip ? keyTip(tip) : {};
    $[0] = keys;
    $[1] = tip;
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  let t3;
  if ($[3] !== pressed) {
    t3 = pressed != null ? {
      "aria-pressed": pressed
    } : {};
    $[3] = pressed;
    $[4] = t3;
  } else {
    t3 = $[4];
  }
  let t4;
  if ($[5] !== d) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx(Ic, { d });
    $[5] = d;
    $[6] = t4;
  } else {
    t4 = $[6];
  }
  let t5;
  if ($[7] !== disabled || $[8] !== label || $[9] !== onClick || $[10] !== t1 || $[11] !== t2 || $[12] !== t3 || $[13] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: t1, "aria-label": label, "data-tip": label, ...t2, disabled, ...t3, onClick, children: t4 });
    $[7] = disabled;
    $[8] = label;
    $[9] = onClick;
    $[10] = t1;
    $[11] = t2;
    $[12] = t3;
    $[13] = t4;
    $[14] = t5;
  } else {
    t5 = $[14];
  }
  return t5;
}
const dirLabel = (dir) => (dir.startsWith("/") ? "/ " : "") + dir.replace(/\/$/, "").split("/").filter(Boolean).join(" / ");
function FileIdent(t0) {
  const $ = compilerRuntimeExports.c(9);
  const {
    file
  } = t0;
  const kind = file.outside ? "outside" : file.changeType === "A" || file.changeType === "N" ? "new" : file.changeType === "D" ? "deleted" : "";
  let t1;
  if ($[0] !== file.fileName) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "b", children: file.fileName });
    $[0] = file.fileName;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  let t2;
  if ($[2] !== file.outside || $[3] !== kind) {
    t2 = kind && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "kind", "data-tip": file.outside ? "Ngoài dự án" : void 0, children: kind });
    $[2] = file.outside;
    $[3] = kind;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  let t3;
  if ($[5] !== file.path || $[6] !== t1 || $[7] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "fname", "data-tip": file.path, children: [
      t1,
      t2
    ] });
    $[5] = file.path;
    $[6] = t1;
    $[7] = t2;
    $[8] = t3;
  } else {
    t3 = $[8];
  }
  return t3;
}
function FileActs(t0) {
  const $ = compilerRuntimeExports.c(7);
  const {
    onOpen,
    files
  } = t0;
  let t1;
  if ($[0] !== onOpen) {
    t1 = onOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(IconBtn, { d: OPEN, label: "Mở trong trình xem", tip: "openAtChange", onClick: onOpen });
    $[0] = onOpen;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  let t2;
  if ($[2] !== files) {
    t2 = files && files.count > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "stepper files", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(IconBtn, { d: PREV_FILE, label: "Tệp trước", disabled: files.at <= 0, onClick: () => files.step(-1) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "pos", children: `${files.at + 1} / ${files.count}` }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(IconBtn, { d: NEXT_FILE, label: "Tệp tiếp theo", disabled: files.at >= files.count - 1, onClick: () => files.step(1) })
    ] });
    $[2] = files;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  let t3;
  if ($[4] !== t1 || $[5] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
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
function DiffBar(p) {
  const $ = compilerRuntimeExports.c(35);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = {
      alt: true,
      key: "ArrowUp"
    };
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  const t1 = !p.canPrev;
  let t2;
  if ($[1] !== p) {
    t2 = () => p.onStep(-1);
    $[1] = p;
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  let t3;
  if ($[3] !== t1 || $[4] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx(IconBtn, { d: PREV_CHG, label: "Thay đổi trước", keys: t0, disabled: t1, onClick: t2 });
    $[3] = t1;
    $[4] = t2;
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  let t4;
  if ($[6] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t4 = {
      alt: true,
      key: "ArrowDown"
    };
    $[6] = t4;
  } else {
    t4 = $[6];
  }
  const t5 = !p.canNext;
  let t6;
  if ($[7] !== p) {
    t6 = () => p.onStep(1);
    $[7] = p;
    $[8] = t6;
  } else {
    t6 = $[8];
  }
  let t7;
  if ($[9] !== t5 || $[10] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx(IconBtn, { d: NEXT_CHG, label: "Thay đổi tiếp theo", keys: t4, disabled: t5, onClick: t6 });
    $[9] = t5;
    $[10] = t6;
    $[11] = t7;
  } else {
    t7 = $[11];
  }
  let t8;
  if ($[12] !== t3 || $[13] !== t7) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "stepper", children: [
      t3,
      t7
    ] });
    $[12] = t3;
    $[13] = t7;
    $[14] = t8;
  } else {
    t8 = $[14];
  }
  let t9;
  if ($[15] !== p.extra || $[16] !== p.layout || $[17] !== p.onIgnore) {
    t9 = (p.layout || p.onIgnore || p.extra) && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sep" });
    $[15] = p.extra;
    $[16] = p.layout;
    $[17] = p.onIgnore;
    $[18] = t9;
  } else {
    t9 = $[18];
  }
  let t10;
  if ($[19] !== p) {
    t10 = p.layout && /* @__PURE__ */ jsxRuntimeExports.jsx(VmMenu, { className: "lay-dd", tag: "Bố cục:", current: p.layout, rungs: [{
      id: "split",
      label: "Song song hai bên",
      checked: p.layout === "split",
      ...p.narrow ? {
        disabled: {
          note: "quá hẹp",
          tip: "Cần bảng rộng hơn"
        }
      } : {}
    }, {
      id: "unified",
      label: "Hợp nhất",
      checked: p.layout === "unified"
    }], title: "Bố cục", label: "Bố cục diff", onPick: (id) => p.onLayout(id) });
    $[19] = p;
    $[20] = t10;
  } else {
    t10 = $[20];
  }
  let t11;
  if ($[21] !== p.ignore || $[22] !== p.onIgnore) {
    t11 = p.onIgnore && /* @__PURE__ */ jsxRuntimeExports.jsx(IgnoreWhitespaceMenu, { ignore: p.ignore, onIgnore: p.onIgnore });
    $[21] = p.ignore;
    $[22] = p.onIgnore;
    $[23] = t11;
  } else {
    t11 = $[23];
  }
  let t12;
  if ($[24] !== p.extra || $[25] !== t10 || $[26] !== t11 || $[27] !== t8 || $[28] !== t9) {
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "grp g1", children: [
      t8,
      t9,
      t10,
      t11,
      p.extra
    ] });
    $[24] = p.extra;
    $[25] = t10;
    $[26] = t11;
    $[27] = t8;
    $[28] = t9;
    $[29] = t12;
  } else {
    t12 = $[29];
  }
  let t13;
  if ($[30] !== p) {
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsx(ViewGroup, { ...p });
    $[30] = p;
    $[31] = t13;
  } else {
    t13 = $[31];
  }
  let t14;
  if ($[32] !== t12 || $[33] !== t13) {
    t14 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row r2", children: [
      t12,
      t13
    ] });
    $[32] = t12;
    $[33] = t13;
    $[34] = t14;
  } else {
    t14 = $[34];
  }
  return t14;
}
function ViewGroup(p) {
  const $ = compilerRuntimeExports.c(24);
  let t0;
  if ($[0] !== p.collapse || $[1] !== p.sync) {
    t0 = (p.collapse != null || p.sync != null) && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sep" });
    $[0] = p.collapse;
    $[1] = p.sync;
    $[2] = t0;
  } else {
    t0 = $[2];
  }
  let t1;
  if ($[3] !== p.collapse || $[4] !== p.onCollapse) {
    t1 = p.collapse != null && /* @__PURE__ */ jsxRuntimeExports.jsx(IconBtn, { d: p.collapse ? EXPAND : COLLAPSE, label: p.collapse ? "Mở rộng phần không đổi" : "Thu gọn phần không đổi", onClick: p.onCollapse });
    $[3] = p.collapse;
    $[4] = p.onCollapse;
    $[5] = t1;
  } else {
    t1 = $[5];
  }
  let t2;
  if ($[6] !== p.onSync || $[7] !== p.sync) {
    t2 = p.sync != null && /* @__PURE__ */ jsxRuntimeExports.jsx(IconBtn, { d: SYNC, label: "Cuộn đồng bộ", className: "tg", pressed: p.sync, onClick: p.onSync });
    $[6] = p.onSync;
    $[7] = p.sync;
    $[8] = t2;
  } else {
    t2 = $[8];
  }
  let t3;
  if ($[9] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grow" });
    $[9] = t3;
  } else {
    t3 = $[9];
  }
  const t4 = p.count ? `${Math.min(p.cur, p.count - 1) + 1} / ${p.count} thay đổi${p.count === 1 ? "" : "s"}` : "Không có thay đổi";
  let t5;
  if ($[10] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "chg-count", children: t4 });
    $[10] = t4;
    $[11] = t5;
  } else {
    t5 = $[11];
  }
  let t6;
  if ($[12] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx(Gear, {});
    $[12] = t6;
  } else {
    t6 = $[12];
  }
  let t7;
  if ($[13] !== p.wrap) {
    t7 = [{
      id: "wrap",
      label: "Ngắt dòng dài",
      checked: p.wrap
    }];
    $[13] = p.wrap;
    $[14] = t7;
  } else {
    t7 = $[14];
  }
  let t8;
  if ($[15] !== p.onWrap || $[16] !== t7) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx(VmMenu, { multi: true, className: "set-dd", buttonLabel: "", buttonIcon: t6, rungs: t7, title: "Cài đặt", label: "Cài đặt trình đọc", onPick: p.onWrap });
    $[15] = p.onWrap;
    $[16] = t7;
    $[17] = t8;
  } else {
    t8 = $[17];
  }
  let t9;
  if ($[18] !== t0 || $[19] !== t1 || $[20] !== t2 || $[21] !== t5 || $[22] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "grp g2", children: [
      t0,
      t1,
      t2,
      t3,
      t5,
      t8
    ] });
    $[18] = t0;
    $[19] = t1;
    $[20] = t2;
    $[21] = t5;
    $[22] = t8;
    $[23] = t9;
  } else {
    t9 = $[23];
  }
  return t9;
}
function SideTitles(t0) {
  const $ = compilerRuntimeExports.c(13);
  const {
    t,
    split,
    one
  } = t0;
  if (split) {
    let t12;
    if ($[0] !== t.base) {
      t12 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "t l", children: t.base });
      $[0] = t.base;
      $[1] = t12;
    } else {
      t12 = $[1];
    }
    let t22;
    if ($[2] !== t.current) {
      t22 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "t r", children: t.current });
      $[2] = t.current;
      $[3] = t22;
    } else {
      t22 = $[3];
    }
    let t3;
    if ($[4] !== t12 || $[5] !== t22) {
      t3 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "titles split", children: [
        t12,
        t22
      ] });
      $[4] = t12;
      $[5] = t22;
      $[6] = t3;
    } else {
      t3 = $[6];
    }
    return t3;
  }
  let t1;
  if ($[7] !== one || $[8] !== t.base || $[9] !== t.current) {
    t1 = one === "add" ? t.current : one === "del" ? t.base : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t.base,
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "→" }),
      t.current
    ] });
    $[7] = one;
    $[8] = t.base;
    $[9] = t.current;
    $[10] = t1;
  } else {
    t1 = $[10];
  }
  let t2;
  if ($[11] !== t1) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "titles", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "t u", children: t1 }) });
    $[11] = t1;
    $[12] = t2;
  } else {
    t2 = $[12];
  }
  return t2;
}
const log$1 = trace("review");
function useReaderNav(o) {
  const $ = compilerRuntimeExports.c(31);
  const {
    path,
    count,
    fileNav,
    navRef,
    startAt,
    holdAt
  } = o;
  const [cur, setCurState] = reactExports.useState(0);
  const edge = reactExports.useRef("first");
  const at = count ? Math.min(cur, count - 1) : 0;
  let t0;
  if ($[0] !== count || $[1] !== holdAt || $[2] !== navRef || $[3] !== path || $[4] !== startAt) {
    t0 = () => {
      const asked = startAt && startAt.path === path ? startAt.change : null;
      const held = asked == null ? holdAt ?? null : null;
      const to = Math.min(asked ?? held ?? (edge.current === "last" ? count - 1 : 0), Math.max(0, count - 1));
      edge.current = "first";
      setCurState(to);
      if (held == null) {
        requestAnimationFrame(() => navRef.current?.toChange(to));
      }
    };
    $[0] = count;
    $[1] = holdAt;
    $[2] = navRef;
    $[3] = path;
    $[4] = startAt;
    $[5] = t0;
  } else {
    t0 = $[5];
  }
  let t1;
  if ($[6] !== path || $[7] !== startAt) {
    t1 = [path, startAt];
    $[6] = path;
    $[7] = startAt;
    $[8] = t1;
  } else {
    t1 = $[8];
  }
  reactExports.useLayoutEffect(t0, t1);
  let t2;
  if ($[9] !== count || $[10] !== holdAt || $[11] !== path || $[12] !== startAt) {
    t2 = () => {
      if (holdAt != null && !(startAt && startAt.path === path)) {
        setCurState(Math.min(holdAt, Math.max(0, count - 1)));
      }
    };
    $[9] = count;
    $[10] = holdAt;
    $[11] = path;
    $[12] = startAt;
    $[13] = t2;
  } else {
    t2 = $[13];
  }
  let t3;
  if ($[14] !== holdAt) {
    t3 = [holdAt];
    $[14] = holdAt;
    $[15] = t3;
  } else {
    t3 = $[15];
  }
  reactExports.useLayoutEffect(t2, t3);
  let t4;
  if ($[16] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t4 = (b) => setCurState(b);
    $[16] = t4;
  } else {
    t4 = $[16];
  }
  const setCur = t4;
  let t5;
  if ($[17] !== at || $[18] !== count || $[19] !== fileNav || $[20] !== navRef) {
    t5 = (d) => {
      const next = at + d;
      if (count && next >= 0 && next < count) {
        log$1("change.step", {
          dir: d > 0 ? "next" : "prev",
          index: next,
          total: count
        });
        setCurState(next);
        navRef.current?.toChange(next);
        return;
      }
      const to_0 = d > 0 ? fileNav?.next : fileNav?.prev;
      if (!to_0 || !fileNav) {
        return;
      }
      log$1("change.step", {
        dir: d > 0 ? "next" : "prev",
        rollover: to_0.path
      });
      edge.current = d > 0 ? "first" : "last";
      fileNav.select(to_0);
    };
    $[17] = at;
    $[18] = count;
    $[19] = fileNav;
    $[20] = navRef;
    $[21] = t5;
  } else {
    t5 = $[21];
  }
  const step = t5;
  let t6;
  if ($[22] !== o || $[23] !== step) {
    t6 = (e) => {
      if (e.defaultPrevented || isEditableTarget(e.target)) {
        return;
      }
      if (isCmdOrCtrl(e) && !e.altKey && !e.shiftKey && e.key === "Enter" && o.onOpen) {
        e.preventDefault();
        o.onOpen();
      } else {
        if (e.altKey && !e.metaKey && !e.ctrlKey && (e.key === "ArrowUp" || e.key === "ArrowDown")) {
          e.preventDefault();
          step(e.key === "ArrowDown" ? 1 : -1);
          keepFocusIn(e.currentTarget);
        }
      }
    };
    $[22] = o;
    $[23] = step;
    $[24] = t6;
  } else {
    t6 = $[24];
  }
  const onKeyDown = t6;
  const t7 = count > 0 && at > 0 || !!fileNav?.prev;
  const t8 = count > 0 && at < count - 1 || !!fileNav?.next;
  let t9;
  if ($[25] !== at || $[26] !== onKeyDown || $[27] !== step || $[28] !== t7 || $[29] !== t8) {
    t9 = {
      cur: at,
      setCur,
      step,
      onKeyDown,
      canPrev: t7,
      canNext: t8
    };
    $[25] = at;
    $[26] = onKeyDown;
    $[27] = step;
    $[28] = t7;
    $[29] = t8;
    $[30] = t9;
  } else {
    t9 = $[30];
  }
  return t9;
}
function keepFocusIn(root) {
  requestAnimationFrame(() => {
    if (!root.contains(document.activeElement)) root.focus({
      preventScroll: true
    });
  });
}
const NARROW_READER = 560;
function useNarrow() {
  const $ = compilerRuntimeExports.c(6);
  const [el, setEl] = reactExports.useState(null);
  const [narrow, setNarrow] = reactExports.useState(false);
  let t0;
  let t1;
  if ($[0] !== el) {
    t0 = () => {
      if (!el) {
        return;
      }
      const measure = () => {
        const w = el.clientWidth;
        setNarrow(w > 0 && w < NARROW_READER);
      };
      measure();
      const ro = new ResizeObserver(measure);
      ro.observe(el);
      return () => ro.disconnect();
    };
    t1 = [el];
    $[0] = el;
    $[1] = t0;
    $[2] = t1;
  } else {
    t0 = $[1];
    t1 = $[2];
  }
  reactExports.useEffect(t0, t1);
  let t2;
  if ($[3] !== el || $[4] !== narrow) {
    t2 = [setEl, narrow, el];
    $[3] = el;
    $[4] = narrow;
    $[5] = t2;
  } else {
    t2 = $[5];
  }
  return t2;
}
function useFullText(sessionId, selected, summary, given) {
  const $ = compilerRuntimeExports.c(10);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = {};
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  const [byPath, setByPath] = reactExports.useState(t0);
  let t1;
  if ($[1] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = () => setByPath({});
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  let t2;
  if ($[2] !== summary) {
    t2 = [summary];
    $[2] = summary;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  reactExports.useEffect(t1, t2);
  const path = selected?.path;
  const wants = !!sessionId && !!selected && !selected.binary && selected.changeType !== "D" && selected.changeType !== "A" && selected.changeType !== "N";
  let t3;
  let t4;
  if ($[4] !== byPath || $[5] !== path || $[6] !== sessionId || $[7] !== wants) {
    t3 = () => {
      if (!wants || !path || byPath[path] !== void 0) {
        return;
      }
      let cancelled = false;
      window.api.readReviewFile(sessionId, path).then((c) => !cancelled && setByPath((p) => ({
        ...p,
        [path]: c
      }))).catch(() => !cancelled && setByPath((p_0) => ({
        ...p_0,
        [path]: {
          kind: "missing",
          path
        }
      })));
      return () => {
        cancelled = true;
      };
    };
    t4 = [wants, path, sessionId, byPath];
    $[4] = byPath;
    $[5] = path;
    $[6] = sessionId;
    $[7] = wants;
    $[8] = t3;
    $[9] = t4;
  } else {
    t3 = $[8];
    t4 = $[9];
  }
  reactExports.useEffect(t3, t4);
  const body = path ? byPath[path] : void 0;
  if (given !== void 0) {
    return given;
  }
  return wants && body?.kind === "text" && body.text != null && !body.truncated && !selected.truncated ? body.text : null;
}
const curOf = (f) => f?.items.find((x) => x.id === f.curId);
function findingReveal(f) {
  const cur = curOf(f);
  return cur ? [cur.line, cur.endLine ?? cur.line] : [0, 0];
}
function readerFindings(f, path, model) {
  const cur = curOf(f);
  if (!f || !model) return {
    holdAt: null,
    view: void 0
  };
  return {
    holdAt: cur ? changeAt(model.changes, cur.line) : null,
    view: {
      items: f.items,
      curId: f.curId,
      onPick: f.onPick,
      scrollKey: cur ? `${cur.id}\0${path}\0${model.whole}` : null,
      hidden: f.hidden,
      slot: f.slot
    }
  };
}
const log = trace("review");
function DiffPane({
  sessionId,
  selected,
  summary,
  layout,
  mdView,
  ignore = "none",
  opts,
  onLayout,
  onMdView,
  onIgnore,
  onOpt,
  picking,
  fileNav,
  files,
  startAt,
  titles,
  openFile,
  srcCommit,
  ownHead = false,
  frame,
  head,
  openRef,
  fullText,
  findings
}) {
  const full = useFullText(sessionId, selected, summary, fullText);
  const [opened, setOpened] = reactExports.useState(/* @__PURE__ */ new Map());
  const [query, setQuery] = reactExports.useState("");
  const navRef = reactExports.useRef(null);
  const findBarRef = reactExports.useRef(null);
  reactExports.useEffect(() => setOpened((o) => o.size ? /* @__PURE__ */ new Map() : o), [selected?.path, opts.collapse]);
  const [rootRef, narrow, readerEl] = useNarrow();
  const one = selected?.changeType === "A" || selected?.changeType === "N" ? "add" : selected?.changeType === "D" ? "del" : null;
  const split = layout === "split" && !one && !narrow;
  const preview = !!selected && /\.md$/i.test(selected.fileName) && mdView === "preview";
  const [ra, rb] = findingReveal(findings);
  const model = reactExports.useMemo(() => selected ? buildModel(selected.hunks, full, {
    collapse: opts.collapse,
    opened,
    query,
    reveal: ra ? [ra, rb] : void 0
  }) : null, [selected, full, opts.collapse, opened, query, ra, rb]);
  const fv = readerFindings(findings, selected?.path, model);
  const count = model?.changes.length ?? 0;
  const findable = !!model && !selected?.binary && !preview && count + model.segs.length > 0;
  const lines = reactExports.useMemo(() => {
    if (!model || !findable) return [];
    if (split) {
      const {
        l,
        r
      } = splitRows(model.segs, count);
      return searchLines([l, r]);
    }
    return searchLines([unifiedRows(model.segs, count)]);
  }, [model, findable, split, count]);
  const find = useDiffFind(lines, selected?.path);
  reactExports.useEffect(() => setQuery(find.open ? find.query : ""), [find.open, find.query]);
  useDiffFindKeys(findable, find, findBarRef, readerEl);
  reactExports.useEffect(() => {
    if (find.activeRow != null) navRef.current?.toRow(find.activeRow);
  }, [find.activeRow]);
  const path = selected?.path;
  const canOpen = !!openFile && !!selected && one !== "del";
  const openAtCurrent = (b) => {
    const c = model?.changes[b];
    if (canOpen && path) openFile(path, c ? c.newAt : 1);
  };
  const navCur = reactExports.useRef(0);
  const nav = useReaderNav({
    path,
    count,
    fileNav,
    navRef,
    startAt,
    holdAt: fv.holdAt,
    onOpen: canOpen ? () => openAtCurrent(navCur.current) : void 0
  });
  navCur.current = nav.cur;
  if (openRef) openRef.current = canOpen ? () => openAtCurrent(nav.cur) : null;
  const highlightReady = useHighlightReady();
  const lang = selected ? langFromExt(selected.fileName) : "plain";
  const tok = reactExports.useMemo(() => makeLineTokenizer(lang, highlightReady), [lang, highlightReady]);
  const perChange = !!picking?.active && !!selected && !preview && picking.perChange(selected);
  const pickOut = picking?.isOut;
  const pickToggle = picking?.toggle;
  const isOut = reactExports.useCallback((b_0) => !!picking?.active && !!path && !!pickOut?.(path, b_0), [picking?.active, path, pickOut]);
  const keep = reactExports.useMemo(() => perChange && path && pickToggle ? {
    isOut,
    toggle: (b_1) => pickToggle(path, b_1, count)
  } : void 0, [perChange, path, pickToggle, isOut, count]);
  const onFold = reactExports.useCallback((key, count_0) => {
    log("fold.open", {
      key,
      count: count_0
    });
    setOpened((s) => new Map(s).set(key, (s.get(key) ?? 0) + foldStep(count_0)));
  }, []);
  const openFileRef = reactExports.useRef(openFile);
  openFileRef.current = openFile;
  const openAt = reactExports.useMemo(() => canOpen && path ? (n) => openFileRef.current(path, n) : void 0, [canOpen, path]);
  if (!selected) return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "review-diff reader empty", ref: rootRef });
  const viewProps = {
    model,
    tok,
    wrap: opts.wrap,
    cur: nav.cur,
    onCur: nav.setCur,
    keep,
    isOut,
    openAt,
    onFold,
    marks: find.open ? find.byRow : void 0,
    navRef,
    findings: fv.view
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `review-diff reader${split ? " split" : " uni"}${opts.wrap ? " wrap" : ""}${keep ? " keeping" : ""}${one ? ` one-${one}` : ""}`, style: {
    ["--gd"]: model.digits
  }, "data-src-path": selected.path, "data-src-commit": srcCommit, ref: rootRef, tabIndex: -1, onKeyDown: nav.onKeyDown, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bar", children: [
      ownHead && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row r1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(FileIdent, { file: selected }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FileActs, { onOpen: canOpen ? () => openAtCurrent(nav.cur) : void 0, files }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grow" }),
        frame
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(DiffBar, { cur: nav.cur, count, canPrev: nav.canPrev, canNext: nav.canNext, onStep: nav.step, layout: one ? null : split ? "split" : "unified", narrow, onLayout, ignore, onIgnore: one ? void 0 : onIgnore, collapse: (preview ? full != null : sessionId || full != null) && !one ? opts.collapse && opened.size === 0 : null, onCollapse: () => opts.collapse && opened.size ? setOpened(/* @__PURE__ */ new Map()) : onOpt("collapse"), sync: split ? opts.syncScroll : null, onSync: () => onOpt("syncScroll"), wrap: opts.wrap, onWrap: () => onOpt("wrap"), extra: /\.md$/i.test(selected.fileName) && /* @__PURE__ */ jsxRuntimeExports.jsx(MdToggle, { preview, onMdView }) }),
      find.open && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dfind", ref: findBarRef, children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileFindBar, { label: "Tìm trong diff này", query: find.query, count: find.count, onQuery: find.setQuery, onNext: find.next, onPrev: find.prev, onClose: find.close }) })
    ] }),
    head,
    !selected.binary && !preview && /* @__PURE__ */ jsxRuntimeExports.jsx(SideTitles, { t: titles, split, one }),
    selected.binary ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dbody-note", children: [
      "Tệp nhị phân — không hiển thị. ",
      formatSizeDelta(selected.sizeDelta),
      "."
    ] }) : preview ? /* @__PURE__ */ jsxRuntimeExports.jsx(MdBody, { file: selected, full: opts.collapse ? null : full, split, one }) : count === 0 && model.segs.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dbody-note", children: ignore !== "none" ? "Không có thay đổi nào sau khi bỏ qua khoảng trắng." : "Không có thay đổi dòng nào để hiển thị." }) : split ? /* @__PURE__ */ jsxRuntimeExports.jsx(SideBySide, { ...viewProps, sync: opts.syncScroll }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Unified, { ...viewProps }),
    findings?.foot
  ] });
}
function MdToggle(t0) {
  const $ = compilerRuntimeExports.c(10);
  const {
    preview,
    onMdView
  } = t0;
  let t1;
  if ($[0] !== onMdView || $[1] !== preview) {
    t1 = () => onMdView(preview ? "code" : "preview");
    $[0] = onMdView;
    $[1] = preview;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  const t2 = preview ? "Xem mã nguồn" : "Xem trước";
  let t3;
  if ($[3] !== preview) {
    t3 = preview ? /* @__PURE__ */ jsxRuntimeExports.jsx(Code, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(Image, {});
    $[3] = preview;
    $[4] = t3;
  } else {
    t3 = $[4];
  }
  let t4;
  if ($[5] !== preview || $[6] !== t1 || $[7] !== t2 || $[8] !== t3) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "icon-btn rd-btn md-toggle", "aria-pressed": preview, onClick: t1, "data-tip": t2, "aria-label": "Bật/tắt xem trước Markdown", children: t3 });
    $[5] = preview;
    $[6] = t1;
    $[7] = t2;
    $[8] = t3;
    $[9] = t4;
  } else {
    t4 = $[9];
  }
  return t4;
}
function MdBody(t0) {
  const $ = compilerRuntimeExports.c(10);
  const {
    file,
    full,
    split,
    one
  } = t0;
  if (one === "add") {
    let t12;
    if ($[0] !== file.hunks) {
      t12 = file.hunks.filter(_temp).map(_temp2).join("\n");
      $[0] = file.hunks;
      $[1] = t12;
    } else {
      t12 = $[1];
    }
    let t22;
    if ($[2] !== t12) {
      t22 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "md-body", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "md-preview", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MarkdownText, { text: t12, doc: true }) }) });
      $[2] = t12;
      $[3] = t22;
    } else {
      t22 = $[3];
    }
    return t22;
  }
  let t1;
  if ($[4] !== file.hunks || $[5] !== full) {
    t1 = full != null ? fullFileDiff(full, file.hunks) : file.hunks;
    $[4] = file.hunks;
    $[5] = full;
    $[6] = t1;
  } else {
    t1 = $[6];
  }
  const rows = t1;
  let t2;
  if ($[7] !== rows || $[8] !== split) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "md-body", children: split ? /* @__PURE__ */ jsxRuntimeExports.jsx(MdSplitDiff, { hunks: rows }) : /* @__PURE__ */ jsxRuntimeExports.jsx(MdDiff, { hunks: rows }) });
    $[7] = rows;
    $[8] = split;
    $[9] = t2;
  } else {
    t2 = $[9];
  }
  return t2;
}
function _temp2(h_0) {
  return h_0.text;
}
function _temp(h) {
  return h.type === "add";
}
function fileSteps(files, selected, select) {
  const at = files.findIndex((f) => f.path === selected?.path);
  return {
    step: {
      at,
      count: files.length,
      step: (d) => {
        const to = files[at + d];
        if (to) select(to);
      }
    },
    nav: {
      prev: at > 0 ? files[at - 1] : null,
      next: at >= 0 && at < files.length - 1 ? files[at + 1] : null,
      select
    }
  };
}
function TmPointDiff(t0) {
  const $ = compilerRuntimeExports.c(25);
  const {
    point,
    prev,
    turn,
    diff,
    shownPath,
    onShow,
    prefs,
    frame
  } = t0;
  let t1;
  if ($[0] !== diff?.files) {
    t1 = diff?.files ?? [];
    $[0] = diff?.files;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const files = t1;
  let t2;
  if ($[2] !== files || $[3] !== shownPath) {
    t2 = files.find((f) => f.path === shownPath) ?? files[0];
    $[2] = files;
    $[3] = shownPath;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  const file = t2;
  if (!file) {
    let t32;
    if ($[5] !== diff) {
      t32 = diff ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "review-empty", children: "Điểm thay đổi này không có dòng thay đổi nào để hiển thị." }) : null;
      $[5] = diff;
      $[6] = t32;
    } else {
      t32 = $[6];
    }
    return t32;
  }
  let t3;
  if ($[7] !== onShow) {
    t3 = (f_0) => onShow(f_0.path);
    $[7] = onShow;
    $[8] = t3;
  } else {
    t3 = $[8];
  }
  let t4;
  if ($[9] !== file || $[10] !== files || $[11] !== t3) {
    t4 = fileSteps(files, file, t3);
    $[9] = file;
    $[10] = files;
    $[11] = t3;
    $[12] = t4;
  } else {
    t4 = $[12];
  }
  const steps = t4;
  const t5 = steps.nav;
  const t6 = steps.step;
  const t7 = file.outside ? void 0 : prev;
  let t8;
  if ($[13] !== point || $[14] !== t7 || $[15] !== turn) {
    t8 = tmTitles(point, t7, turn);
    $[13] = point;
    $[14] = t7;
    $[15] = turn;
    $[16] = t8;
  } else {
    t8 = $[16];
  }
  let t9;
  if ($[17] !== diff || $[18] !== file || $[19] !== frame || $[20] !== prefs || $[21] !== steps.nav || $[22] !== steps.step || $[23] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsx(DiffPane, { ...prefs, sessionId: null, selected: file, summary: diff, fileNav: t5, files: t6, titles: t8, ownHead: true, frame });
    $[17] = diff;
    $[18] = file;
    $[19] = frame;
    $[20] = prefs;
    $[21] = steps.nav;
    $[22] = steps.step;
    $[23] = t8;
    $[24] = t9;
  } else {
    t9 = $[24];
  }
  return t9;
}
function tmTitles(point, prev, turn) {
  const name = (p, n) => `${n != null ? `lượt ${n} · ` : ""}${fmtPointTime(p.at)}`;
  const base = prev ? name(prev, turn != null ? turn - 1 : null) : turn != null ? `trước lượt ${turn}` : "before";
  return {
    base: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: base }),
    current: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: name(point, turn) })
  };
}
export {
  useMeasuredRowHeight as $,
  pointRowLabel as A,
  fmtPointTime as B,
  CompareGlyph as C,
  plural as D,
  scopeTargets as E,
  FilterField as F,
  GitWord as G,
  scopeValueLabel as H,
  sameScope as I,
  transportKeyAction as J,
  KeyRouter as K,
  stepsOf as L,
  CopyGlyph as M,
  ChangesBrowser as N,
  commitActionReasons as O,
  BranchMenu as P,
  leftOutCount as Q,
  transportReducer as R,
  initialTransport as S,
  Tick$1 as T,
  BASE_TICK_MS as U,
  filterPoints as V,
  TmPointDiff as W,
  fileSteps as X,
  DiffPane as Y,
  offBranch as Z,
  supportsChangePick as _,
  gitPathTip as a,
  useRowWindow as a0,
  markLine as a1,
  langFromExt as a2,
  commandFor as a3,
  EditorGlyph as a4,
  OpenFileGlyph as a5,
  HistoryGlyph as a6,
  IgnoreGlyph as a7,
  FolderGlyph as a8,
  TerminalGlyph as a9,
  gitTip as aA,
  useFileCommits as aa,
  expandStep as ab,
  pathAncestors as ac,
  collapseStep as ad,
  folderOf as ae,
  TagGlyph as af,
  UngroupedGlyph as ag,
  PlusGlyph as ah,
  RenameGlyph as ai,
  ScheduleGlyph as aj,
  ArchiveGlyph as ak,
  DeleteGlyph as al,
  CompactGlyph as am,
  NewSessionGlyph as an,
  RemoveProjectGlyph as ao,
  MoveToWorkspaceGlyph as ap,
  MoveUpGlyph as aq,
  MoveDownGlyph as ar,
  RemoveGroupGlyph as as,
  wordMarks as at,
  useVirtualRows as au,
  makeLineTokenizer as av,
  DiffText as aw,
  FindingGlyph as ax,
  FileActs as ay,
  FileIdent as az,
  gitClass as b,
  loadMore as c,
  stepCommit as d,
  leaveHistory as e,
  showFile as f,
  gitMarkOf as g,
  reconcileSummary as h,
  reconcileIncluded as i,
  computeBuildNote as j,
  reviewEmptyLine as k,
  listHistory as l,
  commitReceipt as m,
  changePicks as n,
  changeSig as o,
  pruneChangeCuration as p,
  receiptLine as q,
  runCommand as r,
  showCommit as s,
  toggleChangeState as t,
  FileFindBar as u,
  CommitPicker as v,
  tipAgo as w,
  shownDiff as x,
  dirLabel as y,
  splitGloss as z
};
