import { g as compilerRuntimeExports, j as jsxRuntimeExports, r as reactExports, R as RailMenu, S as onFilterEscape, U as Check, V as sessionEngine, F as FactDot, H as capsOf, G as ENGINE_NAME, W as isExternalEngine, l as isComposing, X as ScheduleClock, t as Facts, x as trace, y as keyText, m as isCmdOrCtrl } from "./index-DP_3JS2N.js";
import { u as useStore, T as engineDefaults, p as presetCron, n as formatClock, U as presetOf, W as weeklyOf, X as monthDayWords, Y as LAST_DAY, q as describeWhen } from "./fileviewer-3jZN5RxJ.js";
import { D as targetSession, a as useReturnFocus, W as WsTile, Y as appTierOf, Z as newViewEngine, _ as shownMode, O as modesFor, P as ENGINE_MARK, $ as engineModels, a0 as rungsFor, a1 as effortPillLabel, a2 as offeredEngines, a3 as isWorkflowTier, a4 as STATUS_WORD, a5 as engineStateWord, a6 as BLOCKING_STATES, a7 as dateWords, a8 as validateWhen, a9 as firesBetween, aa as echoDay, ab as biweeklyFrom, ac as REPEAT_LIFETIME_MS, ad as nextWords, ae as dayDateWords, af as nextFire, J as useClock } from "./index-CcsHZGWf.js";
import { u as useModalFocus } from "./useConfirmKeys-BulFZVo3.js";
import { F as FilterField } from "./reader-CZPzdkGn.js";
import { C as ChevMark, m as menuUnder, F as FolderMark } from "./ScheduleMenu-CY96NT4z.js";
import { u as useShallow, m as modelShortLabel } from "./newPage-BQLfLZgv.js";
import "./antigravity-C9L8UPkJ.js";
import "./ReviewBody-Bb2ORnv6.js";
function Seg(t0) {
  const $ = compilerRuntimeExports.c(10);
  const {
    label,
    value,
    options,
    onPick
  } = t0;
  let t1;
  if ($[0] !== onPick || $[1] !== options || $[2] !== value) {
    let t22;
    if ($[4] !== onPick || $[5] !== value) {
      t22 = (o) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", role: "radio", "aria-checked": o.value === value, className: o.value === value ? "on" : void 0, "data-tip": o.title, disabled: o.disabled, onClick: () => o.value !== value && onPick(o.value), children: o.label }, o.value);
      $[4] = onPick;
      $[5] = value;
      $[6] = t22;
    } else {
      t22 = $[6];
    }
    t1 = options.map(t22);
    $[0] = onPick;
    $[1] = options;
    $[2] = value;
    $[3] = t1;
  } else {
    t1 = $[3];
  }
  let t2;
  if ($[7] !== label || $[8] !== t1) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "seg", role: "radiogroup", "aria-label": label, children: t1 });
    $[7] = label;
    $[8] = t1;
    $[9] = t2;
  } else {
    t2 = $[9];
  }
  return t2;
}
function Pick(t0) {
  const $ = compilerRuntimeExports.c(13);
  const {
    label,
    value,
    options,
    onPick,
    title
  } = t0;
  let t1;
  if ($[0] !== onPick) {
    t1 = (e) => onPick(e.target.value);
    $[0] = onPick;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  let t2;
  if ($[2] !== options) {
    t2 = options.map(_temp$6);
    $[2] = options;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  let t3;
  if ($[4] !== label || $[5] !== t1 || $[6] !== t2 || $[7] !== value) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("select", { "aria-label": label, value, onChange: t1, children: t2 });
    $[4] = label;
    $[5] = t1;
    $[6] = t2;
    $[7] = value;
    $[8] = t3;
  } else {
    t3 = $[8];
  }
  let t4;
  if ($[9] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx(ChevMark, {});
    $[9] = t4;
  } else {
    t4 = $[9];
  }
  let t5;
  if ($[10] !== t3 || $[11] !== title) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "pick sel", "data-tip": title, children: [
      t3,
      t4
    ] });
    $[10] = t3;
    $[11] = title;
    $[12] = t5;
  } else {
    t5 = $[12];
  }
  return t5;
}
function _temp$6(o) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: o.value, children: o.label }, o.value);
}
const SESSIONS_SHOWN = 40;
function RunsInValue(t0) {
  const $ = compilerRuntimeExports.c(16);
  const {
    value,
    how: t1
  } = t0;
  const how = t1 === void 0 ? false : t1;
  let t2;
  if ($[0] !== value.projectId) {
    t2 = (s) => s.projects.find((p) => p.id === value.projectId)?.name;
    $[0] = value.projectId;
    $[1] = t2;
  } else {
    t2 = $[1];
  }
  const project = useStore(t2);
  let t3;
  if ($[2] !== value.target) {
    t3 = targetSession(value.target);
    $[2] = value.target;
    $[3] = t3;
  } else {
    t3 = $[3];
  }
  const sid = t3;
  let t4;
  if ($[4] !== sid) {
    t4 = (s_0) => sid ? s_0.sessions.find((x) => x.id === sid)?.title : void 0;
    $[4] = sid;
    $[5] = t4;
  } else {
    t4 = $[5];
  }
  const session = useStore(t4);
  if (value.target.kind === "session") {
    let t52;
    if ($[6] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t52 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hash", children: "#" });
      $[6] = t52;
    } else {
      t52 = $[6];
    }
    const t62 = session ?? "Một phiên đã xóa";
    let t72;
    if ($[7] !== how || $[8] !== project) {
      t72 = (how || project) && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "how", children: how ? "cùng một phiên mỗi lần" : project });
      $[7] = how;
      $[8] = project;
      $[9] = t72;
    } else {
      t72 = $[9];
    }
    let t8;
    if ($[10] !== t62 || $[11] !== t72) {
      t8 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "rin-v", children: [
        t52,
        t62,
        t72
      ] });
      $[10] = t62;
      $[11] = t72;
      $[12] = t8;
    } else {
      t8 = $[12];
    }
    return t8;
  }
  let t5;
  if ($[13] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx(FolderMark, {});
    $[13] = t5;
  } else {
    t5 = $[13];
  }
  const t6 = project ?? "Chọn một dự án";
  let t7;
  if ($[14] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "rin-v", children: [
      t5,
      t6
    ] });
    $[14] = t6;
    $[15] = t7;
  } else {
    t7 = $[15];
  }
  return t7;
}
function RunsInFact(t0) {
  const $ = compilerRuntimeExports.c(2);
  const {
    value
  } = t0;
  let t1;
  if ($[0] !== value) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "fixed", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RunsInValue, { value, how: true }) });
    $[0] = value;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  return t1;
}
function matches(session, query) {
  return !query || session.title.toLowerCase().includes(query.toLowerCase());
}
function stepOption(e) {
  if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
  const stops = Array.from(e.currentTarget.querySelectorAll('[role="option"], input'));
  const at = stops.indexOf(document.activeElement);
  const next = stops[at + (e.key === "ArrowDown" ? 1 : -1)];
  if (!next) return;
  e.preventDefault();
  next.focus();
}
function ProjectName(t0) {
  const $ = compilerRuntimeExports.c(9);
  const {
    id
  } = t0;
  let t1;
  if ($[0] !== id) {
    t1 = (s) => s.projects.find((p) => p.id === id);
    $[0] = id;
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
  const t4 = project?.name;
  let t5;
  if ($[6] !== t3 || $[7] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t3,
      t4
    ] });
    $[6] = t3;
    $[7] = t4;
    $[8] = t5;
  } else {
    t5 = $[8];
  }
  return t5;
}
function AddProject(t0) {
  const $ = compilerRuntimeExports.c(9);
  const {
    worktree,
    onPick
  } = t0;
  const addProject = useStore(_temp$5);
  let t1;
  if ($[0] !== addProject || $[1] !== onPick || $[2] !== worktree) {
    t1 = async () => {
      await addProject();
      const s_0 = useStore.getState();
      const project = s_0.projects.find((p) => p.id === s_0.selectedProjectId);
      if (project) {
        onPick({
          projectId: project.id,
          target: {
            kind: "new-session",
            worktree
          }
        });
      }
    };
    $[0] = addProject;
    $[1] = onPick;
    $[2] = worktree;
    $[3] = t1;
  } else {
    t1 = $[3];
  }
  const add = t1;
  let t2;
  if ($[4] !== add) {
    t2 = () => void add();
    $[4] = add;
    $[5] = t2;
  } else {
    t2 = $[5];
  }
  let t3;
  if ($[6] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx(FolderMark, {});
    $[6] = t3;
  } else {
    t3 = $[6];
  }
  let t4;
  if ($[7] !== t2) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", role: "option", "aria-selected": false, onClick: t2, children: [
      t3,
      "Thêm dự án…"
    ] });
    $[7] = t2;
    $[8] = t4;
  } else {
    t4 = $[8];
  }
  return t4;
}
function _temp$5(s) {
  return s.addProject;
}
function RunsInMenu(t0) {
  const $ = compilerRuntimeExports.c(19);
  const {
    value,
    pos,
    onPick,
    onClose,
    trigger
  } = t0;
  const ref = reactExports.useRef(null);
  useReturnFocus();
  let t1;
  let t2;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = () => {
      const menu = ref.current;
      (menu?.querySelector('[aria-checked="true"]') ?? menu?.querySelector("button, input"))?.focus();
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
  if ($[2] !== onClose || $[3] !== onPick) {
    t3 = (v) => {
      onPick(v);
      onClose();
    };
    $[2] = onClose;
    $[3] = onPick;
    $[4] = t3;
  } else {
    t3 = $[4];
  }
  const pick = t3;
  const kind = value.target.kind === "session" ? "sessions" : "projects";
  let t4;
  if ($[5] !== trigger) {
    t4 = [trigger];
    $[5] = trigger;
    $[6] = t4;
  } else {
    t4 = $[6];
  }
  const t5 = kind === "sessions" ? "Phiên" : "Dự án";
  let t6;
  if ($[7] !== kind || $[8] !== pick || $[9] !== value) {
    t6 = kind === "sessions" ? /* @__PURE__ */ jsxRuntimeExports.jsx(SessionOptions, { value, onPick: pick }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ProjectOptions, { value, onPick: pick });
    $[7] = kind;
    $[8] = pick;
    $[9] = value;
    $[10] = t6;
  } else {
    t6 = $[10];
  }
  let t7;
  if ($[11] !== t5 || $[12] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { role: "listbox", "aria-label": t5, onKeyDown: stepOption, children: t6 });
    $[11] = t5;
    $[12] = t6;
    $[13] = t7;
  } else {
    t7 = $[13];
  }
  let t8;
  if ($[14] !== onClose || $[15] !== pos || $[16] !== t4 || $[17] !== t7) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx(RailMenu, { pos, onClose, className: "sch-menu rin-menu", menuRef: ref, alsoInside: t4, children: t7 });
    $[14] = onClose;
    $[15] = pos;
    $[16] = t4;
    $[17] = t7;
    $[18] = t8;
  } else {
    t8 = $[18];
  }
  return t8;
}
function ProjectOptions(t0) {
  const $ = compilerRuntimeExports.c(12);
  const {
    value,
    onPick
  } = t0;
  const projects = useStore(_temp2$4);
  const worktree = value.target.kind === "new-session" && value.target.worktree;
  if (projects.length === 0) {
    let t12;
    if ($[0] !== onPick || $[1] !== worktree) {
      t12 = /* @__PURE__ */ jsxRuntimeExports.jsx(AddProject, { worktree, onPick });
      $[0] = onPick;
      $[1] = worktree;
      $[2] = t12;
    } else {
      t12 = $[2];
    }
    return t12;
  }
  let t1;
  if ($[3] !== onPick || $[4] !== projects || $[5] !== value.projectId || $[6] !== worktree) {
    let t2;
    if ($[8] !== onPick || $[9] !== value.projectId || $[10] !== worktree) {
      t2 = (p) => {
        const on = value.projectId === p.id;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", role: "option", "aria-checked": on, "aria-selected": on, onClick: () => onPick({
          projectId: p.id,
          target: {
            kind: "new-session",
            worktree
          }
        }), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(FolderMark, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ProjectName, { id: p.id }),
          on && /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "rm-cur" })
        ] }, p.id);
      };
      $[8] = onPick;
      $[9] = value.projectId;
      $[10] = worktree;
      $[11] = t2;
    } else {
      t2 = $[11];
    }
    t1 = projects.map(t2);
    $[3] = onPick;
    $[4] = projects;
    $[5] = value.projectId;
    $[6] = worktree;
    $[7] = t1;
  } else {
    t1 = $[7];
  }
  return t1;
}
function _temp2$4(s) {
  return s.projects;
}
function SessionOptions(t0) {
  const $ = compilerRuntimeExports.c(17);
  const {
    value,
    onPick
  } = t0;
  const sessions = useStore(_temp3$2);
  const [query, setQuery] = reactExports.useState("");
  let t1;
  if ($[0] !== onPick || $[1] !== query || $[2] !== sessions || $[3] !== value) {
    let t2;
    if ($[5] !== query) {
      t2 = (x) => !x.archived && matches(x, query);
      $[5] = query;
      $[6] = t2;
    } else {
      t2 = $[6];
    }
    const shown = sessions.filter(t2).sort(_temp4$2).slice(0, SESSIONS_SHOWN);
    let t3;
    if ($[7] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t3 = (e) => setQuery(e.target.value);
      $[7] = t3;
    } else {
      t3 = $[7];
    }
    let t4;
    if ($[8] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t4 = () => setQuery("");
      $[8] = t4;
    } else {
      t4 = $[8];
    }
    let t5;
    if ($[9] !== query) {
      t5 = onFilterEscape(query, t4);
      $[9] = query;
      $[10] = t5;
    } else {
      t5 = $[10];
    }
    let t6;
    if ($[11] !== query || $[12] !== t5) {
      t6 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rin-find", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FilterField, { placeholder: "Tìm phiên", "aria-label": "Tìm phiên", value: query, onChange: t3, onKeyDown: t5 }) });
      $[11] = query;
      $[12] = t5;
      $[13] = t6;
    } else {
      t6 = $[13];
    }
    let t7;
    if ($[14] !== onPick || $[15] !== value) {
      t7 = (x_0) => {
        const on = value.target.kind === "session" && value.target.sessionId === x_0.id;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", role: "option", "aria-checked": on, "aria-selected": on, onClick: () => onPick({
          projectId: x_0.projectId,
          target: {
            kind: "session",
            sessionId: x_0.id
          }
        }), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hash", children: "#" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rin-t", children: x_0.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "meta", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProjectName, { id: x_0.projectId }) }),
          on && /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "rm-cur" })
        ] }, x_0.id);
      };
      $[14] = onPick;
      $[15] = value;
      $[16] = t7;
    } else {
      t7 = $[16];
    }
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t6,
      shown.map(t7)
    ] });
    $[0] = onPick;
    $[1] = query;
    $[2] = sessions;
    $[3] = value;
    $[4] = t1;
  } else {
    t1 = $[4];
  }
  return t1;
}
function _temp4$2(a, b) {
  return b.lastActiveAt - a.lastActiveAt;
}
function _temp3$2(s) {
  return s.sessions;
}
function firstSession(sessions, projectId) {
  const open = sessions.filter((x) => !x.archived && !(x.scheduledRun && !x.scheduledRun.continued)).sort((a, b) => b.lastActiveAt - a.lastActiveAt);
  return open.find((x) => x.projectId === projectId) ?? open[0];
}
function useKindSwitch(value, onPick) {
  const $ = compilerRuntimeExports.c(14);
  const sessions = useStore(_temp5$1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = {};
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  const [last, setLast] = reactExports.useState(t0);
  const kind = value.target.kind === "session" ? "same" : "new";
  let t1;
  if ($[1] !== sessions || $[2] !== value.projectId) {
    t1 = firstSession(sessions, value.projectId);
    $[1] = sessions;
    $[2] = value.projectId;
    $[3] = t1;
  } else {
    t1 = $[3];
  }
  const fallback = t1;
  let t2;
  if ($[4] !== fallback || $[5] !== kind || $[6] !== last || $[7] !== onPick || $[8] !== value) {
    t2 = (k) => {
      const next = last[k] ?? (k === "same" ? fallback && {
        projectId: fallback.projectId,
        target: {
          kind: "session",
          sessionId: fallback.id
        }
      } : {
        projectId: value.projectId,
        target: {
          kind: "new-session",
          worktree: false
        }
      });
      if (!next) {
        return;
      }
      setLast({
        ...last,
        [kind]: value
      });
      onPick(next);
    };
    $[4] = fallback;
    $[5] = kind;
    $[6] = last;
    $[7] = onPick;
    $[8] = value;
    $[9] = t2;
  } else {
    t2 = $[9];
  }
  const switchTo = t2;
  const t3 = !!last.same || !!fallback;
  let t4;
  if ($[10] !== kind || $[11] !== switchTo || $[12] !== t3) {
    t4 = {
      kind,
      canSame: t3,
      switchTo
    };
    $[10] = kind;
    $[11] = switchTo;
    $[12] = t3;
    $[13] = t4;
  } else {
    t4 = $[13];
  }
  return t4;
}
function _temp5$1(s) {
  return s.sessions;
}
function RunsInPicker(t0) {
  const $ = compilerRuntimeExports.c(25);
  const {
    value,
    projectsOnly,
    onPick
  } = t0;
  const [menu, setMenu] = reactExports.useState(null);
  const trigger = reactExports.useRef(null);
  const {
    kind,
    canSame,
    switchTo
  } = useKindSwitch(value, onPick);
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = {
      value: "new",
      label: "Phiên mới mỗi lần"
    };
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  const t2 = projectsOnly || !canSame;
  let t3;
  if ($[1] !== t2) {
    t3 = [t1, {
      value: "same",
      label: "Cùng một phiên mỗi lần",
      disabled: t2
    }];
    $[1] = t2;
    $[2] = t3;
  } else {
    t3 = $[2];
  }
  const options = t3;
  let t4;
  if ($[3] !== kind || $[4] !== options || $[5] !== switchTo) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx(Seg, { label: "Chạy trong", value: kind, options, onPick: switchTo });
    $[3] = kind;
    $[4] = options;
    $[5] = switchTo;
    $[6] = t4;
  } else {
    t4 = $[6];
  }
  const t5 = !!menu;
  const t6 = kind === "same" ? "Phiên" : "Dự án";
  let t7;
  if ($[7] !== menu) {
    t7 = (e) => setMenu(menu ? null : menuUnder(e.currentTarget));
    $[7] = menu;
    $[8] = t7;
  } else {
    t7 = $[8];
  }
  let t8;
  if ($[9] !== value) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx(RunsInValue, { value });
    $[9] = value;
    $[10] = t8;
  } else {
    t8 = $[10];
  }
  let t9;
  if ($[11] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsx(ChevMark, {});
    $[11] = t9;
  } else {
    t9 = $[11];
  }
  let t10;
  if ($[12] !== t5 || $[13] !== t6 || $[14] !== t7 || $[15] !== t8) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { ref: trigger, type: "button", className: "pick rin", "aria-haspopup": "listbox", "aria-expanded": t5, "aria-label": t6, onClick: t7, children: [
      t8,
      t9
    ] });
    $[12] = t5;
    $[13] = t6;
    $[14] = t7;
    $[15] = t8;
    $[16] = t10;
  } else {
    t10 = $[16];
  }
  let t11;
  if ($[17] !== menu || $[18] !== onPick || $[19] !== value) {
    t11 = menu && /* @__PURE__ */ jsxRuntimeExports.jsx(RunsInMenu, { value, pos: menu, onPick, onClose: () => setMenu(null), trigger });
    $[17] = menu;
    $[18] = onPick;
    $[19] = value;
    $[20] = t11;
  } else {
    t11 = $[20];
  }
  let t12;
  if ($[21] !== t10 || $[22] !== t11 || $[23] !== t4) {
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t4,
      t10,
      t11
    ] });
    $[21] = t10;
    $[22] = t11;
    $[23] = t4;
    $[24] = t12;
  } else {
    t12 = $[24];
  }
  return t12;
}
function useRunsOn(draft) {
  const $ = compilerRuntimeExports.c(16);
  let t0;
  if ($[0] !== draft.projectId) {
    t0 = (s) => s.projects.find((p) => p.id === draft.projectId)?.settings;
    $[0] = draft.projectId;
    $[1] = t0;
  } else {
    t0 = $[1];
  }
  const settings = useStore(t0);
  const app = useStore(useShallow(appTierOf));
  const appMode = useStore(_temp$4);
  const defaultEngine = useStore(newViewEngine);
  const engine = draft.engine ?? defaultEngine;
  let t1;
  if ($[2] !== app || $[3] !== engine || $[4] !== settings) {
    t1 = engineDefaults(engine, settings, app);
    $[2] = app;
    $[3] = engine;
    $[4] = settings;
    $[5] = t1;
  } else {
    t1 = $[5];
  }
  const defaults = t1;
  const t2 = draft.model ?? defaults.model;
  const t3 = draft.effort ?? defaults.thinking;
  let t4;
  if ($[6] !== appMode || $[7] !== draft.permissionMode || $[8] !== engine || $[9] !== settings?.permissionMode) {
    t4 = draft.permissionMode ?? shownMode(engine, settings?.permissionMode ?? appMode);
    $[6] = appMode;
    $[7] = draft.permissionMode;
    $[8] = engine;
    $[9] = settings?.permissionMode;
    $[10] = t4;
  } else {
    t4 = $[10];
  }
  let t5;
  if ($[11] !== engine || $[12] !== t2 || $[13] !== t3 || $[14] !== t4) {
    t5 = {
      engine,
      model: t2,
      effort: t3,
      mode: t4
    };
    $[11] = engine;
    $[12] = t2;
    $[13] = t3;
    $[14] = t4;
    $[15] = t5;
  } else {
    t5 = $[15];
  }
  return t5;
}
function _temp$4(s_0) {
  return s_0.permissionMode;
}
const withEngine = (draft, engine, mode) => ({
  ...draft,
  engine,
  model: void 0,
  effort: void 0,
  permissionMode: shownMode(engine, mode)
});
const withCurrent = (options, value, label) => options.some((o) => o.value === value) ? options : [{
  value,
  label
}, ...options];
const runsOnEngines = (s) => offeredEngines(s).filter((e) => capsOf(e).schedules);
const blockedState = (s, e) => {
  const state = isExternalEngine(e) ? s.engineAuth[e]?.state : void 0;
  return state && BLOCKING_STATES.has(state) ? state : void 0;
};
function EngineSeg(t0) {
  const $ = compilerRuntimeExports.c(16);
  const {
    draft,
    value,
    onDraft
  } = t0;
  const engines = useStore(useShallow(runsOnEngines));
  let t1;
  if ($[0] !== engines || $[1] !== value) {
    t1 = (s) => engines.map((e) => e !== value.engine && !!blockedState(s, e));
    $[0] = engines;
    $[1] = value;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  const blocked = useStore(useShallow(t1));
  if (engines.length < 2) {
    return null;
  }
  let t2;
  if ($[3] !== blocked || $[4] !== engines) {
    let t32;
    if ($[6] !== blocked) {
      t32 = (e_0, i) => {
        const Mark = ENGINE_MARK[e_0];
        return {
          value: e_0,
          disabled: blocked[i],
          label: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Mark, { className: "em", "aria-hidden": "true" }),
            ENGINE_NAME[e_0]
          ] })
        };
      };
      $[6] = blocked;
      $[7] = t32;
    } else {
      t32 = $[7];
    }
    t2 = engines.map(t32);
    $[3] = blocked;
    $[4] = engines;
    $[5] = t2;
  } else {
    t2 = $[5];
  }
  const options = t2;
  let t3;
  if ($[8] !== draft || $[9] !== onDraft || $[10] !== value.mode) {
    t3 = (e_1) => onDraft(withEngine(draft, e_1, value.mode));
    $[8] = draft;
    $[9] = onDraft;
    $[10] = value.mode;
    $[11] = t3;
  } else {
    t3 = $[11];
  }
  let t4;
  if ($[12] !== options || $[13] !== t3 || $[14] !== value.engine) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx(Seg, { label: "Engine", value: value.engine, options, onPick: t3 });
    $[12] = options;
    $[13] = t3;
    $[14] = value.engine;
    $[15] = t4;
  } else {
    t4 = $[15];
  }
  return t4;
}
function EngineFix(t0) {
  const $ = compilerRuntimeExports.c(12);
  const {
    value
  } = t0;
  const engines = useStore(useShallow(runsOnEngines));
  let t1;
  if ($[0] !== engines || $[1] !== value) {
    t1 = (s) => engines.map((e) => e === value.engine ? void 0 : blockedState(s, e));
    $[0] = engines;
    $[1] = value;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  const states = useStore(useShallow(t1));
  const openSettings = useStore(_temp2$3);
  let t2;
  if ($[3] !== engines || $[4] !== openSettings || $[5] !== states) {
    let t32;
    if ($[7] !== openSettings || $[8] !== states) {
      t32 = (e_0, i) => {
        const state = states[i];
        if (!state || !isExternalEngine(e_0)) {
          return null;
        }
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "hint", children: [
          ENGINE_NAME[e_0],
          ": ",
          (e_0 === "codex" ? STATUS_WORD[state] : engineStateWord(e_0, state)).toLowerCase(),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FactDot, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "fix", onClick: () => openSettings(e_0), children: e_0 === "codex" ? "Đăng nhập" : "Sửa" })
        ] }, e_0);
      };
      $[7] = openSettings;
      $[8] = states;
      $[9] = t32;
    } else {
      t32 = $[9];
    }
    t2 = engines.map(t32);
    $[3] = engines;
    $[4] = openSettings;
    $[5] = states;
    $[6] = t2;
  } else {
    t2 = $[6];
  }
  let t3;
  if ($[10] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: t2 });
    $[10] = t2;
    $[11] = t3;
  } else {
    t3 = $[11];
  }
  return t3;
}
function _temp2$3(s_0) {
  return s_0.openSettings;
}
function ModelPicks(t0) {
  const $ = compilerRuntimeExports.c(16);
  const {
    draft,
    value,
    onDraft
  } = t0;
  const models = useStore(_temp3$1);
  let t1;
  if ($[0] !== draft || $[1] !== models || $[2] !== onDraft || $[3] !== value.effort || $[4] !== value.engine || $[5] !== value.model) {
    let t2;
    if ($[7] !== models) {
      t2 = (m) => ({
        value: m.value,
        label: modelShortLabel(m.value, models)
      });
      $[7] = models;
      $[8] = t2;
    } else {
      t2 = $[8];
    }
    const modelOptions = engineModels(models, value.engine).map(t2);
    const effortOptions = rungsFor(value.engine).filter(_temp4$1).map(_temp5);
    const t3 = value.model;
    const t4 = withCurrent(modelOptions, value.model, modelShortLabel(value.model, models));
    let t5;
    if ($[9] !== draft || $[10] !== onDraft) {
      t5 = (v) => onDraft({
        ...draft,
        model: v
      });
      $[9] = draft;
      $[10] = onDraft;
      $[11] = t5;
    } else {
      t5 = $[11];
    }
    let t6;
    if ($[12] !== t4 || $[13] !== t5 || $[14] !== value.model) {
      t6 = /* @__PURE__ */ jsxRuntimeExports.jsx(Pick, { label: "Mô hình", value: t3, options: t4, onPick: t5 });
      $[12] = t4;
      $[13] = t5;
      $[14] = value.model;
      $[15] = t6;
    } else {
      t6 = $[15];
    }
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t6,
      effortOptions.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Pick, { label: "Mức nỗ lực", value: value.effort, options: withCurrent(effortOptions, value.effort, effortPillLabel(value.effort, value.engine)), onPick: (v_0) => onDraft({
        ...draft,
        effort: v_0
      }) })
    ] });
    $[0] = draft;
    $[1] = models;
    $[2] = onDraft;
    $[3] = value.effort;
    $[4] = value.engine;
    $[5] = value.model;
    $[6] = t1;
  } else {
    t1 = $[6];
  }
  return t1;
}
function _temp5(r_0) {
  return {
    value: r_0.value,
    label: r_0.label
  };
}
function _temp4$1(r) {
  return !isWorkflowTier(r.value);
}
function _temp3$1(s) {
  return s.supportedModels;
}
const FOLDERS = [{
  value: "here",
  label: "Thư mục dự án"
}, {
  value: "worktree",
  label: "Worktree mới cho mỗi lần chạy",
  title: "Nhánh riêng cho mỗi lần chạy"
}];
function NewSessionRows(t0) {
  const $ = compilerRuntimeExports.c(36);
  const {
    draft,
    value,
    onDraft
  } = t0;
  const worktree = draft.target.kind === "new-session" && draft.target.worktree;
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "k", children: "Chạy trên" });
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  let t2;
  if ($[1] !== draft || $[2] !== onDraft || $[3] !== value) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "row-inl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(EngineSeg, { draft, value, onDraft }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ModelPicks, { draft, value, onDraft })
    ] });
    $[1] = draft;
    $[2] = onDraft;
    $[3] = value;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  let t3;
  if ($[5] !== value) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx(EngineFix, { value });
    $[5] = value;
    $[6] = t3;
  } else {
    t3 = $[6];
  }
  let t4;
  if ($[7] !== t2 || $[8] !== t3) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "c", children: [
      t2,
      t3
    ] });
    $[7] = t2;
    $[8] = t3;
    $[9] = t4;
  } else {
    t4 = $[9];
  }
  let t5;
  if ($[10] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "k", children: "Quyền hạn" });
    $[10] = t5;
  } else {
    t5 = $[10];
  }
  const t6 = value.mode;
  let t7;
  if ($[11] !== value.engine) {
    t7 = modesFor(value.engine).map(_temp6);
    $[11] = value.engine;
    $[12] = t7;
  } else {
    t7 = $[12];
  }
  let t8;
  if ($[13] !== draft || $[14] !== onDraft) {
    t8 = (v) => onDraft({
      ...draft,
      permissionMode: v
    });
    $[13] = draft;
    $[14] = onDraft;
    $[15] = t8;
  } else {
    t8 = $[15];
  }
  let t9;
  if ($[16] !== t7 || $[17] !== t8 || $[18] !== value.mode) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsx(Pick, { label: "Quyền hạn", title: "Các yêu cầu không được trả lời sẽ bị từ chối sau 45 phút", value: t6, options: t7, onPick: t8 });
    $[16] = t7;
    $[17] = t8;
    $[18] = value.mode;
    $[19] = t9;
  } else {
    t9 = $[19];
  }
  let t10;
  if ($[20] !== value.mode) {
    t10 = value.mode === "bypass" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hint warn", children: "Chạy mà không cần hỏi lại" });
    $[20] = value.mode;
    $[21] = t10;
  } else {
    t10 = $[21];
  }
  let t11;
  if ($[22] !== t10 || $[23] !== t9) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "c", children: [
      t9,
      t10
    ] });
    $[22] = t10;
    $[23] = t9;
    $[24] = t11;
  } else {
    t11 = $[24];
  }
  let t12;
  if ($[25] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "k", children: "Thư mục" });
    $[25] = t12;
  } else {
    t12 = $[25];
  }
  const t13 = worktree ? "worktree" : "here";
  let t14;
  if ($[26] !== draft || $[27] !== onDraft) {
    t14 = (f) => onDraft({
      ...draft,
      target: {
        kind: "new-session",
        worktree: f === "worktree"
      }
    });
    $[26] = draft;
    $[27] = onDraft;
    $[28] = t14;
  } else {
    t14 = $[28];
  }
  let t15;
  if ($[29] !== t13 || $[30] !== t14) {
    t15 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "c", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Seg, { label: "Thư mục", value: t13, options: FOLDERS, onPick: t14 }) });
    $[29] = t13;
    $[30] = t14;
    $[31] = t15;
  } else {
    t15 = $[31];
  }
  let t16;
  if ($[32] !== t11 || $[33] !== t15 || $[34] !== t4) {
    t16 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t1,
      t4,
      t5,
      t11,
      t12,
      t15
    ] });
    $[32] = t11;
    $[33] = t15;
    $[34] = t4;
    $[35] = t16;
  } else {
    t16 = $[35];
  }
  return t16;
}
function _temp6(m) {
  return {
    value: m.value,
    label: m.short
  };
}
function SessionFact(t0) {
  const $ = compilerRuntimeExports.c(21);
  const {
    sessionId
  } = t0;
  let t1;
  if ($[0] !== sessionId) {
    t1 = (s) => s.sessions.find((x) => x.id === sessionId);
    $[0] = sessionId;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const session = useStore(t1);
  let t2;
  if ($[2] !== sessionId) {
    t2 = (s_0) => s_0.effectiveOptions(sessionId);
    $[2] = sessionId;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  const options = useStore(t2);
  const models = useStore(_temp7);
  let Mark;
  let t3;
  if ($[4] !== options.permissionMode || $[5] !== session) {
    const engine = session ? sessionEngine(session) : "claude";
    Mark = ENGINE_MARK[engine];
    t3 = modesFor(engine).find((m) => m.value === shownMode(engine, options.permissionMode))?.short;
    $[4] = options.permissionMode;
    $[5] = session;
    $[6] = Mark;
    $[7] = t3;
  } else {
    Mark = $[6];
    t3 = $[7];
  }
  const mode = t3;
  let t4;
  if ($[8] !== Mark) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx(Mark, { className: "em", "aria-hidden": "true" });
    $[8] = Mark;
    $[9] = t4;
  } else {
    t4 = $[9];
  }
  let t5;
  if ($[10] !== models || $[11] !== options.model) {
    t5 = modelShortLabel(options.model, models);
    $[10] = models;
    $[11] = options.model;
    $[12] = t5;
  } else {
    t5 = $[12];
  }
  let t6;
  if ($[13] !== mode) {
    t6 = mode && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(FactDot, {}),
      mode
    ] });
    $[13] = mode;
    $[14] = t6;
  } else {
    t6 = $[14];
  }
  let t7;
  if ($[15] !== t5 || $[16] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
      t5,
      t6
    ] });
    $[15] = t5;
    $[16] = t6;
    $[17] = t7;
  } else {
    t7 = $[17];
  }
  let t8;
  if ($[18] !== t4 || $[19] !== t7) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "fixed", children: [
      "Của phiên này ",
      t4,
      t7
    ] });
    $[18] = t4;
    $[19] = t7;
    $[20] = t8;
  } else {
    t8 = $[20];
  }
  return t8;
}
function _temp7(s_1) {
  return s_1.supportedModels;
}
const WEEK_DAYS = 7;
const DAY_LONG = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
const pad = (n) => String(n).padStart(2, "0");
const clockOf = (hour, minute) => `${pad(hour)}:${pad(minute)}`;
const dateOf = (ms) => {
  const d = new Date(ms);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};
const timeOf = (ms) => {
  const d = new Date(ms);
  return clockOf(d.getHours(), d.getMinutes());
};
const localMs = (date, time) => (/* @__PURE__ */ new Date(`${date}T${time}`)).getTime();
function monthGrid(year, month, now, start) {
  const today = dateOf(now);
  const lead = (new Date(year, month, 1).getDay() - start + WEEK_DAYS) % WEEK_DAYS;
  const weeks = Math.ceil((lead + new Date(year, month + 1, 0).getDate()) / WEEK_DAYS);
  return Array.from({
    length: weeks
  }, (_, w) => Array.from({
    length: WEEK_DAYS
  }, (_2, i) => {
    const d = new Date(year, month, 1 - lead + w * WEEK_DAYS + i);
    const date = dateOf(d.getTime());
    return {
      date,
      day: d.getDate(),
      inMonth: d.getMonth() === month,
      past: date < today,
      today: date === today
    };
  }));
}
function weekStart() {
  const locale = new Intl.Locale(new Intl.DateTimeFormat().resolvedOptions().locale);
  return ((locale.getWeekInfo?.() ?? locale.weekInfo)?.firstDay ?? 0) % WEEK_DAYS;
}
const weekDays = (start) => Array.from({
  length: WEEK_DAYS
}, (_, i) => {
  const day = (start + i) % WEEK_DAYS;
  const long = DAY_LONG[day] ?? "";
  return {
    day,
    short: long.charAt(0),
    long
  };
});
const CHOICE_GROUPS = [[{
  value: "once",
  label: "Một lần"
}, {
  value: "every",
  label: "Mỗi"
}], [{
  value: "daily",
  label: "Hàng ngày"
}, {
  value: "weekdays",
  label: "Ngày trong tuần"
}], [{
  value: "weekly",
  label: "Hàng tuần"
}, {
  value: "biweekly",
  label: "Mỗi 2 tuần"
}, {
  value: "monthly",
  label: "Hàng tháng"
}]];
const SESSION_OFF_WHY = "Lịch chạy phiên sẽ kết thúc sau 7 ngày";
const offInSession = (choice) => choice === "biweekly" || choice === "monthly";
const NEW_SESSION_STEPS = [60, 120, 180, 240, 360, 720];
const SESSION_STEPS = [5, 10, 15, 30, 60, 120, 240, 720];
const HOUR_MIN = 60;
const QUARTER_MIN = 15;
const DAY_MIN = 24 * HOUR_MIN;
const SESSION_EVERY = 10;
const DEFAULT_TIME = "09:00";
const MONDAY = 1;
const FIRST_OF_MONTH = 1;
const LAST_QUARTER = 45;
const QUARTERS = [0, 15, 30, 45];
const intervalsFor = (inSession) => inSession ? SESSION_STEPS : NEW_SESSION_STEPS;
function intervalLabel(minutes) {
  if (minutes < HOUR_MIN) return `${minutes} phút`;
  const h = minutes / HOUR_MIN;
  return h === 1 ? "1 giờ" : `${h} giờ`;
}
function baseFields(inSession, now) {
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minutes = inSession ? SESSION_EVERY : HOUR_MIN;
  return {
    choice: "custom",
    date: dateOf(tomorrow.getTime()),
    time: DEFAULT_TIME,
    minutes,
    days: [MONDAY],
    mday: FIRST_OF_MONTH
  };
}
function biweeklyFields(base, expr) {
  const weekly = weeklyOf(expr);
  return weekly ? {
    ...base,
    choice: "biweekly",
    time: clockOf(weekly.hour, weekly.minute),
    days: weekly.days
  } : base;
}
function fieldsOf(when, inSession, now) {
  const base = baseFields(inSession, now);
  if (when.kind === "once") return {
    ...base,
    choice: "once",
    date: dateOf(when.at),
    time: timeOf(when.at)
  };
  if (when.kind === "every") return intervalsFor(inSession).includes(when.minutes) ? {
    ...base,
    choice: "every",
    minutes: when.minutes
  } : base;
  if (when.kind === "biweekly") return biweeklyFields(base, when.expr);
  const preset = presetOf(when.expr);
  if (!preset || preset.kind === "hourly" || inSession && preset.kind === "monthly") return base;
  const time = clockOf(preset.hour, preset.minute);
  if (preset.kind === "monthly") return {
    ...base,
    choice: "monthly",
    time,
    mday: preset.day
  };
  return preset.kind === "weekly" ? {
    ...base,
    choice: "weekly",
    time,
    days: preset.days
  } : {
    ...base,
    choice: preset.kind,
    time
  };
}
function nearestInSession(fields, now) {
  if (fields.choice === "biweekly") return {
    ...fields,
    choice: "weekly"
  };
  if (fields.choice !== "monthly") return fields;
  const {
    hour,
    minute
  } = clockParts(fields.time);
  const at = nextFire({
    kind: "cron",
    expr: presetCron({
      kind: "monthly",
      day: fields.mday,
      hour,
      minute
    })
  }, now, now);
  return at === null ? fields : {
    ...fields,
    choice: "once",
    date: dateOf(at),
    time: timeOf(at)
  };
}
function forTarget(fields, inSession, now) {
  const moved = inSession ? nearestInSession(fields, now) : fields;
  if (moved.choice !== "every") return {
    ...moved,
    minutes: inSession ? SESSION_EVERY : HOUR_MIN
  };
  const steps = intervalsFor(inSession);
  return steps.includes(moved.minutes) ? moved : {
    ...moved,
    minutes: steps.find((m) => m >= moved.minutes) ?? HOUR_MIN
  };
}
const clockParts = (time) => {
  const [h = "9", m = "0"] = time.split(":");
  return {
    hour: Number(h),
    minute: Number(m)
  };
};
const TYPED_TIME = /^(\d{1,2})(?:[:.]?(\d{2}))?(am?|pm?)?$/;
function parseTime(text) {
  const m = TYPED_TIME.exec(text.trim().toLowerCase().replace(/\s+/g, ""));
  if (!m) return null;
  let hour = Number(m[1]);
  const minute = Number(m[2] ?? 0);
  if (m[3]) {
    if (hour < 1 || hour > 12) return null;
    hour = hour % 12 + (m[3].startsWith("p") ? 12 : 0);
  }
  return hour > 23 || minute > 59 ? null : clockOf(hour, minute);
}
function stepTime(time, dir) {
  const {
    hour,
    minute
  } = clockParts(time);
  const min = hour * HOUR_MIN + minute;
  const quarter = dir === 1 ? Math.floor(min / QUARTER_MIN) + 1 : Math.ceil(min / QUARTER_MIN) - 1;
  const to = (quarter * QUARTER_MIN + DAY_MIN) % DAY_MIN;
  return clockOf(Math.floor(to / HOUR_MIN), to % HOUR_MIN);
}
function uses24Hour() {
  const cycle = new Intl.DateTimeFormat(void 0, {
    hour: "numeric"
  }).resolvedOptions().hourCycle;
  return cycle === "h23" || cycle === "h24";
}
function timeLabel(time) {
  if (uses24Hour()) return time;
  const {
    hour,
    minute
  } = clockParts(time);
  return formatClock(new Date(2e3, 0, 1, hour, minute).getTime());
}
const gone = (date, hour, minute, now) => date === dateOf(now) && localMs(date, clockOf(hour, minute)) <= now;
function hourTiles(date, now) {
  const h24 = uses24Hour();
  return Array.from({
    length: 24
  }, (_, h) => ({
    value: h,
    label: h24 ? pad(h) : String(h % 12 || 12),
    past: gone(date, h, LAST_QUARTER, now)
  }));
}
function minuteTiles(date, time, now) {
  const {
    hour
  } = clockParts(time);
  return QUARTERS.map((m) => ({
    value: m,
    label: `:${pad(m)}`,
    past: gone(date, hour, m, now)
  }));
}
function bumpPastToday(fields, now) {
  if (fields.choice !== "once" || fields.date !== dateOf(now) || localMs(fields.date, fields.time) > now) return fields;
  const next = new Date(now);
  next.setMinutes((Math.floor(next.getMinutes() / QUARTER_MIN) + 1) * QUARTER_MIN, 0, 0);
  return {
    ...fields,
    date: dateOf(next.getTime()),
    time: timeOf(next.getTime())
  };
}
const dateLabel = (date, now) => dayDateWords(localMs(date, "00:00"), now);
function biweeklyOf(expr, kept, now) {
  const from = kept.kind === "biweekly" && kept.expr === expr ? kept.from : biweeklyFrom(expr, now, weekStart());
  return from === null ? null : {
    kind: "biweekly",
    expr,
    from
  };
}
function whenOf(fields, kept, now) {
  const {
    hour,
    minute
  } = clockParts(fields.time);
  const weekly = () => presetCron({
    kind: "weekly",
    days: fields.days,
    hour,
    minute
  });
  switch (fields.choice) {
    case "custom":
      return kept;
    case null:
      return null;
    case "once":
      return {
        kind: "once",
        at: localMs(fields.date, fields.time)
      };
    case "every":
      return {
        kind: "every",
        minutes: fields.minutes
      };
    case "weekly":
      return {
        kind: "cron",
        expr: weekly()
      };
    case "biweekly":
      return biweeklyOf(weekly(), kept, now);
    case "monthly":
      return {
        kind: "cron",
        expr: presetCron({
          kind: "monthly",
          day: fields.mday,
          hour,
          minute
        })
      };
    default:
      return {
        kind: "cron",
        expr: presetCron({
          kind: fields.choice,
          hour,
          minute
        })
      };
  }
}
const startWords = (when, ms, now) => when.kind === "every" ? nextWords(ms, now) : echoDay(ms, now);
const nextStart = (when, ms, now) => dateOf(ms) === dateOf(now) ? formatClock(ms) : startWords(when, ms, now);
function echoOf(input) {
  const {
    when,
    inSession,
    now
  } = input;
  const end = input.endsAt ?? now + REPEAT_LIFETIME_MS;
  const ends = inSession ? ` · kết thúc ${dateWords(end)}` : "";
  if (input.next !== void 0) return input.next === null || when.kind === "once" ? null : {
    text: `Lần tới ${nextStart(when, input.next, now)}${ends}`
  };
  const problem = validateWhen(when, now);
  if (problem) return {
    text: problem,
    warn: true
  };
  const fires = firesBetween(when, now, inSession ? end : Infinity, now, 2);
  const [first] = fires;
  if (first === void 0) return inSession ? {
    text: `Không có lần chạy nào trước khi kết thúc ${dateWords(end)}`,
    warn: true
  } : null;
  if (when.kind === "once") return null;
  if (inSession && fires.length === 1) return {
    text: `Chạy một lần: ${echoDay(first, now)}`
  };
  return {
    text: inSession ? `Lần đầu ${startWords(when, first, now)}${ends}` : `Lần chạy đầu ${startWords(when, first, now)}`
  };
}
const NAME_WORDS = 5;
const TRAILING = /* @__PURE__ */ new Set(["a", "an", "and", "as", "at", "by", "for", "from", "in", "into", "of", "on", "or", "the", "to", "with"]);
function suggestName(prompt) {
  const words = (prompt.trim().split("\n")[0] ?? "").split(/\s+/).filter(Boolean).slice(0, NAME_WORDS);
  while (words.length > 1 && TRAILING.has((words[words.length - 1] ?? "").toLowerCase())) words.pop();
  const name = words.join(" ").replace(/[.,;:!?…]+$/, "");
  return name.charAt(0).toUpperCase() + name.slice(1);
}
const monthIndex = (d) => d.getFullYear() * 12 + d.getMonth();
function NavMark(t0) {
  const $ = compilerRuntimeExports.c(2);
  const {
    d
  } = t0;
  let t1;
  if ($[0] !== d) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 10 10", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d }) });
    $[0] = d;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  return t1;
}
function Calendar(t0) {
  const $ = compilerRuntimeExports.c(68);
  const {
    date,
    now,
    onDate,
    pos,
    trigger,
    onClose
  } = t0;
  let t1;
  if ($[0] !== date) {
    t1 = () => monthIndex(/* @__PURE__ */ new Date(`${date}T00:00`));
    $[0] = date;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const [month, setMonth] = reactExports.useState(t1);
  const ref = reactExports.useRef(null);
  useReturnFocus();
  let t2;
  let t3;
  if ($[2] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = () => {
      const menu = ref.current;
      (menu?.querySelector(".tp-t.on:not(:disabled)") ?? menu?.querySelector(".tp-t:not(:disabled)"))?.focus();
    };
    t3 = [];
    $[2] = t2;
    $[3] = t3;
  } else {
    t2 = $[2];
    t3 = $[3];
  }
  reactExports.useEffect(t2, t3);
  let T0;
  let t10;
  let t11;
  let t12;
  let t13;
  let t14;
  let t4;
  let t5;
  let t6;
  let t7;
  let t8;
  let t9;
  if ($[4] !== date || $[5] !== month || $[6] !== now || $[7] !== onClose || $[8] !== onDate || $[9] !== pos || $[10] !== trigger) {
    const start = weekStart();
    const year = Math.floor(month / 12);
    let t152;
    if ($[23] !== month || $[24] !== year) {
      t152 = new Date(year, month % 12, 1).toLocaleDateString("en-US", {
        month: "long",
        year: "numeric"
      });
      $[23] = month;
      $[24] = year;
      $[25] = t152;
    } else {
      t152 = $[25];
    }
    const title = t152;
    T0 = RailMenu;
    t10 = pos;
    t11 = onClose;
    t12 = "sch-menu dpop";
    t13 = ref;
    if ($[26] !== trigger) {
      t14 = [trigger];
      $[26] = trigger;
      $[27] = t14;
    } else {
      t14 = $[27];
    }
    t7 = "dialog";
    t8 = "Chọn ngày";
    let t162;
    if ($[28] !== title) {
      t162 = /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: title });
      $[28] = title;
      $[29] = t162;
    } else {
      t162 = $[29];
    }
    let t172;
    if ($[30] !== now) {
      t172 = monthIndex(new Date(now));
      $[30] = now;
      $[31] = t172;
    } else {
      t172 = $[31];
    }
    const t18 = month <= t172;
    let t19;
    if ($[32] !== month) {
      t19 = () => setMonth(month - 1);
      $[32] = month;
      $[33] = t19;
    } else {
      t19 = $[33];
    }
    let t20;
    if ($[34] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t20 = /* @__PURE__ */ jsxRuntimeExports.jsx(NavMark, { d: "M6.5 2 3.5 5l3 3" });
      $[34] = t20;
    } else {
      t20 = $[34];
    }
    let t21;
    if ($[35] !== t18 || $[36] !== t19) {
      t21 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "dp-nav", "aria-label": "Tháng trước", "data-tip": "Tháng trước", disabled: t18, onClick: t19, children: t20 });
      $[35] = t18;
      $[36] = t19;
      $[37] = t21;
    } else {
      t21 = $[37];
    }
    let t22;
    if ($[38] !== month) {
      t22 = () => setMonth(month + 1);
      $[38] = month;
      $[39] = t22;
    } else {
      t22 = $[39];
    }
    let t23;
    if ($[40] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t23 = /* @__PURE__ */ jsxRuntimeExports.jsx(NavMark, { d: "M3.5 2l3 3-3 3" });
      $[40] = t23;
    } else {
      t23 = $[40];
    }
    let t24;
    if ($[41] !== t22) {
      t24 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "dp-nav", "aria-label": "Tháng sau", "data-tip": "Tháng sau", onClick: t22, children: t23 });
      $[41] = t22;
      $[42] = t24;
    } else {
      t24 = $[42];
    }
    if ($[43] !== t162 || $[44] !== t21 || $[45] !== t24) {
      t9 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dp-head", children: [
        t162,
        t21,
        t24
      ] });
      $[43] = t162;
      $[44] = t21;
      $[45] = t24;
      $[46] = t9;
    } else {
      t9 = $[46];
    }
    t4 = "dp-g";
    t5 = weekDays(start).map(_temp$3);
    let t25;
    if ($[47] !== date || $[48] !== now || $[49] !== onDate) {
      t25 = (d) => d.inMonth ? /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: ["tp-t", d.today && "today", d.date === date && "on"].filter(Boolean).join(" "), "aria-label": dateLabel(d.date, now), "aria-pressed": d.date === date, disabled: d.past, onClick: () => onDate(d.date), children: d.day }, d.date) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", {}, d.date);
      $[47] = date;
      $[48] = now;
      $[49] = onDate;
      $[50] = t25;
    } else {
      t25 = $[50];
    }
    t6 = monthGrid(year, month % 12, now, start).flat().map(t25);
    $[4] = date;
    $[5] = month;
    $[6] = now;
    $[7] = onClose;
    $[8] = onDate;
    $[9] = pos;
    $[10] = trigger;
    $[11] = T0;
    $[12] = t10;
    $[13] = t11;
    $[14] = t12;
    $[15] = t13;
    $[16] = t14;
    $[17] = t4;
    $[18] = t5;
    $[19] = t6;
    $[20] = t7;
    $[21] = t8;
    $[22] = t9;
  } else {
    T0 = $[11];
    t10 = $[12];
    t11 = $[13];
    t12 = $[14];
    t13 = $[15];
    t14 = $[16];
    t4 = $[17];
    t5 = $[18];
    t6 = $[19];
    t7 = $[20];
    t8 = $[21];
    t9 = $[22];
  }
  let t15;
  if ($[51] !== t4 || $[52] !== t5 || $[53] !== t6) {
    t15 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t4, children: [
      t5,
      t6
    ] });
    $[51] = t4;
    $[52] = t5;
    $[53] = t6;
    $[54] = t15;
  } else {
    t15 = $[54];
  }
  let t16;
  if ($[55] !== t15 || $[56] !== t7 || $[57] !== t8 || $[58] !== t9) {
    t16 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { role: t7, "aria-label": t8, children: [
      t9,
      t15
    ] });
    $[55] = t15;
    $[56] = t7;
    $[57] = t8;
    $[58] = t9;
    $[59] = t16;
  } else {
    t16 = $[59];
  }
  let t17;
  if ($[60] !== T0 || $[61] !== t10 || $[62] !== t11 || $[63] !== t12 || $[64] !== t13 || $[65] !== t14 || $[66] !== t16) {
    t17 = /* @__PURE__ */ jsxRuntimeExports.jsx(T0, { pos: t10, onClose: t11, className: t12, menuRef: t13, alsoInside: t14, children: t16 });
    $[60] = T0;
    $[61] = t10;
    $[62] = t11;
    $[63] = t12;
    $[64] = t13;
    $[65] = t14;
    $[66] = t16;
    $[67] = t17;
  } else {
    t17 = $[67];
  }
  return t17;
}
function _temp$3(w) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "wd", "data-tip": w.long, children: w.short }, w.day);
}
function DateField(t0) {
  const $ = compilerRuntimeExports.c(18);
  const {
    date,
    now,
    onDate
  } = t0;
  const [pos, setPos] = reactExports.useState(null);
  const trigger = reactExports.useRef(null);
  const t1 = !!pos;
  let t2;
  if ($[0] !== pos) {
    t2 = (e) => setPos(pos ? null : menuUnder(e.currentTarget));
    $[0] = pos;
    $[1] = t2;
  } else {
    t2 = $[1];
  }
  let t3;
  if ($[2] !== date || $[3] !== now) {
    t3 = dateLabel(date, now);
    $[2] = date;
    $[3] = now;
    $[4] = t3;
  } else {
    t3 = $[4];
  }
  let t4;
  if ($[5] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx(ChevMark, {});
    $[5] = t4;
  } else {
    t4 = $[5];
  }
  let t5;
  if ($[6] !== t1 || $[7] !== t2 || $[8] !== t3) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { ref: trigger, type: "button", className: "pick w-date", "aria-label": "Ngày", "aria-haspopup": "dialog", "aria-expanded": t1, onClick: t2, children: [
      t3,
      t4
    ] });
    $[6] = t1;
    $[7] = t2;
    $[8] = t3;
    $[9] = t5;
  } else {
    t5 = $[9];
  }
  let t6;
  if ($[10] !== date || $[11] !== now || $[12] !== onDate || $[13] !== pos) {
    t6 = pos && /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { date, now, pos, trigger, onClose: () => setPos(null), onDate: (d) => {
      onDate(d);
      setPos(null);
    } });
    $[10] = date;
    $[11] = now;
    $[12] = onDate;
    $[13] = pos;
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
  return t7;
}
const labelOf = (choice) => CHOICE_GROUPS.flat().find((c) => c.value === choice)?.label ?? "Tần suất";
function ChoiceList(t0) {
  const $ = compilerRuntimeExports.c(16);
  const {
    choice,
    inSession,
    onPick,
    pos,
    trigger,
    onClose
  } = t0;
  const ref = reactExports.useRef(null);
  useReturnFocus();
  let t1;
  let t2;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = () => {
      const menu = ref.current;
      (menu?.querySelector('[aria-selected="true"]') ?? menu?.querySelector('[role="option"]'))?.focus();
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
  if ($[2] !== trigger) {
    t3 = [trigger];
    $[2] = trigger;
    $[3] = t3;
  } else {
    t3 = $[3];
  }
  let t4;
  if ($[4] !== choice || $[5] !== inSession || $[6] !== onClose || $[7] !== onPick) {
    t4 = CHOICE_GROUPS.map((group, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(reactExports.Fragment, { children: [
      i > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rail-div", role: "separator" }),
      group.map((c) => {
        const off = inSession && offInSession(c.value);
        const on = c.value === choice;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", role: "option", "aria-selected": on, "aria-disabled": off || void 0, "data-tip": off ? SESSION_OFF_WHY : void 0, onClick: () => {
          if (off) {
            return;
          }
          onPick(c.value);
          onClose();
        }, children: [
          c.label,
          on && /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "rm-cur" })
        ] }, c.value);
      })
    ] }, group[0]?.value));
    $[4] = choice;
    $[5] = inSession;
    $[6] = onClose;
    $[7] = onPick;
    $[8] = t4;
  } else {
    t4 = $[8];
  }
  let t5;
  if ($[9] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { role: "listbox", "aria-label": "Tần suất", onKeyDown: stepOption, children: t4 });
    $[9] = t4;
    $[10] = t5;
  } else {
    t5 = $[10];
  }
  let t6;
  if ($[11] !== onClose || $[12] !== pos || $[13] !== t3 || $[14] !== t5) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx(RailMenu, { pos, onClose, className: "sch-menu hpop", menuRef: ref, alsoInside: t3, children: t5 });
    $[11] = onClose;
    $[12] = pos;
    $[13] = t3;
    $[14] = t5;
    $[15] = t6;
  } else {
    t6 = $[15];
  }
  return t6;
}
function HowOftenMenu(t0) {
  const $ = compilerRuntimeExports.c(20);
  const {
    choice,
    inSession,
    onPick
  } = t0;
  const [pos, setPos] = reactExports.useState(null);
  const trigger = reactExports.useRef(null);
  const unpicked = choice === null;
  let t1;
  let t2;
  if ($[0] !== unpicked) {
    t1 = () => {
      if (!unpicked || !trigger.current) {
        return;
      }
      trigger.current.focus();
      setPos(menuUnder(trigger.current));
    };
    t2 = [unpicked];
    $[0] = unpicked;
    $[1] = t1;
    $[2] = t2;
  } else {
    t1 = $[1];
    t2 = $[2];
  }
  reactExports.useEffect(t1, t2);
  const t3 = !!pos;
  let t4;
  if ($[3] !== pos) {
    t4 = (e) => setPos(pos ? null : menuUnder(e.currentTarget));
    $[3] = pos;
    $[4] = t4;
  } else {
    t4 = $[4];
  }
  let t5;
  if ($[5] !== choice) {
    t5 = labelOf(choice);
    $[5] = choice;
    $[6] = t5;
  } else {
    t5 = $[6];
  }
  let t6;
  if ($[7] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx(ChevMark, {});
    $[7] = t6;
  } else {
    t6 = $[7];
  }
  let t7;
  if ($[8] !== t3 || $[9] !== t4 || $[10] !== t5) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { ref: trigger, type: "button", className: "pick w-rep", "aria-label": "Tần suất", "aria-haspopup": "listbox", "aria-expanded": t3, onClick: t4, children: [
      t5,
      t6
    ] });
    $[8] = t3;
    $[9] = t4;
    $[10] = t5;
    $[11] = t7;
  } else {
    t7 = $[11];
  }
  let t8;
  if ($[12] !== choice || $[13] !== inSession || $[14] !== onPick || $[15] !== pos) {
    t8 = pos && /* @__PURE__ */ jsxRuntimeExports.jsx(ChoiceList, { choice, inSession, onPick, pos, trigger, onClose: () => setPos(null) });
    $[12] = choice;
    $[13] = inSession;
    $[14] = onPick;
    $[15] = pos;
    $[16] = t8;
  } else {
    t8 = $[16];
  }
  let t9;
  if ($[17] !== t7 || $[18] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t7,
      t8
    ] });
    $[17] = t7;
    $[18] = t8;
    $[19] = t9;
  } else {
    t9 = $[19];
  }
  return t9;
}
const MONTH_DAYS = 28;
function DayGrid(t0) {
  const $ = compilerRuntimeExports.c(14);
  const {
    mday,
    onDay,
    pos,
    trigger,
    onClose
  } = t0;
  const ref = reactExports.useRef(null);
  useReturnFocus();
  let t1;
  let t2;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = () => ref.current?.querySelector(".tp-t.on")?.focus();
    t2 = [];
    $[0] = t1;
    $[1] = t2;
  } else {
    t1 = $[0];
    t2 = $[1];
  }
  reactExports.useEffect(t1, t2);
  let t3;
  if ($[2] !== mday || $[3] !== onDay) {
    t3 = (day, label, t42) => {
      const last = t42 === void 0 ? false : t42;
      return /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", role: "option", className: ["tp-t", last && "last", day === mday && "on"].filter(Boolean).join(" "), "aria-label": monthDayWords(day), "aria-selected": day === mday, onClick: () => onDay(day), children: label }, day);
    };
    $[2] = mday;
    $[3] = onDay;
    $[4] = t3;
  } else {
    t3 = $[4];
  }
  const tile = t3;
  let t4;
  if ($[5] !== trigger) {
    t4 = [trigger];
    $[5] = trigger;
    $[6] = t4;
  } else {
    t4 = $[6];
  }
  let t5;
  if ($[7] !== tile) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mp-g", role: "listbox", "aria-label": "Ngày trong tháng", onKeyDown: stepOption, children: [
      Array.from({
        length: MONTH_DAYS
      }, (_, i) => tile(i + 1, String(i + 1))),
      tile(LAST_DAY, monthDayWords(LAST_DAY), true)
    ] });
    $[7] = tile;
    $[8] = t5;
  } else {
    t5 = $[8];
  }
  let t6;
  if ($[9] !== onClose || $[10] !== pos || $[11] !== t4 || $[12] !== t5) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx(RailMenu, { pos, onClose, className: "sch-menu mpop", menuRef: ref, alsoInside: t4, children: t5 });
    $[9] = onClose;
    $[10] = pos;
    $[11] = t4;
    $[12] = t5;
    $[13] = t6;
  } else {
    t6 = $[13];
  }
  return t6;
}
function MonthDayField(t0) {
  const $ = compilerRuntimeExports.c(16);
  const {
    mday,
    onDay
  } = t0;
  const [pos, setPos] = reactExports.useState(null);
  const trigger = reactExports.useRef(null);
  const t1 = !!pos;
  let t2;
  if ($[0] !== pos) {
    t2 = (e) => setPos(pos ? null : menuUnder(e.currentTarget));
    $[0] = pos;
    $[1] = t2;
  } else {
    t2 = $[1];
  }
  let t3;
  if ($[2] !== mday) {
    t3 = monthDayWords(mday);
    $[2] = mday;
    $[3] = t3;
  } else {
    t3 = $[3];
  }
  let t4;
  if ($[4] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx(ChevMark, {});
    $[4] = t4;
  } else {
    t4 = $[4];
  }
  let t5;
  if ($[5] !== t1 || $[6] !== t2 || $[7] !== t3) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { ref: trigger, type: "button", className: "pick w-mday", "aria-label": "Ngày trong tháng", "aria-haspopup": "listbox", "aria-expanded": t1, onClick: t2, children: [
      t3,
      t4
    ] });
    $[5] = t1;
    $[6] = t2;
    $[7] = t3;
    $[8] = t5;
  } else {
    t5 = $[8];
  }
  let t6;
  if ($[9] !== mday || $[10] !== onDay || $[11] !== pos) {
    t6 = pos && /* @__PURE__ */ jsxRuntimeExports.jsx(DayGrid, { mday, pos, trigger, onClose: () => setPos(null), onDay: (d) => {
      onDay(d);
      setPos(null);
    } });
    $[9] = mday;
    $[10] = onDay;
    $[11] = pos;
    $[12] = t6;
  } else {
    t6 = $[12];
  }
  let t7;
  if ($[13] !== t5 || $[14] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t5,
      t6
    ] });
    $[13] = t5;
    $[14] = t6;
    $[15] = t7;
  } else {
    t7 = $[15];
  }
  return t7;
}
function Tiles(t0) {
  const $ = compilerRuntimeExports.c(11);
  const {
    tiles,
    on,
    onPick,
    name
  } = t0;
  let t1;
  if ($[0] !== name || $[1] !== on || $[2] !== onPick || $[3] !== tiles) {
    let t22;
    if ($[5] !== name || $[6] !== on || $[7] !== onPick) {
      t22 = (t) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: t.value === on ? "tp-t on" : "tp-t", "aria-label": name?.(t.value), "aria-pressed": t.value === on, disabled: t.past, onClick: () => onPick(t.value), children: t.label }, t.value);
      $[5] = name;
      $[6] = on;
      $[7] = onPick;
      $[8] = t22;
    } else {
      t22 = $[8];
    }
    t1 = tiles.map(t22);
    $[0] = name;
    $[1] = on;
    $[2] = onPick;
    $[3] = tiles;
    $[4] = t1;
  } else {
    t1 = $[4];
  }
  let t2;
  if ($[9] !== t1) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: t1 });
    $[9] = t1;
    $[10] = t2;
  } else {
    t2 = $[10];
  }
  return t2;
}
function TimeGrid(t0) {
  const $ = compilerRuntimeExports.c(39);
  const {
    time,
    date,
    now,
    onTime,
    pos,
    field,
    onClose
  } = t0;
  let t1;
  if ($[0] !== time) {
    t1 = time.split(":").map(Number);
    $[0] = time;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const [t2, t3] = t1;
  const hour = t2 === void 0 ? 9 : t2;
  const minute = t3 === void 0 ? 0 : t3;
  let t4;
  if ($[2] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t4 = uses24Hour();
    $[2] = t4;
  } else {
    t4 = $[2];
  }
  const h12 = !t4;
  let t5;
  if ($[3] !== field) {
    t5 = [field];
    $[3] = field;
    $[4] = t5;
  } else {
    t5 = $[4];
  }
  let t6;
  let t7;
  if ($[5] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t6 = h12 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tp-ap am", children: "AM" });
    t7 = h12 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tp-ap pm", children: "CH" });
    $[5] = t6;
    $[6] = t7;
  } else {
    t6 = $[5];
    t7 = $[6];
  }
  let t8;
  if ($[7] !== date || $[8] !== now) {
    t8 = hourTiles(date, now);
    $[7] = date;
    $[8] = now;
    $[9] = t8;
  } else {
    t8 = $[9];
  }
  let t9;
  if ($[10] !== minute || $[11] !== onTime) {
    t9 = (h_0) => onTime(clockOf(h_0, minute));
    $[10] = minute;
    $[11] = onTime;
    $[12] = t9;
  } else {
    t9 = $[12];
  }
  let t10;
  if ($[13] !== hour || $[14] !== t8 || $[15] !== t9) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: h12 ? "tp-h ap" : "tp-h", role: "group", "aria-label": "Giờ", children: [
      t6,
      t7,
      /* @__PURE__ */ jsxRuntimeExports.jsx(Tiles, { tiles: t8, on: hour, name: _temp2$2, onPick: t9 })
    ] });
    $[13] = hour;
    $[14] = t8;
    $[15] = t9;
    $[16] = t10;
  } else {
    t10 = $[16];
  }
  let t11;
  if ($[17] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tp-sep" });
    $[17] = t11;
  } else {
    t11 = $[17];
  }
  let t12;
  if ($[18] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t12 = h12 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", {});
    $[18] = t12;
  } else {
    t12 = $[18];
  }
  let t13;
  if ($[19] !== date || $[20] !== now || $[21] !== time) {
    t13 = minuteTiles(date, time, now);
    $[19] = date;
    $[20] = now;
    $[21] = time;
    $[22] = t13;
  } else {
    t13 = $[22];
  }
  let t14;
  if ($[23] !== hour || $[24] !== onClose || $[25] !== onTime) {
    t14 = (m) => {
      onTime(clockOf(hour, m));
      onClose();
    };
    $[23] = hour;
    $[24] = onClose;
    $[25] = onTime;
    $[26] = t14;
  } else {
    t14 = $[26];
  }
  let t15;
  if ($[27] !== minute || $[28] !== t13 || $[29] !== t14) {
    t15 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: h12 ? "tp-m ap" : "tp-m", role: "group", "aria-label": "Phút", children: [
      t12,
      /* @__PURE__ */ jsxRuntimeExports.jsx(Tiles, { tiles: t13, on: minute, onPick: t14 })
    ] });
    $[27] = minute;
    $[28] = t13;
    $[29] = t14;
    $[30] = t15;
  } else {
    t15 = $[30];
  }
  let t16;
  if ($[31] !== t10 || $[32] !== t15) {
    t16 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { role: "dialog", "aria-label": "Chọn giờ", onMouseDown: _temp$2, children: [
      t10,
      t11,
      t15
    ] });
    $[31] = t10;
    $[32] = t15;
    $[33] = t16;
  } else {
    t16 = $[33];
  }
  let t17;
  if ($[34] !== onClose || $[35] !== pos || $[36] !== t16 || $[37] !== t5) {
    t17 = /* @__PURE__ */ jsxRuntimeExports.jsx(RailMenu, { pos, onClose, className: "sch-menu tpop", alsoInside: t5, children: t16 });
    $[34] = onClose;
    $[35] = pos;
    $[36] = t16;
    $[37] = t5;
    $[38] = t17;
  } else {
    t17 = $[38];
  }
  return t17;
}
function _temp2$2(h) {
  return timeLabel(clockOf(h, 0));
}
function _temp$2(e) {
  return e.preventDefault();
}
function TimeField(t0) {
  const $ = compilerRuntimeExports.c(32);
  const {
    time,
    date,
    now,
    onTime
  } = t0;
  const [draft, setDraft] = reactExports.useState(null);
  const [grid, setGrid] = reactExports.useState(null);
  const field = reactExports.useRef(null);
  const before = reactExports.useRef(time);
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = (el) => setGrid((g) => g ?? menuUnder(el));
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  const open = t1;
  let t2;
  if ($[1] !== draft || $[2] !== onTime) {
    t2 = () => {
      if (draft !== null && !parseTime(draft)) {
        onTime(before.current);
      }
      setDraft(null);
      setGrid(null);
    };
    $[1] = draft;
    $[2] = onTime;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  const settle = t2;
  let t3;
  if ($[4] !== onTime || $[5] !== settle || $[6] !== time) {
    t3 = (e) => {
      if (isComposing(e)) {
        return;
      }
      if (e.key === "Enter" && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        settle();
      } else {
        if (e.key === "ArrowUp" || e.key === "ArrowDown") {
          e.preventDefault();
          setDraft(null);
          onTime(stepTime(time, e.key === "ArrowUp" ? 1 : -1));
        }
      }
    };
    $[4] = onTime;
    $[5] = settle;
    $[6] = time;
    $[7] = t3;
  } else {
    t3 = $[7];
  }
  const onKey = t3;
  const t4 = !!grid;
  let t5;
  if ($[8] !== draft || $[9] !== time) {
    t5 = draft ?? timeLabel(time);
    $[8] = draft;
    $[9] = time;
    $[10] = t5;
  } else {
    t5 = $[10];
  }
  let t6;
  let t7;
  if ($[11] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t6 = (e_0) => {
      e_0.currentTarget.select();
      open(e_0.currentTarget);
    };
    t7 = (e_1) => open(e_1.currentTarget);
    $[11] = t6;
    $[12] = t7;
  } else {
    t6 = $[11];
    t7 = $[12];
  }
  let t8;
  if ($[13] !== draft || $[14] !== onTime || $[15] !== time) {
    t8 = (e_2) => {
      if (draft === null) {
        before.current = time;
      }
      setDraft(e_2.target.value);
      const typed = parseTime(e_2.target.value);
      if (typed) {
        onTime(typed);
      }
    };
    $[13] = draft;
    $[14] = onTime;
    $[15] = time;
    $[16] = t8;
  } else {
    t8 = $[16];
  }
  let t9;
  if ($[17] !== onKey || $[18] !== settle || $[19] !== t4 || $[20] !== t5 || $[21] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsx("input", { ref: field, className: "fld w-time", role: "combobox", "aria-label": "Thời gian", "aria-haspopup": "dialog", "aria-expanded": t4, spellCheck: false, value: t5, onFocus: t6, onClick: t7, onBlur: settle, onKeyDown: onKey, onChange: t8 });
    $[17] = onKey;
    $[18] = settle;
    $[19] = t4;
    $[20] = t5;
    $[21] = t8;
    $[22] = t9;
  } else {
    t9 = $[22];
  }
  let t10;
  if ($[23] !== date || $[24] !== grid || $[25] !== now || $[26] !== onTime || $[27] !== time) {
    t10 = grid && /* @__PURE__ */ jsxRuntimeExports.jsx(TimeGrid, { time, date, now, pos: grid, field, onClose: () => setGrid(null), onTime: (t) => {
      setDraft(null);
      onTime(t);
    } });
    $[23] = date;
    $[24] = grid;
    $[25] = now;
    $[26] = onTime;
    $[27] = time;
    $[28] = t10;
  } else {
    t10 = $[28];
  }
  let t11;
  if ($[29] !== t10 || $[30] !== t9) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t9,
      t10
    ] });
    $[29] = t10;
    $[30] = t9;
    $[31] = t11;
  } else {
    t11 = $[31];
  }
  return t11;
}
function Days(t0) {
  const $ = compilerRuntimeExports.c(8);
  const {
    fields,
    onFields
  } = t0;
  let t1;
  if ($[0] !== fields || $[1] !== onFields) {
    t1 = (day) => {
      const on = fields.days.includes(day);
      if (on && fields.days.length === 1) {
        return;
      }
      onFields({
        ...fields,
        days: on ? fields.days.filter((d) => d !== day) : [...fields.days, day].sort(_temp$1)
      });
    };
    $[0] = fields;
    $[1] = onFields;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  const flip = t1;
  let t2;
  if ($[3] !== fields || $[4] !== flip) {
    t2 = weekDays(weekStart()).map((w) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: fields.days.includes(w.day) ? "on" : void 0, "aria-pressed": fields.days.includes(w.day), "aria-label": w.long, "data-tip": w.long, onClick: () => flip(w.day), children: w.short }, w.day));
    $[3] = fields;
    $[4] = flip;
    $[5] = t2;
  } else {
    t2 = $[5];
  }
  let t3;
  if ($[6] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "days", role: "group", "aria-label": "Các ngày", children: t2 });
    $[6] = t2;
    $[7] = t3;
  } else {
    t3 = $[7];
  }
  return t3;
}
function _temp$1(a, b) {
  return a - b;
}
function ChoiceField(t0) {
  const $ = compilerRuntimeExports.c(48);
  const {
    fields,
    onFields,
    inSession,
    now
  } = t0;
  let t1;
  if ($[0] !== fields || $[1] !== now || $[2] !== onFields) {
    t1 = (date) => /* @__PURE__ */ jsxRuntimeExports.jsx(TimeField, { time: fields.time, date, now, onTime: (t) => onFields({
      ...fields,
      time: t
    }) });
    $[0] = fields;
    $[1] = now;
    $[2] = onFields;
    $[3] = t1;
  } else {
    t1 = $[3];
  }
  const time = t1;
  switch (fields.choice) {
    case "once": {
      let t2;
      if ($[4] !== fields || $[5] !== onFields) {
        t2 = (date_0) => onFields({
          ...fields,
          date: date_0
        });
        $[4] = fields;
        $[5] = onFields;
        $[6] = t2;
      } else {
        t2 = $[6];
      }
      let t3;
      if ($[7] !== fields.date || $[8] !== now || $[9] !== t2) {
        t3 = /* @__PURE__ */ jsxRuntimeExports.jsx(DateField, { date: fields.date, now, onDate: t2 });
        $[7] = fields.date;
        $[8] = now;
        $[9] = t2;
        $[10] = t3;
      } else {
        t3 = $[10];
      }
      let t4;
      if ($[11] !== fields.date || $[12] !== time) {
        t4 = time(fields.date);
        $[11] = fields.date;
        $[12] = time;
        $[13] = t4;
      } else {
        t4 = $[13];
      }
      let t5;
      if ($[14] !== t3 || $[15] !== t4) {
        t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          t3,
          t4
        ] });
        $[14] = t3;
        $[15] = t4;
        $[16] = t5;
      } else {
        t5 = $[16];
      }
      return t5;
    }
    case "every": {
      const t2 = String(fields.minutes);
      const t3 = inSession ? "Tối thiểu là 5 phút" : "Tối thiểu là 1 giờ";
      let t4;
      if ($[17] !== inSession) {
        t4 = intervalsFor(inSession).map(_temp2$1);
        $[17] = inSession;
        $[18] = t4;
      } else {
        t4 = $[18];
      }
      let t5;
      if ($[19] !== fields || $[20] !== onFields) {
        t5 = (v) => onFields({
          ...fields,
          minutes: Number(v)
        });
        $[19] = fields;
        $[20] = onFields;
        $[21] = t5;
      } else {
        t5 = $[21];
      }
      let t6;
      if ($[22] !== t2 || $[23] !== t3 || $[24] !== t4 || $[25] !== t5) {
        t6 = /* @__PURE__ */ jsxRuntimeExports.jsx(Pick, { label: "Khoảng lặp", value: t2, title: t3, options: t4, onPick: t5 });
        $[22] = t2;
        $[23] = t3;
        $[24] = t4;
        $[25] = t5;
        $[26] = t6;
      } else {
        t6 = $[26];
      }
      return t6;
    }
    case "weekly":
    case "biweekly": {
      let t2;
      if ($[27] !== fields || $[28] !== onFields) {
        t2 = /* @__PURE__ */ jsxRuntimeExports.jsx(Days, { fields, onFields });
        $[27] = fields;
        $[28] = onFields;
        $[29] = t2;
      } else {
        t2 = $[29];
      }
      let t3;
      if ($[30] !== time) {
        t3 = time(null);
        $[30] = time;
        $[31] = t3;
      } else {
        t3 = $[31];
      }
      let t4;
      if ($[32] !== t2 || $[33] !== t3) {
        t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          t2,
          t3
        ] });
        $[32] = t2;
        $[33] = t3;
        $[34] = t4;
      } else {
        t4 = $[34];
      }
      return t4;
    }
    case "monthly": {
      let t2;
      if ($[35] !== fields || $[36] !== onFields) {
        t2 = (mday) => onFields({
          ...fields,
          mday
        });
        $[35] = fields;
        $[36] = onFields;
        $[37] = t2;
      } else {
        t2 = $[37];
      }
      let t3;
      if ($[38] !== fields.mday || $[39] !== t2) {
        t3 = /* @__PURE__ */ jsxRuntimeExports.jsx(MonthDayField, { mday: fields.mday, onDay: t2 });
        $[38] = fields.mday;
        $[39] = t2;
        $[40] = t3;
      } else {
        t3 = $[40];
      }
      let t4;
      if ($[41] !== time) {
        t4 = time(null);
        $[41] = time;
        $[42] = t4;
      } else {
        t4 = $[42];
      }
      let t5;
      if ($[43] !== t3 || $[44] !== t4) {
        t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          t3,
          t4
        ] });
        $[43] = t3;
        $[44] = t4;
        $[45] = t5;
      } else {
        t5 = $[45];
      }
      return t5;
    }
    case "daily":
    case "weekdays": {
      let t2;
      if ($[46] !== time) {
        t2 = time(null);
        $[46] = time;
        $[47] = t2;
      } else {
        t2 = $[47];
      }
      return t2;
    }
    default: {
      return null;
    }
  }
}
function _temp2$1(m) {
  return {
    value: String(m),
    label: intervalLabel(m)
  };
}
function WhenRow(t0) {
  const $ = compilerRuntimeExports.c(12);
  const {
    fields,
    onFields,
    inSession,
    now,
    kept,
    echo
  } = t0;
  let t1;
  if ($[0] !== fields || $[1] !== inSession || $[2] !== kept || $[3] !== now || $[4] !== onFields) {
    t1 = fields.choice === "custom" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "custom", "data-tip": "Do agent thiết lập", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ScheduleClock, { className: "ck" }),
      describeWhen(kept),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "chg", onClick: () => onFields({
        ...fields,
        choice: null
      }), children: "Thay đổi" })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "sf", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(HowOftenMenu, { choice: fields.choice, inSession, onPick: (choice) => onFields({
        ...fields,
        choice
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ChoiceField, { fields, onFields, inSession, now })
    ] });
    $[0] = fields;
    $[1] = inSession;
    $[2] = kept;
    $[3] = now;
    $[4] = onFields;
    $[5] = t1;
  } else {
    t1 = $[5];
  }
  let t2;
  if ($[6] !== echo || $[7] !== inSession) {
    t2 = echo && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: echo.warn ? "echo warn" : "echo", "data-tip": inSession ? "Kết thúc sau 7 ngày kể từ khi tạo" : void 0, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Facts, { text: echo.text }) });
    $[6] = echo;
    $[7] = inSession;
    $[8] = t2;
  } else {
    t2 = $[8];
  }
  let t3;
  if ($[9] !== t1 || $[10] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t1,
      t2
    ] });
    $[9] = t1;
    $[10] = t2;
    $[11] = t3;
  } else {
    t3 = $[11];
  }
  return t3;
}
const log = trace("schedules");
const formKeys = /* @__PURE__ */ new WeakMap();
let lastKey = 0;
const keyOf = (form) => {
  const known = formKeys.get(form);
  if (known !== void 0) return known;
  formKeys.set(form, ++lastKey);
  return lastKey;
};
function ScheduleForm() {
  const $ = compilerRuntimeExports.c(5);
  const form = useStore(_temp);
  if (!form) {
    return null;
  }
  let t0;
  if ($[0] !== form) {
    t0 = keyOf(form);
    $[0] = form;
    $[1] = t0;
  } else {
    t0 = $[1];
  }
  let t1;
  if ($[2] !== form || $[3] !== t0) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx(FormSheet, { form }, t0);
    $[2] = form;
    $[3] = t0;
    $[4] = t1;
  } else {
    t1 = $[4];
  }
  return t1;
}
function _temp(s) {
  return s.scheduleForm;
}
const sameWhen = (a, b) => JSON.stringify(a) === JSON.stringify(b);
function draftToSave(draft, when, name, runsOn) {
  if (draft.target.kind === "session") {
    const {
      id,
      projectId,
      prompt,
      target
    } = draft;
    return {
      ...id ? {
        id
      } : {},
      projectId,
      name: "",
      prompt,
      when,
      target
    };
  }
  const {
    engine,
    model,
    effort,
    mode
  } = runsOn;
  return {
    ...draft,
    name: name.trim() || suggestName(draft.prompt),
    when,
    engine,
    model,
    effort,
    permissionMode: mode
  };
}
function useFormModel(form, view) {
  const $ = compilerRuntimeExports.c(44);
  const now = useClock();
  const [draft, setDraft] = reactExports.useState(form.draft);
  let t0;
  if ($[0] !== form.draft.target.kind || $[1] !== form.draft.when || $[2] !== now) {
    t0 = () => fieldsOf(form.draft.when, form.draft.target.kind === "session", now);
    $[0] = form.draft.target.kind;
    $[1] = form.draft.when;
    $[2] = now;
    $[3] = t0;
  } else {
    t0 = $[3];
  }
  const [fields, setFields] = reactExports.useState(t0);
  let t1;
  if ($[4] !== fields || $[5] !== form.draft) {
    t1 = () => JSON.stringify([form.draft, fields]);
    $[4] = fields;
    $[5] = form.draft;
    $[6] = t1;
  } else {
    t1 = $[6];
  }
  const [opened] = reactExports.useState(t1);
  let t2;
  if ($[7] !== form.draft.name || $[8] !== form.editId) {
    t2 = !!form.draft.name.trim() || !!form.editId;
    $[7] = form.draft.name;
    $[8] = form.editId;
    $[9] = t2;
  } else {
    t2 = $[9];
  }
  const [named, setNamed] = reactExports.useState(t2);
  const runsOn = useRunsOn(draft);
  const inSession = draft.target.kind === "session";
  let shown;
  let t3;
  let when;
  if ($[10] !== draft.target.kind || $[11] !== fields || $[12] !== form.draft.when || $[13] !== inSession || $[14] !== now || $[15] !== view) {
    shown = bumpPastToday(fields, now);
    when = whenOf(shown, form.draft.when, now);
    const unchanged = !!view && !!when && sameWhen(when, view.when) && view.target.kind === draft.target.kind;
    t3 = when && echoOf({
      when,
      inSession,
      now,
      endsAt: view?.expiresAt,
      ...unchanged && view ? {
        next: view.nextFireAt
      } : {}
    });
    $[10] = draft.target.kind;
    $[11] = fields;
    $[12] = form.draft.when;
    $[13] = inSession;
    $[14] = now;
    $[15] = view;
    $[16] = shown;
    $[17] = t3;
    $[18] = when;
  } else {
    shown = $[16];
    t3 = $[17];
    when = $[18];
  }
  const echo = t3;
  let t4;
  if ($[19] !== draft.name || $[20] !== draft.prompt || $[21] !== named) {
    t4 = named ? draft.name : suggestName(draft.prompt);
    $[19] = draft.name;
    $[20] = draft.prompt;
    $[21] = named;
    $[22] = t4;
  } else {
    t4 = $[22];
  }
  let t5;
  if ($[23] !== draft) {
    t5 = (name) => {
      setNamed(true);
      setDraft({
        ...draft,
        name
      });
    };
    $[23] = draft;
    $[24] = t5;
  } else {
    t5 = $[24];
  }
  let t6;
  if ($[25] !== draft || $[26] !== now || $[27] !== shown) {
    t6 = (v) => {
      setDraft({
        ...draft,
        projectId: v.projectId,
        target: v.target
      });
      setFields(forTarget(shown, v.target.kind === "session", now));
    };
    $[25] = draft;
    $[26] = now;
    $[27] = shown;
    $[28] = t6;
  } else {
    t6 = $[28];
  }
  let t7;
  if ($[29] !== draft || $[30] !== fields) {
    t7 = JSON.stringify([draft, fields]);
    $[29] = draft;
    $[30] = fields;
    $[31] = t7;
  } else {
    t7 = $[31];
  }
  const t8 = t7 !== opened;
  let t9;
  if ($[32] !== draft || $[33] !== echo || $[34] !== inSession || $[35] !== now || $[36] !== runsOn || $[37] !== shown || $[38] !== t4 || $[39] !== t5 || $[40] !== t6 || $[41] !== t8 || $[42] !== when) {
    t9 = {
      now,
      draft,
      setDraft,
      fields: shown,
      setFields,
      name: t4,
      setName: t5,
      inSession,
      when,
      echo,
      runsOn,
      onRunsIn: t6,
      dirty: t8
    };
    $[32] = draft;
    $[33] = echo;
    $[34] = inSession;
    $[35] = now;
    $[36] = runsOn;
    $[37] = shown;
    $[38] = t4;
    $[39] = t5;
    $[40] = t6;
    $[41] = t8;
    $[42] = when;
    $[43] = t9;
  } else {
    t9 = $[43];
  }
  return t9;
}
function overlayAbove(e) {
  const s = useStore.getState();
  if (s.quitSheet || s.commandPalette || s.settingsOpen || s.mcpOpen || s.glance) return true;
  const menu = e.key === "Escape" ? ".rail-menu.sch-menu" : ".rail-menu.sch-menu:not(.tpop)";
  return !!document.querySelector(menu) || document.querySelectorAll(".exit-scrim").length > 1;
}
function FormFields(t0) {
  const $ = compilerRuntimeExports.c(37);
  const {
    m,
    editRepeat,
    editTask
  } = t0;
  let t1;
  if ($[0] !== m.draft.projectId || $[1] !== m.draft.target) {
    t1 = {
      projectId: m.draft.projectId,
      target: m.draft.target
    };
    $[0] = m.draft.projectId;
    $[1] = m.draft.target;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  const runsIn = t1;
  let t2;
  if ($[3] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "k", children: "Chạy trong" });
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  let t3;
  if ($[4] !== editRepeat || $[5] !== editTask || $[6] !== m.onRunsIn || $[7] !== runsIn) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "c rin-c", children: editRepeat ? /* @__PURE__ */ jsxRuntimeExports.jsx(RunsInFact, { value: runsIn }) : /* @__PURE__ */ jsxRuntimeExports.jsx(RunsInPicker, { value: runsIn, projectsOnly: editTask, onPick: m.onRunsIn }) });
    $[4] = editRepeat;
    $[5] = editTask;
    $[6] = m.onRunsIn;
    $[7] = runsIn;
    $[8] = t3;
  } else {
    t3 = $[8];
  }
  let t4;
  if ($[9] !== m) {
    t4 = !m.inSession && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "k", children: "Tên" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "c", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "fld", "aria-label": "Tên", value: m.name, onChange: (e) => m.setName(e.target.value) }) })
    ] });
    $[9] = m;
    $[10] = t4;
  } else {
    t4 = $[10];
  }
  let t5;
  if ($[11] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "k", children: "Prompt" });
    $[11] = t5;
  } else {
    t5 = $[11];
  }
  const t6 = m.inSession ? 2 : 4;
  const t7 = m.inSession ? "Được gửi vào phiên đúng như cách bạn nhập" : "Mỗi lần chạy đều bắt đầu mới, vì vậy hãy nêu đầy đủ mọi thông tin cần thiết.";
  let t8;
  if ($[12] !== m) {
    t8 = (e_0) => m.setDraft({
      ...m.draft,
      prompt: e_0.target.value
    });
    $[12] = m;
    $[13] = t8;
  } else {
    t8 = $[13];
  }
  let t9;
  if ($[14] !== m.draft.prompt || $[15] !== t6 || $[16] !== t7 || $[17] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "c", children: /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { className: "fld", "aria-label": "Prompt", rows: t6, autoFocus: true, placeholder: t7, value: m.draft.prompt, onChange: t8 }) });
    $[14] = m.draft.prompt;
    $[15] = t6;
    $[16] = t7;
    $[17] = t8;
    $[18] = t9;
  } else {
    t9 = $[18];
  }
  let t10;
  if ($[19] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "k", children: "Lên lịch" });
    $[19] = t10;
  } else {
    t10 = $[19];
  }
  let t11;
  if ($[20] !== m.draft.when || $[21] !== m.echo || $[22] !== m.fields || $[23] !== m.inSession || $[24] !== m.now || $[25] !== m.setFields) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "c sched", children: /* @__PURE__ */ jsxRuntimeExports.jsx(WhenRow, { fields: m.fields, onFields: m.setFields, inSession: m.inSession, now: m.now, kept: m.draft.when, echo: m.echo }) });
    $[20] = m.draft.when;
    $[21] = m.echo;
    $[22] = m.fields;
    $[23] = m.inSession;
    $[24] = m.now;
    $[25] = m.setFields;
    $[26] = t11;
  } else {
    t11 = $[26];
  }
  let t12;
  if ($[27] !== m.draft || $[28] !== m.runsOn || $[29] !== m.setDraft) {
    t12 = m.draft.target.kind === "session" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "k", children: "Chạy trên" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "c", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SessionFact, { sessionId: m.draft.target.sessionId }) })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(NewSessionRows, { draft: m.draft, value: m.runsOn, onDraft: m.setDraft });
    $[27] = m.draft;
    $[28] = m.runsOn;
    $[29] = m.setDraft;
    $[30] = t12;
  } else {
    t12 = $[30];
  }
  let t13;
  if ($[31] !== t11 || $[32] !== t12 || $[33] !== t3 || $[34] !== t4 || $[35] !== t9) {
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tf-grid", children: [
      t2,
      t3,
      t4,
      t5,
      t9,
      t10,
      t11,
      t12
    ] });
    $[31] = t11;
    $[32] = t12;
    $[33] = t3;
    $[34] = t4;
    $[35] = t9;
    $[36] = t13;
  } else {
    t13 = $[36];
  }
  return t13;
}
function FormSheet(t0) {
  const $ = compilerRuntimeExports.c(58);
  const {
    form
  } = t0;
  const close = useStore(_temp2);
  const saveSchedule = useStore(_temp3);
  const deleteSchedule = useStore(_temp4);
  let t1;
  if ($[0] !== form.editId) {
    t1 = (s_2) => form.editId ? s_2.schedules.find((t) => t.id === form.editId) : void 0;
    $[0] = form.editId;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const view = useStore(t1);
  const m = useFormModel(form, view);
  const [error, setError] = reactExports.useState(null);
  const [busy, setBusy] = reactExports.useState(false);
  const sheetRef = reactExports.useRef(null);
  useReturnFocus();
  useModalFocus(sheetRef);
  const editRepeat = !!form.editId && form.draft.target.kind === "session";
  let t2;
  if ($[2] !== busy || $[3] !== m.draft || $[4] !== m.echo?.warn || $[5] !== m.when) {
    t2 = !!m.when && !m.echo?.warn && !!m.draft.prompt.trim() && !!m.draft.projectId && !busy;
    $[2] = busy;
    $[3] = m.draft;
    $[4] = m.echo?.warn;
    $[5] = m.when;
    $[6] = t2;
  } else {
    t2 = $[6];
  }
  const ready = t2;
  let t3;
  if ($[7] !== m.draft || $[8] !== m.name || $[9] !== m.runsOn || $[10] !== m.when || $[11] !== ready || $[12] !== saveSchedule) {
    t3 = () => {
      if (!ready || !m.when) {
        return;
      }
      const out = draftToSave(m.draft, m.when, m.name, m.runsOn);
      log("save", {
        id: out.id,
        target: out.target.kind,
        when: out.when.kind
      });
      setBusy(true);
      setError(null);
      saveSchedule(out).catch((err) => setError(err instanceof Error ? err.message : String(err))).finally(() => setBusy(false));
    };
    $[7] = m.draft;
    $[8] = m.name;
    $[9] = m.runsOn;
    $[10] = m.when;
    $[11] = ready;
    $[12] = saveSchedule;
    $[13] = t3;
  } else {
    t3 = $[13];
  }
  const submit = t3;
  let t4;
  if ($[14] !== close || $[15] !== deleteSchedule || $[16] !== form.editId) {
    t4 = () => {
      if (!form.editId) {
        return;
      }
      log("stop-repeat", {
        id: form.editId
      });
      deleteSchedule(form.editId);
      close();
    };
    $[14] = close;
    $[15] = deleteSchedule;
    $[16] = form.editId;
    $[17] = t4;
  } else {
    t4 = $[17];
  }
  const stop = t4;
  const cancelRef = reactExports.useRef(null);
  let t5;
  if ($[18] !== close || $[19] !== m.dirty || $[20] !== submit) {
    t5 = (e) => {
      if (isComposing(e) || e.defaultPrevented || overlayAbove(e.nativeEvent)) {
        return;
      }
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        if (m.dirty) {
          cancelRef.current.focus();
        } else {
          close();
        }
      } else {
        if (e.key === "Enter" && isCmdOrCtrl(e)) {
          e.preventDefault();
          submit();
        }
      }
    };
    $[18] = close;
    $[19] = m.dirty;
    $[20] = submit;
    $[21] = t5;
  } else {
    t5 = $[21];
  }
  const onKeyDown = t5;
  const title = form.editId ? "Chỉnh sửa lịch chạy" : "Lịch chạy mới";
  let t6;
  if ($[22] !== close) {
    t6 = (e_0) => e_0.target === e_0.currentTarget && close();
    $[22] = close;
    $[23] = t6;
  } else {
    t6 = $[23];
  }
  let t7;
  if ($[24] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx(ScheduleClock, { className: "ck" });
    $[24] = t7;
  } else {
    t7 = $[24];
  }
  let t8;
  if ($[25] !== title) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sheet-head", children: [
      t7,
      /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: title })
    ] });
    $[25] = title;
    $[26] = t8;
  } else {
    t8 = $[26];
  }
  const t9 = !!form.editId && !editRepeat;
  let t10;
  if ($[27] !== editRepeat || $[28] !== m || $[29] !== t9) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsx(FormFields, { m, editRepeat, editTask: t9 });
    $[27] = editRepeat;
    $[28] = m;
    $[29] = t9;
    $[30] = t10;
  } else {
    t10 = $[30];
  }
  let t11;
  if ($[31] !== error) {
    t11 = error && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tf-err", role: "alert", children: error });
    $[31] = error;
    $[32] = t11;
  } else {
    t11 = $[32];
  }
  let t12;
  if ($[33] !== editRepeat || $[34] !== stop) {
    t12 = editRepeat && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn danger", onClick: stop, children: "Dừng" });
    $[33] = editRepeat;
    $[34] = stop;
    $[35] = t12;
  } else {
    t12 = $[35];
  }
  let t13;
  if ($[36] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "key", children: keyText({
      key: "Escape"
    }) });
    $[36] = t13;
  } else {
    t13 = $[36];
  }
  let t14;
  if ($[37] !== close) {
    t14 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { ref: cancelRef, type: "button", className: "btn tf-cancel", onClick: close, children: [
      "Hủy ",
      t13
    ] });
    $[37] = close;
    $[38] = t14;
  } else {
    t14 = $[38];
  }
  const t15 = !ready;
  const t16 = form.editId ? "Lưu" : "Lên lịch";
  let t17;
  if ($[39] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t17 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "key", children: keyText({
      accel: true,
      key: "Enter"
    }) });
    $[39] = t17;
  } else {
    t17 = $[39];
  }
  let t18;
  if ($[40] !== submit || $[41] !== t15 || $[42] !== t16) {
    t18 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", className: "btn primary", disabled: t15, onClick: submit, children: [
      t16,
      " ",
      t17
    ] });
    $[40] = submit;
    $[41] = t15;
    $[42] = t16;
    $[43] = t18;
  } else {
    t18 = $[43];
  }
  let t19;
  if ($[44] !== t12 || $[45] !== t14 || $[46] !== t18) {
    t19 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sheet-actions", children: [
      t12,
      t14,
      t18
    ] });
    $[44] = t12;
    $[45] = t14;
    $[46] = t18;
    $[47] = t19;
  } else {
    t19 = $[47];
  }
  let t20;
  if ($[48] !== onKeyDown || $[49] !== t10 || $[50] !== t11 || $[51] !== t19 || $[52] !== t8 || $[53] !== title) {
    t20 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref: sheetRef, className: "sheet tf", role: "dialog", "aria-modal": "true", "aria-label": title, tabIndex: -1, onKeyDown, children: [
      t8,
      t10,
      t11,
      t19
    ] });
    $[48] = onKeyDown;
    $[49] = t10;
    $[50] = t11;
    $[51] = t19;
    $[52] = t8;
    $[53] = title;
    $[54] = t20;
  } else {
    t20 = $[54];
  }
  let t21;
  if ($[55] !== t20 || $[56] !== t6) {
    t21 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "exit-scrim sch-scrim", onMouseDown: t6, children: t20 });
    $[55] = t20;
    $[56] = t6;
    $[57] = t21;
  } else {
    t21 = $[57];
  }
  return t21;
}
function _temp4(s_1) {
  return s_1.deleteSchedule;
}
function _temp3(s_0) {
  return s_0.saveSchedule;
}
function _temp2(s) {
  return s.closeScheduleForm;
}
export {
  ScheduleForm
};
