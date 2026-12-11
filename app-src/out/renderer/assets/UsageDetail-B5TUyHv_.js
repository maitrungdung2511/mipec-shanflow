import { g as compilerRuntimeExports, r as reactExports, j as jsxRuntimeExports, F as FactDot, q as relTime, t as Facts } from "./index-DP_3JS2N.js";
import { u as useStore, f as formatTokens, c as cacheHitPct, s as sessionStatus } from "./fileviewer-3jZN5RxJ.js";
import "./antigravity-C9L8UPkJ.js";
import "./reader-CZPzdkGn.js";
const WINDOW_LABEL = {
  all: "Toàn thời gian",
  "30d": "30 ngày qua",
  "7d": "7 ngày qua",
  "1d": "Hôm nay"
};
function FilterMenu(props) {
  const $ = compilerRuntimeExports.c(22);
  const [open, setOpen] = reactExports.useState(false);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = () => setOpen(_temp$1);
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  let t1;
  if ($[1] !== props.current) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: props.current });
    $[1] = props.current;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  let t2;
  if ($[3] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "cv", fill: "none", stroke: "currentColor", strokeWidth: 2.4, viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m6 9 6 6 6-6" }) });
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  let t3;
  if ($[4] !== props.icon || $[5] !== props.title || $[6] !== t1) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "df-pill", "data-tip": props.title, onClick: t0, children: [
      props.icon,
      t1,
      t2
    ] });
    $[4] = props.icon;
    $[5] = props.title;
    $[6] = t1;
    $[7] = t3;
  } else {
    t3 = $[7];
  }
  const t4 = `df-menu${open ? " show" : ""}`;
  let t5;
  if ($[8] !== props.headingSub) {
    t5 = props.headingSub && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "df-menu-sub", children: props.headingSub });
    $[8] = props.headingSub;
    $[9] = t5;
  } else {
    t5 = $[9];
  }
  let t6;
  if ($[10] !== props.heading || $[11] !== t5) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "df-menu-h", children: [
      props.heading,
      t5
    ] });
    $[10] = props.heading;
    $[11] = t5;
    $[12] = t6;
  } else {
    t6 = $[12];
  }
  let t7;
  if ($[13] !== props) {
    t7 = props.options.map((o_0) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: `df-opt${o_0.active ? " active" : ""}`, onClick: () => {
      props.onPick(o_0.key);
      setOpen(false);
    }, children: [
      o_0.label,
      /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "ck", fill: "none", stroke: "currentColor", strokeWidth: 2.5, viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M5 13l4 4L19 7" }) })
    ] }, o_0.key));
    $[13] = props;
    $[14] = t7;
  } else {
    t7 = $[14];
  }
  let t8;
  if ($[15] !== t4 || $[16] !== t6 || $[17] !== t7) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t4, children: [
      t6,
      t7
    ] });
    $[15] = t4;
    $[16] = t6;
    $[17] = t7;
    $[18] = t8;
  } else {
    t8 = $[18];
  }
  let t9;
  if ($[19] !== t3 || $[20] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "df-group", children: [
      t3,
      t8
    ] });
    $[19] = t3;
    $[20] = t8;
    $[21] = t9;
  } else {
    t9 = $[21];
  }
  return t9;
}
function _temp$1(o) {
  return !o;
}
function SessionRow(t0) {
  const $ = compilerRuntimeExports.c(37);
  const {
    row,
    caps
  } = t0;
  let t1;
  if ($[0] !== row.sessionId) {
    t1 = (s) => row.sessionId ? sessionStatus(s, row.sessionId) : void 0;
    $[0] = row.sessionId;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const status = useStore(t1);
  const dot = status === "running" ? "run" : status === "awaiting-permission" || status === "awaiting-input" || status === "stopped" ? "wait" : status === "error" ? "error" : "idle";
  let t2;
  if ($[2] !== row.archived || $[3] !== row.lastActiveAt) {
    t2 = row.archived ? `đã đóng · ${relTime(row.lastActiveAt)} trước` : `${relTime(row.lastActiveAt)} trước`;
    $[2] = row.archived;
    $[3] = row.lastActiveAt;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  const recency = t2;
  const t3 = `dt-row${row.archived ? " muted" : ""}`;
  const t4 = `s-dot ${dot}`;
  let t5;
  if ($[5] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: t4 });
    $[5] = t4;
    $[6] = t5;
  } else {
    t5 = $[6];
  }
  let t6;
  if ($[7] !== row.title) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "c-sess-t", children: row.title });
    $[7] = row.title;
    $[8] = t6;
  } else {
    t6 = $[8];
  }
  let t7;
  if ($[9] !== recency) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "c-sess-sub", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Facts, { text: recency }) });
    $[9] = recency;
    $[10] = t7;
  } else {
    t7 = $[10];
  }
  let t8;
  if ($[11] !== t6 || $[12] !== t7) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "c-sess", children: [
      t6,
      t7
    ] });
    $[11] = t6;
    $[12] = t7;
    $[13] = t8;
  } else {
    t8 = $[13];
  }
  let t9;
  if ($[14] !== t5 || $[15] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "c-name", children: [
      t5,
      t8
    ] });
    $[14] = t5;
    $[15] = t8;
    $[16] = t9;
  } else {
    t9 = $[16];
  }
  let t10;
  if ($[17] !== row.tokens) {
    t10 = formatTokens(row.tokens);
    $[17] = row.tokens;
    $[18] = t10;
  } else {
    t10 = $[18];
  }
  let t11;
  if ($[19] !== t10) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "c-num", children: t10 });
    $[19] = t10;
    $[20] = t11;
  } else {
    t11 = $[20];
  }
  let t12;
  if ($[21] !== caps.cacheReads || $[22] !== row.cacheReadInputTokens || $[23] !== row.totalInputTokens) {
    t12 = caps.cacheReads && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "c-num c-cache", children: cacheHitPct(row.cacheReadInputTokens, row.totalInputTokens) });
    $[21] = caps.cacheReads;
    $[22] = row.cacheReadInputTokens;
    $[23] = row.totalInputTokens;
    $[24] = t12;
  } else {
    t12 = $[24];
  }
  let t13;
  if ($[25] !== caps.compactions || $[26] !== row.compactions) {
    t13 = caps.compactions && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "c-num c-comp", children: row.compactions });
    $[25] = caps.compactions;
    $[26] = row.compactions;
    $[27] = t13;
  } else {
    t13 = $[27];
  }
  const t14 = row.lastModel ?? "—";
  let t15;
  if ($[28] !== t14) {
    t15 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "c-num c-model", children: t14 });
    $[28] = t14;
    $[29] = t15;
  } else {
    t15 = $[29];
  }
  let t16;
  if ($[30] !== t11 || $[31] !== t12 || $[32] !== t13 || $[33] !== t15 || $[34] !== t3 || $[35] !== t9) {
    t16 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t3, children: [
      t9,
      t11,
      t12,
      t13,
      t15
    ] });
    $[30] = t11;
    $[31] = t12;
    $[32] = t13;
    $[33] = t15;
    $[34] = t3;
    $[35] = t9;
    $[36] = t16;
  } else {
    t16 = $[36];
  }
  return t16;
}
function ProjectUsage(t0) {
  const $ = compilerRuntimeExports.c(103);
  const {
    project,
    caps
  } = t0;
  const tableClass = `dtable usage-table${caps.cacheReads ? "" : " no-cache"}${caps.compactions ? "" : " no-comp"}`;
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "m-label", children: [
      "Tổng token",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "m-help", "data-tip": "Mọi token tính phí trên các phiên của dự án này trong khung thời gian — đầu vào, đầu ra và bộ nhớ đệm. Đây là chỉ số sử dụng cốt lõi.", children: "i" })
    ] });
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  let t2;
  if ($[1] !== project.tokens) {
    t2 = formatTokens(project.tokens);
    $[1] = project.tokens;
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  let t3;
  if ($[3] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "m-value", children: t2 });
    $[3] = t2;
    $[4] = t3;
  } else {
    t3 = $[4];
  }
  let t4;
  if ($[5] !== project.sessions) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: project.sessions });
    $[5] = project.sessions;
    $[6] = t4;
  } else {
    t4 = $[6];
  }
  let t5;
  if ($[7] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx(FactDot, {});
    $[7] = t5;
  } else {
    t5 = $[7];
  }
  let t6;
  if ($[8] !== project.sessionsActive) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: project.sessionsActive });
    $[8] = project.sessionsActive;
    $[9] = t6;
  } else {
    t6 = $[9];
  }
  let t7;
  if ($[10] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx(FactDot, {});
    $[10] = t7;
  } else {
    t7 = $[10];
  }
  const t8 = project.sessions - project.sessionsActive;
  let t9;
  if ($[11] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: t8 });
    $[11] = t8;
    $[12] = t9;
  } else {
    t9 = $[12];
  }
  let t10;
  if ($[13] !== t4 || $[14] !== t6 || $[15] !== t9) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "m-sub", children: [
      "trên ",
      t4,
      " phiên",
      t5,
      t6,
      " active",
      t7,
      t9,
      " closed"
    ] });
    $[13] = t4;
    $[14] = t6;
    $[15] = t9;
    $[16] = t10;
  } else {
    t10 = $[16];
  }
  let t11;
  if ($[17] !== t10 || $[18] !== t3) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "metric", children: [
      t1,
      t3,
      t10
    ] });
    $[17] = t10;
    $[18] = t3;
    $[19] = t11;
  } else {
    t11 = $[19];
  }
  let t12;
  if ($[20] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "m-label", children: [
      "Phiên",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "m-help", "data-tip": "Mọi phiên của dự án này có phát sinh mức sử dụng trong khung thời gian — cả đang mở và đã đóng.", children: "i" })
    ] });
    $[20] = t12;
  } else {
    t12 = $[20];
  }
  let t13;
  if ($[21] !== project.sessions) {
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "m-value", children: project.sessions });
    $[21] = project.sessions;
    $[22] = t13;
  } else {
    t13 = $[22];
  }
  let t14;
  if ($[23] !== project.sessionsActive) {
    t14 = /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: project.sessionsActive });
    $[23] = project.sessionsActive;
    $[24] = t14;
  } else {
    t14 = $[24];
  }
  let t15;
  if ($[25] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t15 = /* @__PURE__ */ jsxRuntimeExports.jsx(FactDot, {});
    $[25] = t15;
  } else {
    t15 = $[25];
  }
  const t16 = project.sessions - project.sessionsActive;
  let t17;
  if ($[26] !== t16) {
    t17 = /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: t16 });
    $[26] = t16;
    $[27] = t17;
  } else {
    t17 = $[27];
  }
  let t18;
  if ($[28] !== t14 || $[29] !== t17) {
    t18 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "m-sub", children: [
      t14,
      " active",
      t15,
      t17,
      " closed"
    ] });
    $[28] = t14;
    $[29] = t17;
    $[30] = t18;
  } else {
    t18 = $[30];
  }
  let t19;
  if ($[31] !== t13 || $[32] !== t18) {
    t19 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "metric", children: [
      t12,
      t13,
      t18
    ] });
    $[31] = t13;
    $[32] = t18;
    $[33] = t19;
  } else {
    t19 = $[33];
  }
  let t20;
  if ($[34] !== caps.cacheReads || $[35] !== project.cacheReadInputTokens || $[36] !== project.totalInputTokens) {
    t20 = caps.cacheReads && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "metric", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "m-label", children: [
        "Tỷ lệ trúng cache",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "m-help", "data-tip": "Tỷ lệ token đầu vào được phục vụ từ bộ nhớ đệm prompt (đọc từ cache ÷ tổng token đầu vào), tính theo trọng số token trên các phiên của dự án này. Tính trực tiếp từ token nên luôn sẵn có. Cao hơn = rẻ hơn và nhanh hơn.", children: "i" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "m-value", children: cacheHitPct(project.cacheReadInputTokens, project.totalInputTokens) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "m-sub", children: "đầu vào lấy từ bộ nhớ đệm" })
    ] });
    $[34] = caps.cacheReads;
    $[35] = project.cacheReadInputTokens;
    $[36] = project.totalInputTokens;
    $[37] = t20;
  } else {
    t20 = $[37];
  }
  let t21;
  if ($[38] !== caps.compactions || $[39] !== project.compactions) {
    t21 = caps.compactions && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "metric", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "m-label", children: [
        "Số lần nén ngữ cảnh",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "m-help", "data-tip": "Tần suất các phiên của dự án này chạm ngưỡng ngữ cảnh (tự động nén) trong khung thời gian — chỉ số ngữ cảnh phụ bên cạnh lượng token tiêu thụ.", children: "i" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "m-value", children: project.compactions }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "m-sub", children: "chỉ số ngữ cảnh phụ" })
    ] });
    $[38] = caps.compactions;
    $[39] = project.compactions;
    $[40] = t21;
  } else {
    t21 = $[40];
  }
  let t22;
  if ($[41] !== t11 || $[42] !== t19 || $[43] !== t20 || $[44] !== t21) {
    t22 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "metrics", children: [
      t11,
      t19,
      t20,
      t21
    ] });
    $[41] = t11;
    $[42] = t19;
    $[43] = t20;
    $[44] = t21;
    $[45] = t22;
  } else {
    t22 = $[45];
  }
  let t23;
  if ($[46] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t23 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sec-t", children: "Theo phiên" });
    $[46] = t23;
  } else {
    t23 = $[46];
  }
  let t24;
  if ($[47] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t24 = /* @__PURE__ */ jsxRuntimeExports.jsx(FactDot, {});
    $[47] = t24;
  } else {
    t24 = $[47];
  }
  let t25;
  if ($[48] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t25 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sec-h", children: [
      t23,
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "sec-note", children: [
        "Mọi phiên của dự án này",
        t24,
        "bao gồm cả phiên đã đóng",
        /* @__PURE__ */ jsxRuntimeExports.jsx(FactDot, {}),
        "sắp xếp theo token"
      ] })
    ] });
    $[48] = t25;
  } else {
    t25 = $[48];
  }
  let t26;
  let t27;
  if ($[49] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t26 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "c-name", children: "Phiên" });
    t27 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "c-num", children: "Token" });
    $[49] = t26;
    $[50] = t27;
  } else {
    t26 = $[49];
    t27 = $[50];
  }
  let t28;
  if ($[51] !== caps.cacheReads) {
    t28 = caps.cacheReads && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "c-num c-cache", children: "Tỷ lệ trúng cache" });
    $[51] = caps.cacheReads;
    $[52] = t28;
  } else {
    t28 = $[52];
  }
  let t29;
  if ($[53] !== caps.compactions) {
    t29 = caps.compactions && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "c-num c-comp", children: "Số lần nén ngữ cảnh" });
    $[53] = caps.compactions;
    $[54] = t29;
  } else {
    t29 = $[54];
  }
  let t30;
  if ($[55] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t30 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "c-num c-model", children: "Mô hình gần nhất" });
    $[55] = t30;
  } else {
    t30 = $[55];
  }
  let t31;
  if ($[56] !== t28 || $[57] !== t29) {
    t31 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dt-head", children: [
      t26,
      t27,
      t28,
      t29,
      t30
    ] });
    $[56] = t28;
    $[57] = t29;
    $[58] = t31;
  } else {
    t31 = $[58];
  }
  let t32;
  if ($[59] !== caps || $[60] !== project.rows) {
    let t332;
    if ($[62] !== caps) {
      t332 = (row) => /* @__PURE__ */ jsxRuntimeExports.jsx(SessionRow, { row, caps }, row.agentSessionId);
      $[62] = caps;
      $[63] = t332;
    } else {
      t332 = $[63];
    }
    t32 = project.rows.map(t332);
    $[59] = caps;
    $[60] = project.rows;
    $[61] = t32;
  } else {
    t32 = $[61];
  }
  let t33;
  if ($[64] !== project.rows.length) {
    t33 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "c-name", children: [
      project.rows.length,
      " phiên"
    ] });
    $[64] = project.rows.length;
    $[65] = t33;
  } else {
    t33 = $[65];
  }
  let t34;
  if ($[66] !== project.tokens) {
    t34 = formatTokens(project.tokens);
    $[66] = project.tokens;
    $[67] = t34;
  } else {
    t34 = $[67];
  }
  let t35;
  if ($[68] !== t34) {
    t35 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "c-num", children: t34 });
    $[68] = t34;
    $[69] = t35;
  } else {
    t35 = $[69];
  }
  let t36;
  if ($[70] !== caps.cacheReads || $[71] !== project.cacheReadInputTokens || $[72] !== project.totalInputTokens) {
    t36 = caps.cacheReads && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "c-num c-cache", children: cacheHitPct(project.cacheReadInputTokens, project.totalInputTokens) });
    $[70] = caps.cacheReads;
    $[71] = project.cacheReadInputTokens;
    $[72] = project.totalInputTokens;
    $[73] = t36;
  } else {
    t36 = $[73];
  }
  let t37;
  if ($[74] !== caps.compactions || $[75] !== project.compactions) {
    t37 = caps.compactions && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "c-num c-comp", children: project.compactions });
    $[74] = caps.compactions;
    $[75] = project.compactions;
    $[76] = t37;
  } else {
    t37 = $[76];
  }
  let t38;
  if ($[77] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t38 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "c-num c-model" });
    $[77] = t38;
  } else {
    t38 = $[77];
  }
  let t39;
  if ($[78] !== t33 || $[79] !== t35 || $[80] !== t36 || $[81] !== t37) {
    t39 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dt-foot", children: [
      t33,
      t35,
      t36,
      t37,
      t38
    ] });
    $[78] = t33;
    $[79] = t35;
    $[80] = t36;
    $[81] = t37;
    $[82] = t39;
  } else {
    t39 = $[82];
  }
  let t40;
  if ($[83] !== t31 || $[84] !== t32 || $[85] !== t39 || $[86] !== tableClass) {
    t40 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: tableClass, children: [
      t31,
      t32,
      t39
    ] });
    $[83] = t31;
    $[84] = t32;
    $[85] = t39;
    $[86] = tableClass;
    $[87] = t40;
  } else {
    t40 = $[87];
  }
  let t41;
  if ($[88] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t41 = /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "Token" });
    $[88] = t41;
  } else {
    t41 = $[88];
  }
  let t42;
  if ($[89] !== caps.cacheReads) {
    t42 = caps.cacheReads && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "Tỷ lệ trúng cache" }),
      " là tỷ lệ token đầu vào được phục vụ từ bộ nhớ đệm (tính theo trọng số token; cao hơn = rẻ hơn/nhanh hơn).",
      " "
    ] });
    $[89] = caps.cacheReads;
    $[90] = t42;
  } else {
    t42 = $[90];
  }
  let t43;
  if ($[91] !== caps.compactions) {
    t43 = caps.compactions && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "Số lần nén ngữ cảnh" }),
      " là chỉ số ngữ cảnh phụ.",
      " "
    ] });
    $[91] = caps.compactions;
    $[92] = t43;
  } else {
    t43 = $[92];
  }
  let t44;
  if ($[93] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t44 = /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "Đã đóng" });
    $[93] = t44;
  } else {
    t44 = $[93];
  }
  let t45;
  if ($[94] !== t42 || $[95] !== t43) {
    t45 = /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "dash-foot", children: [
      t41,
      " là các token tính phí (đầu vào, đầu ra và bộ nhớ đệm).",
      " ",
      t42,
      t43,
      t44,
      " (các phiên) đều được tính vào — đó là mục đích của báo cáo tổng hợp."
    ] });
    $[94] = t42;
    $[95] = t43;
    $[96] = t45;
  } else {
    t45 = $[96];
  }
  let t46;
  if ($[97] !== t40 || $[98] !== t45) {
    t46 = /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "dash-sec", children: [
      t25,
      t40,
      t45
    ] });
    $[97] = t40;
    $[98] = t45;
    $[99] = t46;
  } else {
    t46 = $[99];
  }
  let t47;
  if ($[100] !== t22 || $[101] !== t46) {
    t47 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t22,
      t46
    ] });
    $[100] = t22;
    $[101] = t46;
    $[102] = t47;
  } else {
    t47 = $[102];
  }
  return t47;
}
function UsageDetail() {
  const $ = compilerRuntimeExports.c(57);
  const projectId = useStore(_temp);
  const stats = useStore(_temp2);
  const loading = useStore(_temp3);
  const filters = useStore(_temp4);
  const load = useStore(_temp5);
  const openDashboard = useStore(_temp6);
  let project;
  let t0;
  let t1;
  let t2;
  let t3;
  let t4;
  let t5;
  let t6;
  let t7;
  if ($[0] !== filters.window || $[1] !== load || $[2] !== loading || $[3] !== openDashboard || $[4] !== projectId || $[5] !== stats?.byProject || $[6] !== stats?.caps) {
    project = stats?.byProject.find((p) => p.projectId === projectId);
    let t82;
    if ($[16] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t82 = ["1d", "7d", "30d", "all"];
      $[16] = t82;
    } else {
      t82 = $[16];
    }
    const windows = t82;
    t7 = "dash-view";
    t4 = "dash usage-detail";
    let t92;
    if ($[17] !== openDashboard) {
      t92 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "crumb", onClick: openDashboard, children: "Thống kê" });
      $[17] = openDashboard;
      $[18] = t92;
    } else {
      t92 = $[18];
    }
    let t102;
    if ($[19] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t102 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "crumb-sep", fill: "none", stroke: "currentColor", strokeWidth: 2.2, viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m9 6 6 6-6 6" }) });
      $[19] = t102;
    } else {
      t102 = $[19];
    }
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "crumbs", "aria-label": "Điều hướng phân cấp", children: [
      t92,
      t102,
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "crumb-cur", children: project?.projectName ?? "…" })
    ] });
    let t112;
    if ($[20] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t112 = /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "every" });
      $[20] = t112;
    } else {
      t112 = $[20];
    }
    const t12 = stats?.caps.compactions !== false && " Số lần nén ngữ cảnh được hiển thị theo từng phiên như một chỉ số phụ.";
    let t13;
    if ($[21] !== t12) {
      t13 = /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "dash-lead", children: [
        "Lượng token sử dụng trên ",
        t112,
        " phiên trong dự án này, bao gồm cả các phiên bạn đã đóng.",
        t12
      ] });
      $[21] = t12;
      $[22] = t13;
    } else {
      t13 = $[22];
    }
    const t14 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { children: project?.projectName ?? "Mức sử dụng" }),
      t13
    ] });
    let t15;
    if ($[23] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t15 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gen-dot" });
      $[23] = t15;
    } else {
      t15 = $[23];
    }
    const t16 = loading ? "Đang cập nhật…" : "Vừa mới cập nhật";
    let t17;
    if ($[24] !== t16) {
      t17 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "dash-gen", "data-tip": "Được tính lại khi mở", children: [
        t15,
        t16
      ] });
      $[24] = t16;
      $[25] = t17;
    } else {
      t17 = $[25];
    }
    if ($[26] !== t14 || $[27] !== t17) {
      t6 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dash-head", children: [
        t14,
        t17
      ] });
      $[26] = t14;
      $[27] = t17;
      $[28] = t6;
    } else {
      t6 = $[28];
    }
    t0 = "dash-filters";
    let t18;
    if ($[29] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t18 = /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { fill: "none", stroke: "currentColor", strokeWidth: 2, viewBox: "0 0 24 24", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "12", r: "9" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 7v5l3 2" })
      ] });
      $[29] = t18;
    } else {
      t18 = $[29];
    }
    const t19 = WINDOW_LABEL[filters.window ?? "all"];
    let t20;
    if ($[30] !== filters.window) {
      t20 = windows.map((k) => ({
        key: k,
        label: WINDOW_LABEL[k],
        active: (filters.window ?? "all") === k
      }));
      $[30] = filters.window;
      $[31] = t20;
    } else {
      t20 = $[31];
    }
    let t21;
    if ($[32] !== load) {
      t21 = (k_0) => void load({
        window: k_0
      });
      $[32] = load;
      $[33] = t21;
    } else {
      t21 = $[33];
    }
    if ($[34] !== t19 || $[35] !== t20 || $[36] !== t21) {
      t1 = /* @__PURE__ */ jsxRuntimeExports.jsx(FilterMenu, { title: "Theo ngày chạy lượt", icon: t18, current: t19, heading: "Khung thời gian", headingSub: "theo ngày chạy lượt", options: t20, onPick: t21 });
      $[34] = t19;
      $[35] = t20;
      $[36] = t21;
      $[37] = t1;
    } else {
      t1 = $[37];
    }
    if ($[38] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "spacer" });
      $[38] = t2;
    } else {
      t2 = $[38];
    }
    t3 = project && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "df-pop", children: [
      project.sessions,
      " phiên",
      /* @__PURE__ */ jsxRuntimeExports.jsx(FactDot, {}),
      formatTokens(project.tokens),
      " token"
    ] });
    $[0] = filters.window;
    $[1] = load;
    $[2] = loading;
    $[3] = openDashboard;
    $[4] = projectId;
    $[5] = stats?.byProject;
    $[6] = stats?.caps;
    $[7] = project;
    $[8] = t0;
    $[9] = t1;
    $[10] = t2;
    $[11] = t3;
    $[12] = t4;
    $[13] = t5;
    $[14] = t6;
    $[15] = t7;
  } else {
    project = $[7];
    t0 = $[8];
    t1 = $[9];
    t2 = $[10];
    t3 = $[11];
    t4 = $[12];
    t5 = $[13];
    t6 = $[14];
    t7 = $[15];
  }
  let t8;
  if ($[39] !== t0 || $[40] !== t1 || $[41] !== t2 || $[42] !== t3) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t0, children: [
      t1,
      t2,
      t3
    ] });
    $[39] = t0;
    $[40] = t1;
    $[41] = t2;
    $[42] = t3;
    $[43] = t8;
  } else {
    t8 = $[43];
  }
  let t9;
  if ($[44] !== loading || $[45] !== project || $[46] !== stats) {
    t9 = stats && project ? /* @__PURE__ */ jsxRuntimeExports.jsx(ProjectUsage, { project, caps: stats.caps }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "dash-empty", children: loading ? "Đang tính toán…" : "Không có dữ liệu sử dụng token cho dự án này trong khung thời gian đã chọn." });
    $[44] = loading;
    $[45] = project;
    $[46] = stats;
    $[47] = t9;
  } else {
    t9 = $[47];
  }
  let t10;
  if ($[48] !== t4 || $[49] !== t5 || $[50] !== t6 || $[51] !== t8 || $[52] !== t9) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t4, children: [
      t5,
      t6,
      t8,
      t9
    ] });
    $[48] = t4;
    $[49] = t5;
    $[50] = t6;
    $[51] = t8;
    $[52] = t9;
    $[53] = t10;
  } else {
    t10 = $[53];
  }
  let t11;
  if ($[54] !== t10 || $[55] !== t7) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: t7, children: t10 });
    $[54] = t10;
    $[55] = t7;
    $[56] = t11;
  } else {
    t11 = $[56];
  }
  return t11;
}
function _temp6(s_4) {
  return s_4.openDashboard;
}
function _temp5(s_3) {
  return s_3.loadUsageStats;
}
function _temp4(s_2) {
  return s_2.usageFilters;
}
function _temp3(s_1) {
  return s_1.usageStatsLoading;
}
function _temp2(s_0) {
  return s_0.usageStats;
}
function _temp(s) {
  return s.usageProjectId;
}
export {
  UsageDetail
};
