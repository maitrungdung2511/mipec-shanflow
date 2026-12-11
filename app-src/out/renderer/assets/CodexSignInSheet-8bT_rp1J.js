import { g as compilerRuntimeExports, j as jsxRuntimeExports, r as reactExports, x as trace, z as useCopyFeedback } from "./index-DP_3JS2N.js";
import { u as useStore } from "./fileviewer-3jZN5RxJ.js";
import { d as canDownload, e as downloadLine, C as CloseButton, S as SheetFrame, f as useSignInAttempt, g as CODEX_LOGIN_CMD, l as loginCmd, h as checkKindFor } from "./index-CcsHZGWf.js";
import { u as useCloseOnReady } from "./useCloseOnReady-jcDaiUWo.js";
import "./antigravity-C9L8UPkJ.js";
import "./reader-CZPzdkGn.js";
import "./newPage-BQLfLZgv.js";
import "./useConfirmKeys-BulFZVo3.js";
import "./ReviewBody-Bb2ORnv6.js";
function needsSetUp(auth) {
  return (auth.state === "missing" || auth.state === "unsupported") && canDownload(auth);
}
function CodexSetUp(t0) {
  const $ = compilerRuntimeExports.c(22);
  const {
    auth
  } = t0;
  const download = useStore(_temp$2);
  const closeSheet = useStore(_temp2$2);
  const d = auth.download;
  const running = d?.received !== void 0 || d?.installing === true;
  let t1;
  if ($[0] !== closeSheet) {
    t1 = () => {
      window.api.cancelEngineDownload("codex");
      closeSheet();
    };
    $[0] = closeSheet;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const close = t1;
  let t2;
  if ($[2] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Tải Codex, rồi đăng nhập." });
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  let t3;
  if ($[3] !== d) {
    t3 = d && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "si-dl", children: [
      "Codex ",
      d.version,
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-tip": d.errorDetail, children: downloadLine(d) })
    ] });
    $[3] = d;
    $[4] = t3;
  } else {
    t3 = $[4];
  }
  let t4;
  if ($[5] !== t3) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "si-body", children: [
      t2,
      t3
    ] });
    $[5] = t3;
    $[6] = t4;
  } else {
    t4 = $[6];
  }
  let t5;
  if ($[7] !== download) {
    t5 = () => void download();
    $[7] = download;
    $[8] = t5;
  } else {
    t5 = $[8];
  }
  const t6 = d?.error && !running ? "Thử lại" : "Tải xuống";
  let t7;
  if ($[9] !== running || $[10] !== t5 || $[11] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn primary", disabled: running, onClick: t5, children: t6 });
    $[9] = running;
    $[10] = t5;
    $[11] = t6;
    $[12] = t7;
  } else {
    t7 = $[12];
  }
  let t8;
  if ($[13] !== close) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx(CloseButton, { label: "Đóng", onClick: close });
    $[13] = close;
    $[14] = t8;
  } else {
    t8 = $[14];
  }
  let t9;
  if ($[15] !== t7 || $[16] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sheet-actions", children: [
      t7,
      t8
    ] });
    $[15] = t7;
    $[16] = t8;
    $[17] = t9;
  } else {
    t9 = $[17];
  }
  let t10;
  if ($[18] !== close || $[19] !== t4 || $[20] !== t9) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsxs(SheetFrame, { title: "Thiết lập Codex", onClose: close, children: [
      t4,
      t9
    ] });
    $[18] = close;
    $[19] = t4;
    $[20] = t9;
    $[21] = t10;
  } else {
    t10 = $[21];
  }
  return t10;
}
function _temp2$2(s_0) {
  return s_0.closeSignIn;
}
function _temp$2(s) {
  return s.downloadEngine;
}
const log = trace("sign-in");
const WAITING_AT = {
  chatgpt: {
    at: "browser"
  },
  device: {
    at: "browser"
  },
  apiKey: {
    at: "sending"
  }
};
const USAGE_WAY = {
  chatgpt: "chatgpt",
  device: "device-code",
  apiKey: "api-key"
};
function useCodexSignIn() {
  const $ = compilerRuntimeExports.c(19);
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
  const close = useStore(_temp$1);
  const signedIn = useStore(_temp2$1);
  const run = reactExports.useRef(0);
  const waiting = reactExports.useRef(false);
  const attempt = useSignInAttempt(_temp3$1);
  let t1;
  let t2;
  if ($[1] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = () => () => {
      run.current = run.current + 1;
      if (waiting.current) {
        window.api.cancelCodexSignIn();
      }
    };
    t2 = [];
    $[1] = t1;
    $[2] = t2;
  } else {
    t1 = $[1];
    t2 = $[2];
  }
  reactExports.useEffect(t1, t2);
  let t3;
  if ($[3] !== attempt || $[4] !== close || $[5] !== signedIn) {
    t3 = async (s_1) => {
      const id = run.current = run.current + 1;
      const way = s_1.way;
      waiting.current = true;
      setStep(WAITING_AT[way]);
      log("codex-sign-in-start", {
        way
      });
      attempt.start(USAGE_WAY[way]);
      const next = await window.api.startCodexSignIn(s_1);
      if (id !== run.current) {
        return;
      }
      if (next.at === "unavailable" || next.at === "failed") {
        waiting.current = false;
        attempt.end("failed");
        setStep(next.at === "failed" ? {
          at: "failed",
          message: next.message,
          way
        } : next);
        return;
      }
      if (next.at === "browser") {
        window.open(next.url, "_blank");
      }
      if (next.at === "code") {
        setStep(next);
      }
      const end = await window.api.codexSignInEnd();
      if (id !== run.current) {
        return;
      }
      waiting.current = false;
      log("codex-sign-in-end", {
        way,
        ok: end.ok
      });
      attempt.end(end.ok ? "ok" : "message" in end ? "failed" : "cancelled");
      if (end.ok) {
        signedIn();
      } else {
        if ("message" in end) {
          setStep({
            at: "failed",
            message: end.message,
            way
          });
        } else {
          close();
        }
      }
    };
    $[3] = attempt;
    $[4] = close;
    $[5] = signedIn;
    $[6] = t3;
  } else {
    t3 = $[6];
  }
  const start = t3;
  let t4;
  if ($[7] !== start || $[8] !== step) {
    t4 = () => {
      if (step.at !== "failed") {
        return;
      }
      if (step.way === "apiKey") {
        setStep({
          at: "before"
        });
      } else {
        start({
          way: step.way
        });
      }
    };
    $[7] = start;
    $[8] = step;
    $[9] = t4;
  } else {
    t4 = $[9];
  }
  const retry = t4;
  let t5;
  let t6;
  if ($[10] !== start) {
    t5 = (way_0) => void start({
      way: way_0
    });
    t6 = (key) => void start({
      way: "apiKey",
      key
    });
    $[10] = start;
    $[11] = t5;
    $[12] = t6;
  } else {
    t5 = $[11];
    t6 = $[12];
  }
  let t7;
  if ($[13] !== close || $[14] !== retry || $[15] !== step || $[16] !== t5 || $[17] !== t6) {
    t7 = {
      step,
      begin: t5,
      submitKey: t6,
      retry,
      cancel: close
    };
    $[13] = close;
    $[14] = retry;
    $[15] = step;
    $[16] = t5;
    $[17] = t6;
    $[18] = t7;
  } else {
    t7 = $[18];
  }
  return t7;
}
function _temp3$1() {
  return useStore.getState().engineAuth.codex?.state === "ready";
}
function _temp2$1(s_0) {
  return s_0.markCodexSignedIn;
}
function _temp$1(s) {
  return s.closeSignIn;
}
const DEVICE_PAGE = "auth.openai.com/codex/device";
function CodexSignInSheet() {
  const $ = compilerRuntimeExports.c(2);
  const target = useStore(_temp);
  let t0;
  if ($[0] !== target) {
    t0 = target?.engine === "codex" && !target.signOut ? /* @__PURE__ */ jsxRuntimeExports.jsx(Sheet, { tab: target.tab ?? "chatgpt" }) : null;
    $[0] = target;
    $[1] = t0;
  } else {
    t0 = $[1];
  }
  return t0;
}
function _temp(s) {
  return s.signIn;
}
function Sheet(t0) {
  const $ = compilerRuntimeExports.c(3);
  const {
    tab
  } = t0;
  const auth = useStore(_temp2);
  const close = useStore(_temp3);
  useCloseOnReady(auth?.state === "ready", close);
  let t1;
  if ($[0] !== auth || $[1] !== tab) {
    t1 = auth && needsSetUp(auth) ? /* @__PURE__ */ jsxRuntimeExports.jsx(CodexSetUp, { auth }) : /* @__PURE__ */ jsxRuntimeExports.jsx(SignIn, { initial: tab, auth });
    $[0] = auth;
    $[1] = tab;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  return t1;
}
function _temp3(s_0) {
  return s_0.closeSignIn;
}
function _temp2(s) {
  return s.engineAuth.codex;
}
function SignIn(t0) {
  const $ = compilerRuntimeExports.c(17);
  const {
    initial,
    auth
  } = t0;
  const [tab, setTab] = reactExports.useState(initial);
  const flow = useCodexSignIn();
  let t1;
  if ($[0] !== flow.step.at || $[1] !== tab) {
    t1 = flow.step.at === "before" && /* @__PURE__ */ jsxRuntimeExports.jsx(TabSeg, { tab, setTab });
    $[0] = flow.step.at;
    $[1] = tab;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  let t2;
  if ($[3] !== auth || $[4] !== flow || $[5] !== tab) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx(SignInBody, { flow, tab, auth });
    $[3] = auth;
    $[4] = flow;
    $[5] = tab;
    $[6] = t2;
  } else {
    t2 = $[6];
  }
  let t3;
  if ($[7] !== t1 || $[8] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "si-body", children: [
      t1,
      t2
    ] });
    $[7] = t1;
    $[8] = t2;
    $[9] = t3;
  } else {
    t3 = $[9];
  }
  let t4;
  if ($[10] !== flow || $[11] !== tab) {
    t4 = flow.step.at === "unavailable" ? /* @__PURE__ */ jsxRuntimeExports.jsx(CheckAgain, { close: flow.cancel }) : /* @__PURE__ */ jsxRuntimeExports.jsx(SignInActions, { flow, tab });
    $[10] = flow;
    $[11] = tab;
    $[12] = t4;
  } else {
    t4 = $[12];
  }
  let t5;
  if ($[13] !== flow.cancel || $[14] !== t3 || $[15] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs(SheetFrame, { title: "Đăng nhập vào Codex", onClose: flow.cancel, children: [
      t3,
      t4
    ] });
    $[13] = flow.cancel;
    $[14] = t3;
    $[15] = t4;
    $[16] = t5;
  } else {
    t5 = $[16];
  }
  return t5;
}
function TabSeg({
  tab,
  setTab
}) {
  const button = (t, label) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", role: "tab", "aria-selected": tab === t, className: tab === t ? "on" : "", onClick: () => setTab(t), children: label });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "seg", role: "tablist", "aria-label": "Đăng nhập bằng", children: [
    button("chatgpt", "ChatGPT"),
    button("apiKey", "API key")
  ] });
}
function SignInBody(t0) {
  const $ = compilerRuntimeExports.c(16);
  const {
    flow,
    tab,
    auth
  } = t0;
  const {
    step
  } = flow;
  switch (step.at) {
    case "browser": {
      let t1;
      if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
        t1 = /* @__PURE__ */ jsxRuntimeExports.jsx(Waiting, { line: "Đang chờ trình duyệt của bạn…" });
        $[0] = t1;
      } else {
        t1 = $[0];
      }
      let t2;
      if ($[1] !== flow) {
        t2 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          t1,
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "si-small", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "si-link", onClick: () => flow.begin("device"), children: "Trình duyệt không mở?" }) })
        ] });
        $[1] = flow;
        $[2] = t2;
      } else {
        t2 = $[2];
      }
      return t2;
    }
    case "code": {
      let t1;
      if ($[3] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
        t1 = /* @__PURE__ */ jsxRuntimeExports.jsx(Waiting, { line: "Đang chờ bạn nhập mã…" });
        $[3] = t1;
      } else {
        t1 = $[3];
      }
      let t2;
      if ($[4] !== step.code || $[5] !== step.url) {
        t2 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          t1,
          /* @__PURE__ */ jsxRuntimeExports.jsx(DeviceCode, { url: step.url, code: step.code })
        ] });
        $[4] = step.code;
        $[5] = step.url;
        $[6] = t2;
      } else {
        t2 = $[6];
      }
      return t2;
    }
    case "unavailable": {
      let t1;
      if ($[7] !== auth) {
        t1 = auth ? loginCmd(auth).cmd : CODEX_LOGIN_CMD;
        $[7] = auth;
        $[8] = t1;
      } else {
        t1 = $[8];
      }
      let t2;
      if ($[9] !== t1) {
        t2 = /* @__PURE__ */ jsxRuntimeExports.jsx(RunInTerminal, { cmd: t1 });
        $[9] = t1;
        $[10] = t2;
      } else {
        t2 = $[10];
      }
      return t2;
    }
    case "failed": {
      let t1;
      if ($[11] !== step.message) {
        t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "si-fail", "data-tip": step.message, children: "Không thể đăng nhập." });
        $[11] = step.message;
        $[12] = t1;
      } else {
        t1 = $[12];
      }
      return t1;
    }
    default: {
      let t1;
      if ($[13] !== flow || $[14] !== tab) {
        t1 = tab === "chatgpt" ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Dùng tài khoản ChatGPT của bạn. Codex sẽ lưu thông tin đăng nhập." }) : /* @__PURE__ */ jsxRuntimeExports.jsx(KeyForm, { flow });
        $[13] = flow;
        $[14] = tab;
        $[15] = t1;
      } else {
        t1 = $[15];
      }
      return t1;
    }
  }
}
function Waiting(t0) {
  const $ = compilerRuntimeExports.c(3);
  const {
    line
  } = t0;
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "si-spin", "aria-hidden": "true" });
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  let t2;
  if ($[1] !== line) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "si-wait", role: "status", children: [
      t1,
      line
    ] });
    $[1] = line;
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  return t2;
}
function DeviceCode(t0) {
  const $ = compilerRuntimeExports.c(14);
  const {
    url,
    code
  } = t0;
  let t1;
  if ($[0] !== code) {
    t1 = () => code;
    $[0] = code;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const {
    copied,
    copy
  } = useCopyFeedback(t1);
  let t2;
  if ($[2] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
      "Mở ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: DEVICE_PAGE }),
      " và nhập mã này."
    ] });
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  let t3;
  if ($[3] !== code) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: code });
    $[3] = code;
    $[4] = t3;
  } else {
    t3 = $[4];
  }
  const t4 = copied ? "Đã sao chép" : "Sao chép";
  let t5;
  if ($[5] !== copy || $[6] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn sm", onClick: copy, children: t4 });
    $[5] = copy;
    $[6] = t4;
    $[7] = t5;
  } else {
    t5 = $[7];
  }
  let t6;
  if ($[8] !== url) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn sm", "data-tip": `Mở ${DEVICE_PAGE} trong trình duyệt của bạn`, onClick: () => window.open(url, "_blank"), children: "Mở trang ↗" });
    $[8] = url;
    $[9] = t6;
  } else {
    t6 = $[9];
  }
  let t7;
  if ($[10] !== t3 || $[11] !== t5 || $[12] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "si-paste", children: [
      t2,
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "si-code", children: [
        t3,
        t5,
        t6
      ] })
    ] });
    $[10] = t3;
    $[11] = t5;
    $[12] = t6;
    $[13] = t7;
  } else {
    t7 = $[13];
  }
  return t7;
}
function KeyForm(t0) {
  const $ = compilerRuntimeExports.c(6);
  const {
    flow
  } = t0;
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Tính phí theo lượt dùng vào tài khoản OpenAI của bạn, tách biệt với mọi gói ChatGPT. Key được gửi thẳng tới Codex; Mipec ShanFlow không lưu bản sao." });
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  let t2;
  if ($[1] !== flow) {
    t2 = (e) => {
      e.preventDefault();
      const key = new FormData(e.currentTarget).get("key")?.toString().trim() ?? "";
      e.currentTarget.reset();
      if (key) {
        flow.submitKey(key);
      }
    };
    $[1] = flow;
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  let t3;
  if ($[3] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("input", { name: "key", type: "password", className: "si-field", placeholder: "sk-…", "aria-label": "OpenAI API key", spellCheck: false, autoComplete: "off" });
    $[3] = t3;
  } else {
    t3 = $[3];
  }
  let t4;
  if ($[4] !== t2) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t1,
      /* @__PURE__ */ jsxRuntimeExports.jsx("form", { id: "si-key", onSubmit: t2, children: t3 })
    ] });
    $[4] = t2;
    $[5] = t4;
  } else {
    t4 = $[5];
  }
  return t4;
}
function RunInTerminal(t0) {
  const $ = compilerRuntimeExports.c(9);
  const {
    cmd
  } = t0;
  let t1;
  if ($[0] !== cmd) {
    t1 = () => cmd;
    $[0] = cmd;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const {
    copied,
    copy
  } = useCopyFeedback(t1);
  let t2;
  if ($[2] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Chạy lệnh này trong terminal, rồi kiểm tra lại." });
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  const t3 = copied ? "Đã sao chép" : "Sao chép";
  let t4;
  if ($[3] !== copy || $[4] !== t3) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: copy, children: t3 });
    $[3] = copy;
    $[4] = t3;
    $[5] = t4;
  } else {
    t4 = $[5];
  }
  let t5;
  if ($[6] !== cmd || $[7] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t2,
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "si-cmd", children: [
        cmd,
        t4
      ] })
    ] });
    $[6] = cmd;
    $[7] = t4;
    $[8] = t5;
  } else {
    t5 = $[8];
  }
  return t5;
}
function SignInActions(t0) {
  const $ = compilerRuntimeExports.c(19);
  const {
    flow,
    tab
  } = t0;
  const {
    step
  } = flow;
  const idle = step.at === "before" || step.at === "sending";
  let t1;
  if ($[0] !== flow || $[1] !== idle || $[2] !== tab) {
    t1 = idle && tab === "chatgpt" && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn primary", onClick: () => flow.begin("chatgpt"), children: "Tiếp tục trong trình duyệt" });
    $[0] = flow;
    $[1] = idle;
    $[2] = tab;
    $[3] = t1;
  } else {
    t1 = $[3];
  }
  let t2;
  if ($[4] !== idle || $[5] !== step.at || $[6] !== tab) {
    t2 = idle && tab === "apiKey" && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", form: "si-key", className: "btn primary", disabled: step.at === "sending", children: "Đăng nhập" });
    $[4] = idle;
    $[5] = step.at;
    $[6] = tab;
    $[7] = t2;
  } else {
    t2 = $[7];
  }
  let t3;
  if ($[8] !== flow.retry || $[9] !== step.at) {
    t3 = step.at === "failed" && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn primary", onClick: flow.retry, children: "Thử lại" });
    $[8] = flow.retry;
    $[9] = step.at;
    $[10] = t3;
  } else {
    t3 = $[10];
  }
  const t4 = idle ? "Đóng" : "Hủy";
  let t5;
  if ($[11] !== flow.cancel || $[12] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx(CloseButton, { label: t4, onClick: flow.cancel });
    $[11] = flow.cancel;
    $[12] = t4;
    $[13] = t5;
  } else {
    t5 = $[13];
  }
  let t6;
  if ($[14] !== t1 || $[15] !== t2 || $[16] !== t3 || $[17] !== t5) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sheet-actions", children: [
      t1,
      t2,
      t3,
      t5
    ] });
    $[14] = t1;
    $[15] = t2;
    $[16] = t3;
    $[17] = t5;
    $[18] = t6;
  } else {
    t6 = $[18];
  }
  return t6;
}
function CheckAgain(t0) {
  const $ = compilerRuntimeExports.c(12);
  const {
    close
  } = t0;
  const check = useStore(_temp4);
  const [still, setStill] = reactExports.useState(false);
  let t1;
  if ($[0] !== check) {
    t1 = () => {
      setStill(false);
      check(checkKindFor(useStore.getState().engineAuth.codex?.state, "codex"), "codex").then(() => setStill(useStore.getState().engineAuth.codex?.state !== "ready"));
    };
    $[0] = check;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const recheck = t1;
  let t2;
  if ($[2] !== still) {
    t2 = still && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "si-still", role: "status", children: "Vẫn đang đăng xuất." });
    $[2] = still;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  let t3;
  if ($[4] !== recheck) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn primary", onClick: recheck, children: "Kiểm tra lại" });
    $[4] = recheck;
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  let t4;
  if ($[6] !== close) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx(CloseButton, { label: "Đóng", onClick: close });
    $[6] = close;
    $[7] = t4;
  } else {
    t4 = $[7];
  }
  let t5;
  if ($[8] !== t2 || $[9] !== t3 || $[10] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sheet-actions", children: [
      t2,
      t3,
      t4
    ] });
    $[8] = t2;
    $[9] = t3;
    $[10] = t4;
    $[11] = t5;
  } else {
    t5 = $[11];
  }
  return t5;
}
function _temp4(s) {
  return s.checkEngineAgain;
}
export {
  CodexSignInSheet
};
