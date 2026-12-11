import { g as compilerRuntimeExports, j as jsxRuntimeExports, r as reactExports, u as ownKeyTip, E as ESC, v as FileTypeIcon } from "./index-DP_3JS2N.js";
import { a as useImageZoom, u as useStore, F as FilesRootLabel, b as filesRoot, d as filesWorktree, e as FileTreeBrowser, g as useGitFiles } from "./fileviewer-3jZN5RxJ.js";
import { P as PlacementSwitcher, u as useShallow } from "./newPage-BQLfLZgv.js";
import { b as useFileReader, B as Breadcrumb, R as ReaderFaces, c as ReaderBody } from "./index-CcsHZGWf.js";
import { g as gitMarkOf, a as gitPathTip, b as gitClass, G as GitWord } from "./reader-CZPzdkGn.js";
import "./antigravity-C9L8UPkJ.js";
import "./useConfirmKeys-BulFZVo3.js";
import "./ReviewBody-Bb2ORnv6.js";
function FilesReader(t0) {
  const $ = compilerRuntimeExports.c(34);
  const {
    path,
    onOpenWindow,
    mode,
    onMode,
    onBack,
    onMinimize
  } = t0;
  const reader = useFileReader(path);
  const image = useImageZoom(reader.bodyRef, path);
  const t1 = mode === "dock" ? "glance-reader docked" : "glance-reader";
  let t2;
  let t3;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M9.5 4 5.5 8l4 4" }) });
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bk-word", children: "Tệp" });
    $[0] = t2;
    $[1] = t3;
  } else {
    t2 = $[0];
    t3 = $[1];
  }
  let t4;
  if ($[2] !== onBack) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "fv-back", onClick: onBack, "data-tip": "Quay lại", children: [
      t2,
      t3
    ] });
    $[2] = onBack;
    $[3] = t4;
  } else {
    t4 = $[3];
  }
  let t5;
  if ($[4] !== path) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx(Breadcrumb, { path });
    $[4] = path;
    $[5] = t5;
  } else {
    t5 = $[5];
  }
  let t6;
  if ($[6] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "spacer" });
    $[6] = t6;
  } else {
    t6 = $[6];
  }
  const t7 = mode !== "dock";
  let t8;
  if ($[7] !== reader || $[8] !== t7) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx(ReaderFaces, { reader, rule: t7 });
    $[7] = reader;
    $[8] = t7;
    $[9] = t8;
  } else {
    t8 = $[9];
  }
  let t9;
  if ($[10] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t9 = ["popover", "float", "dock", "full", "window"];
    $[10] = t9;
  } else {
    t9 = $[10];
  }
  let t10;
  if ($[11] !== onMode || $[12] !== onOpenWindow) {
    t10 = (m) => m === "window" ? onOpenWindow() : onMode(m);
    $[11] = onMode;
    $[12] = onOpenWindow;
    $[13] = t10;
  } else {
    t10 = $[13];
  }
  let t11;
  if ($[14] !== mode || $[15] !== t10) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsx(PlacementSwitcher, { placement: mode, allowedModes: t9, onPlacement: t10 });
    $[14] = mode;
    $[15] = t10;
    $[16] = t11;
  } else {
    t11 = $[16];
  }
  let t12;
  if ($[17] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M4 8h8" }) });
    $[17] = t12;
  } else {
    t12 = $[17];
  }
  let t13;
  if ($[18] !== onMinimize) {
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "fv-min", onClick: onMinimize, "data-tip": "Thu gọn", "aria-label": "Thu gọn", children: t12 });
    $[18] = onMinimize;
    $[19] = t13;
  } else {
    t13 = $[19];
  }
  let t14;
  if ($[20] !== t11 || $[21] !== t13 || $[22] !== t4 || $[23] !== t5 || $[24] !== t8) {
    t14 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "vtool", children: [
      t4,
      t5,
      t6,
      t8,
      t11,
      t13
    ] });
    $[20] = t11;
    $[21] = t13;
    $[22] = t4;
    $[23] = t5;
    $[24] = t8;
    $[25] = t14;
  } else {
    t14 = $[25];
  }
  let t15;
  if ($[26] !== image || $[27] !== onOpenWindow || $[28] !== reader) {
    t15 = /* @__PURE__ */ jsxRuntimeExports.jsx(ReaderBody, { reader, image, imageTools: true, onOpenWindow });
    $[26] = image;
    $[27] = onOpenWindow;
    $[28] = reader;
    $[29] = t15;
  } else {
    t15 = $[29];
  }
  let t16;
  if ($[30] !== t1 || $[31] !== t14 || $[32] !== t15) {
    t16 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t1, children: [
      t14,
      t15
    ] });
    $[30] = t1;
    $[31] = t14;
    $[32] = t15;
    $[33] = t16;
  } else {
    t16 = $[33];
  }
  return t16;
}
const isTextTurn = (it) => (it.role === "user" || it.role === "assistant") && it.text.trim().length > 0;
function FvThread(t0) {
  const $ = compilerRuntimeExports.c(2);
  const {
    sessionId
  } = t0;
  const items = useStore((s) => s.threads[sessionId]) ?? [];
  const turns = items.filter(isTextTurn).slice(-14);
  const t1 = "fv-thread";
  const t2 = "true";
  const t3 = "fvt-scroll";
  const t4 = "fvt-inner";
  const t5 = turns.map(_temp$1);
  let t6;
  if ($[0] !== t5) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: t1, "aria-hidden": t2, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: t3, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: t4, children: t5 }) }) });
    $[0] = t5;
    $[1] = t6;
  } else {
    t6 = $[1];
  }
  return t6;
}
function _temp$1(it) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `fvt-turn ${it.role === "user" ? "fvt-user" : "fvt-asst"}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fvt-role", children: it.role === "user" ? "Bạn" : "Mipec ShanFlow" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fvt-bubble", children: it.text })
  ] }, it.id);
}
function resolveAbs(projectPath, rel) {
  return rel.startsWith("/") ? rel : `${projectPath}/${rel}`;
}
function FilesView() {
  const $ = compilerRuntimeExports.c(69);
  const relPath = useStore(_temp);
  const project = useStore(_temp2);
  const root = useStore(_temp3);
  const worktree = useStore(useShallow(_temp4));
  const selectFilesPath = useStore(_temp5);
  const activeId = useStore(_temp6);
  const closeFiles = useStore(_temp7);
  const [mode, setMode] = reactExports.useState("full");
  const [dockFiles, setDockFiles] = reactExports.useState(false);
  const [minimized, setMinimized] = reactExports.useState(false);
  const minPrev = reactExports.useRef("popover");
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = () => {
      setDockFiles(false);
      setMinimized(false);
    };
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  let t1;
  if ($[1] !== relPath) {
    t1 = [relPath];
    $[1] = relPath;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  reactExports.useEffect(t0, t1);
  const hasFile = !!relPath;
  const hasSession = !!activeId;
  let t2;
  if ($[3] !== relPath || $[4] !== root) {
    t2 = relPath && root ? resolveAbs(root, relPath) : void 0;
    $[3] = relPath;
    $[4] = root;
    $[5] = t2;
  } else {
    t2 = $[5];
  }
  const absPath = t2;
  let t3;
  if ($[6] !== relPath) {
    t3 = relPath?.split("/").pop() ?? "";
    $[6] = relPath;
    $[7] = t3;
  } else {
    t3 = $[7];
  }
  const fileName = t3;
  let t4;
  if ($[8] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t4 = (m) => {
      setMode(m);
      setDockFiles(false);
      setMinimized(false);
    };
    $[8] = t4;
  } else {
    t4 = $[8];
  }
  const changeMode = t4;
  let t5;
  if ($[9] !== mode) {
    t5 = () => {
      if (mode !== "full") {
        minPrev.current = mode;
      }
      setMode("full");
      setDockFiles(false);
      setMinimized(true);
    };
    $[9] = mode;
    $[10] = t5;
  } else {
    t5 = $[10];
  }
  const minimize = t5;
  let t6;
  if ($[11] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t6 = () => {
      setMode(minPrev.current);
      setMinimized(false);
    };
    $[11] = t6;
  } else {
    t6 = $[11];
  }
  const restore = t6;
  let t7;
  let t8;
  if ($[12] !== closeFiles || $[13] !== hasFile || $[14] !== hasSession || $[15] !== mode) {
    t7 = () => {
      const onKey = (e) => {
        if (e.key !== "Escape") {
          return;
        }
        const s_6 = useStore.getState();
        if (s_6.settingsOpen || s_6.commandPalette || s_6.magnify || s_6.glance) {
          return;
        }
        if (hasFile && (mode === "popover" || mode === "float")) {
          changeMode("full");
          return;
        }
        if (hasSession) {
          closeFiles();
        }
      };
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    };
    t8 = [hasFile, mode, hasSession, closeFiles];
    $[12] = closeFiles;
    $[13] = hasFile;
    $[14] = hasSession;
    $[15] = mode;
    $[16] = t7;
    $[17] = t8;
  } else {
    t7 = $[16];
    t8 = $[17];
  }
  reactExports.useEffect(t7, t8);
  let t9;
  if ($[18] !== hasFile || $[19] !== mode) {
    t9 = (e_0) => {
      if (hasFile && (mode === "popover" || mode === "float") && !e_0.target.closest(".fv-main")) {
        changeMode("full");
      }
    };
    $[18] = hasFile;
    $[19] = mode;
    $[20] = t9;
  } else {
    t9 = $[20];
  }
  const onScrimClick = t9;
  const effectiveMode = hasFile ? mode : "full";
  const t10 = `mode-${effectiveMode}`;
  let cls;
  if ($[21] !== dockFiles || $[22] !== hasFile || $[23] !== hasSession || $[24] !== minimized || $[25] !== t10) {
    cls = ["fv", t10];
    if (!hasFile) {
      cls.push("no-file");
    }
    if (!hasSession) {
      cls.push("no-session");
    }
    if (hasFile && dockFiles) {
      cls.push("dock-files");
    }
    if (hasFile && minimized) {
      cls.push("has-min");
    }
    $[21] = dockFiles;
    $[22] = hasFile;
    $[23] = hasSession;
    $[24] = minimized;
    $[25] = t10;
    $[26] = cls;
  } else {
    cls = $[26];
  }
  const t11 = cls.join(" ");
  let t12;
  if ($[27] !== closeFiles || $[28] !== hasSession) {
    t12 = hasSession && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "fv-session-bar", "data-tip": "Quay lại phiên", ...ownKeyTip(ESC), "aria-label": "Quay lại phiên làm việc", onClick: closeFiles, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "chev", viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M10 3.5 5.5 8 10 12.5" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "lbl", children: "Phiên" })
    ] });
    $[27] = closeFiles;
    $[28] = hasSession;
    $[29] = t12;
  } else {
    t12 = $[29];
  }
  let t13;
  if ($[30] !== activeId || $[31] !== hasSession) {
    t13 = hasSession && /* @__PURE__ */ jsxRuntimeExports.jsx(FvThread, { sessionId: activeId });
    $[30] = activeId;
    $[31] = hasSession;
    $[32] = t13;
  } else {
    t13 = $[32];
  }
  let t14;
  if ($[33] !== absPath || $[34] !== minimize || $[35] !== mode || $[36] !== project || $[37] !== root) {
    t14 = absPath && /* @__PURE__ */ jsxRuntimeExports.jsx(FilesReader, { path: absPath, mode, onMode: changeMode, onBack: () => setDockFiles(true), onMinimize: minimize, onOpenWindow: () => void window.api.openFileViewer({
      path: absPath,
      ...project && root && {
        project: {
          id: project.id,
          name: project.name,
          path: root
        }
      }
    }) }, absPath);
    $[33] = absPath;
    $[34] = minimize;
    $[35] = mode;
    $[36] = project;
    $[37] = root;
    $[38] = t14;
  } else {
    t14 = $[38];
  }
  let t15;
  if ($[39] !== t14) {
    t15 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fv-main", children: t14 });
    $[39] = t14;
    $[40] = t15;
  } else {
    t15 = $[40];
  }
  let t16;
  if ($[41] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t16 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fv-pick", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: "1.3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M4 2h5l3 3v9H4z", strokeLinejoin: "round" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M9 2v3h3" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rp-t", children: "Chọn một tệp để xem" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rp-s", children: "Chọn từ cây thư mục — nội dung sẽ mở tại đây." })
    ] }) });
    $[41] = t16;
  } else {
    t16 = $[41];
  }
  const t17 = `Tệp — ${project?.name ?? "project"}`;
  let t18;
  if ($[42] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t18 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "fvr-title", children: "Tệp" });
    $[42] = t18;
  } else {
    t18 = $[42];
  }
  let t19;
  if ($[43] !== project || $[44] !== worktree) {
    t19 = project && /* @__PURE__ */ jsxRuntimeExports.jsx(FilesRootLabel, { name: project.name, worktree });
    $[43] = project;
    $[44] = worktree;
    $[45] = t19;
  } else {
    t19 = $[45];
  }
  let t20;
  if ($[46] !== t19) {
    t20 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fvr-head", children: [
      t18,
      t19
    ] });
    $[46] = t19;
    $[47] = t20;
  } else {
    t20 = $[47];
  }
  const t21 = relPath ?? void 0;
  let t22;
  if ($[48] !== root || $[49] !== selectFilesPath || $[50] !== t21) {
    t22 = /* @__PURE__ */ jsxRuntimeExports.jsx(FileTreeBrowser, { root, selectedPath: t21, onSelect: selectFilesPath });
    $[48] = root;
    $[49] = selectFilesPath;
    $[50] = t21;
    $[51] = t22;
  } else {
    t22 = $[51];
  }
  let t23;
  if ($[52] !== t17 || $[53] !== t20 || $[54] !== t22) {
    t23 = /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "fv-rail", "aria-label": t17, children: [
      t20,
      t22
    ] });
    $[52] = t17;
    $[53] = t20;
    $[54] = t22;
    $[55] = t23;
  } else {
    t23 = $[55];
  }
  let t24;
  if ($[56] !== t13 || $[57] !== t15 || $[58] !== t23) {
    t24 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fv-split", children: [
      t13,
      t15,
      t16,
      t23
    ] });
    $[56] = t13;
    $[57] = t15;
    $[58] = t23;
    $[59] = t24;
  } else {
    t24 = $[59];
  }
  let t25;
  if ($[60] !== absPath || $[61] !== fileName) {
    t25 = /* @__PURE__ */ jsxRuntimeExports.jsx(MinPill, { name: fileName, absPath, onRestore: restore });
    $[60] = absPath;
    $[61] = fileName;
    $[62] = t25;
  } else {
    t25 = $[62];
  }
  let t26;
  if ($[63] !== onScrimClick || $[64] !== t11 || $[65] !== t12 || $[66] !== t24 || $[67] !== t25) {
    t26 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t11, onClick: onScrimClick, children: [
      t12,
      t24,
      t25
    ] });
    $[63] = onScrimClick;
    $[64] = t11;
    $[65] = t12;
    $[66] = t24;
    $[67] = t25;
    $[68] = t26;
  } else {
    t26 = $[68];
  }
  return t26;
}
function _temp7(s_5) {
  return s_5.closeFiles;
}
function _temp6(s_4) {
  return s_4.activeId;
}
function _temp5(s_3) {
  return s_3.selectFilesPath;
}
function _temp4(s_2) {
  return filesWorktree(s_2, s_2.filesProjectId);
}
function _temp3(s_1) {
  return filesRoot(s_1, s_1.filesProjectId);
}
function _temp2(s_0) {
  return s_0.projects.find((p) => p.id === s_0.filesProjectId);
}
function _temp(s) {
  return s.filesPath;
}
function MinPill(t0) {
  const $ = compilerRuntimeExports.c(13);
  const {
    name,
    absPath,
    onRestore
  } = t0;
  const mark = gitMarkOf(useGitFiles()(absPath));
  const t1 = "fv-min-pill";
  const t2 = gitPathTip("Khôi phục", mark);
  let t3;
  if ($[0] !== name) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx(FileTypeIcon, { name });
    $[0] = name;
    $[1] = t3;
  } else {
    t3 = $[1];
  }
  const t4 = mark ? `fn ${gitClass(mark)}` : "fn";
  let t5;
  if ($[2] !== name || $[3] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: t4, children: name });
    $[2] = name;
    $[3] = t4;
    $[4] = t5;
  } else {
    t5 = $[4];
  }
  let t6;
  if ($[5] !== mark) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx(GitWord, { mark });
    $[5] = mark;
    $[6] = t6;
  } else {
    t6 = $[6];
  }
  let t7;
  if ($[7] !== onRestore || $[8] !== t2 || $[9] !== t3 || $[10] !== t5 || $[11] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: t1, onClick: onRestore, "data-tip": t2, children: [
      t3,
      t5,
      t6
    ] });
    $[7] = onRestore;
    $[8] = t2;
    $[9] = t3;
    $[10] = t5;
    $[11] = t6;
    $[12] = t7;
  } else {
    t7 = $[12];
  }
  return t7;
}
export {
  FilesView
};
