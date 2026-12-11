import { g as compilerRuntimeExports, j as jsxRuntimeExports, r as reactExports, R as RailMenu } from "./index-DP_3JS2N.js";
import { u as useScheduleActions, a as useReturnFocus, i as isRepeat } from "./index-CcsHZGWf.js";
function KebabMark() {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 16 16", fill: "currentColor", "aria-hidden": "true", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "8", cy: "3.4", r: "1.3" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "8", cy: "8", r: "1.3" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "8", cy: "12.6", r: "1.3" })
    ] });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
}
function FolderMark() {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "ic", viewBox: "0 0 16 16", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2 4.5a1 1 0 0 1 1-1h3.1l1.3 1.5H13a1 1 0 0 1 1 1v5.6a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4.5z" }) });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
}
function ChevMark() {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "chev", viewBox: "0 0 10 10", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2 4l3 3 3-3" }) });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
}
function PlusMark() {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 12 12", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M6 2v8M2 6h8" }) });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
}
const SHIELD = "M7 1.8 11.5 3.6V7.3C11.5 9.9 9.5 11.9 7 12.7 4.5 11.9 2.5 9.9 2.5 7.3V3.6Z";
const BUBBLE = "M3.6 2.6H10.4A2 2 0 0 1 12.4 4.6V7.4A2 2 0 0 1 10.4 9.4H6.4L3.4 11.8V9.4A2 2 0 0 1 1.6 7.4V4.6A2 2 0 0 1 3.6 2.6Z";
function RunGlyphMark(t0) {
  const $ = compilerRuntimeExports.c(8);
  const {
    glyph
  } = t0;
  if (glyph === "x") {
    let t12;
    if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t12 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "gls x", viewBox: "0 0 12 12", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 3l6 6M9 3l-6 6" }) });
      $[0] = t12;
    } else {
      t12 = $[0];
    }
    return t12;
  }
  if (glyph === "dash") {
    let t12;
    if ($[1] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t12 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "gls", viewBox: "0 0 12 12", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2.5 6h7" }) });
      $[1] = t12;
    } else {
      t12 = $[1];
    }
    return t12;
  }
  if (glyph === "clock") {
    let t12;
    if ($[2] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t12 = /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { className: "gls", viewBox: "0 0 12 12", "aria-hidden": "true", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "6", cy: "6", r: "4.6" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M6 3.4V6l1.8 1.1" })
      ] });
      $[2] = t12;
    } else {
      t12 = $[2];
    }
    return t12;
  }
  const t1 = `s-dot ${glyph}`;
  let t2;
  if ($[3] !== glyph) {
    t2 = (glyph === "perm" || glyph === "ask") && /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 14 14", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: glyph === "perm" ? SHIELD : BUBBLE }) });
    $[3] = glyph;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  let t3;
  if ($[5] !== t1 || $[6] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: t1, children: t2 });
    $[5] = t1;
    $[6] = t2;
    $[7] = t3;
  } else {
    t3 = $[7];
  }
  return t3;
}
function ScheduleMenu(t0) {
  const $ = compilerRuntimeExports.c(26);
  const {
    view,
    pos,
    onClose,
    onDelete,
    trigger,
    page: t1
  } = t0;
  const page = t1 === void 0 ? false : t1;
  const act = useScheduleActions();
  const ref = reactExports.useRef(null);
  const opener = useReturnFocus();
  let t2;
  let t3;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = () => ref.current?.querySelector("button")?.focus();
    t3 = [];
    $[0] = t2;
    $[1] = t3;
  } else {
    t2 = $[0];
    t3 = $[1];
  }
  reactExports.useEffect(t2, t3);
  let t4;
  if ($[2] !== onClose || $[3] !== opener) {
    t4 = (label, run, t52) => {
      const danger = t52 === void 0 ? false : t52;
      return /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", role: "menuitem", className: danger ? "danger" : void 0, onClick: () => {
        opener?.focus();
        onClose();
        run();
      }, children: label });
    };
    $[2] = onClose;
    $[3] = opener;
    $[4] = t4;
  } else {
    t4 = $[4];
  }
  const item = t4;
  const t5 = view.enabled ? "Tạm dừng" : "Tiếp tục";
  let t6;
  if ($[5] !== act || $[6] !== view) {
    t6 = () => act.setEnabled(view, !view.enabled);
    $[5] = act;
    $[6] = view;
    $[7] = t6;
  } else {
    t6 = $[7];
  }
  let t7;
  if ($[8] !== item || $[9] !== t5 || $[10] !== t6) {
    t7 = item(t5, t6);
    $[8] = item;
    $[9] = t5;
    $[10] = t6;
    $[11] = t7;
  } else {
    t7 = $[11];
  }
  const pause = t7;
  let t8;
  if ($[12] !== trigger) {
    t8 = [trigger];
    $[12] = trigger;
    $[13] = t8;
  } else {
    t8 = $[13];
  }
  let t9;
  if ($[14] !== act || $[15] !== item || $[16] !== onDelete || $[17] !== page || $[18] !== pause || $[19] !== view) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { role: "menu", "aria-label": "Thao tác lịch chạy", children: isRepeat(view) ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      item("Mở phiên", () => act.openRepeat(view)),
      !page && pause,
      !page && item("Chỉnh sửa…", () => act.edit(view)),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rail-div" }),
      item("Dừng", () => act.stop(view), true)
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      !page && item(view.running ? "Mở lần chạy" : "Chạy ngay", () => act.runNow(view)),
      !page && pause,
      !page && item("Chỉnh sửa…", () => act.edit(view)),
      item("Nhân bản", () => act.duplicate(view)),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rail-div" }),
      item("Xóa…", onDelete, true)
    ] }) });
    $[14] = act;
    $[15] = item;
    $[16] = onDelete;
    $[17] = page;
    $[18] = pause;
    $[19] = view;
    $[20] = t9;
  } else {
    t9 = $[20];
  }
  let t10;
  if ($[21] !== onClose || $[22] !== pos || $[23] !== t8 || $[24] !== t9) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsx(RailMenu, { pos, onClose, className: "sch-menu", menuRef: ref, alsoInside: t8, children: t9 });
    $[21] = onClose;
    $[22] = pos;
    $[23] = t8;
    $[24] = t9;
    $[25] = t10;
  } else {
    t10 = $[25];
  }
  return t10;
}
const menuUnder = (el) => {
  const r = el.getBoundingClientRect();
  return {
    x: r.left,
    y: r.bottom
  };
};
export {
  ChevMark as C,
  FolderMark as F,
  KebabMark as K,
  PlusMark as P,
  RunGlyphMark as R,
  ScheduleMenu as S,
  menuUnder as m
};
