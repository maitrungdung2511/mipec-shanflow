import { x as trace, g as compilerRuntimeExports, r as reactExports, K as useFindTarget, u as ownKeyTip, L as ENTER, j as jsxRuntimeExports, E as ESC, M as focusFindField, l as isComposing, N as docZoom, O as copyText, F as FactDot, B as loadKeyboardLayout, C as ReactDOM, D as React } from "./index-DP_3JS2N.js";
import { z as useFileFind, A as listWidth, B as FILES_TREE, F as FilesRootLabel, e as FileTreeBrowser, C as setToolWidth, D as FilesPick, E as useReaderPrefs, G as renderedKind, H as useContentZoom, I as paneOwnsZoom, a as useImageZoom, J as useViewActions, K as FacesPair, V as ViewActionBar, M as MaximizeButton, L as BranchCompare, O as FileBody, P as inlineContent, Q as baseName, Z as ZoomBadge, R as ZoomPill, S as restoreToolWidths } from "./fileviewer-3jZN5RxJ.js";
import { D as DragEdge, f as formatBytes } from "./antigravity-C9L8UPkJ.js";
import { u as FileFindBar, C as CompareGlyph } from "./reader-CZPzdkGn.js";
import { u as useKeyRouter, v as viewerEscape, V as VIEWER_BINDINGS, a as runMenuCommands } from "./window-bindings-CKO-gEeO.js";
import { a as applyToolWindowSettings } from "./windowSettings-hWHBF-vR.js";
const log$1 = trace("fileviewer");
function FindBar(t0) {
  const $ = compilerRuntimeExports.c(39);
  const {
    onClose
  } = t0;
  const [query, setQuery] = reactExports.useState("");
  const [result, setResult] = reactExports.useState(null);
  const inputRef = reactExports.useRef(null);
  const loggedCount = reactExports.useRef("");
  let t1;
  let t2;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = () => {
      log$1("find-open", {
        native: true
      });
      inputRef.current?.focus();
      inputRef.current?.select();
      const off = window.api.onFindResult((r) => {
        const sig = `${r.matches}`;
        if (loggedCount.current !== sig) {
          loggedCount.current = sig;
          log$1("find-count", {
            total: r.matches
          });
        }
        setResult(r);
      });
      return () => {
        log$1("find-close");
        off();
        window.api.stopFindInPage();
      };
    };
    t2 = [];
    $[0] = t1;
    $[1] = t2;
  } else {
    t1 = $[0];
    t2 = $[1];
  }
  reactExports.useEffect(t1, t2);
  let t3;
  if ($[2] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = function search2(text) {
      setQuery(text);
      loggedCount.current = "";
      if (text) {
        window.api.findInPage(text, {
          findNext: false
        });
      } else {
        setResult(null);
        window.api.stopFindInPage();
      }
    };
    $[2] = t3;
  } else {
    t3 = $[2];
  }
  const search = t3;
  let t4;
  if ($[3] !== query) {
    t4 = function step2(forward) {
      if (query) {
        log$1("find-step", {
          forward
        });
        window.api.findInPage(query, {
          forward,
          findNext: true
        });
      }
    };
    $[3] = query;
    $[4] = t4;
  } else {
    t4 = $[4];
  }
  const step = t4;
  let t5;
  if ($[5] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t5 = () => focusFindField(inputRef.current);
    $[5] = t5;
  } else {
    t5 = $[5];
  }
  let t6;
  if ($[6] !== step) {
    t6 = {
      holds: _temp$2,
      isOpen: _temp2$2,
      open: t5,
      next: () => step(true),
      prev: () => step(false)
    };
    $[6] = step;
    $[7] = t6;
  } else {
    t6 = $[7];
  }
  useFindTarget(t6);
  let t7;
  if ($[8] !== onClose || $[9] !== step) {
    t7 = function onKey2(e) {
      if (e.defaultPrevented || isComposing(e)) {
        return;
      }
      if (e.key === "Enter") {
        e.preventDefault();
        step(!e.shiftKey);
      } else {
        if (e.key === "Escape") {
          e.preventDefault();
          onClose();
        }
      }
    };
    $[8] = onClose;
    $[9] = step;
    $[10] = t7;
  } else {
    t7 = $[10];
  }
  const onKey = t7;
  const count = query && result ? `${result.matches ? result.activeMatchOrdinal : 0}/${result.matches}` : "";
  let t8;
  if ($[11] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t8 = (e_0) => search(e_0.target.value);
    $[11] = t8;
  } else {
    t8 = $[11];
  }
  let t9;
  if ($[12] !== onKey || $[13] !== query) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsx("input", { ref: inputRef, className: "fv-find-input", type: "text", placeholder: "Tìm", "aria-label": "Tìm trong tệp", value: query, onChange: t8, onKeyDown: onKey });
    $[12] = onKey;
    $[13] = query;
    $[14] = t9;
  } else {
    t9 = $[14];
  }
  let t10;
  if ($[15] !== count) {
    t10 = count && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "fv-find-count", children: count });
    $[15] = count;
    $[16] = t10;
  } else {
    t10 = $[16];
  }
  let t11;
  if ($[17] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t11 = ownKeyTip({
      ...ENTER,
      shift: true
    });
    $[17] = t11;
  } else {
    t11 = $[17];
  }
  let t12;
  if ($[18] !== step) {
    t12 = () => step(false);
    $[18] = step;
    $[19] = t12;
  } else {
    t12 = $[19];
  }
  let t13;
  if ($[20] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { fill: "none", stroke: "currentColor", strokeWidth: "2.2", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m18 15-6-6-6 6" }) });
    $[20] = t13;
  } else {
    t13 = $[20];
  }
  let t14;
  if ($[21] !== t12) {
    t14 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "fv-find-btn", "aria-label": "Kết quả trước", "data-tip": "Trước", ...t11, onClick: t12, children: t13 });
    $[21] = t12;
    $[22] = t14;
  } else {
    t14 = $[22];
  }
  let t15;
  if ($[23] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t15 = ownKeyTip(ENTER);
    $[23] = t15;
  } else {
    t15 = $[23];
  }
  let t16;
  if ($[24] !== step) {
    t16 = () => step(true);
    $[24] = step;
    $[25] = t16;
  } else {
    t16 = $[25];
  }
  let t17;
  if ($[26] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t17 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { fill: "none", stroke: "currentColor", strokeWidth: "2.2", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m6 9 6 6 6-6" }) });
    $[26] = t17;
  } else {
    t17 = $[26];
  }
  let t18;
  if ($[27] !== t16) {
    t18 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "fv-find-btn", "aria-label": "Kết quả tiếp theo", "data-tip": "Tiếp theo", ...t15, onClick: t16, children: t17 });
    $[27] = t16;
    $[28] = t18;
  } else {
    t18 = $[28];
  }
  let t19;
  if ($[29] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t19 = ownKeyTip(ESC);
    $[29] = t19;
  } else {
    t19 = $[29];
  }
  let t20;
  if ($[30] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t20 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { fill: "none", stroke: "currentColor", strokeWidth: "2.2", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m6 6 12 12M18 6 6 18" }) });
    $[30] = t20;
  } else {
    t20 = $[30];
  }
  let t21;
  if ($[31] !== onClose) {
    t21 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "fv-find-btn", "aria-label": "Đóng tìm kiếm", "data-tip": "Đóng", ...t19, onClick: onClose, children: t20 });
    $[31] = onClose;
    $[32] = t21;
  } else {
    t21 = $[32];
  }
  let t22;
  if ($[33] !== t10 || $[34] !== t14 || $[35] !== t18 || $[36] !== t21 || $[37] !== t9) {
    t22 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fv-find-anchor no-drag", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fv-find", role: "search", children: [
      t9,
      t10,
      t14,
      t18,
      t21
    ] }) });
    $[33] = t10;
    $[34] = t14;
    $[35] = t18;
    $[36] = t21;
    $[37] = t9;
    $[38] = t22;
  } else {
    t22 = $[38];
  }
  return t22;
}
function _temp2$2() {
  return true;
}
function _temp$2() {
  return true;
}
function useViewerFind(t0, bodyRef) {
  const $ = compilerRuntimeExports.c(9);
  const {
    content,
    rk,
    raw,
    preview
  } = t0;
  const [pageOpen, setPageOpen] = reactExports.useState(false);
  const isCode = content?.kind === "text" && rk !== "markdown" && (rk == null || (rk === "html" ? !preview : raw));
  const find = useFileFind(isCode ? content.text : void 0, bodyRef);
  if (!isCode) {
    let t12;
    let t22;
    if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t12 = () => setPageOpen(true);
      t22 = () => setPageOpen(false);
      $[0] = t12;
      $[1] = t22;
    } else {
      t12 = $[0];
      t22 = $[1];
    }
    let t3;
    if ($[2] !== pageOpen) {
      t3 = {
        text: void 0,
        pageOpen,
        isOpen: pageOpen,
        open: t12,
        close: t22
      };
      $[2] = pageOpen;
      $[3] = t3;
    } else {
      t3 = $[3];
    }
    return t3;
  }
  let t1;
  if ($[4] !== find) {
    t1 = () => find.openWith(find.query);
    $[4] = find;
    $[5] = t1;
  } else {
    t1 = $[5];
  }
  let t2;
  if ($[6] !== find || $[7] !== t1) {
    t2 = {
      text: find,
      pageOpen: false,
      isOpen: find.open,
      open: t1,
      close: find.close
    };
    $[6] = find;
    $[7] = t1;
    $[8] = t2;
  } else {
    t2 = $[8];
  }
  return t2;
}
function ViewerFindBar(t0) {
  const $ = compilerRuntimeExports.c(9);
  const {
    find
  } = t0;
  if (find.pageOpen) {
    let t12;
    if ($[0] !== find.close) {
      t12 = /* @__PURE__ */ jsxRuntimeExports.jsx(FindBar, { onClose: find.close });
      $[0] = find.close;
      $[1] = t12;
    } else {
      t12 = $[1];
    }
    return t12;
  }
  const text = find.text;
  if (!text?.open) {
    return null;
  }
  let t1;
  if ($[2] !== text.close || $[3] !== text.count || $[4] !== text.next || $[5] !== text.prev || $[6] !== text.query || $[7] !== text.setQuery) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx(FileFindBar, { query: text.query, count: text.count, onQuery: text.setQuery, onNext: text.next, onPrev: text.prev, onClose: text.close });
    $[2] = text.close;
    $[3] = text.count;
    $[4] = text.next;
    $[5] = text.prev;
    $[6] = text.query;
    $[7] = text.setQuery;
    $[8] = t1;
  } else {
    t1 = $[8];
  }
  return t1;
}
const treeWidth = listWidth("files", FILES_TREE);
function WindowSplit(t0) {
  const $ = compilerRuntimeExports.c(20);
  const {
    project,
    maximized,
    openPath,
    onOpen,
    onCompare,
    onHistory,
    bar,
    children
  } = t0;
  const treeRef = reactExports.useRef(null);
  const root = project ? `${project.path}/` : "";
  let t1;
  if ($[0] !== maximized || $[1] !== onCompare || $[2] !== onHistory || $[3] !== onOpen || $[4] !== openPath || $[5] !== project || $[6] !== root) {
    t1 = project && !maximized && /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { ref: treeRef, className: "fv-tree-col", style: {
      width: treeWidth
    }, "aria-label": `Tệp — ${project.name}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fv-top fv-top-tree drag", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "fvr-title", children: "Tệp" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FilesRootLabel, { name: project.name, worktree: project.worktree })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fv-rail glx-tree", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileTreeBrowser, { root: project.path, selectedPath: openPath?.startsWith(root) ? openPath.slice(root.length) : void 0, onSelect: (rel) => onOpen(root + rel), onCompare: (rel_0, branch) => onCompare(root + rel_0, branch), onHistory: onHistory && ((rel_1, c) => onHistory(root + rel_1, c)) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(DragEdge, { side: "right", label: "Thay đổi kích thước cây thư mục", min: _temp$1, max: _temp2$1, width: () => treeRef.current.getBoundingClientRect().width / docZoom(), set: _temp3$1 })
    ] });
    $[0] = maximized;
    $[1] = onCompare;
    $[2] = onHistory;
    $[3] = onOpen;
    $[4] = openPath;
    $[5] = project;
    $[6] = root;
    $[7] = t1;
  } else {
    t1 = $[7];
  }
  let t2;
  if ($[8] !== bar) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fv-top fv-top-read drag", children: bar });
    $[8] = bar;
    $[9] = t2;
  } else {
    t2 = $[9];
  }
  let t3;
  if ($[10] !== openPath || $[11] !== project) {
    t3 = project && openPath == null && /* @__PURE__ */ jsxRuntimeExports.jsx(FilesPick, {});
    $[10] = openPath;
    $[11] = project;
    $[12] = t3;
  } else {
    t3 = $[12];
  }
  let t4;
  if ($[13] !== children || $[14] !== t2 || $[15] !== t3) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fv-col", children: [
      t2,
      children,
      t3
    ] });
    $[13] = children;
    $[14] = t2;
    $[15] = t3;
    $[16] = t4;
  } else {
    t4 = $[16];
  }
  let t5;
  if ($[17] !== t1 || $[18] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fv-split-row", children: [
      t1,
      t4
    ] });
    $[17] = t1;
    $[18] = t4;
    $[19] = t5;
  } else {
    t5 = $[19];
  }
  return t5;
}
function _temp3$1(px) {
  return setToolWidth("files", "list", px);
}
function _temp2$1() {
  return FILES_TREE.max;
}
function _temp$1() {
  return FILES_TREE.min;
}
const log = trace("fileviewer");
const compareId = (path, branch) => `${path}\0vs\0${branch}`;
function FileViewerApp() {
  const $ = compilerRuntimeExports.c(117);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = [];
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  const [tabs, setTabs] = reactExports.useState(t0);
  const [activeId, setActiveId] = reactExports.useState(null);
  const [project, setProject] = reactExports.useState(null);
  const [maximized, setMaximized] = reactExports.useState(false);
  const bodyRef = reactExports.useRef(null);
  const stripRef = reactExports.useRef(null);
  const active = tabs.find((t) => t.id === activeId) ?? null;
  const comparing = active?.compare != null;
  const prefs = useReaderPrefs();
  const content = comparing ? void 0 : active?.content;
  const rk = active ? renderedKind(content, active.path) : null;
  const isMd = rk === "markdown";
  const isHtml = rk === "html";
  const {
    zoom,
    reset: resetZoom,
    step: stepZoom,
    style: zoomStyle
  } = useContentZoom(bodyRef, void 0, !paneOwnsZoom(content, rk, active?.raw ?? false, active?.preview ?? false));
  const image = useImageZoom(bodyRef, activeId ?? "");
  const picture = content?.kind === "image";
  const t1 = !!active?.raw;
  const t2 = !!active?.preview;
  let t3;
  if ($[1] !== content || $[2] !== rk || $[3] !== t1 || $[4] !== t2) {
    t3 = {
      content,
      rk,
      raw: t1,
      preview: t2
    };
    $[1] = content;
    $[2] = rk;
    $[3] = t1;
    $[4] = t2;
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  const find = useViewerFind(t3, bodyRef);
  let t4;
  if ($[6] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t4 = async function openTab2(req) {
      const id = req.inline?.id ?? req.path;
      const seeded = req.inline ? inlineContent(req.path, req.inline) : void 0;
      log("open", {
        path: req.path,
        line: req.line,
        ...req.inline ? {
          inline: id
        } : {}
      });
      setTabs((prev) => prev.some((t_1) => t_1.id === id) ? prev.map((t_0) => t_0.id === id ? {
        ...t_0,
        line: req.line
      } : t_0) : [...prev, {
        id,
        path: req.path,
        line: req.line,
        raw: false,
        preview: false,
        inline: !!req.inline,
        content: seeded
      }]);
      setActiveId(id);
      if (req.inline) {
        return;
      }
      const content_0 = await window.api.readFile(req.path, req.line);
      if (content_0.kind === "missing") {
        log.error("load", {
          path: req.path,
          kind: content_0.kind
        });
      } else {
        log("load", {
          path: req.path,
          kind: content_0.kind,
          lang: content_0.lang
        });
      }
      setTabs((prev_0) => prev_0.map((t_2) => t_2.id === id ? {
        ...t_2,
        content: content_0,
        line: req.line
      } : t_2));
    };
    $[6] = t4;
  } else {
    t4 = $[6];
  }
  const openTab = t4;
  let t5;
  let t6;
  if ($[7] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t5 = () => {
      const off = window.api.onFileOpen((req_0) => {
        if (req_0.project) {
          setProject(req_0.project);
        }
        if (req_0.path) {
          openTab({
            ...req_0,
            path: req_0.path
          });
        }
      });
      window.api.fileViewerReady();
      return off;
    };
    t6 = [];
    $[7] = t5;
    $[8] = t6;
  } else {
    t5 = $[7];
    t6 = $[8];
  }
  reactExports.useEffect(t5, t6);
  let t7;
  if ($[9] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t7 = /* @__PURE__ */ new Set();
    $[9] = t7;
  } else {
    t7 = $[9];
  }
  const watched = reactExports.useRef(t7);
  let t8;
  let t9;
  if ($[10] !== tabs) {
    t8 = () => {
      reconcileWatchers(new Set(tabs.filter(_temp).map(_temp2)), watched.current, (p) => void window.api.watchViewerFile(p).catch(() => {
        watched.current.delete(p);
      }), (p_0) => void window.api.unwatchViewerFile(p_0).catch(() => {
        watched.current.add(p_0);
      }));
    };
    t9 = [tabs];
    $[10] = tabs;
    $[11] = t8;
    $[12] = t9;
  } else {
    t8 = $[11];
    t9 = $[12];
  }
  reactExports.useEffect(t8, t9);
  let t10;
  let t11;
  if ($[13] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t10 = () => window.api.onFileChanged(async (t122) => {
      const {
        path
      } = t122;
      if (!watched.current.has(path)) {
        return;
      }
      const content_1 = await window.api.readFile(path);
      log("live-refresh", {
        path,
        kind: content_1.kind
      });
      setTabs((prev_1) => prev_1.map((t_5) => t_5.path === path && !t_5.inline ? {
        ...t_5,
        content: content_1
      } : t_5));
    });
    t11 = [];
    $[13] = t10;
    $[14] = t11;
  } else {
    t10 = $[13];
    t11 = $[14];
  }
  reactExports.useEffect(t10, t11);
  let t12;
  if ($[15] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t12 = () => {
      const strip = stripRef.current;
      const reveal = () => {
        const tab = strip.querySelector(".fv-tab.active");
        if (!tab) {
          return;
        }
        if (tab.offsetLeft < strip.scrollLeft) {
          strip.scrollLeft = tab.offsetLeft;
        } else {
          if (tab.offsetLeft + tab.offsetWidth > strip.scrollLeft + strip.clientWidth) {
            strip.scrollLeft = tab.offsetLeft + tab.offsetWidth - strip.clientWidth;
          }
        }
      };
      reveal();
      const ro = new ResizeObserver(reveal);
      ro.observe(strip);
      return () => ro.disconnect();
    };
    $[15] = t12;
  } else {
    t12 = $[15];
  }
  let t13;
  if ($[16] !== activeId || $[17] !== tabs.length) {
    t13 = [activeId, tabs.length];
    $[16] = activeId;
    $[17] = tabs.length;
    $[18] = t13;
  } else {
    t13 = $[18];
  }
  reactExports.useEffect(t12, t13);
  let t14;
  if ($[19] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t14 = function openCompare2(path_0, branch) {
      const id_0 = compareId(path_0, branch);
      log("compare", {
        path: path_0
      });
      setTabs((prev_2) => {
        if (prev_2.some((t_6) => t_6.id === id_0)) {
          return prev_2;
        }
        const tab_0 = {
          id: id_0,
          path: path_0,
          raw: false,
          preview: false,
          compare: branch
        };
        const own = prev_2.findIndex((t_7) => t_7.path === path_0 && !t_7.compare);
        return own < 0 ? [...prev_2, tab_0] : [...prev_2.slice(0, own + 1), tab_0, ...prev_2.slice(own + 1)];
      });
      setActiveId(id_0);
    };
    $[19] = t14;
  } else {
    t14 = $[19];
  }
  const openCompare = t14;
  let t15;
  if ($[20] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t15 = function selectTab2(id_1) {
      setActiveId(id_1);
    };
    $[20] = t15;
  } else {
    t15 = $[20];
  }
  const selectTab = t15;
  let t16;
  if ($[21] !== activeId || $[22] !== project || $[23] !== tabs) {
    t16 = function closeTab2(id_2) {
      const idx = tabs.findIndex((t_8) => t_8.id === id_2);
      const next = tabs.filter((t_9) => t_9.id !== id_2);
      if (next.length === 0 && (!project || tabs.length === 0)) {
        window.close();
        return;
      }
      setTabs(next);
      if (id_2 === activeId) {
        setActiveId(next[Math.min(idx, next.length - 1)]?.id ?? null);
      }
    };
    $[21] = activeId;
    $[22] = project;
    $[23] = tabs;
    $[24] = t16;
  } else {
    t16 = $[24];
  }
  const closeTab = t16;
  const t17 = find.isOpen;
  let t18;
  if ($[25] !== tabs) {
    t18 = tabs.map(_temp3);
    $[25] = tabs;
    $[26] = t18;
  } else {
    t18 = $[26];
  }
  const t19 = picture ? image.toFit : resetZoom;
  const t20 = picture ? image.step : stepZoom;
  let t21;
  if ($[27] !== activeId || $[28] !== closeTab) {
    t21 = () => closeTab(activeId);
    $[27] = activeId;
    $[28] = closeTab;
    $[29] = t21;
  } else {
    t21 = $[29];
  }
  let t22;
  if ($[30] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t22 = () => setMaximized(false);
    $[30] = t22;
  } else {
    t22 = $[30];
  }
  let t23;
  if ($[31] !== activeId || $[32] !== find.close || $[33] !== find.isOpen || $[34] !== find.open || $[35] !== maximized || $[36] !== t18 || $[37] !== t19 || $[38] !== t20 || $[39] !== t21) {
    t23 = {
      findOpen: t17,
      tabIds: t18,
      activeTab: activeId,
      selectTab,
      openFind: find.open,
      closeFind: find.close,
      resetZoom: t19,
      stepZoom: t20,
      closeTab: t21,
      maximized,
      restore: t22
    };
    $[31] = activeId;
    $[32] = find.close;
    $[33] = find.isOpen;
    $[34] = find.open;
    $[35] = maximized;
    $[36] = t18;
    $[37] = t19;
    $[38] = t20;
    $[39] = t21;
    $[40] = t23;
  } else {
    t23 = $[40];
  }
  useKeyRouter(VIEWER_BINDINGS, t23, viewerEscape);
  let t24;
  if ($[41] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t24 = function setRaw2(id_3, raw) {
      log("view-mode", {
        path: id_3,
        mode: raw ? "raw" : "rendered"
      });
      setTabs((prev_3) => prev_3.map((t_11) => t_11.id === id_3 ? {
        ...t_11,
        raw
      } : t_11));
    };
    $[41] = t24;
  } else {
    t24 = $[41];
  }
  const setRaw = t24;
  let t25;
  if ($[42] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t25 = function setPreview2(id_4, preview) {
      log("view-mode", {
        path: id_4,
        mode: preview ? "html-preview" : "html-code"
      });
      setTabs((prev_4) => prev_4.map((t_12) => t_12.id === id_4 ? {
        ...t_12,
        preview
      } : t_12));
    };
    $[42] = t25;
  } else {
    t25 = $[42];
  }
  const setPreview = t25;
  let t26;
  if ($[43] !== content?.text) {
    t26 = () => content?.text || "";
    $[43] = content?.text;
    $[44] = t26;
  } else {
    t26 = $[44];
  }
  let t27;
  if ($[45] !== active) {
    t27 = () => active?.line != null ? `${active.path}:${active.line}` : active?.path ?? "";
    $[45] = active;
    $[46] = t27;
  } else {
    t27 = $[46];
  }
  let t28;
  if ($[47] !== t26 || $[48] !== t27) {
    t28 = {
      surface: "fileviewer",
      selectionRoot: bodyRef,
      base: t26,
      envelope: t27
    };
    $[47] = t26;
    $[48] = t27;
    $[49] = t28;
  } else {
    t28 = $[49];
  }
  const va = useViewActions(t28);
  const t29 = isMd && "is-md";
  const t30 = isHtml && "is-html";
  let t31;
  if ($[50] !== t29 || $[51] !== t30) {
    t31 = ["fv-window", t29, t30].filter(Boolean);
    $[50] = t29;
    $[51] = t30;
    $[52] = t31;
  } else {
    t31 = $[52];
  }
  const t32 = t31.join(" ");
  const t33 = active?.path ?? null;
  let t34;
  if ($[53] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t34 = (path_1) => void openTab({
      path: path_1
    });
    $[53] = t34;
  } else {
    t34 = $[53];
  }
  let t35;
  if ($[54] !== activeId || $[55] !== closeTab || $[56] !== tabs) {
    let t362;
    if ($[58] !== activeId || $[59] !== closeTab) {
      t362 = (t_13) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: t_13.id === activeId ? "fv-tab active no-drag" : "fv-tab no-drag", role: "tab", "aria-selected": t_13.id === activeId, "data-tip": t_13.compare != null ? `${t_13.path} so với ${t_13.compare}` : t_13.path, onClick: () => selectTab(t_13.id), children: [
        t_13.compare != null ? /* @__PURE__ */ jsxRuntimeExports.jsx(CompareGlyph, { className: "ficon" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(TabIcon, { kind: t_13.content?.kind }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "fv-tabname", children: baseName(t_13.path) }),
        t_13.compare != null && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "fv-tab-vs", children: [
          "vs ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: t_13.compare })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "fv-tab-x", role: "button", "aria-label": "Đóng tab", "data-tip": "Đóng tab", onClick: (e) => {
          e.stopPropagation();
          closeTab(t_13.id);
        }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { fill: "none", stroke: "currentColor", strokeWidth: "2.2", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m6 6 12 12M18 6 6 18" }) }) })
      ] }, t_13.id);
      $[58] = activeId;
      $[59] = closeTab;
      $[60] = t362;
    } else {
      t362 = $[60];
    }
    t35 = tabs.map(t362);
    $[54] = activeId;
    $[55] = closeTab;
    $[56] = tabs;
    $[57] = t35;
  } else {
    t35 = $[57];
  }
  let t36;
  if ($[61] !== t35) {
    t36 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: stripRef, className: "fv-tabstrip", role: "tablist", "aria-label": "Các tệp đang mở", children: t35 });
    $[61] = t35;
    $[62] = t36;
  } else {
    t36 = $[62];
  }
  let t37;
  if ($[63] !== active || $[64] !== comparing || $[65] !== content?.kind || $[66] !== isHtml || $[67] !== maximized || $[68] !== project || $[69] !== rk || $[70] !== va) {
    t37 = active && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fv-acts no-drag", children: [
      rk && /* @__PURE__ */ jsxRuntimeExports.jsx(FacesPair, { rule: false, rendered: isHtml ? active.preview : !active.raw, onShow: (r) => isHtml ? setPreview(active.id, r) : setRaw(active.id, !r) }),
      content?.kind === "text" && /* @__PURE__ */ jsxRuntimeExports.jsx(ViewActionBar, { va, verbs: [{
        verb: "copy",
        title: "Sao chép",
        run: copyText
      }], srcTitle: "Bao gồm mã nguồn", iconOnly: true }),
      project && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        !comparing && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "qv-rule", "aria-hidden": "true" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(MaximizeButton, { maximized, onToggle: () => setMaximized(_temp5) })
      ] })
    ] });
    $[63] = active;
    $[64] = comparing;
    $[65] = content?.kind;
    $[66] = isHtml;
    $[67] = maximized;
    $[68] = project;
    $[69] = rk;
    $[70] = va;
    $[71] = t37;
  } else {
    t37 = $[71];
  }
  let t38;
  if ($[72] !== t36 || $[73] !== t37) {
    t38 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t36,
      t37
    ] });
    $[72] = t36;
    $[73] = t37;
    $[74] = t38;
  } else {
    t38 = $[74];
  }
  let t39;
  if ($[75] !== active || $[76] !== prefs) {
    t39 = active?.compare != null && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fv-bodywrap fv-cmp", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BranchCompare, { path: active.path, branch: active.compare, stamp: active.content, prefs, onOpenAt: (line) => void openTab({
      path: active.path,
      line
    }) }) });
    $[75] = active;
    $[76] = prefs;
    $[77] = t39;
  } else {
    t39 = $[77];
  }
  let t40;
  if ($[78] !== find) {
    t40 = /* @__PURE__ */ jsxRuntimeExports.jsx(ViewerFindBar, { find });
    $[78] = find;
    $[79] = t40;
  } else {
    t40 = $[79];
  }
  let t41;
  if ($[80] !== active || $[81] !== comparing || $[82] !== find.text || $[83] !== image || $[84] !== zoom || $[85] !== zoomStyle) {
    t41 = active && !comparing && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fv-zoom", style: zoomStyle, children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileBody, { content: active.content, path: active.path, raw: active.raw, preview: active.preview, scrollRef: bodyRef, find: find.text, canWebview: true, noVirtual: zoom !== 1, image, imageTools: true }) });
    $[80] = active;
    $[81] = comparing;
    $[82] = find.text;
    $[83] = image;
    $[84] = zoom;
    $[85] = zoomStyle;
    $[86] = t41;
  } else {
    t41 = $[86];
  }
  let t42;
  if ($[87] !== t40 || $[88] !== t41) {
    t42 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fv-body", ref: bodyRef, children: [
      t40,
      t41
    ] });
    $[87] = t40;
    $[88] = t41;
    $[89] = t42;
  } else {
    t42 = $[89];
  }
  let t43;
  if ($[90] !== active || $[91] !== resetZoom || $[92] !== zoom) {
    t43 = active && /* @__PURE__ */ jsxRuntimeExports.jsx(ZoomBadge, { zoom, onReset: resetZoom });
    $[90] = active;
    $[91] = resetZoom;
    $[92] = zoom;
    $[93] = t43;
  } else {
    t43 = $[93];
  }
  let t44;
  if ($[94] !== image || $[95] !== picture) {
    t44 = picture && /* @__PURE__ */ jsxRuntimeExports.jsx(ZoomPill, { zoom: image });
    $[94] = image;
    $[95] = picture;
    $[96] = t44;
  } else {
    t44 = $[96];
  }
  let t45;
  if ($[97] !== comparing || $[98] !== t42 || $[99] !== t43 || $[100] !== t44) {
    t45 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fv-bodywrap", hidden: comparing, children: [
      t42,
      t43,
      t44
    ] });
    $[97] = comparing;
    $[98] = t42;
    $[99] = t43;
    $[100] = t44;
    $[101] = t45;
  } else {
    t45 = $[101];
  }
  let t46;
  if ($[102] !== active || $[103] !== comparing || $[104] !== content) {
    t46 = active && !comparing && content && /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBar, { tab: active, content });
    $[102] = active;
    $[103] = comparing;
    $[104] = content;
    $[105] = t46;
  } else {
    t46 = $[105];
  }
  let t47;
  if ($[106] !== maximized || $[107] !== project || $[108] !== t33 || $[109] !== t38 || $[110] !== t39 || $[111] !== t45 || $[112] !== t46) {
    t47 = /* @__PURE__ */ jsxRuntimeExports.jsxs(WindowSplit, { project, maximized, openPath: t33, onOpen: t34, onCompare: openCompare, onHistory: _temp4, bar: t38, children: [
      t39,
      t45,
      t46
    ] });
    $[106] = maximized;
    $[107] = project;
    $[108] = t33;
    $[109] = t38;
    $[110] = t39;
    $[111] = t45;
    $[112] = t46;
    $[113] = t47;
  } else {
    t47 = $[113];
  }
  let t48;
  if ($[114] !== t32 || $[115] !== t47) {
    t48 = /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: t32, role: "dialog", "aria-label": "Trình xem tệp", children: t47 });
    $[114] = t32;
    $[115] = t47;
    $[116] = t48;
  } else {
    t48 = $[116];
  }
  return t48;
}
function _temp5(m) {
  return !m;
}
function _temp4(path_2, commit) {
  return void window.api.toMainWindow({
    kind: "file-commit",
    path: path_2,
    commit
  });
}
function _temp3(t_10) {
  return t_10.id;
}
function _temp2(t_4) {
  return t_4.path;
}
function _temp(t_3) {
  return !t_3.inline;
}
function StatusBar(t0) {
  const $ = compilerRuntimeExports.c(20);
  const {
    tab,
    content
  } = t0;
  const isText = content.kind === "text";
  if (isText && tab.line == null && !content.truncated) {
    return null;
  }
  let t1;
  if ($[0] !== isText || $[1] !== tab) {
    t1 = isText && tab.line != null && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "pos", children: [
      "Dòng ",
      tab.line
    ] });
    $[0] = isText;
    $[1] = tab;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  let t2;
  if ($[3] !== content.kind || $[4] !== content.size) {
    t2 = content.kind === "image" && content.size != null && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
      "Hình ảnh",
      /* @__PURE__ */ jsxRuntimeExports.jsx(FactDot, {}),
      formatBytes(content.size)
    ] });
    $[3] = content.kind;
    $[4] = content.size;
    $[5] = t2;
  } else {
    t2 = $[5];
  }
  let t3;
  if ($[6] !== content.kind || $[7] !== content.size) {
    t3 = content.kind === "binary" && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
      "Nhị phân",
      content.size != null && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(FactDot, {}),
        formatBytes(content.size)
      ] })
    ] });
    $[6] = content.kind;
    $[7] = content.size;
    $[8] = t3;
  } else {
    t3 = $[8];
  }
  let t4;
  if ($[9] !== content.kind) {
    t4 = content.kind === "missing" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Không tìm thấy tệp" });
    $[9] = content.kind;
    $[10] = t4;
  } else {
    t4 = $[10];
  }
  let t5;
  if ($[11] !== content.truncated || $[12] !== isText) {
    t5 = isText && content.truncated && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "truncated" });
    $[11] = content.truncated;
    $[12] = isText;
    $[13] = t5;
  } else {
    t5 = $[13];
  }
  let t6;
  if ($[14] !== t1 || $[15] !== t2 || $[16] !== t3 || $[17] !== t4 || $[18] !== t5) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fv-status", children: [
      t1,
      t2,
      t3,
      t4,
      t5
    ] });
    $[14] = t1;
    $[15] = t2;
    $[16] = t3;
    $[17] = t4;
    $[18] = t5;
    $[19] = t6;
  } else {
    t6 = $[19];
  }
  return t6;
}
function reconcileWatchers(open, watched, watch, unwatch) {
  for (const p of open) {
    if (!watched.has(p)) {
      watched.add(p);
      watch(p);
    }
  }
  for (const p of [...watched]) {
    if (!open.has(p)) {
      watched.delete(p);
      unwatch(p);
    }
  }
}
function TabIcon(t0) {
  const $ = compilerRuntimeExports.c(2);
  const {
    kind
  } = t0;
  if (kind === "image" || kind === "binary") {
    let t12;
    if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t12 = /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { className: "ficon", fill: "none", stroke: "currentColor", strokeWidth: "1.8", viewBox: "0 0 24 24", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "3", y: "3", width: "18", height: "18", rx: "2" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "9", cy: "9", r: "2" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m21 15-3.6-3.6a2 2 0 0 0-2.8 0L6 20" })
      ] });
      $[0] = t12;
    } else {
      t12 = $[0];
    }
    return t12;
  }
  let t1;
  if ($[1] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { className: "ficon", fill: "none", stroke: "currentColor", strokeWidth: "1.8", viewBox: "0 0 24 24", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M14 2v6h6" })
    ] });
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  return t1;
}
void applyToolWindowSettings();
restoreToolWidths();
trace("app")("boot", {
  window: "fileviewer"
});
loadKeyboardLayout();
runMenuCommands();
document.documentElement.dataset.platform = window.api.platform;
ReactDOM.createRoot(document.getElementById("root")).render(/* @__PURE__ */ jsxRuntimeExports.jsx(React.StrictMode, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileViewerApp, {}) }));
