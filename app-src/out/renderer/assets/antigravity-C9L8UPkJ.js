import { r as reactExports, j as jsxRuntimeExports, N as docZoom, D as React, V as sessionEngine, aa as CODEX_PREFIX, ab as CODEX_DEFAULT_MODEL, x as trace, ac as AGY_PREFIX, ad as AGY_DEFAULT_MODEL } from "./index-DP_3JS2N.js";
function formatBytes(size) {
  if (size == null) return "không rõ kích thước";
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${Math.round(size / 1024)} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}
const asSessionId = (raw2) => raw2;
const asProjectId = (raw2) => raw2;
const asGroupId = (raw2) => raw2;
const asWorkspaceId = (raw2) => raw2;
const CLAUDE_SIGN_IN_TERMINAL = "claude-sign-in";
const CLAUDE_INSTALL_FAILED = 3;
const AGY_SIGN_IN_TERMINAL = "agy-sign-in";
const AGY_INSTALL_FAILED = 3;
const isSignInTerminal = (terminalId) => terminalId.startsWith(CLAUDE_SIGN_IN_TERMINAL) || terminalId.startsWith(AGY_SIGN_IN_TERMINAL);
const SIGN_IN_GRID = {
  cols: 80,
  rows: 10
};
const PLACEMENT_LABEL = {
  popover: "Cửa sổ bật lên",
  float: "Nổi",
  dock: "Gắn cạnh",
  bottom: "Phía dưới",
  full: "Toàn màn hình",
  window: "Khung thời gian"
};
const LADDER_ORDER = ["popover", "float", "dock", "bottom", "full", "window"];
const PANEL_FLOOR_PX = 300;
const THREAD_MIN_PX = 480;
const FLOAT_STRIP_PX = 120;
const STEP = 16;
const BIG_STEP = 64;
const floor = () => PANEL_FLOOR_PX;
function DragEdge({
  side = "left",
  label,
  min = floor,
  max,
  width,
  set,
  className
}) {
  const ref = reactExports.useRef(null);
  const sign = side === "right" ? 1 : -1;
  const vertical = side === "top";
  const aria = () => {
    const el = ref.current;
    if (!el) return;
    el.setAttribute("aria-valuemin", String(Math.round(min())));
    el.setAttribute("aria-valuemax", String(Math.round(Math.max(min(), max()))));
    el.setAttribute("aria-valuenow", String(Math.round(width())));
  };
  const put = (w) => {
    set(Math.round(Math.max(min(), Math.min(w, max()))));
    aria();
  };
  const reset = () => {
    set(null);
    aria();
  };
  const ariaRef = reactExports.useRef(aria);
  ariaRef.current = aria;
  reactExports.useEffect(() => ariaRef.current(), []);
  const onPointerDown = (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    const el_0 = e.currentTarget;
    const x0 = vertical ? e.clientY : e.clientX;
    const w0 = width();
    const zoom = docZoom();
    el_0.classList.add("drag");
    document.body.classList.add("edge-dragging", "panel-dragging", ...vertical ? ["edge-rows"] : []);
    const move = (ev) => put(w0 + sign * ((vertical ? ev.clientY : ev.clientX) - x0) / zoom);
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      el_0.classList.remove("drag");
      document.body.classList.remove("edge-dragging", "panel-dragging", "edge-rows");
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  };
  const keyWidth = (key, shift) => {
    const step = shift ? BIG_STEP : STEP;
    switch (vertical ? key.replace("Up", "Left").replace("Down", "Right") : key) {
      case "ArrowLeft":
        return width() - sign * step;
      case "ArrowRight":
        return width() + sign * step;
      case "Home":
        return min();
      case "End":
        return max();
      case "Enter":
        return null;
    }
    return void 0;
  };
  const onKeyDown = (e_0) => {
    const w_0 = keyWidth(e_0.key, e_0.shiftKey);
    if (w_0 === void 0) return;
    if (w_0 === null) reset();
    else put(w_0);
    e_0.preventDefault();
    e_0.stopPropagation();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref, className: `drag-edge${vertical ? " top" : ""}${className ? ` ${className}` : ""}`, role: "separator", "aria-orientation": vertical ? "horizontal" : "vertical", "aria-label": label, tabIndex: 0, onPointerDown, onDoubleClick: reset, onFocus: aria, onKeyDown });
}
const createStoreImpl = (createState) => {
  let state;
  const listeners2 = /* @__PURE__ */ new Set();
  const setState = (partial, replace) => {
    const nextState = typeof partial === "function" ? partial(state) : partial;
    if (!Object.is(nextState, state)) {
      const previousState = state;
      state = (replace != null ? replace : typeof nextState !== "object" || nextState === null) ? nextState : Object.assign({}, state, nextState);
      listeners2.forEach((listener) => listener(state, previousState));
    }
  };
  const getState = () => state;
  const getInitialState = () => initialState;
  const subscribe = (listener) => {
    listeners2.add(listener);
    return () => listeners2.delete(listener);
  };
  const api2 = { setState, getState, getInitialState, subscribe };
  const initialState = state = createState(setState, getState, api2);
  return api2;
};
const createStore = ((createState) => createState ? createStoreImpl(createState) : createStoreImpl);
const identity = (arg) => arg;
function useStore(api2, selector = identity) {
  const slice = React.useSyncExternalStore(
    api2.subscribe,
    React.useCallback(() => selector(api2.getState()), [api2, selector]),
    React.useCallback(() => selector(api2.getInitialState()), [api2, selector])
  );
  React.useDebugValue(slice);
  return slice;
}
const createImpl = (createState) => {
  const api2 = createStore(createState);
  const useBoundStore = (selector) => useStore(api2, selector);
  Object.assign(useBoundStore, api2);
  return useBoundStore;
};
const create = ((createState) => createState ? createImpl(createState) : createImpl);
function prefersReducedMotion() {
  return typeof window.matchMedia !== "function" || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function taskOutcome(t) {
  switch (t.status) {
    case "pending":
    case "running":
      return "running";
    case "paused":
    case "completed":
    case "failed":
    case "stopped":
      return t.status;
    default:
      return offContractOutcome(t.status);
  }
}
function offContractOutcome(_status) {
  return "completed";
}
function taskEndState(t) {
  const outcome = taskOutcome(t);
  if (outcome === "running" || outcome === "paused") return "live";
  if (outcome === "completed") return "done";
  return outcome;
}
function isStoppedByUser(t) {
  return t?.status === "stopped";
}
function isTaskLive(t) {
  const outcome = t && taskOutcome(t);
  return outcome === "running" || outcome === "paused";
}
function isTaskRunning(t) {
  return t !== void 0 && taskOutcome(t) === "running";
}
function isTaskInterruptible(t) {
  return t.status !== "pending" && isTaskLive(t);
}
const STALL_MS = 12e4;
function taskIdleMs(t, now) {
  const anchor = t.progressAt ?? t.startedAt;
  return anchor == null ? void 0 : Math.max(0, now - anchor);
}
function taskStalled(t, now) {
  if (!t || t.taskType === "local_bash" || !isTaskRunning(t)) return false;
  const idle = taskIdleMs(t, now);
  return idle !== void 0 && idle >= STALL_MS;
}
function taskElapsedMs(t, now) {
  const base = t.usage?.durationMs;
  const idle = isTaskRunning(t) ? taskIdleMs(t, now) : void 0;
  return idle === void 0 ? base : (base ?? 0) + idle;
}
const LOG_CAP = 200;
function appendLogLineWhenChanged(prev, summary, at) {
  if (!summary) return prev;
  if (prev?.length && prev[prev.length - 1].text === summary) return prev;
  const next = [...prev ?? [], {
    at,
    text: summary
  }];
  return next.length > LOG_CAP ? next.slice(next.length - LOG_CAP) : next;
}
const blank = (taskId) => ({
  taskId,
  description: "",
  status: "running"
});
function started(e, turnOrdinal, at) {
  return {
    taskId: e.taskId,
    toolUseId: e.toolUseId,
    description: e.description,
    subagentType: e.subagentType,
    taskType: e.taskType,
    command: e.command,
    commandGloss: e.commandGloss,
    parentToolUseId: e.parentToolUseId,
    ownedBySubagent: e.ownedBySubagent,
    workflowName: e.workflowName,
    prompt: e.prompt,
    skipTranscript: e.skipTranscript,
    agentPath: e.agentPath,
    status: "running",
    startedAt: e.startedAt ?? at,
    turnOrdinal
  };
}
function progressed(cur, e, at) {
  const logLines = appendLogLineWhenChanged(cur.logLines, e.summary, at);
  return {
    ...cur,
    description: e.description,
    usage: e.usage,
    progressAt: at,
    ...e.subagentType ? {
      subagentType: e.subagentType
    } : {},
    ...e.model ? {
      model: e.model
    } : {},
    ...e.lastToolName ? {
      lastToolName: e.lastToolName
    } : {},
    ...e.summary ? {
      summary: e.summary
    } : {},
    ...logLines !== void 0 ? {
      logLines
    } : {},
    ...e.workflowAgents !== void 0 ? {
      workflowAgents: e.workflowAgents
    } : {}
  };
}
function notified(cur, e) {
  return {
    ...cur,
    status: e.status,
    summary: e.summary,
    outputFile: e.outputFile,
    ...e.toolUseId ? {
      toolUseId: e.toolUseId
    } : {},
    ...e.usage ? {
      usage: e.usage
    } : {},
    ...e.skipTranscript !== void 0 ? {
      skipTranscript: e.skipTranscript
    } : {}
  };
}
function foldTaskEvent(tasks, e, turnOrdinal, at) {
  const cur = tasks?.[e.taskId] ?? blank(e.taskId);
  let next;
  switch (e.type) {
    case "task.started":
      next = {
        ...cur,
        ...started(e, turnOrdinal, at)
      };
      break;
    case "task.updated":
      next = {
        ...cur,
        ...e.patch
      };
      break;
    case "task.progress":
      next = progressed(cur, e, at);
      break;
    case "task.notification":
      next = notified(cur, e);
      break;
  }
  return {
    ...tasks,
    [e.taskId]: {
      ...next,
      updatedAt: at
    }
  };
}
function foldWorkflowPlan(plans, e) {
  const plan = {
    toolUseId: e.toolUseId,
    phases: e.phases,
    declared: e.declared,
    ...e.name !== void 0 ? {
      name: e.name
    } : {},
    ...e.description !== void 0 ? {
      description: e.description
    } : {},
    ...e.script !== void 0 ? {
      script: e.script
    } : {}
  };
  return {
    ...plans,
    [e.toolUseId]: plan
  };
}
const stoppedByUser = (at) => ({
  status: "stopped",
  endTime: at,
  updatedAt: at
});
function markTaskStopped(tasks, taskId, at) {
  const t = tasks?.[taskId];
  if (!t || !isTaskLive(t)) return void 0;
  return {
    ...tasks,
    [taskId]: {
      ...t,
      ...stoppedByUser(at)
    }
  };
}
function stopTasksOnInterrupt(tasks, at) {
  if (!tasks || !Object.values(tasks).some(isTaskInterruptible)) return void 0;
  const stop = stoppedByUser(at);
  return Object.fromEntries(Object.entries(tasks).map(([id, t]) => [id, isTaskInterruptible(t) ? {
    ...t,
    ...stop
  } : t]));
}
function findTask(tasks, ref) {
  return Object.values(tasks ?? {}).find((t) => t.toolUseId === ref) ?? tasks?.[ref];
}
function planFor(plans, ref, task) {
  return plans?.[task?.toolUseId ?? ref] ?? plans?.[ref];
}
const isUserTurnStart = (item) => item.role === "user";
const turnCounts = /* @__PURE__ */ new WeakMap();
function userTurnCount(items) {
  if (!items) return 0;
  let n = turnCounts.get(items);
  if (n !== void 0) return n;
  n = 0;
  for (const it of items) if (isUserTurnStart(it)) n++;
  turnCounts.set(items, n);
  return n;
}
function browserShownId(s, sessionId, full) {
  return s.browserOn[sessionId] ?? (full ? s.browserFront[sessionId] ?? null : null);
}
const userItem = (h, id) => ({
  id,
  role: "user",
  ...h.id ? {
    promptId: h.id
  } : {},
  text: h.text,
  from: h.from,
  title: h.title,
  needsResponse: h.needsResponse,
  images: h.images,
  attachedFiles: h.attachedFiles,
  ...h.pastedSizes ? {
    pastedSizes: h.pastedSizes
  } : {},
  ...h.terminalOutput ? {
    terminalOutput: h.terminalOutput
  } : {},
  at: h.at,
  checkpointUuid: h.checkpointUuid,
  ...h.nest ? {
    nest: h.nest
  } : {},
  ...h.answer ? {
    answer: h.answer
  } : {}
});
function questionItem(h) {
  const card = {
    id: h.id,
    role: "question",
    requestId: h.id,
    toolUseId: h.id,
    questions: h.questions
  };
  if (h.answers !== void 0) return {
    ...card,
    status: "answered",
    answers: h.answers,
    at: h.at
  };
  return {
    ...card,
    status: h.replied ? "answered" : "pending",
    async: true
  };
}
const anchorOf = (anchor) => ({
  ...anchor ? {
    checkpointUuid: anchor.checkpointUuid
  } : {},
  ...anchor?.gloss ? {
    gloss: anchor.gloss
  } : {}
});
const assistantItem = (h, id, anchor) => ({
  id,
  role: "assistant",
  turnId: "history",
  text: h.text,
  ...h.compact ? {
    compact: h.compact
  } : {},
  ...anchorOf(anchor)
});
function historyToThreadItems(history, idOf) {
  let pending = null;
  return history.map((h, i) => {
    const id = h.id ?? idOf(h, i);
    switch (h.kind) {
      case "user":
        pending = h.checkpointUuid ? {
          checkpointUuid: h.checkpointUuid,
          gloss: h.gloss
        } : null;
        return userItem(h, id);
      case "assistant": {
        const item = assistantItem(h, id, pending);
        pending = null;
        return item;
      }
      case "notice": {
        const item = {
          id,
          role: "notice",
          notice: h.notice,
          ...anchorOf(pending)
        };
        pending = null;
        return item;
      }
      case "wake":
        return {
          id,
          role: "wake",
          tasks: h.tasks,
          at: h.at
        };
      case "action":
        return {
          id: h.card.id,
          role: "action",
          card: h.card,
          output: h.output,
          diff: h.diff,
          sent: h.sent
        };
      case "plan":
        return {
          id,
          role: "plan",
          steps: h.steps
        };
      case "plan-decision":
        return {
          id,
          role: "planRecord",
          record: h.record
        };
      case "nest-record":
        return {
          id,
          role: "nestRecord",
          record: h.record
        };
      case "carried":
        return {
          id,
          role: "carried",
          from: h.from,
          entries: h.entries
        };
      case "thinking":
        return {
          id,
          role: "thinking",
          text: h.text,
          durationMs: h.durationMs
        };
      case "question":
        return questionItem(h);
    }
  });
}
function isCodexModel(model) {
  return model?.startsWith(CODEX_PREFIX) ?? false;
}
function codexWireModel(model) {
  if (!isCodexModel(model) || model === CODEX_DEFAULT_MODEL) return void 0;
  return model.slice(CODEX_PREFIX.length) || void 0;
}
function isCodexSession(s) {
  return sessionEngine(s) === "codex";
}
function newerThanTestedNote(version, testedMax) {
  return `Codex ${version} mới hơn phiên bản mà Mipec ShanFlow đã được kiểm thử (${testedMax}).`;
}
function enginesMixed(auth) {
  return Object.values(auth).some((a) => a?.state === "ready");
}
const CODEX_SIGNED_OUT_MESSAGE = "Codex chưa đăng nhập. Hãy chạy `codex login` (hoặc `codex login --with-api-key`) trong terminal rồi thử lại.";
const CODEX_LOGIN_EXPIRED_MESSAGE = "Phiên đăng nhập ChatGPT của Codex đã hết hạn. Hãy chạy `codex login` trong terminal rồi thử lại.";
const CODEX_CREDENTIALS_REJECTED_MESSAGE = "Thông tin xác thực của Codex bị từ chối (401). Hãy chạy `codex login` trong terminal hoặc sửa thông tin xác thực của nhà cung cấp mô hình trong cấu hình Codex rồi thử lại.";
function runWorktreeOf(s, sessionId) {
  const wt = s.sessions.find((x) => x.id === sessionId)?.worktree;
  return wt && {
    path: wt.path,
    name: wt.name
  };
}
function inFolder(runs, path) {
  return runs.filter((r) => r.worktree?.path === path);
}
const api$2 = window.api;
const createBrowserPagesSlice = (set, get) => ({
  browserPages: {},
  browserFront: {},
  browserOn: {},
  browserListOff: false,
  browserAddressSeq: 0,
  browserCursor: {},
  showBrowserPage: (sessionId, pageId) => {
    set((s) => ({
      browserOn: {
        ...s.browserOn,
        [sessionId]: pageId
      }
    }));
  },
  toggleBrowserList: () => set((s) => ({
    browserListOff: !s.browserListOff
  })),
  newBrowserPage: async (sessionId, address) => {
    const opened = await api$2.browserOpenPage(sessionId, address).catch(() => null);
    if (!opened || !("pageId" in opened)) return;
    set((s) => ({
      browserOn: {
        ...s.browserOn,
        [sessionId]: opened.pageId
      },
      ...address === void 0 ? {
        browserAddressSeq: s.browserAddressSeq + 1
      } : {}
    }));
  },
  selectAddress: (sessionId) => {
    const s = get();
    const at = s.browserOn[sessionId] ?? s.browserFront[sessionId];
    if (!at) return void s.newBrowserPage(sessionId);
    set((st) => ({
      browserOn: {
        ...st.browserOn,
        [sessionId]: at
      },
      browserAddressSeq: st.browserAddressSeq + 1
    }));
  },
  closeBrowserPage: (pageId) => {
    api$2.browserClosePage(pageId).catch(() => {
    });
  },
  navigateBrowser: (pageId, to) => {
    api$2.browserNavigate(pageId, to).catch(() => {
    });
  },
  takeOverBrowser: (pageId) => {
    api$2.browserTakeOver(pageId).catch(() => {
    });
  },
  setBrowserViewport: (pageId, preset) => {
    api$2.browserSetViewport(pageId, preset).catch(() => {
    });
  },
  zoomBrowser: (pageId, step) => {
    api$2.browserZoom(pageId, step).catch(() => {
    });
  },
  clearBrowserData: (projectId) => {
    api$2.browserClearData(projectId).catch(() => {
    });
  }
});
const browserPagesEvents = {
  "browser.pages": (set, _get, e) => set((s) => applyPages(s, e)),
  "browser.cursor": (set, _get, e) => set((s) => ({
    browserCursor: {
      ...s.browserCursor,
      [e.pageId]: {
        x: e.x,
        y: e.y,
        seq: e.seq,
        press: e.press === true
      }
    }
  }))
};
function bySession(pages) {
  const out = {};
  for (const page of pages) (out[page.sessionId] ??= []).push(page);
  return out;
}
function applyPages(s, e) {
  const {
    sessionId,
    pages,
    front
  } = e;
  const on = s.browserOn[sessionId];
  const vanished = on != null && !pages.some((p) => p.id === on);
  return {
    browserPages: {
      ...s.browserPages,
      [sessionId]: pages
    },
    browserFront: {
      ...s.browserFront,
      [sessionId]: front
    },
    ...vanished ? {
      browserOn: withoutKey(s.browserOn, sessionId)
    } : {}
  };
}
function withoutKey(rec, key) {
  const {
    [key]: _gone,
    ...rest
  } = rec;
  return rest;
}
const api$1 = window.api;
const createBrowserMenuSlice = (set, get) => ({
  browserDownloads: {},
  browserDlDismissed: {},
  browserFindOn: null,
  openBrowserFind: (pageId) => {
    const was = get().browserFindOn;
    if (was && was !== pageId) api$1.browserStopFind(was).catch(() => {
    });
    set({
      browserFindOn: pageId
    });
  },
  closeBrowserFind: () => {
    const was = get().browserFindOn;
    if (!was) return;
    set({
      browserFindOn: null
    });
    api$1.browserStopFind(was).catch(() => {
    });
  },
  findInBrowserPage: (pageId, text, step) => api$1.browserFind(pageId, text, step).catch(() => ({
    active: 0,
    matches: 0
  })),
  printBrowserPage: (pageId) => {
    api$1.browserPrint(pageId).catch(() => {
    });
  },
  loadBrowserHistory: (pageId) => api$1.browserHistory(pageId).catch(() => []),
  forgetBrowserHistory: (pageId, url) => {
    api$1.browserForgetHistory(pageId, url).catch(() => {
    });
  },
  cancelBrowserDownload: (id) => {
    api$1.browserCancelDownload(id).catch(() => {
    });
  },
  showBrowserDownload: (id) => {
    api$1.browserShowDownload(id).catch(() => {
    });
  },
  dismissBrowserDownload: (id) => {
    set((s) => ({
      browserDlDismissed: {
        ...s.browserDlDismissed,
        [id]: true
      }
    }));
  }
});
const browserMenuEvents = {
  "browser.downloads": (set, _get, e) => set((s) => ({
    browserDownloads: {
      ...s.browserDownloads,
      [e.sessionId]: e.downloads
    }
  }))
};
const captures = /* @__PURE__ */ new Map();
const taken$1 = /* @__PURE__ */ new Map();
const snap = (pageId) => window.api.browserSnapshot(pageId).catch(() => null);
function startCapture(shotId, pageId) {
  const capture = snap(pageId);
  captures.set(shotId, capture);
  void capture.then((image) => captures.get(shotId) === capture && taken$1.set(shotId, image));
}
function takenCapture(shotId) {
  return taken$1.get(shotId) ?? null;
}
function captureOf(shotId) {
  return captures.get(shotId) ?? Promise.resolve(null);
}
async function settledCapture(shot, retake) {
  return await captureOf(shot.id) ?? (retake ? snap(shot.pageId) : null);
}
function putCapture(shotId, image) {
  captures.set(shotId, Promise.resolve(image));
  taken$1.set(shotId, image);
}
function forgetCapture(shotId) {
  captures.delete(shotId);
  taken$1.delete(shotId);
}
function sameView(shot, now) {
  return !shot.lent && shot.pageId === now.pageId && shot.url === now.url && Math.abs(shot.scroll.x - now.scroll.x) <= 1 && Math.abs(shot.scroll.y - now.scroll.y) <= 1 && shot.zoom === now.zoom && shot.key === now.key && Math.abs(shot.cssW - now.cssW) < 1;
}
const MK = "#DB3A78";
const MK_SOFT = "rgba(219, 58, 120, 0.10)";
const PIN = 20;
const JPEG_QUALITY = 0.85;
function markToImage(box, shot, imageWidth) {
  const k = imageWidth / shot.cssW;
  return {
    x: (box.x - shot.scroll.x) * k,
    y: (box.y - shot.scroll.y) * k,
    width: box.width * k,
    height: box.height * k
  };
}
const raw = (image) => ({
  mediaType: "image/jpeg",
  data: image.jpeg
});
async function composeShot(image, shot, marks) {
  const canvas = typeof createImageBitmap === "function" ? document.createElement("canvas") : null;
  const ctx = canvas?.getContext("2d");
  if (!canvas || !ctx) return raw(image);
  canvas.width = image.width;
  canvas.height = image.height;
  const bytes = Uint8Array.from(atob(image.jpeg), (c) => c.charCodeAt(0));
  const bitmap = await createImageBitmap(new Blob([bytes], {
    type: "image/jpeg"
  }));
  ctx.drawImage(bitmap, 0, 0, image.width, image.height);
  const k = image.width / shot.cssW;
  for (const m of marks) drawMark(ctx, markToImage(m.box, shot, image.width), m, k);
  const data = canvas.toDataURL("image/jpeg", JPEG_QUALITY).split(",")[1];
  return data ? {
    mediaType: "image/jpeg",
    data
  } : raw(image);
}
function drawMark(ctx, r, m, k) {
  if (m.area) {
    ctx.fillStyle = MK_SOFT;
    ctx.fillRect(r.x, r.y, r.width, r.height);
  }
  ctx.lineWidth = k;
  ctx.strokeStyle = "#ffffff";
  ctx.strokeRect(r.x - 1.5 * k, r.y - 1.5 * k, r.width + 3 * k, r.height + 3 * k);
  ctx.lineWidth = 2 * k;
  ctx.strokeStyle = MK;
  ctx.strokeRect(r.x, r.y, r.width, r.height);
  const radius = PIN / 2 * k;
  ctx.beginPath();
  ctx.arc(r.x, r.y, radius, 0, Math.PI * 2);
  ctx.fillStyle = MK;
  ctx.fill();
  ctx.lineWidth = 2 * k;
  ctx.strokeStyle = "#ffffff";
  ctx.stroke();
  ctx.fillStyle = "#ffffff";
  ctx.font = `700 ${10.5 * k}px system-ui, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(String(m.n), r.x, r.y + 0.5 * k);
}
const rounded = (b) => ({
  x: Math.round(b.x),
  y: Math.round(b.y),
  width: Math.round(b.width),
  height: Math.round(b.height)
});
function buildPageNotes(marks, shots, images) {
  const sent = [];
  const index = /* @__PURE__ */ new Map();
  shots.forEach((shot, i) => {
    const image = images[i];
    if (!image) return;
    sent.push(image);
    index.set(shot.id, sent.length);
  });
  const notes = marks.map((m, i) => {
    const shot = index.get(m.shotId);
    return {
      n: i + 1,
      kind: m.kind,
      note: m.note.trim(),
      url: m.url,
      title: m.title,
      ...m.element ? {
        element: m.element
      } : {},
      box: rounded(m.box),
      ...shot === void 0 ? {} : {
        shot
      }
    };
  });
  return {
    notes,
    images: sent
  };
}
const api = window.api;
const createBrowserAnnotateSlice = (set, get) => ({
  browserAnnot: null,
  browserMarks: {},
  browserShots: {},
  browserNoteOpen: null,
  browserScroll: {},
  browserMarkAt: {},
  armAnnotate: (pageId) => arm(set, get, pageId),
  disarmAnnotate: () => {
    const was = get().browserAnnot;
    if (!was) return;
    set({
      browserAnnot: null,
      browserNoteOpen: null
    });
    api.browserAnnotate(was.pageId, false).catch(() => {
    });
  },
  addMark: (mark) => set((s) => withMark(s, mark)),
  removeMark: (id) => set((s) => withoutMarks(s, (m) => m.id === id)),
  undoMark: (pageId) => {
    const url = pageOf(get(), pageId)?.url;
    const last = Object.values(get().browserMarks).flat().filter((m) => m.pageId === pageId && m.url === url).at(-1);
    if (last) get().removeMark(last.id);
  },
  setMarkNote: (id, note) => set((s) => ({
    browserMarks: mapMarks(s.browserMarks, (m) => m.id === id ? {
      ...m,
      note
    } : m)
  })),
  openNote: (id) => set({
    browserNoteOpen: id
  }),
  clearMarks: (sessionId) => set((s) => withoutMarks(s, (m) => m.sessionId === sessionId)),
  takePageNotes: (sessionId) => take(set, get, sessionId),
  restorePageNotes: (part) => {
    const was = part && taken.get(part);
    if (was) set((s) => withTaken(s, was));
  },
  pickMarks: (sessionId) => {
    const marks = get().browserMarks[sessionId] ?? [];
    if (marks.length === 0) return void 0;
    const shots = (get().browserShots[sessionId] ?? []).filter((sh) => marks.some((m) => m.shotId === sh.id));
    const captures2 = shots.map((sh) => captureOf(sh.id));
    const taken2 = shots.map((sh) => takenCapture(sh.id));
    set((s) => withoutMarks(s, (m) => m.sessionId === sessionId));
    return {
      marks,
      shots,
      captures: captures2,
      taken: taken2
    };
  },
  receivePageNotes: (marks) => set((s) => withTaken(s, marks)),
  setSpacing: (on) => set((s) => {
    const a = s.browserAnnot;
    if (!a) return {};
    return {
      browserAnnot: {
        ...a,
        spacing: on
      },
      ...on ? {
        browserShots: lendShots(s.browserShots, a)
      } : {}
    };
  }),
  setPageScroll: (pageId, scroll) => set((s) => {
    const was = s.browserScroll[pageId];
    return was?.x === scroll.x && was.y === scroll.y ? s : {
      browserScroll: {
        ...s.browserScroll,
        [pageId]: scroll
      }
    };
  }),
  setMarkBoxes: (at) => set((s) => {
    const moved = Object.entries(at).some(([id, b]) => !sameBox(s.browserMarkAt[id], b));
    return moved ? {
      browserMarkAt: {
        ...s.browserMarkAt,
        ...at
      }
    } : s;
  })
});
const browserAnnotateEvents = {
  "browser.spaceUp": (_set, get, e) => {
    if (get().browserAnnot?.pageId === e.pageId) get().setSpacing(false);
  },
  "browser.scroll": (_set, get, e) => get().setPageScroll(e.pageId, {
    x: e.x,
    y: e.y
  }),
  "browser.annotateOff": (set, get, e) => {
    if (get().browserAnnot?.pageId === e.pageId) set({
      browserAnnot: null,
      browserNoteOpen: null
    });
  }
};
function pageOf(s, pageId) {
  for (const pages of Object.values(s.browserPages)) {
    const page = pages.find((p) => p.id === pageId);
    if (page) return page;
  }
  return void 0;
}
async function arm(set, get, pageId) {
  const page = pageOf(get(), pageId);
  const was = get().browserAnnot;
  if (!page || page.control === "agent" || was?.pageId === pageId) return;
  if (was) get().disarmAnnotate();
  get().closeBrowserFind();
  set({
    browserAnnot: {
      sessionId: page.sessionId,
      pageId,
      identity: true,
      spacing: false
    },
    browserNoteOpen: null
  });
  const armed = await api.browserAnnotate(pageId, true).catch(() => null);
  const now = get().browserAnnot;
  if (now?.pageId !== pageId) return;
  set({
    browserAnnot: armed ? {
      ...now,
      identity: armed.identity
    } : null
  });
}
function withMark(s, mark) {
  const page = pageOf(s, mark.pageId);
  if (!page) return {};
  const sessionId = page.sessionId;
  const shots = s.browserShots[sessionId] ?? [];
  const now = {
    pageId: page.id,
    url: page.url,
    scroll: mark.scroll,
    zoom: mark.view.zoom,
    key: mark.view.key,
    cssW: mark.view.cssW
  };
  const latest = shots.at(-1);
  const shot = latest && sameView(latest, now) ? latest : {
    id: crypto.randomUUID(),
    ...now,
    cssH: mark.view.cssH,
    lent: false
  };
  if (shot !== latest) startCapture(shot.id, page.id);
  const {
    box,
    scroll,
    kind,
    element,
    node
  } = mark;
  const made = {
    id: crypto.randomUUID(),
    sessionId,
    pageId: page.id,
    url: page.url,
    title: page.title,
    kind,
    note: "",
    box: {
      ...box,
      x: box.x + scroll.x,
      y: box.y + scroll.y
    },
    shotId: shot.id,
    ...element ? {
      element
    } : {},
    ...node === void 0 ? {} : {
      node
    }
  };
  return {
    browserMarks: {
      ...s.browserMarks,
      [sessionId]: [...s.browserMarks[sessionId] ?? [], made]
    },
    browserShots: shot === latest ? s.browserShots : {
      ...s.browserShots,
      [sessionId]: [...shots, shot]
    },
    browserNoteOpen: made.id
  };
}
function mapMarks(marks, fn) {
  return Object.fromEntries(Object.entries(marks).map(([sid, list]) => [sid, list.map(fn)]));
}
function withoutMarks(s, gone) {
  const marks = Object.fromEntries(Object.entries(s.browserMarks).map(([sid, list]) => [sid, list.filter((m) => !gone(m))]));
  const used = new Set(Object.values(marks).flatMap((list) => list.map((m) => m.shotId)));
  const shots = Object.fromEntries(Object.entries(s.browserShots).map(([sid, list]) => [sid, list.filter((sh) => used.has(sh.id))]));
  for (const sh of Object.values(s.browserShots).flat()) if (!used.has(sh.id)) forgetCapture(sh.id);
  const open = s.browserNoteOpen;
  const stays = open !== null && Object.values(marks).some((list) => list.some((m) => m.id === open));
  return {
    browserMarks: marks,
    browserShots: shots,
    browserNoteOpen: stays ? open : null
  };
}
function lendShots(shots, a) {
  const list = shots[a.sessionId];
  if (!list?.length) return shots;
  return {
    ...shots,
    [a.sessionId]: list.map((sh) => sh.pageId === a.pageId ? {
      ...sh,
      lent: true
    } : sh)
  };
}
const taken = /* @__PURE__ */ new WeakMap();
function withTaken(s, was) {
  const {
    sessionId,
    marks,
    shots,
    captures: captures2
  } = was;
  const have = new Set((s.browserMarks[sessionId] ?? []).map((m) => m.id));
  if (marks.some((m) => have.has(m.id))) return {};
  shots.forEach((sh, i) => putCapture(sh.id, captures2[i]));
  return {
    browserMarks: {
      ...s.browserMarks,
      [sessionId]: [...s.browserMarks[sessionId] ?? [], ...marks]
    },
    browserShots: {
      ...s.browserShots,
      [sessionId]: [...s.browserShots[sessionId] ?? [], ...shots.map((sh) => ({
        ...sh,
        lent: true
      }))]
    }
  };
}
async function take(set, get, sessionId) {
  const marks = get().browserMarks[sessionId] ?? [];
  if (marks.length === 0) return void 0;
  if (get().browserAnnot?.sessionId === sessionId) get().disarmAnnotate();
  const shots = (get().browserShots[sessionId] ?? []).filter((sh) => marks.some((m) => m.shotId === sh.id));
  const captures2 = shots.map((sh) => settledCapture(sh, stillShows(get(), sh)));
  const ids = new Set(marks.map((m) => m.id));
  set((s) => withoutMarks(s, (m) => ids.has(m.id)));
  const raw2 = await Promise.all(captures2);
  const images = await Promise.all(shots.map((sh, i) => drawn(sh, raw2[i], marks)));
  const part = buildPageNotes(marks, shots, images);
  taken.set(part, {
    sessionId,
    marks,
    shots,
    captures: raw2
  });
  return part;
}
function stillShows(s, shot) {
  const scroll = s.browserScroll[shot.pageId] ?? {
    x: 0,
    y: 0
  };
  return !shot.lent && pageOf(s, shot.pageId)?.url === shot.url && Math.abs(scroll.x - shot.scroll.x) <= 1 && Math.abs(scroll.y - shot.scroll.y) <= 1;
}
async function drawn(shot, image, marks) {
  if (!image) return null;
  const on = marks.flatMap((m, i) => m.shotId === shot.id ? [{
    n: i + 1,
    area: m.kind === "area",
    box: m.box
  }] : []);
  return composeShot(image, shot, on).catch(() => ({
    mediaType: "image/jpeg",
    data: image.jpeg
  }));
}
const sameBox = (a, b) => !!a && a.x === b.x && a.y === b.y && a.width === b.width && a.height === b.height;
function assertNever(value) {
  throw new Error(`Unhandled variant: ${String(value)}`);
}
function taskKind(task, spawningTool) {
  if (spawningTool === "Monitor") return "monitor";
  if (spawningTool === "Workflow" || task?.workflowName) return "workflow";
  if (task?.taskType === void 0) return "subagent";
  switch (task.taskType) {
    case "local_workflow":
      return "workflow";
    case "local_bash":
      return "command";
    case "remote_agent":
      return "remote";
    case "local_agent":
      return "subagent";
    default:
      return assertNever(task.taskType);
  }
}
function taskKindLabel(kind) {
  switch (kind) {
    case "subagent":
      return "Sub-agent";
    case "command":
      return "Lệnh chạy nền";
    case "monitor":
      return "Giám sát";
    case "workflow":
      return "Workflow";
    case "remote":
      return "Agent từ xa";
    default:
      return assertNever(kind);
  }
}
function taskDisplayLabel(task, spawningTool) {
  return task.workflowName ?? taskKindLabel(taskKind(task, spawningTool));
}
function badgeClass(type) {
  const t = (type ?? "").toLowerCase();
  if (t.includes("explore") || t.includes("search")) return "explore";
  if (t.includes("plan") || t.includes("architect")) return "plan";
  if (t.includes("bash") || t.includes("test") || t.includes("command")) return "bash";
  return "general";
}
const STOP_TOOLS = /* @__PURE__ */ new Set(["TaskStop", "KillBash", "KillShell"]);
function isRunCard(card) {
  return card.kind === "task" && !STOP_TOOLS.has(card.tool ?? "");
}
function collectTaskCards(thread, runs) {
  const map = /* @__PURE__ */ new Map();
  const scan = (items) => {
    for (const it of items) {
      if (it.role === "action" && isRunCard(it.card)) map.set(it.card.id, it.card);
    }
  };
  scan(thread);
  for (const items of Object.values(runs)) scan(items);
  return map;
}
function delegatedPrompt(run) {
  const first = run?.find((i) => i.role === "user");
  return first && first.role === "user" ? first.text : void 0;
}
function returnedBy(it) {
  if (it?.role === "assistant") return it.text.trim() ? it.text : void 0;
  if (it?.role === "action" && it.card.tool === "StructuredOutput") return it.card.detail;
  return void 0;
}
function returnedResult(run) {
  if (!run) return void 0;
  for (let i = run.length - 1; i >= 0; i--) {
    const result = returnedBy(run[i]);
    if (result !== void 0) return result;
  }
  return void 0;
}
function taskOutput(thread, runs, taskId) {
  const scan = (items) => {
    for (const it of items) {
      if (it.role === "action" && isRunCard(it.card) && it.card.id === taskId) return it.output.trim() || void 0;
    }
    return void 0;
  };
  return scan(thread) ?? Object.values(runs).map(scan).find(Boolean);
}
function transcriptItems(run) {
  if (!run?.length) return [];
  const firstUser = run.findIndex((i) => i.role === "user");
  if (firstUser === -1) return run;
  return run.filter((_, i) => i !== firstUser);
}
function agentStatusOfCard(card) {
  return card.status === "error" ? "fail" : card.status === "running" ? "run" : "ok";
}
function taskDotStatus(t) {
  const end = taskEndState(t);
  return end === "live" ? "run" : end === "done" ? "ok" : "fail";
}
function buildInfo(card, run, turn = 0) {
  const toolCount = run ? run.filter((i) => i.role === "action").length : 0;
  return {
    taskId: card.id,
    type: card.agentType,
    tool: card.tool,
    task: card.subtitle || "Sub-agent",
    status: agentStatusOfCard(card),
    toolCount,
    steps: run?.length ?? 0,
    hasRun: !!run?.length,
    drillable: true,
    turn
  };
}
function topLevelAgents(thread, runs, tasks) {
  const roster = new RosterBuilder();
  roster.addCards(thread, runs);
  if (tasks) roster.addTasks(Object.values(tasks));
  return roster.build();
}
function taskInfo(t, turn = 0) {
  return {
    taskId: t.taskId,
    type: t.subagentType,
    task: t.description || "Sub-agent",
    status: taskDotStatus(t),
    toolCount: t.usage?.toolUses ?? 0,
    steps: 0,
    hasRun: false,
    drillable: true,
    turn: t.turnOrdinal ?? turn,
    live: t
  };
}
class RosterBuilder {
  rows = [];
  rowByToolUse = /* @__PURE__ */ new Map();
  parentOf = /* @__PURE__ */ new Map();
  turn = 0;
  addCards(thread, runs) {
    for (const it of thread) {
      if (isUserTurnStart(it)) this.turn++;
      if (it.role !== "action" || !isRunCard(it.card)) continue;
      if (it.card.parentId) this.parentOf.set(it.card.id, it.card.parentId);
      else this.addRow(buildInfo(it.card, runs[it.card.id], this.turn), it.card.id);
    }
  }
  addTasks(tasks) {
    for (const t of tasks) if (t.toolUseId && t.parentToolUseId) this.parentOf.set(t.toolUseId, t.parentToolUseId);
    const owned = [];
    for (const t of tasks) {
      const row = t.toolUseId ? this.rowByToolUse.get(t.toolUseId) : void 0;
      if (row) mergeLive(row, t);
      else if (t.toolUseId && this.parentOf.has(t.toolUseId) || t.ownedBySubagent) owned.push(t);
      else this.addRow(taskInfo(t, this.turn), t.toolUseId);
    }
    for (const t of owned) this.fileOwned(t);
  }
  build() {
    return this.rows;
  }
  addRow(info, toolUseId) {
    this.rows.push(info);
    if (toolUseId) this.rowByToolUse.set(toolUseId, info);
  }
  fileOwned(t) {
    const traced = t.toolUseId ? this.ownerRow(t.toolUseId) : void 0;
    const row = traced ?? (t.ownedBySubagent ? this.workflowRunningAt(t.startedAt) : void 0);
    if (!row) this.addRow(taskInfo(t, this.turn), t.toolUseId);
    else if (row.owned) row.owned.push(t);
    else row.owned = [t];
  }
  workflowRunningAt(at) {
    const workflows = this.rows.filter((r) => taskKind(r.live, r.tool) === "workflow");
    const owner = workflowRunningAt(at, workflows.flatMap((r) => r.live ? [r.live] : []));
    return workflows.find((r) => r.live === owner);
  }
  ownerRow(toolUseId) {
    const seen = /* @__PURE__ */ new Set();
    for (let id = this.parentOf.get(toolUseId); id !== void 0 && !seen.has(id); id = this.parentOf.get(id)) {
      const row = this.rowByToolUse.get(id);
      if (row) return row;
      seen.add(id);
    }
    return void 0;
  }
}
function workflowRunningAt(at, workflows) {
  if (at === void 0) return void 0;
  let owner;
  let ownerStart = -Infinity;
  for (const w of workflows) {
    if (w.startedAt === void 0 || w.startedAt > at) continue;
    const end = w.endTime ?? (isTaskLive(w) ? void 0 : w.updatedAt);
    if (end !== void 0 && end < at) continue;
    if (w.startedAt > ownerStart) {
      owner = w;
      ownerStart = w.startedAt;
    }
  }
  return owner;
}
function rosterRowKey(t, tasks) {
  let top = t;
  const seen = /* @__PURE__ */ new Set([t]);
  for (let parent = t.parentToolUseId; parent !== void 0; parent = top.parentToolUseId) {
    const owner = tasks.find((o) => o.toolUseId === parent);
    if (!owner) return parent;
    if (seen.has(owner)) break;
    seen.add(owner);
    top = owner;
  }
  if (top === t && t.ownedBySubagent) top = workflowRunningAt(t.startedAt, tasks.filter((w) => taskKind(w) === "workflow")) ?? t;
  return top.toolUseId ?? top.taskId;
}
function mergeLive(row, t) {
  row.status = taskDotStatus(t);
  row.live = t;
  if (!row.type && t.subagentType) row.type = t.subagentType;
}
function taskLive(data, stack) {
  const currentId = stack[stack.length - 1];
  if (currentId === void 0) return void 0;
  const {
    tasks
  } = data;
  const liveTask = findTask(tasks, currentId);
  const agents = topLevelAgents(data.thread, data.runs, tasks);
  const owned = agents.find((a) => a.taskId === currentId)?.owned ?? [];
  return {
    currentId,
    liveTask,
    liveRunning: isTaskRunning(liveTask),
    agents,
    owned,
    ownedLive: owned.filter(isTaskLive)
  };
}
function subjectOf(kind, type, title, liveTask) {
  if (kind === "subagent" || kind === "remote") return type ?? title;
  return liveTask?.workflowName ?? title;
}
function parentNameOf(data, stack, cards) {
  const parentId = stack[stack.length - 2];
  if (!parentId) return void 0;
  const card = cards.get(parentId);
  return card?.agentType ?? card?.subtitle ?? data.tasks?.[parentId]?.description ?? "task";
}
function isKnownRoot(root, cards, tasks) {
  return root !== void 0 && (cards.has(root) || !!tasks?.[root]);
}
function resultOf(data, live, run) {
  const settled = live.liveTask && !live.liveRunning ? live.liveTask.summary : void 0;
  return returnedResult(run) ?? taskOutput(data.thread, data.runs, live.currentId) ?? settled;
}
function deriveTaskView(data, stack, live = taskLive(data, stack)) {
  if (!live) return void 0;
  const cards = collectTaskCards(data.thread, data.runs);
  if (!isKnownRoot(stack[0], cards, data.tasks)) return void 0;
  const {
    currentId,
    liveTask
  } = live;
  const card = cards.get(currentId);
  const kind = taskKind(liveTask, card?.tool);
  const info = card ? buildInfo(card, data.runs[currentId]) : void 0;
  const type = info?.type ?? liveTask?.subagentType ?? (liveTask ? taskDisplayLabel(liveTask, card?.tool) : void 0);
  const title = info?.task ?? liveTask?.description ?? "Tác vụ nền";
  const subject = subjectOf(kind, type, title, liveTask);
  const shell = kind === "command" || kind === "monitor";
  const run = data.runs[currentId];
  return {
    ...live,
    kind,
    info,
    taskOnly: !card && !!liveTask,
    subject,
    heading: shell ? taskKindLabel(kind) : subject,
    title,
    command: shell ? liveTask?.command : void 0,
    prompt: delegatedPrompt(run) ?? card?.prompt ?? liveTask?.prompt,
    result: resultOf(data, live, run),
    transcript: transcriptItems(run),
    meta: data.meta[currentId],
    parentName: parentNameOf(data, stack, cards)
  };
}
function effortTarget(live) {
  const t = live?.liveTask;
  const id = t ? t.taskType === "local_agent" ? t.taskId : void 0 : live?.currentId;
  return {
    id,
    version: `${t?.status}:${t?.progressAt ?? 0}`
  };
}
const EFFORT_LABEL = {
  low: "Thấp",
  medium: "Trung bình",
  high: "Cao",
  xhigh: "Rất cao",
  max: "Tối đa"
};
function effortLabel(level) {
  return EFFORT_LABEL[level] ?? level;
}
const REDIRECT = {
  claude: (subject, task) => `Chuyển hướng tác vụ nền ${subject} (task_id: ${task.taskId}): `,
  codex: (subject, task) => `Chuyển hướng agent ${subject} (agent: ${task.agentPath ?? task.taskId}): `,
  antigravity: (subject, task) => `Dùng send_message để báo cho sub-agent ${subject} (${task.taskId}): `
};
function redirectPrefill(engine, subject, task) {
  return REDIRECT[engine](subject, task);
}
function shellTask(view) {
  return view.kind === "command" || view.kind === "monitor" ? view.liveTask : void 0;
}
const log = trace("terminal");
const ACK_BATCH = 16 * 1024;
const hosts = /* @__PURE__ */ new Map();
const exitWatchers = /* @__PURE__ */ new Map();
function onTermExit(terminalId, cb) {
  exitWatchers.set(terminalId, cb);
  return () => void exitWatchers.delete(terminalId);
}
const listeners = /* @__PURE__ */ new Set();
const notify = () => listeners.forEach((l) => l());
function subscribeTermHosts(cb) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}
function exitLabel(code) {
  if (code == null) return "Đã thoát";
  return code === 137 ? "Đã thoát (mã 137) · hết bộ nhớ" : `Đã thoát (${code})`;
}
function amberInk() {
  const hex = getComputedStyle(document.documentElement).getPropertyValue("--term-accent").trim();
  const n = parseInt(hex.slice(1), 16);
  return Number.isNaN(n) ? "\x1B[33m" : `\x1B[38;2;${n >> 16};${n >> 8 & 255};${n & 255}m`;
}
function exitLine(code) {
  const clean = code == null || code === 0;
  const words = code === 137 ? "Đã dừng bắt buộc · mã thoát 137 · hết bộ nhớ" : exitLabel(code);
  return `
${clean ? "\x1B[2m" : amberInk()}${words} · đã giữ lại nội dung cuộn[0m
`;
}
function getTermSelection(terminalId) {
  return hosts.get(terminalId)?.selection ?? "";
}
const termHandle = (terminalId) => hosts.get(terminalId)?.handle;
const ack = (terminalId, chars) => window.api.sendPtyInput({
  terminalId,
  kind: "ack",
  chars
});
let binding = {
  listen: () => {
  },
  state: () => {
  },
  exitOf: () => void 0
};
function bindTermHosts(b) {
  binding = b;
}
function draw(terminalId, entry, msg) {
  if (msg.kind === "exit") return writeExit(entry, msg.exitCode);
  if (msg.seq <= entry.seq) return ack(terminalId, msg.data.length);
  entry.seq = msg.seq;
  const n = msg.data.length;
  entry.handle.write(msg.data, () => {
    entry.drawn += n;
    if (entry.drawn < ACK_BATCH) return;
    ack(terminalId, entry.drawn);
    entry.drawn = 0;
  });
}
function writeExit(entry, code) {
  if (entry.ended) return;
  entry.ended = true;
  entry.handle.write(exitLine(code));
}
function dispatch(msg) {
  const {
    terminalId
  } = msg;
  if (msg.kind === "opened" || msg.kind === "reveal") return;
  if (msg.kind === "state") return binding.state(terminalId, {
    busy: msg.busy,
    ...msg.tracked && {
      tracked: msg.tracked
    }
  });
  if (msg.kind === "exit") {
    log("pty.exit", {
      terminalId,
      exitCode: msg.exitCode
    });
    binding.state(terminalId, {
      busy: false,
      exit: {
        code: msg.exitCode
      }
    });
    exitWatchers.get(terminalId)?.(msg.exitCode);
  }
  const entry = hosts.get(terminalId);
  if (!entry) {
    if (msg.kind === "data") ack(terminalId, msg.data.length);
  } else if (entry.queue) entry.queue.push(msg);
  else draw(terminalId, entry, msg);
}
let dispatching = false;
function ensurePtyDispatch() {
  if (dispatching) return;
  dispatching = true;
  binding.listen(dispatch);
}
async function replay(terminalId, entry) {
  const backlog = await window.api.attachTerminal(terminalId).catch(() => null);
  if (hosts.get(terminalId) !== entry) return;
  if (backlog) {
    entry.handle.write(backlog.data);
    entry.seq = backlog.seq;
  }
  const queued = entry.queue ?? [];
  entry.queue = null;
  for (const msg of queued) draw(terminalId, entry, msg);
  const exit = binding.exitOf(terminalId);
  if (exit) writeExit(entry, exit.code);
}
function openHost(terminalId, entry) {
  log("host.create", {
    terminalId
  });
  entry.handle.mount(entry.el);
  entry.unhookKeys = entry.handle.onData((data) => window.api.sendPtyInput({
    terminalId,
    kind: "data",
    data
  }));
  entry.unhookSelection = entry.handle.onSelectionChange(() => {
    entry.selection = entry.handle.getSelection();
    notify();
  });
  void replay(terminalId, entry);
}
function attachHost(terminalId, container, factory, grid) {
  ensurePtyDispatch();
  const existing = hosts.get(terminalId);
  const entry = existing ?? {
    ...newHost(factory),
    ...grid
  };
  hosts.set(terminalId, entry);
  container.appendChild(entry.el);
  if (!existing) openHost(terminalId, entry);
  refitHost(terminalId);
  return entry.handle;
}
function newHost(factory) {
  const el = document.createElement("div");
  el.className = "term-host";
  return {
    el,
    handle: factory(),
    selection: "",
    queue: [],
    seq: 0,
    drawn: 0,
    ended: false,
    cols: 0,
    rows: 0,
    unhookKeys: () => {
    },
    unhookSelection: () => {
    }
  };
}
function detachHost(terminalId, container) {
  const entry = hosts.get(terminalId);
  if (entry && entry.el.parentNode === container) container.removeChild(entry.el);
}
function refitHost(terminalId) {
  const entry = hosts.get(terminalId);
  if (!entry) return;
  const signIn = isSignInTerminal(terminalId);
  const {
    cols,
    rows
  } = entry.handle.fit(signIn ? entry.cols ? {
    cols: entry.cols,
    rows: entry.rows
  } : SIGN_IN_GRID : void 0);
  if (cols <= 0 || rows <= 0 || cols === entry.cols && rows === entry.rows) return;
  entry.cols = cols;
  entry.rows = rows;
  if (signIn) return;
  log("pty.resize", {
    terminalId,
    cols,
    rows
  });
  window.api.sendPtyInput({
    terminalId,
    kind: "resize",
    cols,
    rows
  });
}
function disposeHost(terminalId) {
  const entry = hosts.get(terminalId);
  if (!entry) return;
  log("host.dispose", {
    terminalId
  });
  entry.unhookKeys();
  entry.unhookSelection();
  entry.handle.dispose();
  hosts.delete(terminalId);
  notify();
}
function disposeHostsWhere(drop) {
  for (const terminalId of [...hosts.keys()]) if (drop(terminalId)) disposeHost(terminalId);
}
const quiet = /* @__PURE__ */ new Set();
function showQuietly(terminalId) {
  quiet.add(terminalId);
}
function takeQuiet(terminalId) {
  return quiet.delete(terminalId);
}
function focusHost(terminalId) {
  const entry = hosts.get(terminalId);
  if (!entry) return false;
  entry.handle.focus();
  return true;
}
function hostFocused(terminalId) {
  return hosts.get(terminalId)?.el.contains(document.activeElement) === true;
}
const dispatchPty = dispatch;
const TERM_COL_OPEN = 240;
const TERM_COL_MIN = 200;
const TERM_COL_MAX = 400;
function isAgyModel(model) {
  return model?.startsWith(AGY_PREFIX) ?? false;
}
function agyWireModel(model) {
  if (!isAgyModel(model) || model === AGY_DEFAULT_MODEL) return void 0;
  return model.slice(AGY_PREFIX.length) || void 0;
}
const AGY_INSTALL_CMD = {
  posix: "curl -fsSL https://antigravity.google/cli/install.sh | bash",
  windows: "irm https://antigravity.google/cli/install.ps1 | iex"
};
const AGY_LOGOUT_CMD = "/logout";
const isAgyVerifyReply = (text) => /^\W*verification required\W*$/i.test(text.trim());
export {
  taskStalled as $,
  AGY_LOGOUT_CMD as A,
  stopTasksOnInterrupt as B,
  foldWorkflowPlan as C,
  DragEdge as D,
  foldTaskEvent as E,
  userTurnCount as F,
  historyToThreadItems as G,
  effortTarget as H,
  taskLive as I,
  enginesMixed as J,
  isCodexSession as K,
  asSessionId as L,
  isCodexModel as M,
  codexWireModel as N,
  isAgyModel as O,
  agyWireModel as P,
  effortLabel as Q,
  PLACEMENT_LABEL as R,
  LADDER_ORDER as S,
  TERM_COL_OPEN as T,
  taskKind as U,
  planFor as V,
  taskKindLabel as W,
  isTaskLive as X,
  isStoppedByUser as Y,
  taskElapsedMs as Z,
  taskEndState as _,
  AGY_INSTALL_FAILED as a,
  taskIdleMs as a0,
  isTaskRunning as a1,
  deriveTaskView as a2,
  shellTask as a3,
  taskInfo as a4,
  subscribeTermHosts as a5,
  getTermSelection as a6,
  inFolder as a7,
  runWorktreeOf as a8,
  prefersReducedMotion as a9,
  ensurePtyDispatch as aA,
  isSignInTerminal as aB,
  CLAUDE_INSTALL_FAILED as aC,
  hostFocused as aD,
  PANEL_FLOOR_PX as aa,
  FLOAT_STRIP_PX as ab,
  THREAD_MIN_PX as ac,
  asProjectId as ad,
  CODEX_CREDENTIALS_REJECTED_MESSAGE as ae,
  asWorkspaceId as af,
  bySession as ag,
  redirectPrefill as ah,
  showQuietly as ai,
  CODEX_SIGNED_OUT_MESSAGE as aj,
  CODEX_LOGIN_EXPIRED_MESSAGE as ak,
  isAgyVerifyReply as al,
  newerThanTestedNote as am,
  asGroupId as an,
  captureOf as ao,
  rosterRowKey as ap,
  taskOutcome as aq,
  assertNever as ar,
  isRunCard as as,
  badgeClass as at,
  transcriptItems as au,
  returnedResult as av,
  returnedBy as aw,
  delegatedPrompt as ax,
  focusHost as ay,
  termHandle as az,
  AGY_INSTALL_CMD as b,
  attachHost as c,
  disposeHost as d,
  detachHost as e,
  formatBytes as f,
  create as g,
  bindTermHosts as h,
  disposeHostsWhere as i,
  dispatchPty as j,
  exitLabel as k,
  TERM_COL_MAX as l,
  TERM_COL_MIN as m,
  createBrowserAnnotateSlice as n,
  onTermExit as o,
  createBrowserMenuSlice as p,
  createBrowserPagesSlice as q,
  refitHost as r,
  browserAnnotateEvents as s,
  takeQuiet as t,
  browserMenuEvents as u,
  browserPagesEvents as v,
  browserShownId as w,
  markTaskStopped as x,
  topLevelAgents as y,
  findTask as z
};
