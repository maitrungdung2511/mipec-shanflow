import { g as compilerRuntimeExports, r as reactExports, j as jsxRuntimeExports } from "./index-DP_3JS2N.js";
import { u as useModalFocus } from "./useConfirmKeys-BulFZVo3.js";
function ModalShell(t0) {
  const $ = compilerRuntimeExports.c(8);
  const {
    label,
    onScrimClick,
    overlayClass,
    modalClass,
    children
  } = t0;
  const ref = reactExports.useRef(null);
  useModalFocus(ref);
  const t1 = overlayClass ? `modal-overlay ${overlayClass}` : "modal-overlay";
  const t2 = modalClass ? `modal ${modalClass}` : "modal";
  let t3;
  if ($[0] !== children || $[1] !== label || $[2] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref, className: t2, role: "dialog", "aria-modal": "true", "aria-label": label, tabIndex: -1, onClick: _temp, children });
    $[0] = children;
    $[1] = label;
    $[2] = t2;
    $[3] = t3;
  } else {
    t3 = $[3];
  }
  let t4;
  if ($[4] !== onScrimClick || $[5] !== t1 || $[6] !== t3) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: t1, onClick: onScrimClick, children: t3 });
    $[4] = onScrimClick;
    $[5] = t1;
    $[6] = t3;
    $[7] = t4;
  } else {
    t4 = $[7];
  }
  return t4;
}
function _temp(e) {
  return e.stopPropagation();
}
export {
  ModalShell as M
};
