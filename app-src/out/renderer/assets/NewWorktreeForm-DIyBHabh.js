import { q as relTime, r as reactExports, j as jsxRuntimeExports, P as Plus, I as IsoMark, l as isComposing, w as onEscape, g as compilerRuntimeExports, x as trace, y as keyText } from "./index-DP_3JS2N.js";
import { t as typedWorktreeName, h as sanitizeBranch, i as defaultWorktreeBranch, u as useStore, w as worktreeBranch, j as bandNameTaken, N as NAME_USED, k as worktreeNameFromTitle, l as freeName, m as freeBandName } from "./fileviewer-3jZN5RxJ.js";
import { u as useModalFocus } from "./useConfirmKeys-BulFZVo3.js";
import { T as Tick } from "./reader-CZPzdkGn.js";
import "./index-CcsHZGWf.js";
import "./antigravity-C9L8UPkJ.js";
import "./newPage-BQLfLZgv.js";
import "./ReviewBody-Bb2ORnv6.js";
const nameFromBranch = (branch) => typedWorktreeName(branch.replace(/\//g, "-"));
function branchRows(git, q, now) {
  const typed = q.trim();
  const all = [...git?.branches ?? []].sort((a, b) => b.lastCommitAt - a.lastCommitAt);
  const rows = all.filter((b) => b.name.toLowerCase().includes(typed.toLowerCase())).map((b) => ({
    name: b.name,
    age: relTime(b.lastCommitAt, now)
  }));
  const exact = all.some((b) => b.name === typed);
  return {
    newName: exact ? null : typed ? sanitizeBranch(typed) : "",
    rows
  };
}
function BranchList({
  git,
  base,
  name,
  pick,
  onPick,
  onClose
}) {
  const [q, setQ] = reactExports.useState("");
  const [now] = reactExports.useState(Date.now);
  const [active, setActive] = reactExports.useState(null);
  const {
    newName,
    rows
  } = branchRows(git, q, now);
  const choices = [...newName === null ? [] : [newName ? {
    name: newName,
    existing: false
  } : null], ...rows.map((r) => ({
    name: r.name,
    existing: true
  }))];
  const lead = newName === null ? 0 : 1;
  const ticked = choices.findIndex((c) => (c?.name ?? null) === (pick?.name ?? null) && !!c?.existing === !!pick?.existing);
  const at = active ?? (q.trim() ? rows.length ? lead : 0 : Math.max(ticked, 0));
  const ref = reactExports.useRef(null);
  reactExports.useEffect(() => {
    ref.current?.querySelector(".kb")?.scrollIntoView({
      block: "nearest"
    });
  }, [at]);
  const key = (e) => {
    if (isComposing(e)) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const step = e.key === "ArrowDown" ? 1 : -1;
      setActive((at + step + choices.length) % choices.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      e.stopPropagation();
      if (choices.length) onPick(choices[at]);
    } else if (e.key === "Escape") onEscape(onClose)(e);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref, className: "rail-menu ctx-menu wt-br-pop", role: "menu", "aria-label": "Nhánh", onMouseDown: (e_0) => e_0.stopPropagation(), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "wbp-find", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "filter-field", autoFocus: true, spellCheck: false, placeholder: "Tìm hoặc đặt tên nhánh", "aria-label": "Tìm hoặc đặt tên nhánh", value: q, onChange: (e_1) => {
      setQ(e_1.target.value);
      setActive(null);
    }, onKeyDown: key }) }),
    newName !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", role: "menuitemradio", "aria-checked": ticked === 0, className: at === 0 ? "kb" : void 0, onClick: () => onPick(choices[0]), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "nm", children: [
        "Nhánh mới ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: newName || defaultWorktreeBranch(name) })
      ] }),
      base && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "rm-meta", children: [
        "từ ",
        base
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Tick, { on: ticked === 0, held: true })
    ] }),
    rows.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rail-div" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "wbp-list", children: rows.map((r_0, n) => {
      const i = lead + n;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", role: "menuitemradio", "aria-checked": i === ticked, className: i === at ? "kb" : void 0, onClick: () => onPick({
        name: r_0.name,
        existing: true
      }), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(IsoMark, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "nm", children: r_0.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rm-meta", children: r_0.age }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Tick, { on: i === ticked, held: true })
      ] }, r_0.name);
    }) })
  ] });
}
const log = trace("sidebar");
function NewWorktreeForm() {
  const $ = compilerRuntimeExports.c(2);
  const projectId = useStore(_temp);
  if (!projectId) {
    return null;
  }
  let t0;
  if ($[0] !== projectId) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsx(Form, { projectId }, projectId);
    $[0] = projectId;
    $[1] = t0;
  } else {
    t0 = $[1];
  }
  return t0;
}
function _temp(s) {
  return s.wtNaming;
}
function firstName(projectId, moving) {
  const s = useStore.getState();
  const title = moving && s.sessions.find((x) => x.id === moving)?.title;
  const base = title ? worktreeNameFromTitle(title) : "";
  return base ? freeName(base, (n) => bandNameTaken(s, projectId, n)) : freeBandName(s, projectId, (n) => `worktree-${n}`);
}
function BranchFact(t0) {
  const $ = compilerRuntimeExports.c(8);
  const {
    branch,
    base
  } = t0;
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ic", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, {}) });
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  let t2;
  if ($[1] !== branch) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "v", children: branch });
    $[1] = branch;
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  const t3 = base ? `tạo mới từ ${base}` : "new";
  let t4;
  if ($[3] !== t3) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "m", children: t3 });
    $[3] = t3;
    $[4] = t4;
  } else {
    t4 = $[4];
  }
  let t5;
  if ($[5] !== t2 || $[6] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pick fact", id: "wf-br-v", children: [
      t1,
      t2,
      t4
    ] });
    $[5] = t2;
    $[6] = t4;
    $[7] = t5;
  } else {
    t5 = $[7];
  }
  return t5;
}
function CarryLine(t0) {
  const $ = compilerRuntimeExports.c(2);
  const {
    carry
  } = t0;
  if (!carry) {
    return null;
  }
  const t1 = carry === 1 ? "1 tệp đã thay đổi" : `${carry} tệp đã thay đổi`;
  let t2;
  if ($[0] !== t1) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "wf-carry", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: t1 }),
      " trong thư mục dự án sẽ chuyển theo"
    ] });
    $[0] = t1;
    $[1] = t2;
  } else {
    t2 = $[1];
  }
  return t2;
}
const COPY = {
  create: {
    title: "Worktree mới",
    go: "Tạo",
    cls: "sheet wt-form"
  },
  move: {
    title: "Chuyển sang worktree mới",
    go: "Chuyển",
    cls: "sheet wt-form move"
  }
};
function Form(t0) {
  const $ = compilerRuntimeExports.c(88);
  const {
    projectId
  } = t0;
  let t1;
  if ($[0] !== projectId) {
    t1 = (s) => s.gitInfo[projectId];
    $[0] = projectId;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const git = useStore(t1);
  const createWorktree = useStore(_temp2);
  const moveToWorktree = useStore(_temp3);
  const move = useStore(_temp4);
  const close = useStore(_temp5);
  const [retry] = reactExports.useState(_temp6);
  let t2;
  if ($[2] !== projectId || $[3] !== retry?.name) {
    t2 = () => retry?.name ?? firstName(projectId, useStore.getState().wtMove?.sessionId);
    $[2] = projectId;
    $[3] = retry?.name;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  const [name, setName] = reactExports.useState(t2);
  const [typed, setTyped] = reactExports.useState(!!retry);
  const [pick, setPick] = reactExports.useState(retry?.pick ?? null);
  const [error, setError] = reactExports.useState(retry?.error ?? null);
  const [listOpen, setListOpen] = reactExports.useState(false);
  const sheetRef = reactExports.useRef(null);
  const nameRef = reactExports.useRef(null);
  const pickRef = reactExports.useRef(null);
  useModalFocus(sheetRef);
  let t3;
  if ($[5] !== retry?.error.field) {
    t3 = () => {
      if (retry?.error.field === "branch") {
        return (pickRef.current ?? nameRef.current).focus();
      }
      nameRef.current.focus();
      nameRef.current.select();
    };
    $[5] = retry?.error.field;
    $[6] = t3;
  } else {
    t3 = $[6];
  }
  let t4;
  if ($[7] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t4 = [];
    $[7] = t4;
  } else {
    t4 = $[7];
  }
  reactExports.useEffect(t3, t4);
  let t5;
  if ($[8] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t5 = () => {
      requestAnimationFrame(() => {
        nameRef.current?.focus();
        nameRef.current?.select();
      });
    };
    $[8] = t5;
  } else {
    t5 = $[8];
  }
  const selectName = t5;
  const copy = move ? COPY.move : COPY.create;
  let t6;
  if ($[9] !== name || $[10] !== pick) {
    t6 = worktreeBranch(pick, name);
    $[9] = name;
    $[10] = pick;
    $[11] = t6;
  } else {
    t6 = $[11];
  }
  const branch = t6;
  const base = git?.branch ?? null;
  const branchError = git?.isGit === false ? "Không phải git repo" : error?.field === "branch" ? error.text : null;
  let t7;
  if ($[12] !== createWorktree || $[13] !== move || $[14] !== moveToWorktree || $[15] !== name || $[16] !== pick || $[17] !== projectId) {
    t7 = () => {
      if (!name) {
        return selectName();
      }
      if (bandNameTaken(useStore.getState(), projectId, name)) {
        setError({
          field: "name",
          text: NAME_USED
        });
        return selectName();
      }
      if (move) {
        log("worktree-move", {
          projectId,
          sessionId: move.sessionId
        });
        return void moveToWorktree(move.sessionId, name);
      }
      log("worktree-create", {
        projectId,
        existing: !!pick?.existing
      });
      createWorktree(projectId, name, pick);
    };
    $[12] = createWorktree;
    $[13] = move;
    $[14] = moveToWorktree;
    $[15] = name;
    $[16] = pick;
    $[17] = projectId;
    $[18] = t7;
  } else {
    t7 = $[18];
  }
  const create = t7;
  let t8;
  if ($[19] !== typed) {
    t8 = (next) => {
      setPick(next);
      if (next && !typed) {
        setName(nameFromBranch(next.name));
      }
      setError(null);
      setListOpen(false);
      selectName();
    };
    $[19] = typed;
    $[20] = t8;
  } else {
    t8 = $[20];
  }
  const choose = t8;
  let t9;
  if ($[21] !== close) {
    t9 = onEscape(close);
    $[21] = close;
    $[22] = t9;
  } else {
    t9 = $[22];
  }
  const escape = t9;
  let t10;
  if ($[23] !== create || $[24] !== escape) {
    t10 = (e) => {
      if (isComposing(e) || e.defaultPrevented) {
        return;
      }
      if (e.key === "Escape") {
        escape(e);
      } else {
        if (e.key === "Enter" && !(e.target instanceof HTMLButtonElement)) {
          e.preventDefault();
          create();
        }
      }
    };
    $[23] = create;
    $[24] = escape;
    $[25] = t10;
  } else {
    t10 = $[25];
  }
  const onKeyDown = t10;
  let t11;
  if ($[26] !== close) {
    t11 = (e_0) => e_0.target === e_0.currentTarget && close();
    $[26] = close;
    $[27] = t11;
  } else {
    t11 = $[27];
  }
  let t12;
  if ($[28] !== listOpen) {
    t12 = () => listOpen && setListOpen(false);
    $[28] = listOpen;
    $[29] = t12;
  } else {
    t12 = $[29];
  }
  let t13;
  if ($[30] !== copy.title) {
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sheet-head", children: /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: copy.title }) });
    $[30] = copy.title;
    $[31] = t13;
  } else {
    t13 = $[31];
  }
  let t14;
  if ($[32] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t14 = /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "k", htmlFor: "wf-name", children: "Tên" });
    $[32] = t14;
  } else {
    t14 = $[32];
  }
  let t15;
  if ($[33] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t15 = (e_1) => {
      setName(typedWorktreeName(e_1.target.value));
      setTyped(true);
      setError(null);
    };
    $[33] = t15;
  } else {
    t15 = $[33];
  }
  let t16;
  if ($[34] !== name) {
    t16 = /* @__PURE__ */ jsxRuntimeExports.jsx("input", { ref: nameRef, id: "wf-name", className: "fld", spellCheck: false, autoComplete: "off", value: name, onChange: t15 });
    $[34] = name;
    $[35] = t16;
  } else {
    t16 = $[35];
  }
  let t17;
  if ($[36] !== error) {
    t17 = error?.field === "name" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "wf-err", role: "alert", children: error.text });
    $[36] = error;
    $[37] = t17;
  } else {
    t17 = $[37];
  }
  let t18;
  if ($[38] !== t16 || $[39] !== t17) {
    t18 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "c", children: [
      t16,
      t17
    ] });
    $[38] = t16;
    $[39] = t17;
    $[40] = t18;
  } else {
    t18 = $[40];
  }
  let t19;
  if ($[41] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t19 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "k", id: "wf-br-k", children: "Nhánh" });
    $[41] = t19;
  } else {
    t19 = $[41];
  }
  let t20;
  if ($[42] !== base || $[43] !== branch || $[44] !== listOpen || $[45] !== move || $[46] !== pick?.existing) {
    t20 = move ? /* @__PURE__ */ jsxRuntimeExports.jsx(BranchFact, { branch, base }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { ref: pickRef, type: "button", className: "pick", "aria-haspopup": "menu", "aria-expanded": listOpen, "aria-labelledby": "wf-br-k wf-br-v", onMouseDown: _temp7, onClick: () => setListOpen(_temp8), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ic", children: pick?.existing ? /* @__PURE__ */ jsxRuntimeExports.jsx(IsoMark, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "v", id: "wf-br-v", children: branch }),
      !pick?.existing && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "m", children: base ? `tạo mới từ ${base}` : "new" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "chev", viewBox: "0 0 10 10", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2 4l3 3 3-3" }) })
    ] });
    $[42] = base;
    $[43] = branch;
    $[44] = listOpen;
    $[45] = move;
    $[46] = pick?.existing;
    $[47] = t20;
  } else {
    t20 = $[47];
  }
  let t21;
  if ($[48] !== base || $[49] !== choose || $[50] !== git || $[51] !== listOpen || $[52] !== name || $[53] !== pick) {
    t21 = listOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(BranchList, { git, base, name, pick, onPick: choose, onClose: () => {
      setListOpen(false);
      pickRef.current?.focus();
    } });
    $[48] = base;
    $[49] = choose;
    $[50] = git;
    $[51] = listOpen;
    $[52] = name;
    $[53] = pick;
    $[54] = t21;
  } else {
    t21 = $[54];
  }
  let t22;
  if ($[55] !== branchError) {
    t22 = branchError && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "wf-err", role: "alert", children: branchError });
    $[55] = branchError;
    $[56] = t22;
  } else {
    t22 = $[56];
  }
  let t23;
  if ($[57] !== t20 || $[58] !== t21 || $[59] !== t22) {
    t23 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "c", children: [
      t20,
      t21,
      t22
    ] });
    $[57] = t20;
    $[58] = t21;
    $[59] = t22;
    $[60] = t23;
  } else {
    t23 = $[60];
  }
  let t24;
  if ($[61] !== t18 || $[62] !== t23) {
    t24 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wf-grid", children: [
      t14,
      t18,
      t19,
      t23
    ] });
    $[61] = t18;
    $[62] = t23;
    $[63] = t24;
  } else {
    t24 = $[63];
  }
  const t25 = move?.carry;
  let t26;
  if ($[64] !== t25) {
    t26 = /* @__PURE__ */ jsxRuntimeExports.jsx(CarryLine, { carry: t25 });
    $[64] = t25;
    $[65] = t26;
  } else {
    t26 = $[65];
  }
  let t27;
  if ($[66] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t27 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "key", children: keyText({
      key: "Escape"
    }) });
    $[66] = t27;
  } else {
    t27 = $[66];
  }
  let t28;
  if ($[67] !== close) {
    t28 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", className: "btn", onClick: close, children: [
      "Hủy ",
      t27
    ] });
    $[67] = close;
    $[68] = t28;
  } else {
    t28 = $[68];
  }
  let t29;
  if ($[69] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t29 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "key", children: keyText({
      key: "Enter"
    }) });
    $[69] = t29;
  } else {
    t29 = $[69];
  }
  let t30;
  if ($[70] !== copy.go || $[71] !== create) {
    t30 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", className: "btn primary", onClick: create, children: [
      copy.go,
      " ",
      t29
    ] });
    $[70] = copy.go;
    $[71] = create;
    $[72] = t30;
  } else {
    t30 = $[72];
  }
  let t31;
  if ($[73] !== t28 || $[74] !== t30) {
    t31 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sheet-actions", children: [
      t28,
      t30
    ] });
    $[73] = t28;
    $[74] = t30;
    $[75] = t31;
  } else {
    t31 = $[75];
  }
  let t32;
  if ($[76] !== copy.cls || $[77] !== copy.title || $[78] !== onKeyDown || $[79] !== t12 || $[80] !== t13 || $[81] !== t24 || $[82] !== t26 || $[83] !== t31) {
    t32 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref: sheetRef, className: copy.cls, role: "dialog", "aria-modal": "true", "aria-label": copy.title, tabIndex: -1, onKeyDown, onMouseDown: t12, children: [
      t13,
      t24,
      t26,
      t31
    ] });
    $[76] = copy.cls;
    $[77] = copy.title;
    $[78] = onKeyDown;
    $[79] = t12;
    $[80] = t13;
    $[81] = t24;
    $[82] = t26;
    $[83] = t31;
    $[84] = t32;
  } else {
    t32 = $[84];
  }
  let t33;
  if ($[85] !== t11 || $[86] !== t32) {
    t33 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "exit-scrim", onMouseDown: t11, children: t32 });
    $[85] = t11;
    $[86] = t32;
    $[87] = t33;
  } else {
    t33 = $[87];
  }
  return t33;
}
function _temp8(o) {
  return !o;
}
function _temp7(e_2) {
  return e_2.stopPropagation();
}
function _temp6() {
  return useStore.getState().wtRetry;
}
function _temp5(s_3) {
  return s_3.endWorktreeName;
}
function _temp4(s_2) {
  return s_2.wtMove;
}
function _temp3(s_1) {
  return s_1.moveToWorktree;
}
function _temp2(s_0) {
  return s_0.createWorktree;
}
export {
  NewWorktreeForm
};
