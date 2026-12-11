import { g as compilerRuntimeExports, r as reactExports, x as trace, j as jsxRuntimeExports, B as loadKeyboardLayout, C as ReactDOM, D as React } from "./index-DP_3JS2N.js";
import { u as usePushFlow, R as ReviewBody } from "./ReviewBody-Bb2ORnv6.js";
import { l as listHistory, c as loadMore, s as showCommit, d as stepCommit, e as leaveHistory, f as showFile, h as reconcileSummary, i as reconcileIncluded, p as pruneChangeCuration, j as computeBuildNote, k as reviewEmptyLine, m as commitReceipt, n as changePicks, t as toggleChangeState, o as changeSig, q as receiptLine } from "./reader-CZPzdkGn.js";
import { u as useKeyRouter, r as reviewEscape, R as REVIEW_BINDINGS, a as runMenuCommands } from "./window-bindings-CKO-gEeO.js";
import { a as applyToolWindowSettings } from "./windowSettings-hWHBF-vR.js";
import "./useConfirmKeys-BulFZVo3.js";
function useLocalHistory(sessionId) {
  const $ = compilerRuntimeExports.c(13);
  const [state, setState] = reactExports.useState(null);
  const ref = reactExports.useRef(null);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = {
      cell: {
        get: () => ref.current,
        set: (h) => {
          ref.current = h;
          setState(h);
        }
      },
      git: window.api
    };
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  const ports = t0;
  const t1 = state?.sessionId === sessionId ? state : null;
  let t2;
  if ($[1] !== sessionId) {
    t2 = () => {
      if (sessionId) {
        listHistory(ports, sessionId);
      }
    };
    $[1] = sessionId;
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  let t3;
  if ($[3] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = () => void loadMore(ports);
    $[3] = t3;
  } else {
    t3 = $[3];
  }
  let t4;
  if ($[4] !== sessionId) {
    t4 = (commit, file) => {
      if (sessionId) {
        showCommit(ports, sessionId, commit, file ?? null);
      }
    };
    $[4] = sessionId;
    $[5] = t4;
  } else {
    t4 = $[5];
  }
  let t5;
  let t6;
  let t7;
  if ($[6] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t5 = (dir) => stepCommit(ports, dir);
    t6 = () => leaveHistory(ports);
    t7 = (path) => showFile(ports, path);
    $[6] = t5;
    $[7] = t6;
    $[8] = t7;
  } else {
    t5 = $[6];
    t6 = $[7];
    t7 = $[8];
  }
  let t8;
  if ($[9] !== t1 || $[10] !== t2 || $[11] !== t4) {
    t8 = {
      state: t1,
      list: t2,
      more: t3,
      show: t4,
      step: t5,
      leave: t6,
      openFile: t7
    };
    $[9] = t1;
    $[10] = t2;
    $[11] = t4;
    $[12] = t8;
  } else {
    t8 = $[12];
  }
  return t8;
}
const log = trace("review");
const vcsLog = trace("vcs");
function useReviewWindowState() {
  const [payload, setPayload] = reactExports.useState(null);
  const [selectedPath, setSelectedPath] = reactExports.useState(null);
  const [notice, setNotice] = reactExports.useState(null);
  const [layout, setLayout] = reactExports.useState("unified");
  const [scope, setScope] = reactExports.useState("changes");
  const [mdView, setMdView] = reactExports.useState("code");
  const [ignore, setIgnore] = reactExports.useState("none");
  const [readerOpts, setReaderOpts] = reactExports.useState({
    wrap: false,
    syncScroll: true,
    collapse: true
  });
  const toggleReaderOpt = (k) => setReaderOpts((o) => ({
    ...o,
    [k]: !o[k]
  }));
  const [pushOpen, setPushOpen] = reactExports.useState(false);
  const [included, setIncluded] = reactExports.useState(/* @__PURE__ */ new Set());
  const [knownPaths, setKnownPaths] = reactExports.useState(/* @__PURE__ */ new Set());
  const [leftOutChanges, setLeftOutChanges] = reactExports.useState({});
  const [changeSigs, setChangeSigs] = reactExports.useState({});
  const [receiptCount, setReceiptCount] = reactExports.useState(null);
  const curationRef = reactExports.useRef({
    leftOutChanges,
    changeSigs,
    included,
    knownPaths
  });
  curationRef.current = {
    leftOutChanges,
    changeSigs,
    included,
    knownPaths
  };
  const [dockOpen, setDockOpen] = reactExports.useState(false);
  const [message, setMessage] = reactExports.useState("");
  const [draftBusy, setDraftBusy] = reactExports.useState(false);
  const [commitBusy, setCommitBusy] = reactExports.useState(false);
  const [prBusy, setPrBusy] = reactExports.useState(false);
  const [prDraftBusy, setPrDraftBusy] = reactExports.useState(false);
  const [branches, setBranches] = reactExports.useState(null);
  const [participants, setParticipants] = reactExports.useState(null);
  const [commitFlash, setCommitFlash] = reactExports.useState(null);
  const [commitError, setCommitError] = reactExports.useState(null);
  const [committedCount, setCommittedCount] = reactExports.useState(null);
  const [lastCommitCount, setLastCommitCount] = reactExports.useState(null);
  const [tmOn, setTmOn] = reactExports.useState(false);
  const [revScope, setRevScope] = reactExports.useState({
    kind: "working"
  });
  const [branchChanges, setBranchChanges] = reactExports.useState(null);
  const [commitBaseline, setCommitBaseline] = reactExports.useState(/* @__PURE__ */ new Set());
  const [newSinceCommitOpen, setNewSinceCommitOpen] = reactExports.useState(0);
  const sessionId = payload?.sessionId ?? null;
  const summary = payload?.summary ?? null;
  const vcs = payload?.vcs ?? null;
  const turnRunning = payload?.turnRunning ?? false;
  const worktree = payload?.worktree ?? null;
  const push = usePushFlow(sessionId, () => {
  });
  reactExports.useEffect(() => {
    const off = window.api.onReviewChanges((p) => {
      log("changes.push", {
        sessionId: p.sessionId,
        files: p.summary.files.length,
        git: p.vcs?.git ?? false
      });
      setPayload((prev) => ({
        ...p,
        summary: prev && prev.sessionId === p.sessionId ? reconcileSummary(prev.summary, p.summary) : p.summary
      }));
      setCommitError(null);
      if (p.summary.files.length > 0) setCommittedCount(null);
    });
    log("window.ready");
    window.api.reviewWindowReady();
    return off;
  }, []);
  reactExports.useEffect(() => {
    window.api.getSettings().then((s) => {
      setLayout(s.reviewDiffLayout);
      setScope(s.reviewDiffScope);
      setMdView(s.reviewMdView);
      setIgnore(s.reviewDiffIgnore);
    }).catch(() => {
    });
  }, []);
  const setLayoutPersist = (l) => {
    log("layout.toggle", {
      layout: l
    });
    setLayout(l);
    void window.api.saveReviewViewPrefs({
      layout: l
    });
  };
  const setScopePersist = (s_0) => {
    log("scope.toggle", {
      scope: s_0
    });
    setScope(s_0);
    void window.api.saveReviewViewPrefs({
      scope: s_0
    });
  };
  const setMdViewPersist = (v) => {
    log("md.toggle", {
      mdView: v
    });
    setMdView(v);
    void window.api.saveReviewViewPrefs({
      mdView: v
    });
  };
  const setIgnorePersist = (i) => {
    log("ignore.toggle", {
      ignore: i
    });
    setIgnore(i);
    setLeftOutChanges({});
    setChangeSigs({});
    void window.api.saveReviewViewPrefs({
      ignore: i
    });
  };
  const saveRecapMode = (mode) => void window.api.saveReviewViewPrefs({
    recapMode: mode
  });
  reactExports.useEffect(() => {
    setRevScope({
      kind: "working"
    });
    setSelectedPath(null);
    setDockOpen(false);
    setTmOn(false);
    setBranches(null);
    setKnownPaths(/* @__PURE__ */ new Set());
    setIncluded(/* @__PURE__ */ new Set());
    setCommittedCount(null);
  }, [sessionId]);
  reactExports.useEffect(() => {
    if (revScope.kind !== "branch" || !sessionId) {
      setBranchChanges(null);
      return;
    }
    let cancelled = false;
    const base = revScope.base;
    window.api.getBranchChanges(sessionId, base).then((bc) => {
      if (!cancelled) setBranchChanges(bc);
    }).catch(() => {
    });
    return () => {
      cancelled = true;
    };
  }, [revScope, sessionId, payload]);
  const clearErrors = () => {
    setCommitError(null);
    push.dismiss();
  };
  const askPush = () => {
    const say = (text) => {
      setNotice(text);
      setTimeout(() => setNotice((n) => n === text ? null : n), 2e3);
    };
    if (!vcs?.remote || vcs.unpushed.length === 0) return say("Không có gì để đẩy lên");
    if (tmOn || (summary?.files.length ?? 0) === 0 && committedCount == null) return say("Push từ bảng Thay đổi");
    vcsLog("push.ask", {
      unpushed: vcs.unpushed.length
    });
    if (revScope.kind === "branch") setRevScope({
      kind: "working"
    });
    if (!dockOpen) openDock(true);
    setPushOpen(true);
  };
  useKeyRouter(REVIEW_BINDINGS, {
    commitError,
    pushFailure: push.failure,
    clearErrors,
    askPush
  }, reviewEscape);
  const title = payload?.projectName ? `Xem lại thay đổi — ${payload.projectName}` : "Xem lại thay đổi";
  reactExports.useEffect(() => {
    document.title = title;
  }, [title]);
  const branchScoped = revScope.kind === "branch";
  const activeSummary = branchScoped ? branchChanges?.summary ?? null : summary;
  const files = activeSummary?.files ?? [];
  const workingFiles = summary?.files ?? [];
  const selected = files.find((f) => f.path === selectedPath) ?? files[0];
  reactExports.useEffect(() => {
    if (selected && selected.path !== selectedPath) {
      if (selectedPath != null) setNotice(`Đã cập nhật thay đổi — hiện đang hiển thị ${selected.fileName}`);
      setSelectedPath(selected.path);
    }
  }, [selected, selectedPath]);
  reactExports.useEffect(() => {
    const files_0 = summary?.files ?? [];
    const {
      leftOutChanges: lo,
      changeSigs: sigs,
      included: inc,
      knownPaths: known
    } = curationRef.current;
    const rec = reconcileIncluded(known, inc, files_0.map((f_0) => f_0.path));
    setKnownPaths(rec.knownPaths);
    setIncluded(rec.included);
    const pruned = pruneChangeCuration(lo, sigs, files_0);
    setLeftOutChanges(pruned.leftOutChanges);
    setChangeSigs(pruned.changeSigs);
  }, [summary]);
  reactExports.useEffect(() => {
    if (!dockOpen) return;
    setNewSinceCommitOpen(workingFiles.filter((f_1) => !commitBaseline.has(f_1.path)).length);
  }, [summary, dockOpen, commitBaseline]);
  const selectedPaths = workingFiles.filter((f_2) => included.has(f_2.path)).map((f_3) => f_3.path);
  const buildNote = reactExports.useMemo(() => computeBuildNote(workingFiles, included), [workingFiles, included]);
  const setAllIncluded = (all) => {
    setIncluded(all ? new Set(workingFiles.map((f_4) => f_4.path)) : /* @__PURE__ */ new Set());
    setLeftOutChanges({});
    setChangeSigs({});
  };
  const toggleInclude = (path) => {
    setIncluded((prev_0) => {
      const next = new Set(prev_0);
      next.has(path) ? next.delete(path) : next.add(path);
      return next;
    });
    const drop = (m) => {
      if (m[path] === void 0) return m;
      const next_0 = {
        ...m
      };
      delete next_0[path];
      return next_0;
    };
    setLeftOutChanges(drop);
    setChangeSigs(drop);
  };
  const toggleChange = (path_0, index, total) => {
    const next_1 = toggleChangeState({
      included,
      leftOutChanges
    }, path_0, index, total);
    setIncluded(next_1.included);
    setLeftOutChanges(next_1.leftOutChanges);
    const file = workingFiles.find((f_5) => f_5.path === path_0);
    setChangeSigs((prev_1) => {
      const sigs_0 = {
        ...prev_1
      };
      if (next_1.leftOutChanges[path_0] && file) sigs_0[path_0] = changeSig(file);
      else delete sigs_0[path_0];
      return sigs_0;
    });
  };
  const trackFiles = async (paths) => {
    if (!sessionId || paths.length === 0) return;
    vcsLog("track", {
      files: paths.length
    });
    const res = await window.api.trackFiles(sessionId, paths);
    if (res.kind === "failed") setCommitError(`Không thể thêm vào quản lý phiên bản — ${res.message}`);
  };
  const openDock = (open) => {
    if (open) {
      setCommitBaseline(new Set(workingFiles.map((f_6) => f_6.path)));
      setNewSinceCommitOpen(0);
      setLastCommitCount(null);
    }
    setDockOpen(open);
  };
  const refreshCommitDock = () => {
    setCommitBaseline(new Set(workingFiles.map((f_7) => f_7.path)));
    setNewSinceCommitOpen(0);
    setLastCommitCount(null);
  };
  const onDraft = async () => {
    if (!sessionId || selectedPaths.length === 0) return;
    setDraftBusy(true);
    vcsLog("draft.request", {
      files: selectedPaths.length
    });
    try {
      const res = await window.api.draftCommitMessage(sessionId, selectedPaths);
      if (res) setMessage(res.message);
      else vcsLog.warn("draft.unavailable");
    } finally {
      setDraftBusy(false);
    }
  };
  const onCommit = async (thenPush) => {
    if (!sessionId || selectedPaths.length === 0 || !message.trim()) return;
    const {
      picks,
      partial
    } = changePicks(workingFiles, selectedPaths, leftOutChanges, ignore);
    setCommitBusy(true);
    setCommitError(null);
    vcsLog("commit", {
      files: selectedPaths.length,
      msgLen: message.trim().length,
      thenPush,
      partial
    });
    try {
      const res = partial ? await window.api.commitPicks(sessionId, picks, message.trim()) : await window.api.commitChanges(sessionId, selectedPaths, message.trim());
      if (res.kind === "ok") {
        vcsLog("commit.result", {
          kind: res.kind,
          thenPush
        });
        setMessage("");
        setLeftOutChanges({});
        setChangeSigs({});
        setReceiptCount(selectedPaths.length);
        window.setTimeout(() => setReceiptCount(null), 4e3);
        setCommittedCount(selectedPaths.length);
        setLastCommitCount(selectedPaths.length);
        if (thenPush) setPushOpen(true);
      } else if (res.kind === "failed") {
        vcsLog.error("commit.result", {
          kind: res.kind
        });
        setCommitError(`Commit thất bại — ${res.message}`);
      } else {
        vcsLog.warn("commit.result", {
          kind: res.kind
        });
      }
    } finally {
      setCommitBusy(false);
    }
  };
  const loadBranches = () => {
    if (!sessionId) return;
    window.api.listBranches(sessionId).then(setBranches).catch(() => setBranches([]));
  };
  const loadParticipants = () => {
    if (!sessionId) return;
    window.api.listPrParticipants(sessionId).then(setParticipants).catch(() => setParticipants([]));
  };
  const generatePr = async (base_0) => {
    if (!sessionId) return null;
    setPrDraftBusy(true);
    vcsLog("pr.draft.request", {
      base: base_0 ?? null
    });
    try {
      const res = await window.api.draftPr(sessionId, base_0);
      if (!res) vcsLog.warn("pr.draft.unavailable");
      return res ? {
        title: res.title,
        body: res.body
      } : null;
    } finally {
      setPrDraftBusy(false);
    }
  };
  const doCreatePr = async (draft) => {
    if (!sessionId) return;
    setPrBusy(true);
    setCommitError(null);
    vcsLog("pr.request", {
      draft: draft.draft
    });
    try {
      const res = await window.api.createPr(sessionId, draft);
      if (res.kind === "ok") {
        vcsLog("pr.result", {
          kind: res.kind
        });
        setCommitFlash("Đã mở PR ✓");
        window.setTimeout(() => setCommitFlash(null), 1600);
      } else if (res.kind === "failed") {
        vcsLog.error("pr.result", {
          kind: res.kind
        });
        setCommitError(`Tạo PR thất bại — ${res.message}`);
      } else {
        vcsLog.warn("pr.result", {
          kind: res.kind
        });
      }
    } finally {
      setPrBusy(false);
    }
  };
  const emptyLine = reviewEmptyLine({
    branchScoped,
    workingSummary: summary,
    fileCount: files.length,
    branchChanges,
    base: branchScoped ? revScope.base : ""
  });
  const local = useLocalHistory(sessionId);
  const history = {
    ...local,
    show: (commit, file_0) => {
      setTmOn(false);
      local.show(commit, file_0);
    }
  };
  return {
    history,
    activeId: sessionId,
    worktree,
    changes: summary ?? void 0,
    turnRunning,
    layout,
    scope,
    mdView,
    ignore,
    readerOpts,
    toggleReaderOpt,
    vcs,
    pushOpen,
    push,
    included,
    leftOutChanges,
    dockOpen,
    newSinceCommitOpen,
    message,
    draftBusy,
    commitBusy,
    prBusy,
    prDraftBusy,
    branches,
    participants,
    commitFlash: receiptOr(receiptCount, vcs?.head, commitFlash, workingFiles.length > 0),
    commitError,
    committed: commitReceipt(committedCount, vcs, files.length === 0 && !branchScoped),
    lastCommit: commitReceipt(lastCommitCount, vcs, workingFiles.length === 0),
    revScope,
    branchChanges,
    tmOn,
    branchScoped,
    activeSummary,
    files,
    workingFiles,
    selected,
    selectedPaths,
    buildNote,
    emptyLine,
    notice,
    showBack: false,
    canPopOut: false,
    setLayoutPersist,
    setScopePersist,
    setMdViewPersist,
    setIgnorePersist,
    setRevScope,
    setPushOpen,
    setMessage,
    openReviewWindow: () => {
    },
    setAllIncluded,
    toggleInclude,
    toggleChange,
    trackFiles,
    openDock,
    refreshCommitDock,
    onDraft,
    onCommit,
    doCreatePr,
    loadBranches,
    loadParticipants,
    generatePr,
    back: () => window.close(),
    toggleTm: () => {
      local.leave();
      setTmOn((o_0) => {
        log("tm.toggle", {
          on: !o_0
        });
        return !o_0;
      });
    },
    selectFile: (f_8) => {
      log("file.select", {
        path: f_8.path,
        changeType: f_8.changeType
      });
      setSelectedPath(f_8.path);
    },
    saveRecapMode
  };
}
const receiptOr = (count, head, flash, left) => count != null && left ? receiptLine(count, head) : flash;
function ReviewApp() {
  const $ = compilerRuntimeExports.c(3);
  const rx = useReviewWindowState();
  const rootRef = _temp;
  if (rx.activeId == null) {
    let t02;
    if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t02 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "review-shell review-window", children: /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "review-body", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "review-empty", children: "Đang tải thay đổi…" }) }) });
      $[0] = t02;
    } else {
      t02 = $[0];
    }
    return t02;
  }
  let t0;
  if ($[1] !== rx) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "review-shell review-window", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "review-view", ref: rootRef, tabIndex: -1, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ReviewBody, { rx }) }) });
    $[1] = rx;
    $[2] = t0;
  } else {
    t0 = $[2];
  }
  return t0;
}
function _temp(el) {
  return el?.focus({
    preventScroll: true
  });
}
void applyToolWindowSettings();
trace("app")("boot", {
  window: "review"
});
loadKeyboardLayout();
runMenuCommands();
document.documentElement.dataset.platform = window.api.platform;
ReactDOM.createRoot(document.getElementById("root")).render(/* @__PURE__ */ jsxRuntimeExports.jsx(React.StrictMode, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(ReviewApp, {}) }));
