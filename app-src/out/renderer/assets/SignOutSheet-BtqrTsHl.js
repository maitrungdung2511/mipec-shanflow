import { g as compilerRuntimeExports, j as jsxRuntimeExports, r as reactExports } from "./index-DP_3JS2N.js";
import { u as useStore } from "./fileviewer-3jZN5RxJ.js";
import { C as CloseButton, S as SheetFrame } from "./index-CcsHZGWf.js";
import "./antigravity-C9L8UPkJ.js";
import "./reader-CZPzdkGn.js";
import "./newPage-BQLfLZgv.js";
import "./useConfirmKeys-BulFZVo3.js";
import "./ReviewBody-Bb2ORnv6.js";
const NAME = {
  claude: "Claude",
  codex: "Codex"
};
const SHARED = {
  claude: "Claude Code chỉ lưu một phiên đăng nhập trên máy tính này, nên thao tác này sẽ đăng xuất mọi công cụ Claude Code, kể cả terminal của bạn.",
  codex: "Codex chỉ lưu một phiên đăng nhập trên máy tính này, nên thao tác này sẽ đăng xuất mọi công cụ Codex, bao gồm cả ứng dụng Codex và CLI."
};
function SignOutSheet() {
  const $ = compilerRuntimeExports.c(2);
  const target = useStore(_temp);
  if (!target || target.engine === "antigravity" || !target.signOut) {
    return null;
  }
  let t0;
  if ($[0] !== target.engine) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsx(SignOut, { engine: target.engine });
    $[0] = target.engine;
    $[1] = t0;
  } else {
    t0 = $[1];
  }
  return t0;
}
function _temp(s) {
  return s.signIn;
}
function SignOut(t0) {
  const $ = compilerRuntimeExports.c(31);
  const {
    engine
  } = t0;
  const close = useStore(_temp2);
  const signOut = useStore(_temp3);
  const [step, setStep] = reactExports.useState("before");
  const working = step === "working";
  let t1;
  if ($[0] !== close || $[1] !== engine || $[2] !== signOut) {
    t1 = () => {
      setStep("working");
      signOut(engine).then((out) => out ? close() : setStep("still"));
    };
    $[0] = close;
    $[1] = engine;
    $[2] = signOut;
    $[3] = t1;
  } else {
    t1 = $[3];
  }
  const go = t1;
  const t2 = `Đăng xuất khỏi ${NAME[engine]}`;
  let t3;
  if ($[4] !== close || $[5] !== working) {
    t3 = working ? _temp4 : close;
    $[4] = close;
    $[5] = working;
    $[6] = t3;
  } else {
    t3 = $[6];
  }
  const t4 = SHARED[engine];
  let t5;
  if ($[7] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t4 });
    $[7] = t4;
    $[8] = t5;
  } else {
    t5 = $[8];
  }
  let t6;
  if ($[9] !== working) {
    t6 = working && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "si-wait", role: "status", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "si-spin", "aria-hidden": "true" }),
      "Đang đăng xuất…"
    ] });
    $[9] = working;
    $[10] = t6;
  } else {
    t6 = $[10];
  }
  let t7;
  if ($[11] !== step) {
    t7 = step === "still" && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "si-fail", children: "Vẫn đang đăng nhập." });
    $[11] = step;
    $[12] = t7;
  } else {
    t7 = $[12];
  }
  let t8;
  if ($[13] !== t5 || $[14] !== t6 || $[15] !== t7) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "si-body", children: [
      t5,
      t6,
      t7
    ] });
    $[13] = t5;
    $[14] = t6;
    $[15] = t7;
    $[16] = t8;
  } else {
    t8 = $[16];
  }
  const t9 = step === "still" ? "Thử lại" : "Đăng xuất";
  let t10;
  if ($[17] !== go || $[18] !== t9 || $[19] !== working) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn primary", disabled: working, onClick: go, children: t9 });
    $[17] = go;
    $[18] = t9;
    $[19] = working;
    $[20] = t10;
  } else {
    t10 = $[20];
  }
  let t11;
  if ($[21] !== close) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsx(CloseButton, { label: "Hủy", onClick: close });
    $[21] = close;
    $[22] = t11;
  } else {
    t11 = $[22];
  }
  let t12;
  if ($[23] !== t10 || $[24] !== t11) {
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sheet-actions", children: [
      t10,
      t11
    ] });
    $[23] = t10;
    $[24] = t11;
    $[25] = t12;
  } else {
    t12 = $[25];
  }
  let t13;
  if ($[26] !== t12 || $[27] !== t2 || $[28] !== t3 || $[29] !== t8) {
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsxs(SheetFrame, { title: t2, onClose: t3, children: [
      t8,
      t12
    ] });
    $[26] = t12;
    $[27] = t2;
    $[28] = t3;
    $[29] = t8;
    $[30] = t13;
  } else {
    t13 = $[30];
  }
  return t13;
}
function _temp4() {
}
function _temp3(s_0) {
  return s_0.signOut;
}
function _temp2(s) {
  return s.closeSignIn;
}
export {
  SignOutSheet
};
