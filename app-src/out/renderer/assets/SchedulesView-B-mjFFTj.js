import { g as compilerRuntimeExports, j as jsxRuntimeExports, x as trace, r as reactExports, A as isMacPlatform, m as isCmdOrCtrl, F as FactDot, l as isComposing, G as ENGINE_NAME } from "./index-DP_3JS2N.js";
import { u as useStore, s as sessionStatus, n as formatClock, p as presetCron, o as shownStatuses, r as runRowSessionIds, q as describeWhen, v as liveRunSession } from "./fileviewer-3jZN5RxJ.js";
import { u as useScheduleActions, v as useRunFacts, w as useRowFocus, x as rowStatus, i as isRepeat, y as whenSummary, z as leadGlyph, D as targetSession, W as WsTile, F as dueWords, G as runLine, H as durWords, I as dayClock, J as useClock, K as scheduleName, L as Switch, M as focusLost, N as focusRowOnMount, O as modesFor, P as ENGINE_MARK, Q as nextRunWords, U as UNATTENDED_WAIT_MS, T as DeleteSheet } from "./index-CcsHZGWf.js";
import { m as menuUnder, K as KebabMark, S as ScheduleMenu, R as RunGlyphMark, P as PlusMark } from "./ScheduleMenu-CY96NT4z.js";
import { p as pressed } from "./toolKeys-DKbRHt9r.js";
import { m as modelShortLabel } from "./newPage-BQLfLZgv.js";
import "./antigravity-C9L8UPkJ.js";
import "./reader-CZPzdkGn.js";
import "./useConfirmKeys-BulFZVo3.js";
import "./ReviewBody-Bb2ORnv6.js";
const LABEL = {
  "sign-in": "Đăng nhập",
  "choose-model": "Chọn mô hình"
};
function signedOut(view) {
  const why = view.held?.kind === "signed-out" ? view.held : view.runs.find((r) => r.why?.kind === "signed-out")?.why;
  return why?.kind === "signed-out" ? why.engine : view.engine ?? "claude";
}
function FixLink(t0) {
  const $ = compilerRuntimeExports.c(8);
  const {
    fix,
    view
  } = t0;
  const openSettings = useStore(_temp$4);
  const act = useScheduleActions();
  let t1;
  if ($[0] !== act || $[1] !== fix || $[2] !== openSettings || $[3] !== view) {
    t1 = (e) => {
      e.stopPropagation();
      if (fix === "sign-in") {
        openSettings(signedOut(view));
      } else {
        act.edit(view);
      }
    };
    $[0] = act;
    $[1] = fix;
    $[2] = openSettings;
    $[3] = view;
    $[4] = t1;
  } else {
    t1 = $[4];
  }
  const t2 = LABEL[fix];
  let t3;
  if ($[5] !== t1 || $[6] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "fix", onClick: t1, children: t2 });
    $[5] = t1;
    $[6] = t2;
    $[7] = t3;
  } else {
    t3 = $[7];
  }
  return t3;
}
function _temp$4(s) {
  return s.openSettings;
}
const log$2 = trace("schedules");
function Where(t0) {
  const $ = compilerRuntimeExports.c(11);
  const {
    view
  } = t0;
  let t1;
  if ($[0] !== view) {
    t1 = (s) => s.projects.find((p) => p.id === view.projectId);
    $[0] = view;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const project = useStore(t1);
  let t2;
  if ($[2] !== project?.workspaceId) {
    t2 = (s_0) => s_0.workspaces.length > 1 ? s_0.workspaces.find((w) => w.id === project?.workspaceId) : void 0;
    $[2] = project?.workspaceId;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  const ws = useStore(t2);
  let t3;
  if ($[4] !== ws) {
    t3 = ws && /* @__PURE__ */ jsxRuntimeExports.jsx(WsTile, { ws, initial: true });
    $[4] = ws;
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  const t4 = project?.name ?? "một dự án đã xóa";
  let t5;
  if ($[6] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "nbt", children: t4 });
    $[6] = t4;
    $[7] = t5;
  } else {
    t5 = $[7];
  }
  let t6;
  if ($[8] !== t3 || $[9] !== t5) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "nb", children: [
      t3,
      t5
    ] });
    $[8] = t3;
    $[9] = t5;
    $[10] = t6;
  } else {
    t6 = $[10];
  }
  return t6;
}
function Lead(t0) {
  const $ = compilerRuntimeExports.c(12);
  const {
    view,
    runSid
  } = t0;
  let t1;
  if ($[0] !== runSid) {
    t1 = (s) => runSid ? sessionStatus(s, runSid) : void 0;
    $[0] = runSid;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const status = useStore(t1);
  let t2;
  if ($[2] !== runSid) {
    t2 = (s_0) => runSid ? s_0.unseen[runSid] ?? false : false;
    $[2] = runSid;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  const unseen = useStore(t2);
  let t3;
  if ($[4] !== status || $[5] !== unseen || $[6] !== view) {
    t3 = leadGlyph(view, status, unseen);
    $[4] = status;
    $[5] = unseen;
    $[6] = view;
    $[7] = t3;
  } else {
    t3 = $[7];
  }
  const glyph = t3;
  let t4;
  if ($[8] !== glyph) {
    t4 = glyph && /* @__PURE__ */ jsxRuntimeExports.jsx(RunGlyphMark, { glyph });
    $[8] = glyph;
    $[9] = t4;
  } else {
    t4 = $[9];
  }
  let t5;
  if ($[10] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gl", children: t4 });
    $[10] = t4;
    $[11] = t5;
  } else {
    t5 = $[11];
  }
  return t5;
}
function RowName(t0) {
  const $ = compilerRuntimeExports.c(13);
  const {
    view
  } = t0;
  let t1;
  if ($[0] !== view.target) {
    t1 = targetSession(view.target);
    $[0] = view.target;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const sid = t1;
  let t2;
  if ($[2] !== sid) {
    t2 = (s) => sid ? s.sessions.find((x) => x.id === sid)?.title : void 0;
    $[2] = sid;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  const session = useStore(t2);
  let t3;
  if ($[4] !== session || $[5] !== view) {
    t3 = isRepeat(view) ? session ?? "Một phiên đã xóa" : view.name;
    $[4] = session;
    $[5] = view;
    $[6] = t3;
  } else {
    t3 = $[6];
  }
  const name = t3;
  let t4;
  if ($[7] !== name || $[8] !== view) {
    t4 = isRepeat(view) ? void 0 : name;
    $[7] = name;
    $[8] = view;
    $[9] = t4;
  } else {
    t4 = $[9];
  }
  let t5;
  if ($[10] !== name || $[11] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "nm", "data-tip": t4, children: name });
    $[10] = name;
    $[11] = t4;
    $[12] = t5;
  } else {
    t5 = $[12];
  }
  return t5;
}
function StatusCell(t0) {
  const $ = compilerRuntimeExports.c(17);
  const {
    status,
    view,
    onResume
  } = t0;
  if (!view.enabled) {
    let t12;
    if ($[0] !== onResume) {
      t12 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "b", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn resume", onClick: (e) => {
        e.stopPropagation();
        onResume();
      }, children: "Tiếp tục" }) });
      $[0] = onResume;
      $[1] = t12;
    } else {
      t12 = $[1];
    }
    return t12;
  }
  if (status.kind === "none") {
    let t12;
    if ($[2] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t12 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "b" });
      $[2] = t12;
    } else {
      t12 = $[2];
    }
    return t12;
  }
  if (status.kind === "next") {
    let t12;
    if ($[3] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t12 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "k", children: "Tiếp theo" });
      $[3] = t12;
    } else {
      t12 = $[3];
    }
    let t22;
    if ($[4] !== status.text || $[5] !== status.title) {
      t22 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "b", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "when", "data-tip": status.title, children: [
        t12,
        status.text
      ] }) });
      $[4] = status.text;
      $[5] = status.title;
      $[6] = t22;
    } else {
      t22 = $[6];
    }
    return t22;
  }
  const cls = `sch-out${status.need ? " need" : ""}${status.fail ? " fail" : ""}`;
  let t1;
  if ($[7] !== status.fix || $[8] !== view) {
    t1 = status.fix && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(FactDot, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FixLink, { fix: status.fix, view })
    ] });
    $[7] = status.fix;
    $[8] = view;
    $[9] = t1;
  } else {
    t1 = $[9];
  }
  let t2;
  if ($[10] !== status.text || $[11] !== t1) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
      status.text,
      t1
    ] });
    $[10] = status.text;
    $[11] = t1;
    $[12] = t2;
  } else {
    t2 = $[12];
  }
  let t3;
  if ($[13] !== cls || $[14] !== status.title || $[15] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "b", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cls, "data-tip": status.title, children: t2 }) });
    $[13] = cls;
    $[14] = status.title;
    $[15] = t2;
    $[16] = t3;
  } else {
    t3 = $[16];
  }
  return t3;
}
function stepFocus(from, dir) {
  const rows = Array.from(from.closest(".sch-view")?.querySelectorAll(".sch-row") ?? []);
  rows[rows.indexOf(from) + dir]?.focus();
}
function ScheduleRow(t0) {
  const $ = compilerRuntimeExports.c(60);
  const {
    view,
    now,
    runSid,
    onDelete
  } = t0;
  const openSchedules = useStore(_temp$3);
  const act = useScheduleActions();
  const facts = useRunFacts(view);
  const [menu, setMenu] = reactExports.useState(null);
  const more = reactExports.useRef(null);
  const ref = reactExports.useRef(null);
  useRowFocus(view.id, ref);
  let t1;
  if ($[0] !== facts || $[1] !== now || $[2] !== view) {
    t1 = rowStatus(view, {
      live: facts,
      needTitle: facts.needTitle,
      now
    });
    $[0] = facts;
    $[1] = now;
    $[2] = view;
    $[3] = t1;
  } else {
    t1 = $[3];
  }
  const status = t1;
  let t2;
  if ($[4] !== act || $[5] !== openSchedules || $[6] !== view) {
    t2 = () => {
      log$2("open", {
        id: view.id,
        repeat: isRepeat(view)
      });
      if (isRepeat(view)) {
        act.openRepeat(view);
      } else {
        openSchedules(view.id);
      }
    };
    $[4] = act;
    $[5] = openSchedules;
    $[6] = view;
    $[7] = t2;
  } else {
    t2 = $[7];
  }
  const open = t2;
  let t3;
  if ($[8] !== act || $[9] !== onDelete || $[10] !== open || $[11] !== view) {
    t3 = (e) => {
      const row = e.currentTarget;
      if (e.target !== row) {
        return;
      }
      const run = rowKey(e, {
        ArrowDown: () => stepFocus(row, 1),
        ArrowUp: () => stepFocus(row, -1),
        Enter: open,
        " ": () => act.setEnabled(view, !view.enabled),
        Delete: () => onDelete(view)
      });
      if (!run) {
        return;
      }
      e.preventDefault();
      run();
    };
    $[8] = act;
    $[9] = onDelete;
    $[10] = open;
    $[11] = view;
    $[12] = t3;
  } else {
    t3 = $[12];
  }
  const onKey = t3;
  const t4 = `sch-row${view.enabled ? "" : " paused"}${menu ? " menu-on" : ""}`;
  const t5 = isRepeat(view) ? view.prompt : void 0;
  let t6;
  if ($[13] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t6 = (e_0) => {
      e_0.preventDefault();
      setMenu({
        x: e_0.clientX,
        y: e_0.clientY
      });
    };
    $[13] = t6;
  } else {
    t6 = $[13];
  }
  let t7;
  if ($[14] !== runSid || $[15] !== view) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx(Lead, { view, runSid });
    $[14] = runSid;
    $[15] = view;
    $[16] = t7;
  } else {
    t7 = $[16];
  }
  let t8;
  if ($[17] !== view) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx(RowName, { view });
    $[17] = view;
    $[18] = t8;
  } else {
    t8 = $[18];
  }
  let t9;
  if ($[19] !== now || $[20] !== view) {
    t9 = whenSummary(view, now);
    $[19] = now;
    $[20] = view;
    $[21] = t9;
  } else {
    t9 = $[21];
  }
  let t10;
  if ($[22] !== t9) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t9 });
    $[22] = t9;
    $[23] = t10;
  } else {
    t10 = $[23];
  }
  let t11;
  if ($[24] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "dot", children: "·" });
    $[24] = t11;
  } else {
    t11 = $[24];
  }
  let t12;
  if ($[25] !== view) {
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsx(Where, { view });
    $[25] = view;
    $[26] = t12;
  } else {
    t12 = $[26];
  }
  let t13;
  if ($[27] !== t10 || $[28] !== t12) {
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "sub", children: [
      t10,
      t11,
      t12
    ] });
    $[27] = t10;
    $[28] = t12;
    $[29] = t13;
  } else {
    t13 = $[29];
  }
  let t14;
  if ($[30] !== t13 || $[31] !== t8) {
    t14 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "a", children: [
      t8,
      t13
    ] });
    $[30] = t13;
    $[31] = t8;
    $[32] = t14;
  } else {
    t14 = $[32];
  }
  let t15;
  if ($[33] !== act || $[34] !== view) {
    t15 = () => act.setEnabled(view, true);
    $[33] = act;
    $[34] = view;
    $[35] = t15;
  } else {
    t15 = $[35];
  }
  let t16;
  if ($[36] !== status || $[37] !== t15 || $[38] !== view) {
    t16 = /* @__PURE__ */ jsxRuntimeExports.jsx(StatusCell, { status, view, onResume: t15 });
    $[36] = status;
    $[37] = t15;
    $[38] = view;
    $[39] = t16;
  } else {
    t16 = $[39];
  }
  const t17 = !!menu;
  let t18;
  if ($[40] !== menu) {
    t18 = (e_1) => {
      e_1.stopPropagation();
      setMenu(menu ? null : menuUnder(e_1.currentTarget));
    };
    $[40] = menu;
    $[41] = t18;
  } else {
    t18 = $[41];
  }
  let t19;
  if ($[42] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t19 = /* @__PURE__ */ jsxRuntimeExports.jsx(KebabMark, {});
    $[42] = t19;
  } else {
    t19 = $[42];
  }
  let t20;
  if ($[43] !== t17 || $[44] !== t18) {
    t20 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { ref: more, type: "button", className: "more", "aria-label": "Nhiều hơn", "data-tip": "Nhiều hơn", "aria-haspopup": "menu", "aria-expanded": t17, onClick: t18, children: t19 });
    $[43] = t17;
    $[44] = t18;
    $[45] = t20;
  } else {
    t20 = $[45];
  }
  let t21;
  if ($[46] !== menu || $[47] !== onDelete || $[48] !== view) {
    t21 = menu && /* @__PURE__ */ jsxRuntimeExports.jsx(ScheduleMenu, { view, pos: menu, trigger: more, onClose: () => setMenu(null), onDelete: () => onDelete(view) });
    $[46] = menu;
    $[47] = onDelete;
    $[48] = view;
    $[49] = t21;
  } else {
    t21 = $[49];
  }
  let t22;
  if ($[50] !== onKey || $[51] !== open || $[52] !== t14 || $[53] !== t16 || $[54] !== t20 || $[55] !== t21 || $[56] !== t4 || $[57] !== t5 || $[58] !== t7) {
    t22 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref, className: t4, tabIndex: 0, "data-tip": t5, onClick: open, onKeyDown: onKey, onContextMenu: t6, children: [
      t7,
      t14,
      t16,
      t20,
      t21
    ] });
    $[50] = onKey;
    $[51] = open;
    $[52] = t14;
    $[53] = t16;
    $[54] = t20;
    $[55] = t21;
    $[56] = t4;
    $[57] = t5;
    $[58] = t7;
    $[59] = t22;
  } else {
    t22 = $[59];
  }
  return t22;
}
function _temp$3(s) {
  return s.openSchedules;
}
function rowKey(e, keys) {
  if (e.key === "Backspace") return isMacPlatform() && isCmdOrCtrl(e) ? keys.Delete : void 0;
  if (e.metaKey || e.ctrlKey || e.altKey) return void 0;
  return keys[e.key];
}
const log$1 = trace("schedules");
const RUNS_SHOWN = 10;
const REASON_TAG = {
  "catch-up": "catch-up",
  "run-now": "bởi bạn"
};
const TONE_CLASS = {
  reply: "how rep",
  need: "how need",
  fact: "how"
};
function duration(run, now) {
  if (run.endedAt !== void 0) return durWords(run.endedAt - run.firedAt);
  return run.outcome === "running" ? durWords(now - run.firedAt) : "";
}
function openWord(exists, reply, unfolded) {
  if (exists) return "mở ↦";
  if (!reply) return "";
  return unfolded ? "phản hồi ▴" : "phản hồi ▾";
}
function rowTitle(run, line, reply, now) {
  if (run.reason === "catch-up") return `Chạy bù cho ${dayClock(run.scheduledFor, now)}`;
  return reply ? "Phiên không còn; phản hồi được giữ lại" : line.title;
}
function runRowModel(run, live, f) {
  const line = runLine(run, live, f.newest);
  const reply = f.exists ? void 0 : run.reply ?? run.gist;
  return {
    line,
    reply,
    go: f.exists || !!reply,
    open: openWord(f.exists, reply, f.unfolded),
    title: rowTitle(run, line, reply, f.now),
    at: run.reason === "catch-up" ? run.firedAt : run.scheduledFor,
    dur: duration(run, f.now)
  };
}
function HowCell(t0) {
  const $ = compilerRuntimeExports.c(11);
  const {
    task,
    run,
    line,
    needTitle
  } = t0;
  const tag = REASON_TAG[run.reason];
  const t1 = TONE_CLASS[line.tone];
  const t2 = line.tone === "need" ? needTitle : void 0;
  let t3;
  if ($[0] !== tag) {
    t3 = tag && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tagc", children: tag });
    $[0] = tag;
    $[1] = t3;
  } else {
    t3 = $[1];
  }
  let t4;
  if ($[2] !== line.fix || $[3] !== task) {
    t4 = line.fix && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(FactDot, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FixLink, { fix: line.fix, view: task })
    ] });
    $[2] = line.fix;
    $[3] = task;
    $[4] = t4;
  } else {
    t4 = $[4];
  }
  let t5;
  if ($[5] !== line.text || $[6] !== t1 || $[7] !== t2 || $[8] !== t3 || $[9] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: t1, "data-tip": t2, children: [
      t3,
      line.text,
      t4
    ] });
    $[5] = line.text;
    $[6] = t1;
    $[7] = t2;
    $[8] = t3;
    $[9] = t4;
    $[10] = t5;
  } else {
    t5 = $[10];
  }
  return t5;
}
function useRunSession(sid) {
  const $ = compilerRuntimeExports.c(2);
  let t0;
  if ($[0] !== sid) {
    t0 = (s) => {
      if (s.sessions.some((x) => x.id === sid)) {
        return "live";
      }
      return s.archivedSessions.some((x_0) => x_0.id === sid) ? "archived" : null;
    };
    $[0] = sid;
    $[1] = t0;
  } else {
    t0 = $[1];
  }
  return useStore(t0);
}
function RunRow(t0) {
  const $ = compilerRuntimeExports.c(60);
  const {
    task,
    run,
    now,
    newest,
    needTitle
  } = t0;
  const openSession = useStore(_temp$2);
  const openSearchHit = useStore(_temp2$2);
  const sid = run.sessionId ?? "";
  const session = useRunSession(sid);
  const exists = session !== null;
  let t1;
  if ($[0] !== sid) {
    t1 = (s_1) => sessionStatus(s_1, sid);
    $[0] = sid;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const status = useStore(t1);
  let t2;
  if ($[2] !== sid) {
    t2 = (s_2) => s_2.unseen[sid] ?? false;
    $[2] = sid;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  const unseen = useStore(t2);
  const [unfolded, setUnfolded] = reactExports.useState(false);
  let m;
  let t10;
  let t11;
  let t12;
  let t3;
  let t4;
  let t5;
  let t6;
  let t7;
  let t8;
  let t9;
  if ($[4] !== exists || $[5] !== newest || $[6] !== now || $[7] !== openSearchHit || $[8] !== openSession || $[9] !== run || $[10] !== session || $[11] !== sid || $[12] !== status || $[13] !== task || $[14] !== unfolded || $[15] !== unseen) {
    m = runRowModel(run, {
      status,
      unseen
    }, {
      now,
      exists,
      newest,
      unfolded
    });
    const act = () => {
      if (!m.go) {
        return;
      }
      log$1("run-open", {
        taskId: task.id,
        runId: run.id,
        kept: !exists,
        archived: session === "archived"
      });
      if (session === "archived") {
        openSearchHit(sid);
      } else {
        if (exists) {
          openSession(sid);
        } else {
          setUnfolded(_temp3$2);
        }
      }
    };
    t5 = m.go ? "rn go" : "rn";
    t6 = m.go ? "button" : void 0;
    t7 = m.go ? 0 : void 0;
    t8 = m.reply ? unfolded : void 0;
    t9 = m.title;
    t10 = act;
    if ($[27] !== act) {
      t11 = (e) => {
        if (e.key !== "Enter" && e.key !== " " || e.target !== e.currentTarget) {
          return;
        }
        e.preventDefault();
        act();
      };
      $[27] = act;
      $[28] = t11;
    } else {
      t11 = $[28];
    }
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gl", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RunGlyphMark, { glyph: m.line.glyph }) });
    t3 = "t";
    t4 = dueWords(m.at, now);
    $[4] = exists;
    $[5] = newest;
    $[6] = now;
    $[7] = openSearchHit;
    $[8] = openSession;
    $[9] = run;
    $[10] = session;
    $[11] = sid;
    $[12] = status;
    $[13] = task;
    $[14] = unfolded;
    $[15] = unseen;
    $[16] = m;
    $[17] = t10;
    $[18] = t11;
    $[19] = t12;
    $[20] = t3;
    $[21] = t4;
    $[22] = t5;
    $[23] = t6;
    $[24] = t7;
    $[25] = t8;
    $[26] = t9;
  } else {
    m = $[16];
    t10 = $[17];
    t11 = $[18];
    t12 = $[19];
    t3 = $[20];
    t4 = $[21];
    t5 = $[22];
    t6 = $[23];
    t7 = $[24];
    t8 = $[25];
    t9 = $[26];
  }
  let t13;
  if ($[29] !== t3 || $[30] !== t4) {
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: t3, children: t4 });
    $[29] = t3;
    $[30] = t4;
    $[31] = t13;
  } else {
    t13 = $[31];
  }
  let t14;
  if ($[32] !== m.line || $[33] !== needTitle || $[34] !== run || $[35] !== task) {
    t14 = /* @__PURE__ */ jsxRuntimeExports.jsx(HowCell, { task, run, line: m.line, needTitle });
    $[32] = m.line;
    $[33] = needTitle;
    $[34] = run;
    $[35] = task;
    $[36] = t14;
  } else {
    t14 = $[36];
  }
  let t15;
  if ($[37] !== m.dur) {
    t15 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "dur", children: m.dur });
    $[37] = m.dur;
    $[38] = t15;
  } else {
    t15 = $[38];
  }
  let t16;
  if ($[39] !== m.open) {
    t16 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "open", children: m.open });
    $[39] = m.open;
    $[40] = t16;
  } else {
    t16 = $[40];
  }
  let t17;
  if ($[41] !== t10 || $[42] !== t11 || $[43] !== t12 || $[44] !== t13 || $[45] !== t14 || $[46] !== t15 || $[47] !== t16 || $[48] !== t5 || $[49] !== t6 || $[50] !== t7 || $[51] !== t8 || $[52] !== t9) {
    t17 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t5, role: t6, tabIndex: t7, "aria-expanded": t8, "data-tip": t9, onClick: t10, onKeyDown: t11, children: [
      t12,
      t13,
      t14,
      t15,
      t16
    ] });
    $[41] = t10;
    $[42] = t11;
    $[43] = t12;
    $[44] = t13;
    $[45] = t14;
    $[46] = t15;
    $[47] = t16;
    $[48] = t5;
    $[49] = t6;
    $[50] = t7;
    $[51] = t8;
    $[52] = t9;
    $[53] = t17;
  } else {
    t17 = $[53];
  }
  let t18;
  if ($[54] !== m.reply || $[55] !== unfolded) {
    t18 = unfolded && m.reply && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rn-reply", children: m.reply });
    $[54] = m.reply;
    $[55] = unfolded;
    $[56] = t18;
  } else {
    t18 = $[56];
  }
  let t19;
  if ($[57] !== t17 || $[58] !== t18) {
    t19 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t17,
      t18
    ] });
    $[57] = t17;
    $[58] = t18;
    $[59] = t19;
  } else {
    t19 = $[59];
  }
  return t19;
}
function _temp3$2(u) {
  return !u;
}
function _temp2$2(s_0) {
  return s_0.openSearchHit;
}
function _temp$2(s) {
  return s.openSession;
}
function RunsTable(t0) {
  const $ = compilerRuntimeExports.c(8);
  const {
    task,
    now,
    needTitle
  } = t0;
  let t1;
  let t2;
  if ($[0] !== needTitle || $[1] !== now || $[2] !== task) {
    const runs = task.runs.slice(0, RUNS_SHOWN);
    const newest = runs.find(_temp4$2)?.id;
    t1 = "runs";
    t2 = runs.map((run) => /* @__PURE__ */ jsxRuntimeExports.jsx(RunRow, { task, run, now, newest: run.id === newest, needTitle: run.outcome === "running" ? needTitle : void 0 }, run.id));
    $[0] = needTitle;
    $[1] = now;
    $[2] = task;
    $[3] = t1;
    $[4] = t2;
  } else {
    t1 = $[3];
    t2 = $[4];
  }
  let t3;
  if ($[5] !== t1 || $[6] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: t1, children: t2 });
    $[5] = t1;
    $[6] = t2;
    $[7] = t3;
  } else {
    t3 = $[7];
  }
  return t3;
}
function _temp4$2(r) {
  return r.outcome !== "running";
}
const OVERLAY = '.exit-scrim, .modal-overlay, [aria-modal="true"], .rail-menu';
function overlayOpen() {
  const s = useStore.getState();
  return !!(s.commandPalette || s.settingsOpen || s.mcpOpen || s.quitSheet || s.glance) || !!document.querySelector(OVERLAY);
}
function useBackKeys(back) {
  const $ = compilerRuntimeExports.c(3);
  let t0;
  let t1;
  if ($[0] !== back) {
    t0 = () => {
      const onKey = (e) => {
        const esc = e.key === "Escape" && !e.ctrlKey && !e.metaKey;
        if (!(esc || pressed("browserBack", e)) || e.defaultPrevented || isComposing(e) || overlayOpen()) {
          return;
        }
        if (e.target?.closest?.('input, textarea, select, [contenteditable="true"]')) {
          return;
        }
        e.preventDefault();
        back();
      };
      document.addEventListener("keydown", onKey);
      return () => document.removeEventListener("keydown", onKey);
    };
    t1 = [back];
    $[0] = back;
    $[1] = t0;
    $[2] = t1;
  } else {
    t0 = $[1];
    t1 = $[2];
  }
  reactExports.useEffect(t0, t1);
}
function Facts(t0) {
  const $ = compilerRuntimeExports.c(32);
  const {
    task,
    now
  } = t0;
  let t1;
  if ($[0] !== task.projectId) {
    t1 = (s) => s.projects.find((p) => p.id === task.projectId)?.name;
    $[0] = task.projectId;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const project = useStore(t1);
  const models = useStore(_temp$1);
  let t2;
  if ($[2] !== task.target) {
    t2 = targetSession(task.target);
    $[2] = task.target;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  const sid = t2;
  let t3;
  if ($[4] !== sid) {
    t3 = (s_1) => sid ? s_1.sessions.find((x) => x.id === sid) : void 0;
    $[4] = sid;
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  const session = useStore(t3);
  const engine = task.engine ?? "claude";
  const Mark = ENGINE_MARK[engine];
  let t4;
  if ($[6] !== engine || $[7] !== task.permissionMode) {
    t4 = modesFor(engine).find((m) => m.value === task.permissionMode)?.short;
    $[6] = engine;
    $[7] = task.permissionMode;
    $[8] = t4;
  } else {
    t4 = $[8];
  }
  const mode = t4;
  let t5;
  if ($[9] !== now || $[10] !== task) {
    t5 = whenSummary(task, now);
    $[9] = now;
    $[10] = task;
    $[11] = t5;
  } else {
    t5 = $[11];
  }
  let t6;
  if ($[12] !== project || $[13] !== session?.title || $[14] !== task) {
    t6 = isRepeat(task) ? `trong ${session?.title ?? "một phiên"}` : project;
    $[12] = project;
    $[13] = session?.title;
    $[14] = task;
    $[15] = t6;
  } else {
    t6 = $[15];
  }
  let t7;
  if ($[16] !== t5 || $[17] !== t6) {
    t7 = [t5, t6];
    $[16] = t5;
    $[17] = t6;
    $[18] = t7;
  } else {
    t7 = $[18];
  }
  const parts = t7;
  let t8;
  if ($[19] !== parts) {
    t8 = parts.filter(Boolean).map(_temp2$1);
    $[19] = parts;
    $[20] = t8;
  } else {
    t8 = $[20];
  }
  let t9;
  if ($[21] !== Mark || $[22] !== engine || $[23] !== models || $[24] !== task.model) {
    t9 = task.model && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "fact", "data-tip": ENGINE_NAME[engine], children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Mark, { className: "em", "aria-hidden": "true" }),
      modelShortLabel(task.model, models)
    ] });
    $[21] = Mark;
    $[22] = engine;
    $[23] = models;
    $[24] = task.model;
    $[25] = t9;
  } else {
    t9 = $[25];
  }
  let t10;
  if ($[26] !== mode) {
    t10 = mode && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "fact", children: mode });
    $[26] = mode;
    $[27] = t10;
  } else {
    t10 = $[27];
  }
  let t11;
  if ($[28] !== t10 || $[29] !== t8 || $[30] !== t9) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tk-meta", children: [
      t8,
      t9,
      t10
    ] });
    $[28] = t10;
    $[29] = t8;
    $[30] = t9;
    $[31] = t11;
  } else {
    t11 = $[31];
  }
  return t11;
}
function _temp2$1(p_0, i) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "fact", children: p_0 }, i);
}
function _temp$1(s_0) {
  return s_0.supportedModels;
}
function heldWords(held) {
  if (held?.kind !== "usage-limit") return void 0;
  return held.resetsAt ? `chờ đặt lại hạn mức lúc ${formatClock(held.resetsAt)}` : "chờ đặt lại hạn mức sử dụng";
}
function nowState(task, facts) {
  const run = task.running ? task.runs.find((r) => r.outcome === "running") : void 0;
  const waits = facts.status === "awaiting-permission" || facts.status === "awaiting-input";
  if (run && waits) {
    const since = facts.needAt === void 0 ? "" : ` từ ${formatClock(facts.needAt - UNATTENDED_WAIT_MS)}`;
    return {
      glyph: facts.status === "awaiting-permission" ? "perm" : "ask",
      text: `Cần bạn xử lý${since}`,
      need: true,
      title: facts.needTitle
    };
  }
  if (run) return {
    glyph: "run",
    text: `Đang chạy từ ${formatClock(run.firedAt)}`
  };
  if (task.held?.kind === "signed-out") return {
    glyph: "x",
    text: "Đã đăng xuất",
    fix: "sign-in",
    title: `${ENGINE_NAME[task.held.engine]} đã đăng xuất`
  };
  return null;
}
function NowLine(t0) {
  const $ = compilerRuntimeExports.c(25);
  const {
    task,
    now,
    facts
  } = t0;
  let t1;
  if ($[0] !== facts || $[1] !== task) {
    t1 = nowState(task, facts);
    $[0] = facts;
    $[1] = task;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  const state = t1;
  let t2;
  if ($[3] !== task.held) {
    t2 = heldWords(task.held);
    $[3] = task.held;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  const held = t2;
  let t3;
  if ($[5] !== now || $[6] !== state || $[7] !== task.nextFireAt) {
    t3 = task.nextFireAt === null ? void 0 : `${state ? "next" : "Tiếp theo"} chạy ${nextRunWords(task.nextFireAt, now)}`;
    $[5] = now;
    $[6] = state;
    $[7] = task.nextFireAt;
    $[8] = t3;
  } else {
    t3 = $[8];
  }
  const next = t3;
  if (!state && !next) {
    return null;
  }
  let t4;
  if ($[9] !== state || $[10] !== task) {
    t4 = state && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `now${state.need ? " need" : ""}`, "data-tip": state.title, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(RunGlyphMark, { glyph: state.glyph }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        state.text,
        state.fix && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(FactDot, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FixLink, { fix: state.fix, view: task })
        ] })
      ] })
    ] });
    $[9] = state;
    $[10] = task;
    $[11] = t4;
  } else {
    t4 = $[11];
  }
  let t5;
  if ($[12] !== next || $[13] !== state) {
    t5 = state && next && /* @__PURE__ */ jsxRuntimeExports.jsx(FactDot, {});
    $[12] = next;
    $[13] = state;
    $[14] = t5;
  } else {
    t5 = $[14];
  }
  let t6;
  if ($[15] !== held || $[16] !== next) {
    t6 = next && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-tip": held ? "Các lần chạy sẽ đợi đến lúc đó" : void 0, children: next });
    $[15] = held;
    $[16] = next;
    $[17] = t6;
  } else {
    t6 = $[17];
  }
  let t7;
  if ($[18] !== held) {
    t7 = held && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(FactDot, {}),
      held
    ] });
    $[18] = held;
    $[19] = t7;
  } else {
    t7 = $[19];
  }
  let t8;
  if ($[20] !== t4 || $[21] !== t5 || $[22] !== t6 || $[23] !== t7) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tk-next", children: [
      t4,
      t5,
      t6,
      t7
    ] });
    $[20] = t4;
    $[21] = t5;
    $[22] = t6;
    $[23] = t7;
    $[24] = t8;
  } else {
    t8 = $[24];
  }
  return t8;
}
function TaskPage(t0) {
  const $ = compilerRuntimeExports.c(64);
  const {
    task,
    onDelete
  } = t0;
  const openSchedules = useStore(_temp3$1);
  const setEnabled = useStore(_temp4$1);
  const act = useScheduleActions();
  const facts = useRunFacts(task);
  const now = useClock();
  const [menu, setMenu] = reactExports.useState(null);
  const more = reactExports.useRef(null);
  const page = reactExports.useRef(null);
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = () => {
      if (focusLost()) {
        page.current?.focus();
      }
    };
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  let t2;
  if ($[1] !== task.id) {
    t2 = [task.id];
    $[1] = task.id;
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  reactExports.useEffect(t1, t2);
  let t3;
  if ($[3] !== openSchedules || $[4] !== task.id) {
    t3 = () => {
      focusRowOnMount(task.id);
      openSchedules(null);
    };
    $[3] = openSchedules;
    $[4] = task.id;
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  const back = t3;
  useBackKeys(back);
  let t4;
  if ($[6] !== task) {
    t4 = scheduleName(task);
    $[6] = task;
    $[7] = t4;
  } else {
    t4 = $[7];
  }
  const name = t4;
  let t5;
  if ($[8] !== name) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { ref: page, tabIndex: -1, "data-tip": name, children: name });
    $[8] = name;
    $[9] = t5;
  } else {
    t5 = $[9];
  }
  let t6;
  if ($[10] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sp" });
    $[10] = t6;
  } else {
    t6 = $[10];
  }
  const t7 = task.enabled ? "Bật" : "Đã tạm dừng";
  let t8;
  if ($[11] !== setEnabled || $[12] !== task.id) {
    t8 = (on) => void setEnabled(task.id, on);
    $[11] = setEnabled;
    $[12] = task.id;
    $[13] = t8;
  } else {
    t8 = $[13];
  }
  const t9 = `${name} đang ${task.enabled ? "on" : "paused"}`;
  let t10;
  if ($[14] !== t8 || $[15] !== t9 || $[16] !== task.enabled) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { on: task.enabled, onChange: t8, ariaLabel: t9 });
    $[14] = t8;
    $[15] = t9;
    $[16] = task.enabled;
    $[17] = t10;
  } else {
    t10 = $[17];
  }
  let t11;
  if ($[18] !== t10 || $[19] !== t7) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "on-lbl", children: [
      t7,
      t10
    ] });
    $[18] = t10;
    $[19] = t7;
    $[20] = t11;
  } else {
    t11 = $[20];
  }
  let t12;
  if ($[21] !== act || $[22] !== task) {
    t12 = !isRepeat(task) && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn", onClick: () => act.runNow(task), children: task.running ? "Mở lần chạy" : "Chạy ngay" });
    $[21] = act;
    $[22] = task;
    $[23] = t12;
  } else {
    t12 = $[23];
  }
  let t13;
  if ($[24] !== act || $[25] !== task) {
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn", onClick: () => act.edit(task), children: "Chỉnh sửa" });
    $[24] = act;
    $[25] = task;
    $[26] = t13;
  } else {
    t13 = $[26];
  }
  const t14 = !!menu;
  let t15;
  if ($[27] !== menu) {
    t15 = (e) => setMenu(menu ? null : menuUnder(e.currentTarget));
    $[27] = menu;
    $[28] = t15;
  } else {
    t15 = $[28];
  }
  let t16;
  if ($[29] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t16 = /* @__PURE__ */ jsxRuntimeExports.jsx(KebabMark, {});
    $[29] = t16;
  } else {
    t16 = $[29];
  }
  let t17;
  if ($[30] !== t14 || $[31] !== t15) {
    t17 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { ref: more, type: "button", className: "btn icob", "aria-label": "Nhiều hơn", "data-tip": "Nhiều hơn", "aria-haspopup": "menu", "aria-expanded": t14, onClick: t15, children: t16 });
    $[30] = t14;
    $[31] = t15;
    $[32] = t17;
  } else {
    t17 = $[32];
  }
  let t18;
  if ($[33] !== t11 || $[34] !== t12 || $[35] !== t13 || $[36] !== t17 || $[37] !== t5) {
    t18 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tk-head", children: [
      t5,
      t6,
      t11,
      t12,
      t13,
      t17
    ] });
    $[33] = t11;
    $[34] = t12;
    $[35] = t13;
    $[36] = t17;
    $[37] = t5;
    $[38] = t18;
  } else {
    t18 = $[38];
  }
  let t19;
  if ($[39] !== now || $[40] !== task) {
    t19 = /* @__PURE__ */ jsxRuntimeExports.jsx(Facts, { task, now });
    $[39] = now;
    $[40] = task;
    $[41] = t19;
  } else {
    t19 = $[41];
  }
  let t20;
  if ($[42] !== facts || $[43] !== now || $[44] !== task) {
    t20 = /* @__PURE__ */ jsxRuntimeExports.jsx(NowLine, { task, now, facts });
    $[42] = facts;
    $[43] = now;
    $[44] = task;
    $[45] = t20;
  } else {
    t20 = $[45];
  }
  let t21;
  if ($[46] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t21 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tk-lbl", children: "Prompt" });
    $[46] = t21;
  } else {
    t21 = $[46];
  }
  let t22;
  if ($[47] !== task.prompt) {
    t22 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tk-prompt", children: task.prompt });
    $[47] = task.prompt;
    $[48] = t22;
  } else {
    t22 = $[48];
  }
  let t23;
  if ($[49] !== facts || $[50] !== now || $[51] !== task) {
    t23 = task.runs.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tk-lbl", children: "Chạy" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(RunsTable, { task, now, needTitle: facts.needTitle })
    ] });
    $[49] = facts;
    $[50] = now;
    $[51] = task;
    $[52] = t23;
  } else {
    t23 = $[52];
  }
  let t24;
  if ($[53] !== menu || $[54] !== onDelete || $[55] !== task) {
    t24 = menu && /* @__PURE__ */ jsxRuntimeExports.jsx(ScheduleMenu, { view: task, pos: menu, page: true, trigger: more, onClose: () => setMenu(null), onDelete: () => onDelete(task) });
    $[53] = menu;
    $[54] = onDelete;
    $[55] = task;
    $[56] = t24;
  } else {
    t24 = $[56];
  }
  let t25;
  if ($[57] !== t18 || $[58] !== t19 || $[59] !== t20 || $[60] !== t22 || $[61] !== t23 || $[62] !== t24) {
    t25 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t18,
      t19,
      t20,
      t21,
      t22,
      t23,
      t24
    ] });
    $[57] = t18;
    $[58] = t19;
    $[59] = t20;
    $[60] = t22;
    $[61] = t23;
    $[62] = t24;
    $[63] = t25;
  } else {
    t25 = $[63];
  }
  return t25;
}
function _temp4$1(s_0) {
  return s_0.setScheduleEnabled;
}
function _temp3$1(s) {
  return s.openSchedules;
}
const log = trace("schedules");
const cron = (kind, hour) => ({
  kind: "cron",
  expr: presetCron({
    kind,
    hour,
    minute: 0
  })
});
const EXAMPLES = [{
  prompt: "Kiểm tra các gói phụ thuộc lỗi thời và vá những gói an toàn",
  when: cron("weekdays", 9)
}, {
  prompt: "Chạy toàn bộ bộ kiểm thử và tóm tắt các lỗi thất bại",
  when: cron("daily", 2)
}, {
  prompt: "Viết changelog từ các commit tuần trước",
  when: {
    kind: "cron",
    expr: presetCron({
      kind: "weekly",
      days: [1],
      hour: 8,
      minute: 0
    })
  }
}];
const WAITING = /* @__PURE__ */ new Set(["awaiting-permission", "awaiting-input"]);
function activeOrder(statuses) {
  const waits = (t) => {
    const sid = t.running ? liveRunSession(t) : void 0;
    return sid && WAITING.has(statuses[sid]) ? 0 : 1;
  };
  return (a, b) => waits(a) - waits(b) || (a.nextFireAt ?? Infinity) - (b.nextFireAt ?? Infinity);
}
function Empty() {
  const $ = compilerRuntimeExports.c(6);
  const openScheduleForm = useStore(_temp);
  let t0;
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "Chưa có lịch chạy nào" });
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Lưu một prompt kèm lịch chạy, và Mipec ShanFlow sẽ chạy đúng giờ khi ứng dụng đang mở." });
    $[0] = t0;
    $[1] = t1;
  } else {
    t0 = $[0];
    t1 = $[1];
  }
  let t2;
  if ($[2] !== openScheduleForm) {
    t2 = EXAMPLES.map((ex) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", className: "ex", onClick: () => openScheduleForm({
      prompt: ex.prompt,
      when: ex.when
    }), children: [
      ex.prompt,
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w", children: describeWhen(ex.when) })
    ] }, ex.prompt));
    $[2] = openScheduleForm;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  let t3;
  if ($[4] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sch-empty", children: [
      t0,
      t1,
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ex-list", children: t2 })
    ] });
    $[4] = t2;
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  return t3;
}
function _temp(s) {
  return s.openScheduleForm;
}
function ScheduleList(t0) {
  const $ = compilerRuntimeExports.c(22);
  const {
    onDelete
  } = t0;
  const schedules = useStore(_temp2);
  const sessions = useStore(_temp3);
  const statuses = useStore(shownStatuses);
  const openScheduleForm = useStore(_temp4);
  const now = useClock();
  let t1;
  if ($[0] !== schedules || $[1] !== sessions) {
    t1 = runRowSessionIds(schedules, sessions);
    $[0] = schedules;
    $[1] = sessions;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  const runSids = t1.shown;
  let t2;
  if ($[3] !== now || $[4] !== onDelete || $[5] !== openScheduleForm || $[6] !== runSids || $[7] !== schedules || $[8] !== statuses) {
    const active = schedules.filter(_temp5).sort(activeOrder(statuses));
    const repeats = schedules.filter(_temp6).sort(activeOrder(statuses));
    const paused = schedules.filter(_temp7);
    let t3;
    if ($[10] !== now || $[11] !== onDelete || $[12] !== runSids) {
      t3 = (list) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sch-list", children: list.map((t_2) => /* @__PURE__ */ jsxRuntimeExports.jsx(ScheduleRow, { view: t_2, now, runSid: runSids.get(t_2.id), onDelete }, t_2.id)) });
      $[10] = now;
      $[11] = onDelete;
      $[12] = runSids;
      $[13] = t3;
    } else {
      t3 = $[13];
    }
    const rows = t3;
    let t4;
    if ($[14] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t4 = /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { children: "Đã lên lịch" });
      $[14] = t4;
    } else {
      t4 = $[14];
    }
    let t5;
    if ($[15] !== openScheduleForm) {
      t5 = () => {
        log("new");
        openScheduleForm();
      };
      $[15] = openScheduleForm;
      $[16] = t5;
    } else {
      t5 = $[16];
    }
    let t6;
    if ($[17] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t6 = /* @__PURE__ */ jsxRuntimeExports.jsx(PlusMark, {});
      $[17] = t6;
    } else {
      t6 = $[17];
    }
    let t7;
    if ($[18] !== t5) {
      t7 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sch-head", children: [
        t4,
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", className: "btn primary", onClick: t5, children: [
          t6,
          "Lịch chạy mới"
        ] })
      ] });
      $[18] = t5;
      $[19] = t7;
    } else {
      t7 = $[19];
    }
    let t8;
    if ($[20] !== schedules.length) {
      t8 = schedules.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Empty, {});
      $[20] = schedules.length;
      $[21] = t8;
    } else {
      t8 = $[21];
    }
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t7,
      t8,
      active.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sch-top", children: rows(active) }),
      repeats.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sch-sec", children: "Trong một phiên" }),
        rows(repeats)
      ] }),
      paused.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sch-sec", children: "Đã tạm dừng" }),
        rows(paused)
      ] })
    ] });
    $[3] = now;
    $[4] = onDelete;
    $[5] = openScheduleForm;
    $[6] = runSids;
    $[7] = schedules;
    $[8] = statuses;
    $[9] = t2;
  } else {
    t2 = $[9];
  }
  return t2;
}
function _temp7(t_1) {
  return !t_1.enabled;
}
function _temp6(t_0) {
  return t_0.enabled && isRepeat(t_0);
}
function _temp5(t) {
  return t.enabled && !isRepeat(t);
}
function _temp4(s_1) {
  return s_1.openScheduleForm;
}
function _temp3(s_0) {
  return s_0.sessions;
}
function _temp2(s) {
  return s.schedules;
}
function SchedulesView() {
  const $ = compilerRuntimeExports.c(8);
  const task = useStore(_temp8);
  const deleteSchedule = useStore(_temp9);
  const [deleting, setDeleting] = reactExports.useState(null);
  let t0;
  if ($[0] !== task) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sch-col", children: task ? /* @__PURE__ */ jsxRuntimeExports.jsx(TaskPage, { task, onDelete: setDeleting }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ScheduleList, { onDelete: setDeleting }) });
    $[0] = task;
    $[1] = t0;
  } else {
    t0 = $[1];
  }
  let t1;
  if ($[2] !== deleteSchedule || $[3] !== deleting) {
    t1 = deleting && /* @__PURE__ */ jsxRuntimeExports.jsx(DeleteSheet, { name: scheduleName(deleting), onCancel: () => setDeleting(null), onDelete: () => {
      log("delete", {
        id: deleting.id
      });
      setDeleting(null);
      deleteSchedule(deleting.id);
    } });
    $[2] = deleteSchedule;
    $[3] = deleting;
    $[4] = t1;
  } else {
    t1 = $[4];
  }
  let t2;
  if ($[5] !== t0 || $[6] !== t1) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sch-view", children: [
      t0,
      t1
    ] });
    $[5] = t0;
    $[6] = t1;
    $[7] = t2;
  } else {
    t2 = $[7];
  }
  return t2;
}
function _temp9(s_0) {
  return s_0.deleteSchedule;
}
function _temp8(s) {
  return s.scheduleTaskId ? s.schedules.find((t) => t.id === s.scheduleTaskId) : void 0;
}
export {
  SchedulesView
};
