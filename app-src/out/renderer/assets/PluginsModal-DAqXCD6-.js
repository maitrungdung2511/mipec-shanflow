import { g as compilerRuntimeExports, j as jsxRuntimeExports, t as Facts, T as Trash, F as FactDot, r as reactExports, y as keyText, w as onEscape, H as capsOf, G as ENGINE_NAME, J as Close, u as ownKeyTip, E as ESC, l as isComposing } from "./index-DP_3JS2N.js";
import { u as useStore, x as changedSinceOpen, y as pluginKey } from "./fileviewer-3jZN5RxJ.js";
import { V as reasonOf, X as usePluginRoster, P as ENGINE_MARK } from "./index-CcsHZGWf.js";
import { M as ModalShell } from "./ModalShell-Ds3YF5Ak.js";
import { F as FilterField } from "./reader-CZPzdkGn.js";
import { b as bringsLine, C as CHANGED_TIP, h as heldHooksNote, c as countsOf, A as ALSO, p as plural, D as DETAIL_LABEL, m as matches, R as REACH, a as bringsSentence } from "./plugin-copy-aaEuvcym.js";
import { a as useConfirmKeys } from "./useConfirmKeys-BulFZVo3.js";
import "./antigravity-C9L8UPkJ.js";
import "./newPage-BQLfLZgv.js";
import "./ReviewBody-Bb2ORnv6.js";
const held = (p) => p.hooks === "untrusted" || p.hooks === "changed";
const named = (p, kind) => p.parts.filter((x) => x.kind === kind);
function Notes(t0) {
  const $ = compilerRuntimeExports.c(10);
  const {
    p,
    error,
    acts
  } = t0;
  let t1;
  let t2;
  if ($[0] !== acts || $[1] !== p) {
    const signIns = named(p, "apps").filter(_temp$2);
    t1 = held(p) && acts.trust && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "plg-x", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: heldHooksNote(p.hooks === "changed") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn", onClick: acts.trust, children: "Tin cậy" })
    ] });
    t2 = signIns.map(_temp2$2);
    $[0] = acts;
    $[1] = p;
    $[2] = t1;
    $[3] = t2;
  } else {
    t1 = $[2];
    t2 = $[3];
  }
  let t3;
  if ($[4] !== error) {
    t3 = error && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "plg-x bad", children: error });
    $[4] = error;
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  let t4;
  if ($[6] !== t1 || $[7] !== t2 || $[8] !== t3) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t1,
      t2,
      t3
    ] });
    $[6] = t1;
    $[7] = t2;
    $[8] = t3;
    $[9] = t4;
  } else {
    t4 = $[9];
  }
  return t4;
}
function _temp2$2(app) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "plg-x", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
      app.name,
      " cần đăng nhập."
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("a", { className: "btn", href: app.signInUrl, target: "_blank", rel: "noreferrer", "data-tip": "Mở trình duyệt", children: "Kết nối ↗" })
  ] }, app.name);
}
function _temp$2(a) {
  return a.signInUrl;
}
function DetailRow(t0) {
  const $ = compilerRuntimeExports.c(7);
  const {
    label,
    children
  } = t0;
  let t1;
  if ($[0] !== label) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "k", children: label });
    $[0] = label;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  let t2;
  if ($[2] !== children) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "v", children });
    $[2] = children;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  let t3;
  if ($[4] !== t1 || $[5] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t1,
      t2
    ] });
    $[4] = t1;
    $[5] = t2;
    $[6] = t3;
  } else {
    t3 = $[6];
  }
  return t3;
}
function Detail(t0) {
  const $ = compilerRuntimeExports.c(40);
  const {
    p,
    acts
  } = t0;
  if (p.failure) {
    let t12;
    if ($[0] !== p.failure) {
      t12 = /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: p.failure });
      $[0] = p.failure;
      $[1] = t12;
    } else {
      t12 = $[1];
    }
    let t22;
    if ($[2] !== p.name || $[3] !== t12) {
      t22 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "plg-det", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "plg-err", children: [
        "Không thể đọc ",
        p.name,
        ".",
        t12
      ] }) });
      $[2] = p.name;
      $[3] = t12;
      $[4] = t22;
    } else {
      t22 = $[4];
    }
    return t22;
  }
  let t1;
  let t2;
  let t3;
  let t4;
  let t5;
  let t6;
  let t7;
  if ($[5] !== acts || $[6] !== p) {
    const also = countsOf(p.parts).filter(_temp3$1);
    let t82;
    if ($[14] !== p) {
      t82 = (kind, render, tail) => named(p, kind).length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(DetailRow, { label: DETAIL_LABEL[kind], children: [
        named(p, kind).map(render),
        tail
      ] });
      $[14] = p;
      $[15] = t82;
    } else {
      t82 = $[15];
    }
    const list = t82;
    t1 = "plg-det";
    if ($[16] !== list) {
      t2 = list("skills", _temp4);
      $[16] = list;
      $[17] = t2;
    } else {
      t2 = $[17];
    }
    let t9;
    if ($[18] !== acts) {
      t9 = (x_0) => acts.openServer ? /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "lnk", "data-tip": "Mở trong Máy chủ MCP", onClick: () => acts.openServer?.(x_0.name), children: x_0.name }, x_0.name) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: x_0.name }, x_0.name);
      $[18] = acts;
      $[19] = t9;
    } else {
      t9 = $[19];
    }
    if ($[20] !== list || $[21] !== t9) {
      t3 = list("mcpServers", t9);
      $[20] = list;
      $[21] = t9;
      $[22] = t3;
    } else {
      t3 = $[22];
    }
    let t10;
    if ($[23] !== p) {
      t10 = held(p) && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "q", children: "không chạy" });
      $[23] = p;
      $[24] = t10;
    } else {
      t10 = $[24];
    }
    if ($[25] !== list || $[26] !== t10) {
      t4 = list("hooks", _temp5, t10);
      $[25] = list;
      $[26] = t10;
      $[27] = t4;
    } else {
      t4 = $[27];
    }
    if ($[28] !== list) {
      t5 = list("apps", _temp6);
      $[28] = list;
      $[29] = t5;
    } else {
      t5 = $[29];
    }
    if ($[30] !== list) {
      t6 = list("agents", _temp7);
      $[30] = list;
      $[31] = t6;
    } else {
      t6 = $[31];
    }
    t7 = also.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(DetailRow, { label: "Ngoài ra", children: also.map(_temp8) });
    $[5] = acts;
    $[6] = p;
    $[7] = t1;
    $[8] = t2;
    $[9] = t3;
    $[10] = t4;
    $[11] = t5;
    $[12] = t6;
    $[13] = t7;
  } else {
    t1 = $[7];
    t2 = $[8];
    t3 = $[9];
    t4 = $[10];
    t5 = $[11];
    t6 = $[12];
    t7 = $[13];
  }
  let t8;
  if ($[32] !== t1 || $[33] !== t2 || $[34] !== t3 || $[35] !== t4 || $[36] !== t5 || $[37] !== t6 || $[38] !== t7) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t1, children: [
      t2,
      t3,
      t4,
      t5,
      t6,
      t7
    ] });
    $[32] = t1;
    $[33] = t2;
    $[34] = t3;
    $[35] = t4;
    $[36] = t5;
    $[37] = t6;
    $[38] = t7;
    $[39] = t8;
  } else {
    t8 = $[39];
  }
  return t8;
}
function _temp8(c_0) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ro", children: plural(c_0.n, c_0.kind) }, c_0.kind);
}
function _temp7(x_3) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: x_3.name }, x_3.name);
}
function _temp6(x_2) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
    x_2.name,
    x_2.signInUrl && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "q", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(FactDot, {}),
      "needs a sign-in"
    ] })
  ] }, x_2.name);
}
function _temp5(x_1, i) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: x_1.detail ? `${x_1.name} · ${x_1.detail}` : x_1.name }, i);
}
function _temp4(x) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: x.name }, x.name);
}
function _temp3$1(c) {
  return ALSO.has(c.kind);
}
function PluginRow(t0) {
  const $ = compilerRuntimeExports.c(51);
  const {
    p,
    opened,
    onOpen,
    changed,
    marked,
    error,
    acts
  } = t0;
  const name = p.name;
  const t1 = `plg${opened ? " plg-ex" : ""}${p.enabled ? "" : " plg-dim"}${marked ? " plg-landed" : ""}`;
  const t2 = p.id;
  let t3;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "plg-cv", viewBox: "0 0 10 10", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3.5 2 6.5 5l-3 3" }) });
    $[0] = t3;
  } else {
    t3 = $[0];
  }
  let t4;
  if ($[1] !== name) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "plg-nm", children: name });
    $[1] = name;
    $[2] = t4;
  } else {
    t4 = $[2];
  }
  let t5;
  if ($[3] !== p.enabled) {
    t5 = !p.enabled && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "plg-st", children: "Tắt" });
    $[3] = p.enabled;
    $[4] = t5;
  } else {
    t5 = $[4];
  }
  let t6;
  if ($[5] !== changed) {
    t6 = changed && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "plg-tag", "data-tip": CHANGED_TIP, children: "phiên mới" });
    $[5] = changed;
    $[6] = t6;
  } else {
    t6 = $[6];
  }
  let t7;
  if ($[7] !== t4 || $[8] !== t5 || $[9] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "plg-l1", children: [
      t4,
      t5,
      t6
    ] });
    $[7] = t4;
    $[8] = t5;
    $[9] = t6;
    $[10] = t7;
  } else {
    t7 = $[10];
  }
  let t8;
  if ($[11] !== p) {
    t8 = bringsLine(p);
    $[11] = p;
    $[12] = t8;
  } else {
    t8 = $[12];
  }
  let t9;
  if ($[13] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "plg-brings", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Facts, { text: t8 }) });
    $[13] = t8;
    $[14] = t9;
  } else {
    t9 = $[14];
  }
  let t10;
  if ($[15] !== onOpen || $[16] !== opened || $[17] !== t7 || $[18] !== t9) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", className: "plg-open", "aria-expanded": opened, onClick: onOpen, children: [
      t3,
      t7,
      t9
    ] });
    $[15] = onOpen;
    $[16] = opened;
    $[17] = t7;
    $[18] = t9;
    $[19] = t10;
  } else {
    t10 = $[19];
  }
  const t11 = `${name} ${p.enabled ? "on" : "off"}. Thay đổi sẽ áp dụng cho các phiên mới.`;
  const t12 = `setting-toggle${p.enabled ? " bật" : ""}`;
  let t13;
  if ($[20] !== acts || $[21] !== p.enabled) {
    t13 = () => acts.setEnabled(!p.enabled);
    $[20] = acts;
    $[21] = p.enabled;
    $[22] = t13;
  } else {
    t13 = $[22];
  }
  let t14;
  if ($[23] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t14 = /* @__PURE__ */ jsxRuntimeExports.jsx("i", {});
    $[23] = t14;
  } else {
    t14 = $[23];
  }
  let t15;
  if ($[24] !== p.enabled || $[25] !== t11 || $[26] !== t12 || $[27] !== t13) {
    t15 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", role: "switch", "aria-checked": p.enabled, "aria-label": t11, className: t12, onClick: t13, children: t14 });
    $[24] = p.enabled;
    $[25] = t11;
    $[26] = t12;
    $[27] = t13;
    $[28] = t15;
  } else {
    t15 = $[28];
  }
  const t16 = `Gỡ cài đặt ${name}`;
  let t17;
  if ($[29] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t17 = /* @__PURE__ */ jsxRuntimeExports.jsx(Trash, {});
    $[29] = t17;
  } else {
    t17 = $[29];
  }
  let t18;
  if ($[30] !== acts.uninstall || $[31] !== t16) {
    t18 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "mcp-icon-btn", "data-tip": "Gỡ cài đặt", "aria-label": t16, onClick: acts.uninstall, children: t17 });
    $[30] = acts.uninstall;
    $[31] = t16;
    $[32] = t18;
  } else {
    t18 = $[32];
  }
  let t19;
  if ($[33] !== t15 || $[34] !== t18) {
    t19 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "plg-acts", children: [
      t15,
      t18
    ] });
    $[33] = t15;
    $[34] = t18;
    $[35] = t19;
  } else {
    t19 = $[35];
  }
  let t20;
  if ($[36] !== acts || $[37] !== error || $[38] !== p) {
    t20 = /* @__PURE__ */ jsxRuntimeExports.jsx(Notes, { p, error, acts });
    $[36] = acts;
    $[37] = error;
    $[38] = p;
    $[39] = t20;
  } else {
    t20 = $[39];
  }
  let t21;
  if ($[40] !== acts || $[41] !== opened || $[42] !== p) {
    t21 = opened && /* @__PURE__ */ jsxRuntimeExports.jsx(Detail, { p, acts });
    $[40] = acts;
    $[41] = opened;
    $[42] = p;
    $[43] = t21;
  } else {
    t21 = $[43];
  }
  let t22;
  if ($[44] !== p.id || $[45] !== t1 || $[46] !== t10 || $[47] !== t19 || $[48] !== t20 || $[49] !== t21) {
    t22 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t1, "data-id": t2, children: [
      t10,
      t19,
      t20,
      t21
    ] });
    $[44] = p.id;
    $[45] = t1;
    $[46] = t10;
    $[47] = t19;
    $[48] = t20;
    $[49] = t21;
    $[50] = t22;
  } else {
    t22 = $[50];
  }
  return t22;
}
const FILTER_PAST = 6;
const isFocus = (p, focus) => focus !== void 0 && (p.id === focus || p.name === focus);
function Whole(t0) {
  const $ = compilerRuntimeExports.c(15);
  const {
    state,
    onInstall,
    canInstall
  } = t0;
  if (state.failed !== null) {
    let t12;
    if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t12 = /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "Không thể tải danh sách plugin" });
      $[0] = t12;
    } else {
      t12 = $[0];
    }
    let t22;
    if ($[1] !== state.failed) {
      t22 = /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: state.failed });
      $[1] = state.failed;
      $[2] = t22;
    } else {
      t22 = $[2];
    }
    let t32;
    if ($[3] !== state.read) {
      t32 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn", onClick: state.read, children: "Thử lại" });
      $[3] = state.read;
      $[4] = t32;
    } else {
      t32 = $[4];
    }
    let t4;
    if ($[5] !== t22 || $[6] !== t32) {
      t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "plg-whole", children: [
        t12,
        t22,
        t32
      ] });
      $[5] = t22;
      $[6] = t32;
      $[7] = t4;
    } else {
      t4 = $[7];
    }
    return t4;
  }
  if (!state.roster) {
    let t12;
    if ($[8] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t12 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "plg-whole reading", children: "Đang đọc danh sách plugin…" });
      $[8] = t12;
    } else {
      t12 = $[8];
    }
    return t12;
  }
  let t1;
  if ($[9] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "Chưa cài đặt plugin nào" });
    $[9] = t1;
  } else {
    t1 = $[9];
  }
  let t2;
  if ($[10] !== canInstall || $[11] !== onInstall) {
    t2 = canInstall && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn", onClick: onInstall, children: "Cài đặt plugin" });
    $[10] = canInstall;
    $[11] = onInstall;
    $[12] = t2;
  } else {
    t2 = $[12];
  }
  let t3;
  if ($[13] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "plg-whole", children: [
      t1,
      t2
    ] });
    $[13] = t2;
    $[14] = t3;
  } else {
    t3 = $[14];
  }
  return t3;
}
function PluginList(t0) {
  const $ = compilerRuntimeExports.c(34);
  const {
    engine,
    state,
    focus,
    onInstall,
    onUninstall,
    onTrust,
    onOpenServer
  } = t0;
  const changes = useStore(_temp$1);
  const [q, setQ] = reactExports.useState("");
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = /* @__PURE__ */ new Set();
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  const [opened, setOpened] = reactExports.useState(t1);
  const [marked, setMarked] = reactExports.useState();
  const landed = reactExports.useRef(void 0);
  const markets = state.roster?.marketplaces ?? [];
  const all = markets.flatMap(_temp2$1);
  const canInstall = state.roster?.capabilities.catalog !== false;
  let t2;
  if ($[1] !== focus || $[2] !== state.roster) {
    t2 = [state.roster, focus];
    $[1] = focus;
    $[2] = state.roster;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  reactExports.useEffect(() => {
    const target = landed.current === focus ? void 0 : all.find((p) => isFocus(p, focus));
    if (!target) {
      return;
    }
    landed.current = focus;
    setOpened((o) => new Set(o).add(target.id));
    setMarked(target.id);
    requestAnimationFrame(() => document.querySelector(`.plg[data-id="${CSS.escape(target.id)}"]`)?.scrollIntoView({
      block: "center"
    }));
  }, t2);
  let t3;
  let t4;
  if ($[4] !== marked) {
    t3 = () => {
      if (!marked) {
        return;
      }
      const t = setTimeout(() => setMarked(void 0), 1800);
      return () => clearTimeout(t);
    };
    t4 = [marked];
    $[4] = marked;
    $[5] = t3;
    $[6] = t4;
  } else {
    t3 = $[5];
    t4 = $[6];
  }
  reactExports.useEffect(t3, t4);
  if (!state.roster || all.length === 0 && !markets.some(_temp3)) {
    let t52;
    if ($[7] !== canInstall || $[8] !== onInstall || $[9] !== state) {
      t52 = /* @__PURE__ */ jsxRuntimeExports.jsx(Whole, { state, onInstall, canInstall });
      $[7] = canInstall;
      $[8] = onInstall;
      $[9] = state;
      $[10] = t52;
    } else {
      t52 = $[10];
    }
    return t52;
  }
  let t5;
  if ($[11] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t5 = (id) => setOpened((o_0) => {
      const next = new Set(o_0);
      if (!next.delete(id)) {
        next.add(id);
      }
      return next;
    });
    $[11] = t5;
  } else {
    t5 = $[11];
  }
  const toggle = t5;
  const needle = q.trim().toLowerCase();
  const groups = markets.map((m_1) => ({
    ...m_1,
    plugins: m_1.plugins.filter((p_0) => matches(p_0, needle))
  })).filter((m_2) => m_2.plugins.length > 0 || m_2.failure && !needle);
  const canTrust = state.roster.capabilities.hookTrust;
  const t6 = all.length > FILTER_PAST && /* @__PURE__ */ jsxRuntimeExports.jsx(FilterField, { icon: true, placeholder: "Lọc plugin", "aria-label": "Lọc plugin", value: q, onChange: (e) => setQ(e.target.value), onClear: () => setQ("") });
  let t7;
  if ($[12] !== canInstall || $[13] !== onInstall) {
    t7 = canInstall && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn", onClick: onInstall, children: "Cài đặt plugin" });
    $[12] = canInstall;
    $[13] = onInstall;
    $[14] = t7;
  } else {
    t7 = $[14];
  }
  let t8;
  if ($[15] !== t6 || $[16] !== t7) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "plg-tools", children: [
      t6,
      t7
    ] });
    $[15] = t6;
    $[16] = t7;
    $[17] = t8;
  } else {
    t8 = $[17];
  }
  let t9;
  if ($[18] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "plg-reach", children: REACH });
    $[18] = t9;
  } else {
    t9 = $[18];
  }
  const t10 = groups.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "plg-none", children: [
    "Không có plugin nào khớp “",
    q,
    "”."
  ] });
  let t11;
  if ($[19] !== canTrust || $[20] !== changes || $[21] !== engine || $[22] !== marked || $[23] !== onOpenServer || $[24] !== onTrust || $[25] !== onUninstall || $[26] !== opened || $[27] !== state) {
    t11 = (m_3) => /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "plg-grp-h", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: m_3.name }),
        !m_3.failure && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n", children: m_3.plugins.length })
      ] }),
      m_3.failure && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "plg-whole", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("b", { children: [
          "Không thể đọc ",
          m_3.name
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: m_3.failure }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn", onClick: state.read, children: "Thử lại" })
      ] }),
      m_3.plugins.map((p_1) => /* @__PURE__ */ jsxRuntimeExports.jsx(PluginRow, { p: p_1, opened: opened.has(p_1.id), onOpen: () => toggle(p_1.id), changed: changedSinceOpen(changes[pluginKey(engine, p_1.id)]), marked: marked === p_1.id, error: state.rowError[p_1.id], acts: {
        setEnabled: (on) => state.setEnabled(p_1, on),
        uninstall: () => onUninstall(p_1),
        ...canTrust ? {
          trust: () => onTrust(p_1)
        } : {},
        ...onOpenServer ? {
          openServer: (server) => onOpenServer(p_1, server)
        } : {}
      } }, p_1.id))
    ] }, m_3.name);
    $[19] = canTrust;
    $[20] = changes;
    $[21] = engine;
    $[22] = marked;
    $[23] = onOpenServer;
    $[24] = onTrust;
    $[25] = onUninstall;
    $[26] = opened;
    $[27] = state;
    $[28] = t11;
  } else {
    t11 = $[28];
  }
  const t12 = groups.map(t11);
  let t13;
  if ($[29] !== t10 || $[30] !== t12 || $[31] !== t8 || $[32] !== t9) {
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t8,
      t9,
      t10,
      t12
    ] });
    $[29] = t10;
    $[30] = t12;
    $[31] = t8;
    $[32] = t9;
    $[33] = t13;
  } else {
    t13 = $[33];
  }
  return t13;
}
function _temp3(m_0) {
  return m_0.failure;
}
function _temp2$1(m) {
  return m.plugins;
}
function _temp$1(s) {
  return s.pluginChanges;
}
const api = window.api;
function Offer(t0) {
  const $ = compilerRuntimeExports.c(19);
  const {
    o,
    failure,
    installing,
    onInstall
  } = t0;
  let t1;
  if ($[0] !== o.name) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: o.name });
    $[0] = o.name;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  let t2;
  if ($[2] !== o.description) {
    t2 = o.description && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "what", children: o.description });
    $[2] = o.description;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  let t3;
  if ($[4] !== o.installed || $[5] !== o.parts) {
    t3 = !o.installed && o.parts && o.parts.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "brings", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Facts, { text: bringsLine({
      parts: o.parts
    }) }) });
    $[4] = o.installed;
    $[5] = o.parts;
    $[6] = t3;
  } else {
    t3 = $[6];
  }
  let t4;
  if ($[7] !== installing || $[8] !== o.installed || $[9] !== onInstall) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "r", children: o.installed ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "done", children: "Đã cài đặt" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn", disabled: installing, onClick: onInstall, children: installing ? "Đang cài đặt…" : "Cài đặt" }) });
    $[7] = installing;
    $[8] = o.installed;
    $[9] = onInstall;
    $[10] = t4;
  } else {
    t4 = $[10];
  }
  let t5;
  if ($[11] !== failure) {
    t5 = failure && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "plg-err", children: [
      "Không thể cài đặt.",
      /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: failure })
    ] });
    $[11] = failure;
    $[12] = t5;
  } else {
    t5 = $[12];
  }
  let t6;
  if ($[13] !== t1 || $[14] !== t2 || $[15] !== t3 || $[16] !== t4 || $[17] !== t5) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "plg-offer", children: [
      t1,
      t2,
      t3,
      t4,
      t5
    ] });
    $[13] = t1;
    $[14] = t2;
    $[15] = t3;
    $[16] = t4;
    $[17] = t5;
    $[18] = t6;
  } else {
    t6 = $[18];
  }
  return t6;
}
function PluginPicker(t0) {
  const $ = compilerRuntimeExports.c(29);
  const {
    engine,
    projectId,
    failures,
    installing,
    onBack,
    onInstall
  } = t0;
  const [catalog, setCatalog] = reactExports.useState(null);
  const [failed, setFailed] = reactExports.useState(null);
  const [picked, setPicked] = reactExports.useState();
  const [q, setQ] = reactExports.useState("");
  let t1;
  if ($[0] !== engine || $[1] !== projectId) {
    t1 = () => {
      setFailed(null);
      setCatalog(null);
      api.pluginCatalog(engine, projectId).then(setCatalog, (e) => setFailed(reasonOf(e)));
    };
    $[0] = engine;
    $[1] = projectId;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  const read = t1;
  let t2;
  if ($[3] !== engine || $[4] !== projectId) {
    t2 = [engine, projectId];
    $[3] = engine;
    $[4] = projectId;
    $[5] = t2;
  } else {
    t2 = $[5];
  }
  reactExports.useEffect(read, t2);
  let t3;
  let t4;
  let t5;
  let t6;
  if ($[6] !== catalog || $[7] !== failed || $[8] !== failures || $[9] !== installing || $[10] !== onBack || $[11] !== onInstall || $[12] !== picked || $[13] !== q || $[14] !== read) {
    const markets = catalog?.marketplaces ?? [];
    const market = markets.find((m) => m.name === picked) ?? markets[0];
    const needle = q.trim().toLowerCase();
    const offers = (market?.plugins ?? []).filter((o) => !needle || `${o.name} ${o.description ?? ""}`.toLowerCase().includes(needle));
    const body = () => {
      if (failed !== null) {
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "plg-whole", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "Không thể đọc danh sách chợ plugin" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: failed }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn", onClick: read, children: "Thử lại" })
        ] });
      }
      if (!catalog) {
        return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "plg-whole reading", children: "Đang đọc danh sách plugin…" });
      }
      if (!market) {
        return /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "plg-none", children: "Chưa thêm chợ plugin nào." });
      }
      if (market.failure) {
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "plg-whole", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("b", { children: [
            "Không thể đọc ",
            market.name
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: market.failure }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn", onClick: read, children: "Thử lại" })
        ] });
      }
      if (market.plugins.length === 0) {
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "plg-none", children: [
          "Không có plugin nào trong ",
          market.name,
          "."
        ] });
      }
      if (offers.length === 0) {
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "plg-none", children: [
          "Không có plugin nào khớp “",
          q,
          "”."
        ] });
      }
      return offers.map((o_0) => /* @__PURE__ */ jsxRuntimeExports.jsx(Offer, { o: o_0, failure: failures[o_0.id], installing: installing === o_0.id, onInstall: () => onInstall(o_0) }, o_0.id));
    };
    let t72;
    if ($[19] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t72 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 12 12", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M7.5 2 3.5 6l4 4" }) });
      $[19] = t72;
    } else {
      t72 = $[19];
    }
    let t82;
    if ($[20] !== onBack) {
      t82 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", className: "plg-back", onClick: onBack, children: [
        t72,
        "Plugin"
      ] });
      $[20] = onBack;
      $[21] = t82;
    } else {
      t82 = $[21];
    }
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "plg-pick-top", children: [
      t82,
      market && /* @__PURE__ */ jsxRuntimeExports.jsx(FilterField, { icon: true, placeholder: `Lọc ${market.name}`, "aria-label": "Lọc chợ plugin này", value: q, onChange: (e_0) => setQ(e_0.target.value), onClear: () => setQ("") })
    ] });
    t6 = markets.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "plg-pick-mk", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "seg", role: "radiogroup", "aria-label": "Chợ plugin", children: markets.map((m_0) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", role: "radio", "aria-checked": m_0 === market, className: m_0 === market ? "active" : "", onClick: () => (setPicked(m_0.name), setQ("")), children: m_0.name }, m_0.name)) }) });
    t3 = "plg-cat";
    t4 = body();
    $[6] = catalog;
    $[7] = failed;
    $[8] = failures;
    $[9] = installing;
    $[10] = onBack;
    $[11] = onInstall;
    $[12] = picked;
    $[13] = q;
    $[14] = read;
    $[15] = t3;
    $[16] = t4;
    $[17] = t5;
    $[18] = t6;
  } else {
    t3 = $[15];
    t4 = $[16];
    t5 = $[17];
    t6 = $[18];
  }
  let t7;
  if ($[22] !== t3 || $[23] !== t4) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: t3, children: t4 });
    $[22] = t3;
    $[23] = t4;
    $[24] = t7;
  } else {
    t7 = $[24];
  }
  let t8;
  if ($[25] !== t5 || $[26] !== t6 || $[27] !== t7) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t5,
      t6,
      t7
    ] });
    $[25] = t5;
    $[26] = t6;
    $[27] = t7;
    $[28] = t8;
  } else {
    t8 = $[28];
  }
  return t8;
}
const from = (marketplace, ...rest) => /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
  "Từ ",
  /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: marketplace }),
  rest.filter(Boolean).map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(reactExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(FactDot, {}),
    s
  ] }, i))
] });
function installAsk(engine, o, run) {
  const parts = o.parts ?? [];
  const runs = engine === "codex" && parts.some((p) => p.kind === "hooks") ? "các hook và mã của plugin sẽ chạy trên máy này với quyền của bạn" : "mã của plugin sẽ chạy trên máy này với quyền của bạn";
  const brings = countsOf(parts).map(({
    kind,
    n
  }) => plural(n, kind)).join(", ");
  return {
    title: `Cài đặt “${o.name}”?`,
    facts: from(o.marketplace, brings, runs),
    go: "Cài đặt",
    tip: "Phiên mới sẽ nhận được",
    run
  };
}
function trustAsk(p, run) {
  const hooks = plural(p.parts.filter((x) => x.kind === "hooks").length, "hooks");
  return {
    title: `Tin cậy các hook trong “${p.name}”?`,
    facts: from(p.marketplace, hooks, "chúng chạy trên máy này với quyền của bạn"),
    go: "Tin cậy",
    tip: "Phiên mới sẽ chạy chúng",
    run
  };
}
function uninstallAsk(p, run) {
  return {
    title: `Gỡ cài đặt “${p.name}”?`,
    facts: `Gỡ ${bringsSentence(p.parts) || "it"} khỏi các phiên mới`,
    go: "Gỡ cài đặt",
    tip: "Các phiên đang mở vẫn giữ lại",
    danger: true,
    run
  };
}
function PluginSheet(t0) {
  const $ = compilerRuntimeExports.c(31);
  const {
    ask,
    onCancel
  } = t0;
  const ref = reactExports.useRef(null);
  const factsId = reactExports.useId();
  useConfirmKeys(ref, true);
  let t1;
  if ($[0] !== onCancel) {
    t1 = (e) => e.target === e.currentTarget && onCancel();
    $[0] = onCancel;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const t2 = ask.danger ? "alertdialog" : "dialog";
  const t3 = ask.title;
  let t4;
  if ($[2] !== onCancel) {
    t4 = onEscape(onCancel);
    $[2] = onCancel;
    $[3] = t4;
  } else {
    t4 = $[3];
  }
  let t5;
  if ($[4] !== ask.title) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sheet-head", children: /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: ask.title }) });
    $[4] = ask.title;
    $[5] = t5;
  } else {
    t5 = $[5];
  }
  let t6;
  if ($[6] !== ask.facts || $[7] !== factsId) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sheet-body", id: factsId, children: ask.facts });
    $[6] = ask.facts;
    $[7] = factsId;
    $[8] = t6;
  } else {
    t6 = $[8];
  }
  let t7;
  if ($[9] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "key", children: keyText({
      key: "Escape"
    }) });
    $[9] = t7;
  } else {
    t7 = $[9];
  }
  let t8;
  if ($[10] !== onCancel) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", className: "btn default", autoFocus: true, onClick: onCancel, children: [
      "Hủy ",
      t7
    ] });
    $[10] = onCancel;
    $[11] = t8;
  } else {
    t8 = $[11];
  }
  const t9 = ask.danger ? "btn danger" : "btn";
  let t10;
  if ($[12] !== ask.go || $[13] !== ask.run || $[14] !== ask.tip || $[15] !== t9) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: t9, "data-tip": ask.tip, onClick: ask.run, children: ask.go });
    $[12] = ask.go;
    $[13] = ask.run;
    $[14] = ask.tip;
    $[15] = t9;
    $[16] = t10;
  } else {
    t10 = $[16];
  }
  let t11;
  if ($[17] !== t10 || $[18] !== t8) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sheet-actions", children: [
      t8,
      t10
    ] });
    $[17] = t10;
    $[18] = t8;
    $[19] = t11;
  } else {
    t11 = $[19];
  }
  let t12;
  if ($[20] !== ask.title || $[21] !== factsId || $[22] !== t11 || $[23] !== t2 || $[24] !== t4 || $[25] !== t5 || $[26] !== t6) {
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref, className: "sheet plg-sheet", role: t2, "aria-modal": "true", "aria-label": t3, "aria-describedby": factsId, tabIndex: -1, onKeyDown: t4, children: [
      t5,
      t6,
      t11
    ] });
    $[20] = ask.title;
    $[21] = factsId;
    $[22] = t11;
    $[23] = t2;
    $[24] = t4;
    $[25] = t5;
    $[26] = t6;
    $[27] = t12;
  } else {
    t12 = $[27];
  }
  let t13;
  if ($[28] !== t1 || $[29] !== t12) {
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "exit-scrim", onMouseDown: t1, children: t12 });
    $[28] = t1;
    $[29] = t12;
    $[30] = t13;
  } else {
    t13 = $[30];
  }
  return t13;
}
function PluginsModal() {
  const $ = compilerRuntimeExports.c(4);
  const target = useStore(_temp);
  const projectId = useStore(_temp2);
  if (!target || !projectId) {
    return null;
  }
  const t0 = `${target.engine}:${projectId}`;
  let t1;
  if ($[0] !== projectId || $[1] !== t0 || $[2] !== target) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx(Plugins, { target, projectId }, t0);
    $[0] = projectId;
    $[1] = t0;
    $[2] = target;
    $[3] = t1;
  } else {
    t1 = $[3];
  }
  return t1;
}
function _temp2(s_0) {
  const own = s_0.pluginsOpen?.sessionId ? s_0.sessions.find((x) => x.id === s_0.pluginsOpen?.sessionId)?.projectId : void 0;
  return own ?? s_0.selectedProjectId ?? s_0.sessions.find((x_0) => x_0.id === s_0.activeId)?.projectId;
}
function _temp(s) {
  return s.pluginsOpen;
}
function Plugins({
  target,
  projectId
}) {
  const close = useStore((s) => s.closePlugins);
  const openMcp = useStore((s_0) => s_0.openMcp);
  const openSettings = useStore((s_1) => s_1.openSettings);
  const {
    engine,
    sessionId,
    back
  } = target;
  const state = usePluginRoster(engine, projectId);
  const [mode, setMode] = reactExports.useState("list");
  const [ask, setAsk] = reactExports.useState(null);
  const [focus, setFocus] = reactExports.useState(target.focus);
  const [failures, setFailures] = reactExports.useState({});
  const [installing, setInstalling] = reactExports.useState(null);
  reactExports.useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "Escape" || e.defaultPrevented || isComposing(e)) return;
      e.preventDefault();
      if (mode === "pick") return setMode("list");
      close();
      if (back) openSettings(back);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mode, close, back]);
  const confirm = (next) => setAsk({
    ...next,
    run: () => (setAsk(null), next.run())
  });
  const install = (o) => confirm(installAsk(engine, o, () => {
    setInstalling(o.id);
    setFailures(({
      [o.id]: _,
      ...rest
    }) => rest);
    state.install(o).then(() => (setFocus(o.id), setMode("list")), (e_0) => setFailures((f) => ({
      ...f,
      [o.id]: reasonOf(e_0)
    }))).finally(() => setInstalling(null));
  }));
  const openServer = capsOf(engine).mcp !== "none" && (sessionId || engine === "claude") ? (p, server) => {
    close();
    openMcp({
      mode: "roster",
      ...sessionId ? {
        sessionId
      } : {},
      focus: engine === "claude" ? `plugin:${p.name}:${server}` : server
    });
  } : void 0;
  const Mark = ENGINE_MARK[engine];
  const count = state.roster?.marketplaces.reduce((n, m) => n + m.plugins.length, 0) ?? 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(ModalShell, { label: `${ENGINE_NAME[engine]} plugin`, onScrimClick: close, overlayClass: "mcp-overlay", modalClass: "mcp-modal plg-modal", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "modal-h mcp-h", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mcp-htitle", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "eyebrow plg-eb", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Mark, { className: "plg-mark", "aria-hidden": "true" }),
          ENGINE_NAME[engine]
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { children: [
          "Plugin",
          count > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "plg-n", children: count })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "x", onClick: close, "data-tip": "Đóng", ...ownKeyTip(ESC), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Close, {}) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "modal-body mcp-body plg-body", children: mode === "pick" ? /* @__PURE__ */ jsxRuntimeExports.jsx(PluginPicker, { engine, projectId, failures, installing, onBack: () => setMode("list"), onInstall: install }) : /* @__PURE__ */ jsxRuntimeExports.jsx(PluginList, { engine, state, focus, onInstall: () => setMode("pick"), onUninstall: (p_0) => confirm(uninstallAsk(p_0, () => state.uninstall(p_0))), onTrust: (p_1) => confirm(trustAsk(p_1, () => state.trust(p_1))), onOpenServer: openServer }) }),
    ask && /* @__PURE__ */ jsxRuntimeExports.jsx(PluginSheet, { ask, onCancel: () => setAsk(null) })
  ] });
}
export {
  PluginsModal
};
