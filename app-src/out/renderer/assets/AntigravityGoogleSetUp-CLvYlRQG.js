import { g as compilerRuntimeExports, r as reactExports, j as jsxRuntimeExports, A as isMacPlatform } from "./index-DP_3JS2N.js";
import { o as onTermExit, A as AGY_LOGOUT_CMD, d as disposeHost, a as AGY_INSTALL_FAILED, b as AGY_INSTALL_CMD } from "./antigravity-C9L8UPkJ.js";
import { u as useStore } from "./fileviewer-3jZN5RxJ.js";
import { SheetTermViewport, TermGridProbe } from "./TermViewport-CybfB9Ql.js";
import { j as useAgyTerminalRun, k as Cmd, S as SheetFrame, f as useSignInAttempt, s as sheetProjectId, m as useEngineRecheck, n as engineReason, A as AGY_LOGIN_CMD, o as useCheckAgain, p as BUTTON, E as EngineCopy, C as CloseButton, q as useTerminalLink, r as AGY_INSTALL_URL, t as BrowserLink } from "./index-CcsHZGWf.js";
import { u as useCloseOnReady } from "./useCloseOnReady-jcDaiUWo.js";
import "./reader-CZPzdkGn.js";
import "./newPage-BQLfLZgv.js";
import "./useConfirmKeys-BulFZVo3.js";
import "./ReviewBody-Bb2ORnv6.js";
const SIGN_OUT_LATE_MS = 6e4;
function AgySignOutSheet(t0) {
  const $ = compilerRuntimeExports.c(7);
  const {
    auth
  } = t0;
  const close = useStore(_temp$3);
  const [attempt, setAttempt] = reactExports.useState(0);
  const out = auth.state === "signed-out";
  let t1;
  let t2;
  if ($[0] !== close || $[1] !== out) {
    t1 = () => {
      if (out) {
        close();
      }
    };
    t2 = [out, close];
    $[0] = close;
    $[1] = out;
    $[2] = t1;
    $[3] = t2;
  } else {
    t1 = $[2];
    t2 = $[3];
  }
  reactExports.useEffect(t1, t2);
  let t3;
  if ($[4] !== attempt || $[5] !== out) {
    t3 = out ? null : /* @__PURE__ */ jsxRuntimeExports.jsx(SignOutRun, { retry: () => setAttempt(attempt + 1) }, attempt);
    $[4] = attempt;
    $[5] = out;
    $[6] = t3;
  } else {
    t3 = $[6];
  }
  return t3;
}
function _temp$3(s) {
  return s.closeSignIn;
}
function SignOutRun(t0) {
  const $ = compilerRuntimeExports.c(40);
  const {
    retry
  } = t0;
  const close = useStore(_temp2$3);
  const loadEngineAuth = useStore(_temp3$2);
  const [term, run] = useAgyTerminalRun("logout");
  const [late, setLate] = reactExports.useState(false);
  const [ended, setEnded] = reactExports.useState(false);
  const manual = term === "manual";
  let t1;
  let t2;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = () => {
      const timer = setTimeout(() => setLate(true), SIGN_OUT_LATE_MS);
      return () => clearTimeout(timer);
    };
    t2 = [];
    $[0] = t1;
    $[1] = t2;
  } else {
    t1 = $[0];
    t2 = $[1];
  }
  reactExports.useEffect(t1, t2);
  const terminalId = term && !manual ? term.terminalId : null;
  let t3;
  let t4;
  if ($[2] !== loadEngineAuth || $[3] !== terminalId) {
    t3 = () => {
      if (terminalId === null) {
        return;
      }
      return onTermExit(terminalId, () => void loadEngineAuth("restart", "antigravity").then(() => setEnded(true)));
    };
    t4 = [terminalId, loadEngineAuth];
    $[2] = loadEngineAuth;
    $[3] = terminalId;
    $[4] = t3;
    $[5] = t4;
  } else {
    t3 = $[4];
    t4 = $[5];
  }
  reactExports.useEffect(t3, t4);
  let t5;
  if ($[6] !== close || $[7] !== ended || $[8] !== manual) {
    t5 = ended || manual ? close : _temp4$2;
    $[6] = close;
    $[7] = ended;
    $[8] = manual;
    $[9] = t5;
  } else {
    t5 = $[9];
  }
  let t6;
  if ($[10] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "CLI của Antigravity chỉ lưu một phiên đăng nhập Google trên máy tính này, nên thao tác này sẽ đăng xuất ở mọi nơi, kể cả trong terminal của bạn." });
    $[10] = t6;
  } else {
    t6 = $[10];
  }
  let t7;
  if ($[11] !== ended || $[12] !== late || $[13] !== manual) {
    t7 = manual ? /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "si-fail", children: [
      "Không thể mở terminal tại đây. Hãy chạy lệnh này trong terminal của bạn, nhập ",
      AGY_LOGOUT_CMD,
      ", sau đó bấm Kiểm tra lại:",
      /* @__PURE__ */ jsxRuntimeExports.jsx(Cmd, { text: "agy" })
    ] }) : ended ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "si-fail", children: "Vẫn đang đăng nhập." }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "si-wait", role: "status", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "si-spin", "aria-hidden": "true" }),
      late ? `Vẫn đang đăng nhập. Hãy nhập ${AGY_LOGOUT_CMD} bên dưới.` : "Đang đăng xuất… Nếu agy hỏi có tin cậy thư mục này không, hãy trả lời bên dưới."
    ] });
    $[11] = ended;
    $[12] = late;
    $[13] = manual;
    $[14] = t7;
  } else {
    t7 = $[14];
  }
  let t8;
  if ($[15] !== ended || $[16] !== manual || $[17] !== run || $[18] !== term) {
    t8 = !manual && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `si-term${ended ? " ended" : ""}`, children: term ? /* @__PURE__ */ jsxRuntimeExports.jsx(SheetTermViewport, { terminalId: term.terminalId, grid: term.grid }) : /* @__PURE__ */ jsxRuntimeExports.jsx(TermGridProbe, { onGrid: run }) });
    $[15] = ended;
    $[16] = manual;
    $[17] = run;
    $[18] = term;
    $[19] = t8;
  } else {
    t8 = $[19];
  }
  let t9;
  if ($[20] !== t7 || $[21] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "si-body", children: [
      t6,
      t7,
      t8
    ] });
    $[20] = t7;
    $[21] = t8;
    $[22] = t9;
  } else {
    t9 = $[22];
  }
  let t10;
  if ($[23] !== ended || $[24] !== retry) {
    t10 = ended && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn primary", onClick: retry, children: "Thử lại" });
    $[23] = ended;
    $[24] = retry;
    $[25] = t10;
  } else {
    t10 = $[25];
  }
  let t11;
  if ($[26] !== loadEngineAuth || $[27] !== manual) {
    t11 = manual && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn primary", onClick: () => void loadEngineAuth("restart", "antigravity"), children: "Kiểm tra lại" });
    $[26] = loadEngineAuth;
    $[27] = manual;
    $[28] = t11;
  } else {
    t11 = $[28];
  }
  const t12 = ended || manual ? "Đóng" : "Hủy";
  let t13;
  if ($[29] !== close || $[30] !== t12) {
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn", onClick: close, children: t12 });
    $[29] = close;
    $[30] = t12;
    $[31] = t13;
  } else {
    t13 = $[31];
  }
  let t14;
  if ($[32] !== t10 || $[33] !== t11 || $[34] !== t13) {
    t14 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sheet-actions", children: [
      t10,
      t11,
      t13
    ] });
    $[32] = t10;
    $[33] = t11;
    $[34] = t13;
    $[35] = t14;
  } else {
    t14 = $[35];
  }
  let t15;
  if ($[36] !== t14 || $[37] !== t5 || $[38] !== t9) {
    t15 = /* @__PURE__ */ jsxRuntimeExports.jsxs(SheetFrame, { title: "Đăng xuất khỏi Antigravity", wide: true, onClose: t5, children: [
      t9,
      t14
    ] });
    $[36] = t14;
    $[37] = t5;
    $[38] = t9;
    $[39] = t15;
  } else {
    t15 = $[39];
  }
  return t15;
}
function _temp4$2() {
}
function _temp3$2(s_0) {
  return s_0.loadEngineAuth;
}
function _temp2$3(s) {
  return s.closeSignIn;
}
function AgyVerifySheet() {
  const $ = compilerRuntimeExports.c(13);
  const close = useStore(_temp$2);
  const [term, run] = useAgyTerminalRun("verify");
  let t0;
  if ($[0] !== term) {
    t0 = term === "manual" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "si-fail", children: [
      "Không thể mở terminal tại đây. Hãy chạy lệnh này trong terminal của bạn, rồi mở liên kết hiển thị:",
      /* @__PURE__ */ jsxRuntimeExports.jsx(Cmd, { text: "agy" })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "CLI của Antigravity sẽ kiểm tra tài khoản của bạn bên dưới. Nếu có liên kết Google, hãy mở và xác minh, rồi bấm Đóng và Thử lại." });
    $[0] = term;
    $[1] = t0;
  } else {
    t0 = $[1];
  }
  let t1;
  if ($[2] !== run || $[3] !== term) {
    t1 = term !== "manual" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "si-term", children: term ? /* @__PURE__ */ jsxRuntimeExports.jsx(SheetTermViewport, { terminalId: term.terminalId, grid: term.grid }) : /* @__PURE__ */ jsxRuntimeExports.jsx(TermGridProbe, { onGrid: run }) });
    $[2] = run;
    $[3] = term;
    $[4] = t1;
  } else {
    t1 = $[4];
  }
  let t2;
  if ($[5] !== t0 || $[6] !== t1) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "si-body", children: [
      t0,
      t1
    ] });
    $[5] = t0;
    $[6] = t1;
    $[7] = t2;
  } else {
    t2 = $[7];
  }
  let t3;
  if ($[8] !== close) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sheet-actions", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn", onClick: close, children: "Đóng" }) });
    $[8] = close;
    $[9] = t3;
  } else {
    t3 = $[9];
  }
  let t4;
  if ($[10] !== t2 || $[11] !== t3) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs(SheetFrame, { title: "Xác minh tài khoản Google của bạn", wide: true, onClose: _temp2$2, children: [
      t2,
      t3
    ] });
    $[10] = t2;
    $[11] = t3;
    $[12] = t4;
  } else {
    t4 = $[12];
  }
  return t4;
}
function _temp2$2() {
}
function _temp$2(s) {
  return s.closeSignIn;
}
function useAgySignIn() {
  const $ = compilerRuntimeExports.c(24);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = {
      at: "before"
    };
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  const [step, setStep] = reactExports.useState(t0);
  const [manual, setManual] = reactExports.useState(false);
  const loadEngineAuth = useStore(_temp$1);
  const attempt = useSignInAttempt(_temp2$1);
  const running = reactExports.useRef(null);
  const pending = reactExports.useRef(null);
  let t1;
  if ($[1] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = () => {
      pending.current = null;
      const id = running.current;
      running.current = null;
      if (id === null) {
        return;
      }
      window.api.closeTerminal(id);
      disposeHost(id);
    };
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const end = t1;
  let t2;
  let t3;
  if ($[2] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = () => end;
    t3 = [];
    $[2] = t2;
    $[3] = t3;
  } else {
    t2 = $[2];
    t3 = $[3];
  }
  reactExports.useEffect(t2, t3);
  const terminalId = "terminalId" in step ? step.terminalId : null;
  let t4;
  if ($[4] !== attempt || $[5] !== loadEngineAuth || $[6] !== terminalId) {
    t4 = () => {
      if (terminalId === null) {
        return;
      }
      return onTermExit(terminalId, (code) => {
        if (code === AGY_INSTALL_FAILED) {
          attempt.end("install-failed");
          return setStep(_temp3$1);
        }
        loadEngineAuth("restart", "antigravity").then(() => {
          const ready = useStore.getState().engineAuth.antigravity?.state === "ready";
          attempt.end(ready ? "ok" : "failed");
          if (!ready) {
            setStep(_temp4$1);
          }
        });
      });
    };
    $[4] = attempt;
    $[5] = loadEngineAuth;
    $[6] = terminalId;
    $[7] = t4;
  } else {
    t4 = $[7];
  }
  let t5;
  if ($[8] !== loadEngineAuth || $[9] !== terminalId) {
    t5 = [terminalId, loadEngineAuth];
    $[8] = loadEngineAuth;
    $[9] = terminalId;
    $[10] = t5;
  } else {
    t5 = $[10];
  }
  reactExports.useEffect(t4, t5);
  let t6;
  if ($[11] !== manual) {
    t6 = () => setManual(!manual);
    $[11] = manual;
    $[12] = t6;
  } else {
    t6 = $[12];
  }
  let t7;
  let t8;
  let t9;
  if ($[13] !== attempt) {
    t7 = () => {
      attempt.start("agy-sign-in");
      end();
      pending.current = "probing";
      setStep({
        at: "starting"
      });
    };
    t8 = (grid) => {
      if (pending.current !== "probing") {
        return;
      }
      pending.current = "spawning";
      const installing = useStore.getState().engineAuth.antigravity?.state === "missing";
      window.api.startAgySignInTerminal(grid, "login", sheetProjectId()).then((res) => {
        const cancelled = pending.current !== "spawning";
        pending.current = null;
        if (!("terminalId" in res)) {
          attempt.end("failed");
          setStep({
            at: "before"
          });
          return setManual(true);
        }
        if (cancelled) {
          return void window.api.closeTerminal(res.terminalId);
        }
        running.current = res.terminalId;
        setStep({
          at: installing ? "installing" : "signing-in",
          terminalId: res.terminalId,
          grid
        });
      });
    };
    t9 = () => {
      attempt.end("cancelled");
      end();
      setStep({
        at: "before"
      });
    };
    $[13] = attempt;
    $[14] = t7;
    $[15] = t8;
    $[16] = t9;
  } else {
    t7 = $[14];
    t8 = $[15];
    t9 = $[16];
  }
  let t10;
  if ($[17] !== manual || $[18] !== step || $[19] !== t6 || $[20] !== t7 || $[21] !== t8 || $[22] !== t9) {
    t10 = {
      step,
      manual,
      toggleManual: t6,
      start: t7,
      run: t8,
      cancel: t9
    };
    $[17] = manual;
    $[18] = step;
    $[19] = t6;
    $[20] = t7;
    $[21] = t8;
    $[22] = t9;
    $[23] = t10;
  } else {
    t10 = $[23];
  }
  return t10;
}
function _temp4$1(s_1) {
  return "terminalId" in s_1 ? {
    ...s_1,
    at: "ended"
  } : s_1;
}
function _temp3$1(s_0) {
  return "terminalId" in s_0 ? {
    ...s_0,
    at: "install-failed"
  } : s_0;
}
function _temp2$1() {
  return useStore.getState().engineAuth.antigravity?.state === "ready";
}
function _temp$1(s) {
  return s.loadEngineAuth;
}
function AntigravitySetUpSheet() {
  const $ = compilerRuntimeExports.c(4);
  const target = useStore(_temp);
  const auth = useStore(_temp2);
  if (target?.engine !== "antigravity") {
    return null;
  }
  if (target.verify) {
    let t02;
    if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t02 = /* @__PURE__ */ jsxRuntimeExports.jsx(AgyVerifySheet, {});
      $[0] = t02;
    } else {
      t02 = $[0];
    }
    return t02;
  }
  if (!auth) {
    return null;
  }
  let t0;
  if ($[1] !== auth || $[2] !== target.signOut) {
    t0 = target.signOut ? /* @__PURE__ */ jsxRuntimeExports.jsx(AgySignOutSheet, { auth }) : /* @__PURE__ */ jsxRuntimeExports.jsx(GoogleSetUp, { auth });
    $[1] = auth;
    $[2] = target.signOut;
    $[3] = t0;
  } else {
    t0 = $[3];
  }
  return t0;
}
function _temp2(s_0) {
  return s_0.engineAuth.antigravity;
}
function _temp(s) {
  return s.signIn;
}
const installCmd = () => isMacPlatform() ? AGY_INSTALL_CMD.posix : AGY_INSTALL_CMD.windows;
const RUNNING = /* @__PURE__ */ new Set(["starting", "installing", "signing-in"]);
function GoogleSetUp(t0) {
  const $ = compilerRuntimeExports.c(16);
  const {
    auth
  } = t0;
  const closeSheet = useStore(_temp3);
  const signIn = useAgySignIn();
  useEngineRecheck(true);
  useCloseOnReady(auth.state === "ready", closeSheet);
  const inTerminal = signIn.step.at !== "before";
  const running = RUNNING.has(signIn.step.at);
  const t1 = auth.state === "missing" ? "Thiết lập Antigravity" : "Đăng nhập vào Antigravity";
  let t2;
  if ($[0] !== closeSheet || $[1] !== running) {
    t2 = running ? _temp4 : closeSheet;
    $[0] = closeSheet;
    $[1] = running;
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  let t3;
  if ($[3] !== auth || $[4] !== signIn) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "si-body", children: /* @__PURE__ */ jsxRuntimeExports.jsx(GoogleBody, { auth, signIn }) });
    $[3] = auth;
    $[4] = signIn;
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  let t4;
  if ($[6] !== auth || $[7] !== closeSheet || $[8] !== signIn) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx(GoogleActions, { auth, signIn, close: closeSheet });
    $[6] = auth;
    $[7] = closeSheet;
    $[8] = signIn;
    $[9] = t4;
  } else {
    t4 = $[9];
  }
  let t5;
  if ($[10] !== inTerminal || $[11] !== t1 || $[12] !== t2 || $[13] !== t3 || $[14] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs(SheetFrame, { title: t1, wide: inTerminal, onClose: t2, children: [
      t3,
      t4
    ] });
    $[10] = inTerminal;
    $[11] = t1;
    $[12] = t2;
    $[13] = t3;
    $[14] = t4;
    $[15] = t5;
  } else {
    t5 = $[15];
  }
  return t5;
}
function _temp4() {
}
function _temp3(s) {
  return s.closeSignIn;
}
const canSetUp = (auth) => auth.state === "missing" || auth.state === "signed-out" || auth.state === "rejected";
function GoogleBody(t0) {
  const $ = compilerRuntimeExports.c(19);
  const {
    auth,
    signIn
  } = t0;
  if (auth.state === "ready") {
    let t12;
    if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t12 = /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Đã đăng nhập bằng tài khoản Google của bạn." });
      $[0] = t12;
    } else {
      t12 = $[0];
    }
    return t12;
  }
  if (signIn.step.at !== "before") {
    const t12 = auth.state === "missing";
    let t22;
    if ($[1] !== signIn || $[2] !== t12) {
      t22 = /* @__PURE__ */ jsxRuntimeExports.jsx(TerminalBody, { signIn, missing: t12 });
      $[1] = signIn;
      $[2] = t12;
      $[3] = t22;
    } else {
      t22 = $[3];
    }
    return t22;
  }
  if (!canSetUp(auth)) {
    let t12;
    if ($[4] !== auth) {
      t12 = engineReason(auth);
      $[4] = auth;
      $[5] = t12;
    } else {
      t12 = $[5];
    }
    const reason = t12;
    let t22;
    if ($[6] !== reason) {
      t22 = reason ? /* @__PURE__ */ jsxRuntimeExports.jsx(EngineCopy, { text: reason }) : null;
      $[6] = reason;
      $[7] = t22;
    } else {
      t22 = $[7];
    }
    return t22;
  }
  const missing = auth.state === "missing";
  let t1;
  if ($[8] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Đăng nhập bằng tài khoản Google qua CLI của Antigravity. Mipec ShanFlow không bao giờ thấy thông tin đăng nhập." });
    $[8] = t1;
  } else {
    t1 = $[8];
  }
  const t2 = signIn.manual ? "Ẩn các bước" : "Các bước thủ công";
  let t3;
  if ($[9] !== signIn.manual || $[10] !== signIn.toggleManual || $[11] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "si-link si-more", "aria-expanded": signIn.manual, onClick: signIn.toggleManual, children: t2 });
    $[9] = signIn.manual;
    $[10] = signIn.toggleManual;
    $[11] = t2;
    $[12] = t3;
  } else {
    t3 = $[12];
  }
  let t4;
  if ($[13] !== missing || $[14] !== signIn.manual) {
    t4 = signIn.manual && /* @__PURE__ */ jsxRuntimeExports.jsxs("ol", { className: "si-steps", children: [
      missing && /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "si-step-cmd", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Cài đặt CLI của Antigravity" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Cmd, { text: installCmd() })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "si-step-cmd", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Chạy trong terminal" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Cmd, { text: AGY_LOGIN_CMD })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Đăng nhập bằng tài khoản Google của bạn" }) })
    ] });
    $[13] = missing;
    $[14] = signIn.manual;
    $[15] = t4;
  } else {
    t4 = $[15];
  }
  let t5;
  if ($[16] !== t3 || $[17] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t1,
      t3,
      t4
    ] });
    $[16] = t3;
    $[17] = t4;
    $[18] = t5;
  } else {
    t5 = $[18];
  }
  return t5;
}
function TerminalBody(t0) {
  const $ = compilerRuntimeExports.c(21);
  const {
    signIn,
    missing
  } = t0;
  const {
    step
  } = signIn;
  const ended = step.at === "ended" || step.at === "install-failed";
  const installing = step.at === "installing" || step.at === "starting" && missing;
  const link = useTerminalLink(step.at === "signing-in" ? step.terminalId : null);
  let t1;
  if ($[0] !== step.at) {
    t1 = step.at === "ended" && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "si-fail", children: "Vẫn đang đăng xuất." });
    $[0] = step.at;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  let t2;
  if ($[2] !== step.at) {
    t2 = step.at === "install-failed" && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "si-fail", children: [
      "Không thể cài đặt CLI của Antigravity.",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("a", { className: "si-link", href: AGY_INSTALL_URL, target: "_blank", rel: "noreferrer", children: "Hướng dẫn cài đặt ↗" })
    ] });
    $[2] = step.at;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  let t3;
  if ($[4] !== ended || $[5] !== installing) {
    t3 = !ended && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "si-wait", role: "status", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "si-spin", "aria-hidden": "true" }),
      installing ? "Đang cài đặt CLI của Antigravity, sau đó hãy đăng nhập bên dưới." : "Hoàn tất đăng nhập bên dưới."
    ] });
    $[4] = ended;
    $[5] = installing;
    $[6] = t3;
  } else {
    t3 = $[6];
  }
  let t4;
  if ($[7] !== link) {
    t4 = link && /* @__PURE__ */ jsxRuntimeExports.jsx(BrowserLink, { link });
    $[7] = link;
    $[8] = t4;
  } else {
    t4 = $[8];
  }
  const t5 = `si-term${ended ? " ended" : ""}`;
  let t6;
  if ($[9] !== signIn.run || $[10] !== step) {
    t6 = "terminalId" in step ? /* @__PURE__ */ jsxRuntimeExports.jsx(SheetTermViewport, { terminalId: step.terminalId, grid: step.grid }) : /* @__PURE__ */ jsxRuntimeExports.jsx(TermGridProbe, { onGrid: signIn.run });
    $[9] = signIn.run;
    $[10] = step;
    $[11] = t6;
  } else {
    t6 = $[11];
  }
  let t7;
  if ($[12] !== t5 || $[13] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: t5, children: t6 });
    $[12] = t5;
    $[13] = t6;
    $[14] = t7;
  } else {
    t7 = $[14];
  }
  let t8;
  if ($[15] !== t1 || $[16] !== t2 || $[17] !== t3 || $[18] !== t4 || $[19] !== t7) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t1,
      t2,
      t3,
      t4,
      t7
    ] });
    $[15] = t1;
    $[16] = t2;
    $[17] = t3;
    $[18] = t4;
    $[19] = t7;
    $[20] = t8;
  } else {
    t8 = $[20];
  }
  return t8;
}
function GoogleActions(t0) {
  const $ = compilerRuntimeExports.c(17);
  const {
    auth,
    signIn,
    close
  } = t0;
  const checking = useStore(_temp5);
  const checkAgain = useCheckAgain("antigravity");
  const {
    step
  } = signIn;
  if (RUNNING.has(step.at)) {
    let t12;
    if ($[0] !== signIn.cancel) {
      t12 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sheet-actions", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn", onClick: signIn.cancel, children: "Hủy" }) });
      $[0] = signIn.cancel;
      $[1] = t12;
    } else {
      t12 = $[1];
    }
    return t12;
  }
  let t1;
  if ($[2] !== auth || $[3] !== step.at) {
    t1 = step.at === "before" ? auth.state === "missing" ? ["Bắt đầu thiết lập", "Cài đặt CLI của Antigravity bằng trình cài đặt của Google, rồi đăng nhập ngay tại đây"] : ["Đăng nhập", void 0] : [step.at === "ended" ? "Bắt đầu lại" : "Thử lại", void 0];
    $[2] = auth;
    $[3] = step.at;
    $[4] = t1;
  } else {
    t1 = $[4];
  }
  const [label, tip] = t1;
  let t2;
  if ($[5] !== auth || $[6] !== checkAgain || $[7] !== checking || $[8] !== label || $[9] !== signIn.start || $[10] !== tip) {
    t2 = canSetUp(auth) ? /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn primary", "data-tip": tip, onClick: signIn.start, children: label }) : auth.state !== "ready" && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn primary", disabled: checking, onClick: checkAgain, children: checking ? BUTTON.checking : BUTTON.check });
    $[5] = auth;
    $[6] = checkAgain;
    $[7] = checking;
    $[8] = label;
    $[9] = signIn.start;
    $[10] = tip;
    $[11] = t2;
  } else {
    t2 = $[11];
  }
  let t3;
  if ($[12] !== close) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx(CloseButton, { label: "Đóng", onClick: close });
    $[12] = close;
    $[13] = t3;
  } else {
    t3 = $[13];
  }
  let t4;
  if ($[14] !== t2 || $[15] !== t3) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sheet-actions", children: [
      t2,
      t3
    ] });
    $[14] = t2;
    $[15] = t3;
    $[16] = t4;
  } else {
    t4 = $[16];
  }
  return t4;
}
function _temp5(s) {
  return s.engineChecking;
}
export {
  AntigravitySetUpSheet
};
