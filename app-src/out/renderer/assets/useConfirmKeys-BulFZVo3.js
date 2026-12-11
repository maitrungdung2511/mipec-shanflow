import { g as compilerRuntimeExports, r as reactExports, l as isComposing, m as isCmdOrCtrl, n as keyLetter } from "./index-DP_3JS2N.js";
const TABBABLE = 'button:not([disabled]), [href], input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [contenteditable="true"], [tabindex]:not([tabindex="-1"])';
const FIELD = 'input:not([disabled]):not([type="hidden"]):not([type="checkbox"]):not([type="radio"]), textarea:not([disabled]), select:not([disabled]), [contenteditable="true"]';
const COMPOSER = '.composer-wrap [contenteditable="true"]';
const DIALOG = '[role="dialog"], [role="alertdialog"]';
const shown = (el) => !el.closest("[hidden]") && (typeof el.checkVisibility !== "function" || el.checkVisibility());
const tabbables = (root) => [...root.querySelectorAll(TABBABLE)].filter(shown);
const focusLost = () => document.activeElement === null || document.activeElement === document.body;
function readOpener(mode) {
  const el = document.activeElement;
  if (mode === "off" || !(el instanceof HTMLElement) || el === document.body) return null;
  return {
    el,
    visible: el.matches(":focus-visible")
  };
}
function enter(root) {
  if (root.contains(document.activeElement)) return;
  const field = [...root.querySelectorAll(FIELD)].find(shown);
  (field ?? root).focus();
}
function wrapTarget(root, items, back) {
  const at = document.activeElement;
  if (!root.contains(at) || at === root) return back ? items[items.length - 1] : items[0];
  if (back && at === items[0]) return items[items.length - 1];
  if (!back && at === items[items.length - 1]) return items[0];
  return null;
}
function trapTab(root, e) {
  if (e.key !== "Tab" || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
  const items = tabbables(root);
  const to = items.length ? wrapTarget(root, items, e.shiftKey) : root;
  if (!to) return;
  e.preventDefault();
  to.focus();
}
function useModalFocus(ref, t0) {
  const $ = compilerRuntimeExports.c(7);
  const mode = t0 === void 0 ? "modal" : t0;
  let t1;
  if ($[0] !== mode) {
    t1 = () => readOpener(mode);
    $[0] = mode;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const [opener] = reactExports.useState(t1);
  let t2;
  let t3;
  if ($[2] !== mode || $[3] !== opener || $[4] !== ref) {
    t2 = () => {
      if (mode === "off") {
        return;
      }
      const root = ref.current;
      if (mode === "modal") {
        enter(root);
      }
      const onKey = (e) => trapTab(root, e);
      if (mode === "modal") {
        root.addEventListener("keydown", onKey);
      }
      const keep = new MutationObserver(() => focusLost() && root.focus());
      if (mode === "modal") {
        keep.observe(root, {
          childList: true,
          subtree: true
        });
      }
      const home = root.parentElement?.closest(DIALOG) ?? null;
      return () => {
        keep.disconnect();
        root.removeEventListener("keydown", onKey);
        if (!focusLost()) {
          return;
        }
        if (opener?.el.isConnected && (!home || home.contains(opener.el))) {
          opener.el.focus({
            focusVisible: opener.visible
          });
        } else {
          if (home?.isConnected) {
            home.focus();
          } else {
            if (mode === "modal") {
              document.querySelector(COMPOSER)?.focus();
            }
          }
        }
      };
    };
    t3 = [ref, mode, opener];
    $[2] = mode;
    $[3] = opener;
    $[4] = ref;
    $[5] = t2;
    $[6] = t3;
  } else {
    t2 = $[5];
    t3 = $[6];
  }
  reactExports.useEffect(t2, t3);
}
function useConfirmKeys(ref, modal) {
  const $ = compilerRuntimeExports.c(4);
  useModalFocus(ref, modal === true ? "modal" : modal === "inline" ? "inline" : "off");
  let t0;
  let t1;
  if ($[0] !== modal || $[1] !== ref) {
    t0 = () => {
      const root = ref.current;
      const onKey = (e) => {
        if (isComposing(e)) {
          return;
        }
        if (e.key === "Enter" && e.target.closest(".btn.danger")) {
          e.preventDefault();
          e.target.dispatchEvent(new KeyboardEvent("keydown", {
            key: "Escape",
            bubbles: true
          }));
          return;
        }
        if (modal === true && isCmdOrCtrl(e) && keyLetter(e) === "w") {
          e.preventDefault();
        }
      };
      root.addEventListener("keydown", onKey);
      return () => root.removeEventListener("keydown", onKey);
    };
    t1 = [ref, modal];
    $[0] = modal;
    $[1] = ref;
    $[2] = t0;
    $[3] = t1;
  } else {
    t0 = $[2];
    t1 = $[3];
  }
  reactExports.useEffect(t0, t1);
}
export {
  useConfirmKeys as a,
  tabbables as t,
  useModalFocus as u
};
