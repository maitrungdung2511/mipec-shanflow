import { g as compilerRuntimeExports, j as jsxRuntimeExports, G as ENGINE_NAME, x as trace, ae as fsStepForPct, A as isMacPlatform, af as chordLabel, ag as FS_STEPS, ah as FONT_SIZE_RANGE, ai as MC_SLIDER_STEP_PCT, aj as MC_MAX_PCT, ak as MC_DEFAULT_PCT, al as fsPctForStep, r as reactExports, a9 as ENGINE_IDS, W as isExternalEngine, t as Facts, F as FactDot, am as AUTO_COMPACT_DEFAULT_AT, H as capsOf, ad as AGY_DEFAULT_MODEL, an as AGY_DEFAULT_THINKING, Z as SHORTCUTS, d as chordsFor, ao as formatChord, p as platform, y as keyText, l as isComposing, S as onFilterEscape, ap as relAgo } from "./index-DP_3JS2N.js";
import { u as useStore, $ as pluginsOn, a0 as rosterOf, a1 as engineChanged, a2 as claudeSignedOut, a3 as claudeNeedsSetUp, a4 as pluginSkills, a5 as fromPalette, a6 as skillsOf, a7 as projectSkillSet, a8 as tierState, a9 as skillUse, aa as doctorLine, x as changedSinceOpen, y as pluginKey, ab as skillsPatch } from "./fileviewer-3jZN5RxJ.js";
import { M as ModalShell } from "./ModalShell-Ds3YF5Ak.js";
import { F as FilterField } from "./reader-CZPzdkGn.js";
import { P as ENGINE_MARK, aR as TAB_TITLE, aS as useEngineStatus, aT as SettingRow, aU as Seg, aV as THEMES, aW as TsizeSlider, aX as PxField, aY as ContrastSlider, L as Switch, aZ as CascadeNote, a_ as useClaudeAccount, a$ as EngStatus, b0 as usePluginRead, b1 as reasonFor, d as canDownload, e as downloadLine, b2 as DOWNLOAD_TEACH, b3 as newerThanTestedLine, b4 as RESTART_PENDING, b5 as ENV_NOTE, o as useCheckAgain, p as BUTTON, b6 as InfoDot, b7 as CODEX_INSTALL_URL, b8 as planShort, b9 as codexStateWord, ba as EngineHead, bb as SetGroup, $ as engineModels, bc as EFFORT_OPTIONS, bd as OutputStyleRow, be as fmtCeiling, bf as CEILING_STOPS, bg as CascadeSelect, bh as withCurrent, bi as CODEX_PRIVACY_SENT, bj as CODEX_PRIVACY_TEACH, bk as OPENAI_TERMS_URL, bl as OPENAI_PRIVACY_URL, m as useEngineRecheck, bm as NOT_ENDORSED, n as engineReason, a5 as engineStateWord, bn as payLong, r as AGY_INSTALL_URL, bo as codexOffered, bp as SideLbl, bq as useSkillSwitches, br as EngLbl, bs as offeredExternal, bt as ResetLink, bu as SANDBOX_UNSAVED, bv as modeLabel, bw as NETWORK_PROJECT_TEACH, bx as networkInheritLabel, by as SetEmpty, bz as networkOf, bA as NETWORK_OPTIONS, bB as NETWORK_SETTING_LABEL, bC as MODE_OPTIONS, bD as ToolLbl, bE as useShowEngines, bF as DeleteSessionSheet, bG as chromeAbsentWhy, bH as PROJECT_TABS, bI as APP_TABS, bJ as ProjectGeneralPanel } from "./index-CcsHZGWf.js";
import { u as useShallow, q as listedModel } from "./newPage-BQLfLZgv.js";
import { C as CHANGED_TIP } from "./plugin-copy-aaEuvcym.js";
import { K as isCodexSession } from "./antigravity-C9L8UPkJ.js";
import { a as mcpDotState } from "./mcp-NDerhrjF.js";
import "./useConfirmKeys-BulFZVo3.js";
import "./ReviewBody-Bb2ORnv6.js";
const ENGINE_TAB = {
  claude: "claude",
  codex: "codex",
  antigravity: "antigravity"
};
function NavWarn(t0) {
  const $ = compilerRuntimeExports.c(3);
  const {
    engine
  } = t0;
  const {
    warn
  } = useEngineStatus(engine);
  const what = `${ENGINE_NAME[engine]} đã đăng xuất`;
  let t1;
  if ($[0] !== warn || $[1] !== what) {
    t1 = warn ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "nav-warn", role: "img", "aria-label": what, "data-tip": what }) : null;
    $[0] = warn;
    $[1] = what;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  return t1;
}
function SettingsNav(t0) {
  const $ = compilerRuntimeExports.c(11);
  const {
    tabs,
    activeTab,
    onTab,
    archivedCount
  } = t0;
  let t1;
  if ($[0] !== activeTab || $[1] !== archivedCount || $[2] !== onTab || $[3] !== tabs) {
    let t22;
    if ($[5] !== activeTab || $[6] !== archivedCount || $[7] !== onTab) {
      t22 = (t) => {
        const engine = ENGINE_TAB[t];
        const Mark = engine && ENGINE_MARK[engine];
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: `nav-row${engine ? " nav-sub" : ""}${activeTab === t ? " here" : ""}`, "aria-current": activeTab === t ? "true" : void 0, onClick: () => onTab(t), children: [
          Mark && /* @__PURE__ */ jsxRuntimeExports.jsx(Mark, { "aria-hidden": true }),
          TAB_TITLE[t],
          engine && /* @__PURE__ */ jsxRuntimeExports.jsx(NavWarn, { engine }),
          t === "archivedproj" && archivedCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "nav-count", children: archivedCount })
        ] }, t);
      };
      $[5] = activeTab;
      $[6] = archivedCount;
      $[7] = onTab;
      $[8] = t22;
    } else {
      t22 = $[8];
    }
    t1 = tabs.map(t22);
    $[0] = activeTab;
    $[1] = archivedCount;
    $[2] = onTab;
    $[3] = tabs;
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
const log$h = trace("settings");
function GeneralPanel() {
  const $ = compilerRuntimeExports.c(106);
  const themePref = useStore(_temp$n);
  const setThemePref = useStore(_temp2$i);
  const density = useStore(_temp3$c);
  const setDensity = useStore(_temp4$8);
  const appFontScale = useStore(_temp5$8);
  const setAppFontScale = useStore(_temp6$6);
  const uiFontSize = useStore(_temp7$5);
  const contentFontSize = useStore(_temp8$5);
  const codeFontSize = useStore(_temp9$4);
  const setFontSize = useStore(_temp0$4);
  const mutedTextContrast = useStore(_temp1$2);
  const setMutedTextContrast = useStore(_temp10$1);
  const notifyOnNeedsYou = useStore(_temp11$1);
  const setNotifyOnNeedsYou = useStore(_temp12$1);
  const notifyOnTurnEnd = useStore(_temp13$1);
  const setNotifyOnTurnEnd = useStore(_temp14$1);
  const thinkingDisplay = useStore(_temp15);
  const setThinkingDisplay = useStore(_temp16);
  const workedSections = useStore(_temp17);
  const setWorkedSections = useStore(_temp18);
  const statusMark = useStore(_temp19);
  const setStatusMark = useStore(_temp20);
  const sessionEngineIcons = useStore(_temp21);
  const setSessionEngineIcons = useStore(_temp22);
  const revealOpenedSession = useStore(_temp23);
  const setRevealOpenedSession = useStore(_temp24);
  const suggestNextSteps = useStore(_temp25);
  const setSuggestNextSteps = useStore(_temp26);
  const write2 = _temp27;
  let t0;
  if ($[0] !== setThemePref) {
    t0 = (v) => write2("themePref", v, setThemePref);
    $[0] = setThemePref;
    $[1] = t0;
  } else {
    t0 = $[1];
  }
  let t1;
  if ($[2] !== t0 || $[3] !== themePref) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx(SettingRow, { label: "Giao diện", teach: "Ink là giao diện tối chuẩn; Drafting paper là giao diện sáng ban ngày. System theo cài đặt hệ điều hành.", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Seg, { ariaLabel: "Giao diện", options: THEMES, value: themePref, onChange: t0 }) });
    $[2] = t0;
    $[3] = themePref;
    $[4] = t1;
  } else {
    t1 = $[4];
  }
  let t2;
  if ($[5] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = {
      value: "comfortable",
      label: "Thoải mái"
    };
    $[5] = t2;
  } else {
    t2 = $[5];
  }
  let t3;
  if ($[6] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = [t2, {
      value: "compact",
      label: "Thu gọn"
    }];
    $[6] = t3;
  } else {
    t3 = $[6];
  }
  let t4;
  if ($[7] !== setDensity) {
    t4 = (v_0) => write2("density", v_0, setDensity);
    $[7] = setDensity;
    $[8] = t4;
  } else {
    t4 = $[8];
  }
  let t5;
  if ($[9] !== density || $[10] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx(SettingRow, { label: "Mật độ hiển thị", teach: "Thu gọn làm các hàng và nút điều khiển sát nhau hơn cho màn hình nhỏ; Thoải mái là mặc định rộng rãi hơn.", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Seg, { ariaLabel: "Mật độ hiển thị", options: t3, value: density, onChange: t4 }) });
    $[9] = density;
    $[10] = t4;
    $[11] = t5;
  } else {
    t5 = $[11];
  }
  let t6;
  if ($[12] !== appFontScale) {
    t6 = fsStepForPct(appFontScale);
    $[12] = appFontScale;
    $[13] = t6;
  } else {
    t6 = $[13];
  }
  let t7;
  if ($[14] !== setAppFontScale) {
    t7 = (step_0) => write2("appFontScale", fsPctForStep(step_0), setAppFontScale);
    $[14] = setAppFontScale;
    $[15] = t7;
  } else {
    t7 = $[15];
  }
  let t8;
  if ($[16] !== t6 || $[17] !== t7) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx(SettingRow, { label: "Thu phóng", consq: "Thu phóng toàn bộ ứng dụng", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TsizeSlider, { ariaLabel: "Thu phóng", step: t6, minStep: 1, maxStep: FS_STEPS.length, readout: _temp28, onStep: t7 }) });
    $[16] = t6;
    $[17] = t7;
    $[18] = t8;
  } else {
    t8 = $[18];
  }
  let t9;
  if ($[19] !== setFontSize) {
    t9 = (px) => write2("uiFontSize", px, (v_1) => setFontSize("uiFontSize", v_1));
    $[19] = setFontSize;
    $[20] = t9;
  } else {
    t9 = $[20];
  }
  let t10;
  if ($[21] !== t9 || $[22] !== uiFontSize) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsx(SettingRow, { label: "Cỡ chữ giao diện", consq: "Cỡ chữ cơ sở cho ứng dụng", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PxField, { ariaLabel: "Cỡ chữ giao diện", value: uiFontSize, ...FONT_SIZE_RANGE.uiFontSize, onPx: t9 }) });
    $[21] = t9;
    $[22] = uiFontSize;
    $[23] = t10;
  } else {
    t10 = $[23];
  }
  let t11;
  if ($[24] !== setFontSize) {
    t11 = (px_0) => write2("contentFontSize", px_0, (v_2) => setFontSize("contentFontSize", v_2));
    $[24] = setFontSize;
    $[25] = t11;
  } else {
    t11 = $[25];
  }
  let t12;
  if ($[26] !== contentFontSize || $[27] !== t11) {
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsx(SettingRow, { label: "Cỡ chữ nội dung", consq: "Tin nhắn và tài liệu", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PxField, { ariaLabel: "Cỡ chữ nội dung", value: contentFontSize, ...FONT_SIZE_RANGE.contentFontSize, onPx: t11 }) });
    $[26] = contentFontSize;
    $[27] = t11;
    $[28] = t12;
  } else {
    t12 = $[28];
  }
  let t13;
  if ($[29] !== setFontSize) {
    t13 = (px_1) => write2("codeFontSize", px_1, (v_3) => setFontSize("codeFontSize", v_3));
    $[29] = setFontSize;
    $[30] = t13;
  } else {
    t13 = $[30];
  }
  let t14;
  if ($[31] !== codeFontSize || $[32] !== t13) {
    t14 = /* @__PURE__ */ jsxRuntimeExports.jsx(SettingRow, { label: "Cỡ chữ mã nguồn", consq: "Mã nguồn, diff và terminal", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PxField, { ariaLabel: "Cỡ chữ mã nguồn", value: codeFontSize, ...FONT_SIZE_RANGE.codeFontSize, onPx: t13 }) });
    $[31] = codeFontSize;
    $[32] = t13;
    $[33] = t14;
  } else {
    t14 = $[33];
  }
  let t15;
  if ($[34] !== setMutedTextContrast) {
    t15 = (pct) => write2("mutedTextContrast", pct, setMutedTextContrast);
    $[34] = setMutedTextContrast;
    $[35] = t15;
  } else {
    t15 = $[35];
  }
  let t16;
  if ($[36] !== mutedTextContrast || $[37] !== t15) {
    t16 = /* @__PURE__ */ jsxRuntimeExports.jsx(SettingRow, { label: "Độ tương phản chữ mờ", teach: "Tăng độ rõ của chữ phụ và chữ cấp ba gần với màu chữ chính để dễ đọc hơn trong phòng tối hoặc khi độ sáng màn hình thấp. Áp dụng cho mọi cửa sổ ở cả hai giao diện.", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ContrastSlider, { ariaLabel: "Độ tương phản chữ mờ", pct: mutedTextContrast, minPct: MC_DEFAULT_PCT, maxPct: MC_MAX_PCT, stepPct: MC_SLIDER_STEP_PCT, onPct: t15 }) });
    $[36] = mutedTextContrast;
    $[37] = t15;
    $[38] = t16;
  } else {
    t16 = $[38];
  }
  let t17;
  if ($[39] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t17 = {
      value: "animated",
      label: "Chuyển động"
    };
    $[39] = t17;
  } else {
    t17 = $[39];
  }
  let t18;
  if ($[40] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t18 = [t17, {
      value: "still",
      label: "Tĩnh"
    }];
    $[40] = t18;
  } else {
    t18 = $[40];
  }
  let t19;
  if ($[41] !== setStatusMark) {
    t19 = (v_4) => write2("statusMark", v_4, setStatusMark);
    $[41] = setStatusMark;
    $[42] = t19;
  } else {
    t19 = $[42];
  }
  let t20;
  if ($[43] !== statusMark || $[44] !== t19) {
    t20 = /* @__PURE__ */ jsxRuntimeExports.jsx(SettingRow, { label: "Biểu tượng dòng trạng thái", teach: "Chuyển động hiển thị các dấu chấm di chuyển khi agent đang làm việc và biểu tượng ứng dụng khi đang xuất kết quả hoặc chờ tác vụ nền. Tĩnh luôn hiển thị biểu tượng ứng dụng.", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Seg, { ariaLabel: "Biểu tượng dòng trạng thái", options: t18, value: statusMark, onChange: t19 }) });
    $[43] = statusMark;
    $[44] = t19;
    $[45] = t20;
  } else {
    t20 = $[45];
  }
  let t21;
  if ($[46] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t21 = {
      value: "hover",
      label: "Khi di chuột"
    };
    $[46] = t21;
  } else {
    t21 = $[46];
  }
  let t22;
  if ($[47] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t22 = [t21, {
      value: "always",
      label: "Luôn hiện"
    }];
    $[47] = t22;
  } else {
    t22 = $[47];
  }
  let t23;
  if ($[48] !== setSessionEngineIcons) {
    t23 = (v_5) => write2("sessionEngineIcons", v_5, setSessionEngineIcons);
    $[48] = setSessionEngineIcons;
    $[49] = t23;
  } else {
    t23 = $[49];
  }
  let t24;
  if ($[50] !== sessionEngineIcons || $[51] !== t23) {
    t24 = /* @__PURE__ */ jsxRuntimeExports.jsx(SettingRow, { label: "Biểu tượng engine của phiên", teach: `Hiển thị khi có nhiều hơn một engine đang đăng nhập. Khi di chuột: hiện trên phiên bạn trỏ vào, hoặc trên tất cả khi bạn giữ ${isMacPlatform() ? "⌥" : "Alt"}.`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Seg, { ariaLabel: "Biểu tượng engine của phiên", options: t22, value: sessionEngineIcons, onChange: t23 }) });
    $[50] = sessionEngineIcons;
    $[51] = t23;
    $[52] = t24;
  } else {
    t24 = $[52];
  }
  let t25;
  if ($[53] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t25 = chordLabel("palette");
    $[53] = t25;
  } else {
    t25 = $[53];
  }
  let t26;
  if ($[54] !== setRevealOpenedSession) {
    t26 = (v_6) => write2("revealOpenedSession", v_6, setRevealOpenedSession);
    $[54] = setRevealOpenedSession;
    $[55] = t26;
  } else {
    t26 = $[55];
  }
  let t27;
  if ($[56] !== revealOpenedSession || $[57] !== t26) {
    t27 = /* @__PURE__ */ jsxRuntimeExports.jsx(SettingRow, { label: "Hiện phiên đang mở trong thanh bên", teach: `Khi bạn mở một phiên từ Gần đây hoặc ${t25}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { ariaLabel: "Hiện phiên đang mở trong thanh bên", on: revealOpenedSession, onChange: t26 }) });
    $[56] = revealOpenedSession;
    $[57] = t26;
    $[58] = t27;
  } else {
    t27 = $[58];
  }
  let t28;
  if ($[59] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t28 = {
      value: "hidden",
      label: "Ẩn"
    };
    $[59] = t28;
  } else {
    t28 = $[59];
  }
  let t29;
  if ($[60] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t29 = {
      value: "collapsed",
      label: "Thu gọn"
    };
    $[60] = t29;
  } else {
    t29 = $[60];
  }
  let t30;
  if ($[61] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t30 = [t28, t29, {
      value: "expanded",
      label: "Mở rộng"
    }];
    $[61] = t30;
  } else {
    t30 = $[61];
  }
  let t31;
  if ($[62] !== setThinkingDisplay) {
    t31 = (v_7) => write2("thinkingDisplay", v_7, setThinkingDisplay);
    $[62] = setThinkingDisplay;
    $[63] = t31;
  } else {
    t31 = $[63];
  }
  let t32;
  if ($[64] !== t31 || $[65] !== thinkingDisplay) {
    t32 = /* @__PURE__ */ jsxRuntimeExports.jsx(SettingRow, { label: "Dòng suy nghĩ", teach: "Cách hiển thị quá trình suy luận của agent trong luồng. Ẩn chỉ giữ dòng trực tiếp khi agent đang suy nghĩ — không giữ bản ghi trên màn hình, nhưng tắt chế độ Ẩn sẽ hiện lại (chỉ ẩn hiển thị, không xóa). Các dòng bạn tự mở vẫn giữ nguyên dù cài đặt thế nào. Điều khiển nhanh nằm ngay trên luồng: di chuột vào bất kỳ dòng suy nghĩ nào.", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Seg, { ariaLabel: "Dòng suy nghĩ", options: t30, value: thinkingDisplay, onChange: t31 }) });
    $[64] = t31;
    $[65] = thinkingDisplay;
    $[66] = t32;
  } else {
    t32 = $[66];
  }
  let t33;
  if ($[67] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t33 = {
      value: "collapsed",
      label: "Thu gọn"
    };
    $[67] = t33;
  } else {
    t33 = $[67];
  }
  let t34;
  if ($[68] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t34 = [t33, {
      value: "expanded",
      label: "Mở rộng"
    }];
    $[68] = t34;
  } else {
    t34 = $[68];
  }
  let t35;
  if ($[69] !== setWorkedSections) {
    t35 = (v_8) => write2("workedSections", v_8, setWorkedSections);
    $[69] = setWorkedSections;
    $[70] = t35;
  } else {
    t35 = $[70];
  }
  let t36;
  if ($[71] !== t35 || $[72] !== workedSections) {
    t36 = /* @__PURE__ */ jsxRuntimeExports.jsx(SettingRow, { label: "Mục quá trình xử lý", teach: "Khi một lượt đã trả lời xong, quá trình thực hiện sẽ gộp dưới “Đã xử lý trong…” hoặc giữ mở. Mọi phiên đều bắt đầu theo cài đặt này. Việc mở hoặc đóng một mục “Đã xử lý trong…” sẽ được giữ suốt phiên đó.", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Seg, { ariaLabel: "Mục quá trình xử lý", options: t34, value: workedSections, onChange: t35 }) });
    $[71] = t35;
    $[72] = workedSections;
    $[73] = t36;
  } else {
    t36 = $[73];
  }
  let t37;
  if ($[74] !== setSuggestNextSteps) {
    t37 = (v_9) => write2("suggestNextSteps", v_9, setSuggestNextSteps);
    $[74] = setSuggestNextSteps;
    $[75] = t37;
  } else {
    t37 = $[75];
  }
  let t38;
  if ($[76] !== suggestNextSteps || $[77] !== t37) {
    t38 = /* @__PURE__ */ jsxRuntimeExports.jsx(SettingRow, { label: "Gợi ý bước tiếp theo", teach: "Khi một lượt kết thúc, agent có thể gợi ý việc cần làm tiếp theo kèm một hoặc hai nút chọn. Nhấn “Ẩn bước tiếp theo” trên gợi ý sẽ tắt tùy chọn này.", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { ariaLabel: "Gợi ý bước tiếp theo", on: suggestNextSteps, onChange: t37 }) });
    $[76] = suggestNextSteps;
    $[77] = t37;
    $[78] = t38;
  } else {
    t38 = $[78];
  }
  let t39;
  if ($[79] !== setNotifyOnNeedsYou) {
    t39 = (v_10) => write2("notifyOnNeedsYou", v_10, setNotifyOnNeedsYou);
    $[79] = setNotifyOnNeedsYou;
    $[80] = t39;
  } else {
    t39 = $[80];
  }
  let t40;
  if ($[81] !== notifyOnNeedsYou || $[82] !== t39) {
    t40 = /* @__PURE__ */ jsxRuntimeExports.jsx(SettingRow, { label: "Thông báo khi agent cần bạn", teach: "Gửi thông báo hệ thống khi ứng dụng không nằm ở cửa sổ hiện hành và cần bạn xử lý: lượt chạy tạm dừng để xin quyền hoặc hỏi ý kiến, hoặc gói sắp chạm giới hạn. Nếu tắt, cả hai đều không gửi thông báo. Huy hiệu nhỏ trên thanh bên vẫn hiển thị dù bật hay tắt.", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { ariaLabel: "Thông báo khi agent cần bạn", on: notifyOnNeedsYou, onChange: t39 }) });
    $[81] = notifyOnNeedsYou;
    $[82] = t39;
    $[83] = t40;
  } else {
    t40 = $[83];
  }
  let t41;
  if ($[84] !== setNotifyOnTurnEnd) {
    t41 = (v_11) => write2("notifyOnTurnEnd", v_11, setNotifyOnTurnEnd);
    $[84] = setNotifyOnTurnEnd;
    $[85] = t41;
  } else {
    t41 = $[85];
  }
  let t42;
  if ($[86] !== notifyOnTurnEnd || $[87] !== t41) {
    t42 = /* @__PURE__ */ jsxRuntimeExports.jsx(SettingRow, { label: "Thông báo khi phiên hoàn tất", teach: "Khi một phiên khác hoàn tất hoặc thất bại lượt chạy: hiện thông báo trong ứng dụng nếu đang mở ở phía trước, hoặc thông báo hệ thống nếu không.", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { ariaLabel: "Thông báo khi phiên hoàn tất", on: notifyOnTurnEnd, onChange: t41 }) });
    $[86] = notifyOnTurnEnd;
    $[87] = t41;
    $[88] = t42;
  } else {
    t42 = $[88];
  }
  let t43;
  if ($[89] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t43 = /* @__PURE__ */ jsxRuntimeExports.jsxs(CascadeNote, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "Cách cài đặt kế thừa:" }),
      " mặc định ứng dụng → ghi đè dự án → ghi đè phiên. Giá trị gần nhất sẽ được ưu tiên; các mục khác sẽ hiển thị “Kế thừa” và cho biết giá trị kế thừa từ đâu."
    ] });
    $[89] = t43;
  } else {
    t43 = $[89];
  }
  let t44;
  if ($[90] !== t1 || $[91] !== t10 || $[92] !== t12 || $[93] !== t14 || $[94] !== t16 || $[95] !== t20 || $[96] !== t24 || $[97] !== t27 || $[98] !== t32 || $[99] !== t36 || $[100] !== t38 || $[101] !== t40 || $[102] !== t42 || $[103] !== t5 || $[104] !== t8) {
    t44 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t1,
      t5,
      t8,
      t10,
      t12,
      t14,
      t16,
      t20,
      t24,
      t27,
      t32,
      t36,
      t38,
      t40,
      t42,
      t43
    ] });
    $[90] = t1;
    $[91] = t10;
    $[92] = t12;
    $[93] = t14;
    $[94] = t16;
    $[95] = t20;
    $[96] = t24;
    $[97] = t27;
    $[98] = t32;
    $[99] = t36;
    $[100] = t38;
    $[101] = t40;
    $[102] = t42;
    $[103] = t5;
    $[104] = t8;
    $[105] = t44;
  } else {
    t44 = $[105];
  }
  return t44;
}
function _temp28(step) {
  return `${fsPctForStep(step)}%`;
}
function _temp27(key, value, apply) {
  log$h("write", {
    scope: "app",
    key,
    value
  });
  apply(value);
}
function _temp26(s_26) {
  return s_26.setSuggestNextSteps;
}
function _temp25(s_25) {
  return s_25.suggestNextSteps;
}
function _temp24(s_24) {
  return s_24.setRevealOpenedSession;
}
function _temp23(s_23) {
  return s_23.revealOpenedSession;
}
function _temp22(s_22) {
  return s_22.setSessionEngineIcons;
}
function _temp21(s_21) {
  return s_21.sessionEngineIcons;
}
function _temp20(s_20) {
  return s_20.setStatusMark;
}
function _temp19(s_19) {
  return s_19.statusMark;
}
function _temp18(s_18) {
  return s_18.setWorkedSections;
}
function _temp17(s_17) {
  return s_17.workedSections;
}
function _temp16(s_16) {
  return s_16.setThinkingDisplay;
}
function _temp15(s_15) {
  return s_15.thinkingDisplay;
}
function _temp14$1(s_14) {
  return s_14.setNotifyOnTurnEnd;
}
function _temp13$1(s_13) {
  return s_13.notifyOnTurnEnd;
}
function _temp12$1(s_12) {
  return s_12.setNotifyOnNeedsYou;
}
function _temp11$1(s_11) {
  return s_11.notifyOnNeedsYou;
}
function _temp10$1(s_10) {
  return s_10.setMutedTextContrast;
}
function _temp1$2(s_9) {
  return s_9.mutedTextContrast;
}
function _temp0$4(s_8) {
  return s_8.setFontSize;
}
function _temp9$4(s_7) {
  return s_7.codeFontSize;
}
function _temp8$5(s_6) {
  return s_6.contentFontSize;
}
function _temp7$5(s_5) {
  return s_5.uiFontSize;
}
function _temp6$6(s_4) {
  return s_4.setAppFontScale;
}
function _temp5$8(s_3) {
  return s_3.appFontScale;
}
function _temp4$8(s_2) {
  return s_2.setDensity;
}
function _temp3$c(s_1) {
  return s_1.density;
}
function _temp2$i(s_0) {
  return s_0.setThemePref;
}
function _temp$n(s) {
  return s.themePref;
}
const USAGE_DATA = {
  title: "Chia sẻ dữ liệu sử dụng",
  sub: "Chúng tôi chỉ thu thập cách bạn sử dụng ứng dụng. Không bao giờ thu thập tệp, dự án, prompt hay nội dung trò chuyện AI của bạn."
};
const log$g = trace("settings");
function PrivacyPanel(t0) {
  const $ = compilerRuntimeExports.c(5);
  const {
    status
  } = t0;
  const setConsent = useStore(_temp$m);
  const on = status.consent === "on";
  let t1;
  if ($[0] !== setConsent) {
    t1 = (next) => {
      log$g("usage-data", {
        on: next
      });
      setConsent(next);
    };
    $[0] = setConsent;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  let t2;
  if ($[2] !== on || $[3] !== t1) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx(SettingRow, { label: USAGE_DATA.title, consq: USAGE_DATA.sub, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { on, ariaLabel: USAGE_DATA.title, onChange: t1 }) });
    $[2] = on;
    $[3] = t1;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  return t2;
}
function _temp$m(s) {
  return s.setAnalyticsConsent;
}
const listed = (s) => ENGINE_IDS.filter((e) => e === "claude" || e === "codex" || isExternalEngine(e) && !!s.engineAuth[e]);
function EngineRow(t0) {
  const $ = compilerRuntimeExports.c(17);
  const {
    engine,
    onOpen
  } = t0;
  const Mark = ENGINE_MARK[engine];
  let t1;
  let t2;
  if ($[0] !== engine || $[1] !== onOpen) {
    t1 = () => onOpen(engine);
    t2 = (e) => {
      if (e.key !== "Enter" && e.key !== " ") {
        return;
      }
      e.preventDefault();
      onOpen(engine);
    };
    $[0] = engine;
    $[1] = onOpen;
    $[2] = t1;
    $[3] = t2;
  } else {
    t1 = $[2];
    t2 = $[3];
  }
  let t3;
  if ($[4] !== Mark) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx(Mark, { "aria-hidden": true });
    $[4] = Mark;
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  const t4 = ENGINE_NAME[engine];
  let t5;
  if ($[6] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "info", children: /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: t4 }) });
    $[6] = t4;
    $[7] = t5;
  } else {
    t5 = $[7];
  }
  let t6;
  if ($[8] !== engine) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ctl", children: /* @__PURE__ */ jsxRuntimeExports.jsx(EngStatus, { engine }) });
    $[8] = engine;
    $[9] = t6;
  } else {
    t6 = $[9];
  }
  let t7;
  if ($[10] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "chev", viewBox: "0 0 10 10", strokeWidth: "1.5", "aria-hidden": true, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 1.5L7 5l-4 3.5" }) });
    $[10] = t7;
  } else {
    t7 = $[10];
  }
  let t8;
  if ($[11] !== t1 || $[12] !== t2 || $[13] !== t3 || $[14] !== t5 || $[15] !== t6) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "set-row engine-row", role: "button", tabIndex: 0, onClick: t1, onKeyDown: t2, children: [
      t3,
      t5,
      t6,
      t7
    ] });
    $[11] = t1;
    $[12] = t2;
    $[13] = t3;
    $[14] = t5;
    $[15] = t6;
    $[16] = t8;
  } else {
    t8 = $[16];
  }
  return t8;
}
function EnginesListPanel(t0) {
  const $ = compilerRuntimeExports.c(12);
  const {
    onOpen,
    active
  } = t0;
  const loadEngineAuth = useStore(_temp$l);
  let t1;
  let t2;
  if ($[0] !== active || $[1] !== loadEngineAuth) {
    t1 = () => {
      if (active) {
        loadEngineAuth("read");
      }
    };
    t2 = [active, loadEngineAuth];
    $[0] = active;
    $[1] = loadEngineAuth;
    $[2] = t1;
    $[3] = t2;
  } else {
    t1 = $[2];
    t2 = $[3];
  }
  reactExports.useEffect(t1, t2);
  useClaudeAccount(active);
  const engines = useStore(useShallow(listed));
  let t3;
  if ($[4] !== engines || $[5] !== onOpen) {
    let t42;
    if ($[7] !== onOpen) {
      t42 = (e) => /* @__PURE__ */ jsxRuntimeExports.jsx(EngineRow, { engine: e, onOpen }, e);
      $[7] = onOpen;
      $[8] = t42;
    } else {
      t42 = $[8];
    }
    t3 = engines.map(t42);
    $[4] = engines;
    $[5] = onOpen;
    $[6] = t3;
  } else {
    t3 = $[6];
  }
  let t4;
  if ($[9] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx(CascadeNote, { children: "Một phiên sẽ chọn engine khi bạn bắt đầu và giữ nguyên engine đó." });
    $[9] = t4;
  } else {
    t4 = $[9];
  }
  let t5;
  if ($[10] !== t3) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t3,
      t4
    ] });
    $[10] = t3;
    $[11] = t5;
  } else {
    t5 = $[11];
  }
  return t5;
}
function _temp$l(s) {
  return s.loadEngineAuth;
}
function line(read) {
  if (!read) return "";
  const roster = rosterOf(read);
  if (!roster) return "Không thể tải";
  return roster.marketplaces.some((m) => m.plugins.length > 0) ? `${pluginsOn(roster)} đang bật` : "Chưa có";
}
function PluginsRow(t0) {
  const $ = compilerRuntimeExports.c(23);
  const {
    engine,
    projectId,
    active
  } = t0;
  const openPlugins = useStore(_temp$k);
  let t1;
  if ($[0] !== engine) {
    t1 = (s_0) => engineChanged(s_0.pluginChanges, engine);
    $[0] = engine;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const changed = useStore(t1);
  const read = usePluginRead(engine, projectId, active);
  let t2;
  if ($[2] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "Plugin" });
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  let t3;
  if ($[3] !== changed) {
    t3 = changed && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "plg-tag", "data-tip": CHANGED_TIP, children: "phiên mới" });
    $[3] = changed;
    $[4] = t3;
  } else {
    t3 = $[4];
  }
  let t4;
  if ($[5] !== t3) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "lbl-row", children: [
      t2,
      t3
    ] });
    $[5] = t3;
    $[6] = t4;
  } else {
    t4 = $[6];
  }
  let t5;
  if ($[7] !== read) {
    t5 = line(read);
    $[7] = read;
    $[8] = t5;
  } else {
    t5 = $[8];
  }
  let t6;
  if ($[9] !== t5) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t5 });
    $[9] = t5;
    $[10] = t6;
  } else {
    t6 = $[10];
  }
  let t7;
  if ($[11] !== t4 || $[12] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "info", children: [
      t4,
      t6
    ] });
    $[11] = t4;
    $[12] = t6;
    $[13] = t7;
  } else {
    t7 = $[13];
  }
  const t8 = `Plugin của ${ENGINE_NAME[engine]}`;
  let t9;
  if ($[14] !== engine || $[15] !== openPlugins) {
    t9 = () => openPlugins({
      engine,
      back: engine
    });
    $[14] = engine;
    $[15] = openPlugins;
    $[16] = t9;
  } else {
    t9 = $[16];
  }
  let t10;
  if ($[17] !== t8 || $[18] !== t9) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ctl", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn sm", "data-tip": t8, onClick: t9, children: "Mở ↗" }) });
    $[17] = t8;
    $[18] = t9;
    $[19] = t10;
  } else {
    t10 = $[19];
  }
  let t11;
  if ($[20] !== t10 || $[21] !== t7) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "set-row cfg-row", children: [
      t7,
      t10
    ] });
    $[20] = t10;
    $[21] = t7;
    $[22] = t11;
  } else {
    t11 = $[22];
  }
  return t11;
}
function _temp$k(s) {
  return s.openPlugins;
}
const api$a = window.api;
const log$f = trace("settings");
function ConnectorsSwitch() {
  const $ = compilerRuntimeExports.c(5);
  const [on, setOn] = reactExports.useState(true);
  let t0;
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = () => {
      api$a.getSettings().then((s) => setOn(s.claudeAiConnectors !== false));
    };
    t1 = [];
    $[0] = t0;
    $[1] = t1;
  } else {
    t0 = $[0];
    t1 = $[1];
  }
  reactExports.useEffect(t0, t1);
  let t2;
  if ($[2] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = (next) => {
      log$f("write", {
        scope: "app",
        key: "claudeAiConnectors",
        value: next
      });
      setOn(next);
      api$a.saveSettings({
        claudeAiConnectors: next
      });
    };
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  const change = t2;
  let t3;
  if ($[3] !== on) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx(SettingRow, { label: "Sử dụng trình kết nối claude.ai", teach: "Các trình kết nối từ tài khoản claude.ai của bạn trong các phiên Claude của Mipec ShanFlow. Tắt chỉ ảnh hưởng đến Mipec ShanFlow — Claude trong terminal vẫn giữ nguyên. Áp dụng từ lượt tiếp theo của mỗi phiên.", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { ariaLabel: "Sử dụng trình kết nối claude.ai", on, onChange: change }) });
    $[3] = on;
    $[4] = t3;
  } else {
    t3 = $[4];
  }
  return t3;
}
const serversLine = (list) => list ? list.join(" · ") || "Chưa có" : "";
function McpServersRow(t0) {
  const $ = compilerRuntimeExports.c(14);
  const {
    project
  } = t0;
  const openMcp = useStore(_temp$j);
  const [names, setNames] = reactExports.useState(null);
  const projectId = project?.id;
  let t1;
  let t2;
  if ($[0] !== projectId) {
    t1 = () => {
      if (!projectId) {
        return;
      }
      let stale = false;
      api$a.listMcpServerConfigs(projectId).then((all) => {
        if (!stale) {
          setNames({
            projectId,
            list: all.filter(_temp2$h).map(_temp3$b)
          });
        }
      });
      return () => {
        stale = true;
      };
    };
    t2 = [projectId];
    $[0] = projectId;
    $[1] = t1;
    $[2] = t2;
  } else {
    t1 = $[1];
    t2 = $[2];
  }
  reactExports.useEffect(t1, t2);
  const list = names && names.projectId === projectId ? names.list : null;
  let t3;
  if ($[3] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "lbl-row", children: /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "Máy chủ MCP" }) });
    $[3] = t3;
  } else {
    t3 = $[3];
  }
  let t4;
  if ($[4] !== list || $[5] !== project) {
    t4 = project ? /* @__PURE__ */ jsxRuntimeExports.jsx(Facts, { text: serversLine(list) }) : "—";
    $[4] = list;
    $[5] = project;
    $[6] = t4;
  } else {
    t4 = $[6];
  }
  let t5;
  if ($[7] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "info", children: [
      t3,
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t4 })
    ] });
    $[7] = t4;
    $[8] = t5;
  } else {
    t5 = $[8];
  }
  let t6;
  if ($[9] !== openMcp) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ctl", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn sm", onClick: () => openMcp(), children: "Mở ↗" }) });
    $[9] = openMcp;
    $[10] = t6;
  } else {
    t6 = $[10];
  }
  let t7;
  if ($[11] !== t5 || $[12] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "set-row cfg-row", children: [
      t5,
      t6
    ] });
    $[11] = t5;
    $[12] = t6;
    $[13] = t7;
  } else {
    t7 = $[13];
  }
  return t7;
}
function _temp3$b(s_1) {
  return s_1.name;
}
function _temp2$h(s_0) {
  return s_0.scope === "user";
}
function _temp$j(s) {
  return s.openMcp;
}
function HelperModelRow() {
  const $ = compilerRuntimeExports.c(8);
  const helperModel = useStore(_temp4$7);
  const setHelperModel = useStore(_temp5$7);
  const supportedModels = useStore(_temp6$5);
  let t0;
  if ($[0] !== setHelperModel) {
    t0 = (e) => {
      log$f("write", {
        scope: "app",
        key: "helperModel",
        value: e.target.value
      });
      setHelperModel(e.target.value);
    };
    $[0] = setHelperModel;
    $[1] = t0;
  } else {
    t0 = $[1];
  }
  let t1;
  if ($[2] !== supportedModels) {
    t1 = supportedModels.filter(_temp7$4).map(_temp8$4);
    $[2] = supportedModels;
    $[3] = t1;
  } else {
    t1 = $[3];
  }
  let t2;
  if ($[4] !== helperModel || $[5] !== t0 || $[6] !== t1) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx(SettingRow, { label: "Mô hình trợ giúp", teach: "Mô hình nhỏ, nhanh đảm nhận các tác vụ nhanh của ứng dụng — như đặt tiêu đề phiên và tóm tắt ngắn. Mô hình này không bao giờ ghi tệp và luôn chạy trên Claude bất kể phiên dùng engine nào.", children: /* @__PURE__ */ jsxRuntimeExports.jsx("select", { className: "cascade-pick", value: helperModel, "aria-label": "Mô hình trợ giúp", onChange: t0, children: t1 }) });
    $[4] = helperModel;
    $[5] = t0;
    $[6] = t1;
    $[7] = t2;
  } else {
    t2 = $[7];
  }
  return t2;
}
function _temp8$4(m_0) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: m_0.value, children: m_0.displayName }, m_0.value);
}
function _temp7$4(m) {
  return !m.value.includes(":");
}
function _temp6$5(s_1) {
  return s_1.supportedModels;
}
function _temp5$7(s_0) {
  return s_0.setHelperModel;
}
function _temp4$7(s) {
  return s.helperModel;
}
function ClaudeTools(t0) {
  const $ = compilerRuntimeExports.c(9);
  const {
    project
  } = t0;
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx(ConnectorsSwitch, {});
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  let t2;
  if ($[1] !== project) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx(McpServersRow, { project });
    $[1] = project;
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  const t3 = project?.id;
  let t4;
  if ($[3] !== t3) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx(PluginsRow, { engine: "claude", projectId: t3, active: true });
    $[3] = t3;
    $[4] = t4;
  } else {
    t4 = $[4];
  }
  let t5;
  if ($[5] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx(HelperModelRow, {});
    $[5] = t5;
  } else {
    t5 = $[5];
  }
  let t6;
  if ($[6] !== t2 || $[7] !== t4) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t1,
      t2,
      t4,
      t5
    ] });
    $[6] = t2;
    $[7] = t4;
    $[8] = t6;
  } else {
    t6 = $[8];
  }
  return t6;
}
const log$e = trace("settings");
function Row(t0) {
  const $ = compilerRuntimeExports.c(29);
  const {
    label,
    teach,
    ctl,
    lines: t1,
    lineTip
  } = t0;
  let t2;
  let t3;
  let t4;
  let t5;
  let t6;
  if ($[0] !== label || $[1] !== lineTip || $[2] !== t1 || $[3] !== teach) {
    const lines = t1 === void 0 ? [] : t1;
    t5 = "set-row";
    t6 = teach;
    t2 = "info";
    let t72;
    if ($[9] !== label) {
      t72 = /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: label });
      $[9] = label;
      $[10] = t72;
    } else {
      t72 = $[10];
    }
    let t82;
    if ($[11] !== teach) {
      t82 = teach && /* @__PURE__ */ jsxRuntimeExports.jsx(InfoDot, { teach });
      $[11] = teach;
      $[12] = t82;
    } else {
      t82 = $[12];
    }
    if ($[13] !== t72 || $[14] !== t82) {
      t3 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "lbl-row", children: [
        t72,
        t82
      ] });
      $[13] = t72;
      $[14] = t82;
      $[15] = t3;
    } else {
      t3 = $[15];
    }
    let t92;
    if ($[16] !== lineTip) {
      t92 = (line2) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "consq", "data-tip": lineTip, children: line2 }, line2);
      $[16] = lineTip;
      $[17] = t92;
    } else {
      t92 = $[17];
    }
    t4 = lines.filter(Boolean).map(t92);
    $[0] = label;
    $[1] = lineTip;
    $[2] = t1;
    $[3] = teach;
    $[4] = t2;
    $[5] = t3;
    $[6] = t4;
    $[7] = t5;
    $[8] = t6;
  } else {
    t2 = $[4];
    t3 = $[5];
    t4 = $[6];
    t5 = $[7];
    t6 = $[8];
  }
  let t7;
  if ($[18] !== t2 || $[19] !== t3 || $[20] !== t4) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t2, children: [
      t3,
      t4
    ] });
    $[18] = t2;
    $[19] = t3;
    $[20] = t4;
    $[21] = t7;
  } else {
    t7 = $[21];
  }
  let t8;
  if ($[22] !== ctl) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ctl", children: ctl });
    $[22] = ctl;
    $[23] = t8;
  } else {
    t8 = $[23];
  }
  let t9;
  if ($[24] !== t5 || $[25] !== t6 || $[26] !== t7 || $[27] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t5, "data-teach": t6, children: [
      t7,
      t8
    ] });
    $[24] = t5;
    $[25] = t6;
    $[26] = t7;
    $[27] = t8;
    $[28] = t9;
  } else {
    t9 = $[28];
  }
  return t9;
}
function CheckAgain(t0) {
  const $ = compilerRuntimeExports.c(4);
  const {
    engine: t1
  } = t0;
  const engine = t1 === void 0 ? "codex" : t1;
  const checking = useStore(_temp$i);
  const checkAgain = useCheckAgain(engine);
  const t2 = checking ? BUTTON.checking : BUTTON.check;
  let t3;
  if ($[0] !== checkAgain || $[1] !== checking || $[2] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn sm", disabled: checking, onClick: checkAgain, children: t2 });
    $[0] = checkAgain;
    $[1] = checking;
    $[2] = t2;
    $[3] = t3;
  } else {
    t3 = $[3];
  }
  return t3;
}
function _temp$i(s) {
  return s.engineChecking;
}
function BinaryLinks(t0) {
  const $ = compilerRuntimeExports.c(12);
  const {
    auth
  } = t0;
  const chooseEngineBinary = useStore(_temp2$g);
  const clearEngineBinary = useStore(_temp3$a);
  let t1;
  if ($[0] !== chooseEngineBinary) {
    t1 = () => {
      log$e("write", {
        scope: "app",
        key: "codexBinaryPath",
        value: "dialog"
      });
      chooseEngineBinary();
    };
    $[0] = chooseEngineBinary;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const choose = t1;
  let t2;
  if ($[2] !== clearEngineBinary) {
    t2 = () => {
      log$e("write", {
        scope: "app",
        key: "codexBinaryPath",
        value: "automatic"
      });
      clearEngineBinary();
    };
    $[2] = clearEngineBinary;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  const automatic = t2;
  let t3;
  if ($[4] !== auth.binary?.source || $[5] !== automatic) {
    t3 = auth.binary?.source === "setting" && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "reset-link", onClick: automatic, children: BUTTON.automatic });
    $[4] = auth.binary?.source;
    $[5] = automatic;
    $[6] = t3;
  } else {
    t3 = $[6];
  }
  let t4;
  if ($[7] !== choose) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "reset-link", onClick: choose, children: BUTTON.choose });
    $[7] = choose;
    $[8] = t4;
  } else {
    t4 = $[8];
  }
  let t5;
  if ($[9] !== t3 || $[10] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t3,
      t4
    ] });
    $[9] = t3;
    $[10] = t4;
    $[11] = t5;
  } else {
    t5 = $[11];
  }
  return t5;
}
function _temp3$a(s_0) {
  return s_0.clearEngineBinary;
}
function _temp2$g(s) {
  return s.chooseEngineBinary;
}
function SignInRow$1() {
  const $ = compilerRuntimeExports.c(2);
  const openSignIn = useStore(_temp4$6);
  let t0;
  if ($[0] !== openSignIn) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Tài khoản", teach: "Đăng nhập bằng tài khoản ChatGPT hoặc OpenAI API key. Codex sẽ lưu thông tin đăng nhập và dùng chung với các công cụ Codex khác của bạn.", ctl: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn sm", onClick: () => openSignIn("settings", {
      engine: "codex"
    }), children: "Đăng nhập…" }) });
    $[0] = openSignIn;
    $[1] = t0;
  } else {
    t0 = $[1];
  }
  return t0;
}
function _temp4$6(s) {
  return s.openSignIn;
}
function DownloadRow(t0) {
  const $ = compilerRuntimeExports.c(16);
  const {
    auth
  } = t0;
  const downloadEngine = useStore(_temp5$6);
  const {
    download
  } = auth;
  if (!download || !canDownload(auth)) {
    return null;
  }
  const {
    received,
    installing,
    error
  } = download;
  const running = received !== void 0 || installing === true;
  let t1;
  if ($[0] !== download.version || $[1] !== downloadEngine) {
    t1 = () => {
      log$e("write", {
        scope: "app",
        key: "codexDownload",
        value: download.version
      });
      downloadEngine();
    };
    $[0] = download.version;
    $[1] = downloadEngine;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  const start = t1;
  const t2 = `Tải Codex ${download.version}`;
  let t3;
  if ($[3] !== download) {
    t3 = downloadLine(download);
    $[3] = download;
    $[4] = t3;
  } else {
    t3 = $[4];
  }
  let t4;
  if ($[5] !== t3) {
    t4 = [t3];
    $[5] = t3;
    $[6] = t4;
  } else {
    t4 = $[6];
  }
  const t5 = error && !running ? "Thử lại" : "Tải xuống";
  let t6;
  if ($[7] !== running || $[8] !== start || $[9] !== t5) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn sm", disabled: running, onClick: start, children: t5 });
    $[7] = running;
    $[8] = start;
    $[9] = t5;
    $[10] = t6;
  } else {
    t6 = $[10];
  }
  let t7;
  if ($[11] !== download.errorDetail || $[12] !== t2 || $[13] !== t4 || $[14] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: t2, teach: DOWNLOAD_TEACH, lines: t4, lineTip: download.errorDetail, ctl: t6 });
    $[11] = download.errorDetail;
    $[12] = t2;
    $[13] = t4;
    $[14] = t6;
    $[15] = t7;
  } else {
    t7 = $[15];
  }
  return t7;
}
function _temp5$6(s) {
  return s.downloadEngine;
}
function InstallRows(t0) {
  const $ = compilerRuntimeExports.c(14);
  const {
    auth
  } = t0;
  let t1;
  if ($[0] !== auth) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx(DownloadRow, { auth });
    $[0] = auth;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  let t2;
  if ($[2] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Cài đặt Codex", teach: "Tự cài đặt Codex, đăng nhập bằng lệnh codex login, và nó sẽ xuất hiện tại đây cũng như trên trang Phiên mới.", ctl: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { className: "lnk", href: CODEX_INSTALL_URL, target: "_blank", rel: "noreferrer", children: "Hướng dẫn cài đặt ↗" }) });
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  let t3;
  if ($[3] !== auth) {
    t3 = reasonFor(auth);
    $[3] = auth;
    $[4] = t3;
  } else {
    t3 = $[4];
  }
  let t4;
  if ($[5] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx(CheckAgain, {});
    $[5] = t4;
  } else {
    t4 = $[5];
  }
  let t5;
  if ($[6] !== auth) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t4,
      /* @__PURE__ */ jsxRuntimeExports.jsx(BinaryLinks, { auth })
    ] });
    $[6] = auth;
    $[7] = t5;
  } else {
    t5 = $[7];
  }
  let t6;
  if ($[8] !== t3 || $[9] !== t5) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Đã cài đặt?", teach: t3, ctl: t5 });
    $[8] = t3;
    $[9] = t5;
    $[10] = t6;
  } else {
    t6 = $[10];
  }
  let t7;
  if ($[11] !== t1 || $[12] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t1,
      t2,
      t6
    ] });
    $[11] = t1;
    $[12] = t6;
    $[13] = t7;
  } else {
    t7 = $[13];
  }
  return t7;
}
function StatusRow(t0) {
  const $ = compilerRuntimeExports.c(10);
  const {
    auth
  } = t0;
  let t1;
  if ($[0] !== auth) {
    t1 = auth && reasonFor(auth);
    $[0] = auth;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const t2 = auth?.state ?? "unknown";
  let t3;
  if ($[2] !== t2) {
    t3 = codexStateWord(t2);
    $[2] = t2;
    $[3] = t3;
  } else {
    t3 = $[3];
  }
  let t4;
  if ($[4] !== t3) {
    t4 = [t3];
    $[4] = t3;
    $[5] = t4;
  } else {
    t4 = $[5];
  }
  let t5;
  if ($[6] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx(CheckAgain, {});
    $[6] = t5;
  } else {
    t5 = $[6];
  }
  let t6;
  if ($[7] !== t1 || $[8] !== t4) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Trạng thái", teach: t1, lines: t4, ctl: t5 });
    $[7] = t1;
    $[8] = t4;
    $[9] = t6;
  } else {
    t6 = $[9];
  }
  return t6;
}
function AccountRow(t0) {
  const $ = compilerRuntimeExports.c(9);
  const {
    auth
  } = t0;
  const openSignIn = useStore(_temp6$4);
  let t1;
  if ($[0] !== auth) {
    t1 = auth.email ?? planShort(auth);
    $[0] = auth;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  let t2;
  if ($[2] !== t1) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "prov-state", children: t1 });
    $[2] = t1;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  let t3;
  if ($[4] !== openSignIn) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn sm", onClick: () => openSignIn("settings", {
      engine: "codex",
      signOut: true
    }), children: "Đăng xuất…" });
    $[4] = openSignIn;
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  let t4;
  if ($[6] !== t2 || $[7] !== t3) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Tài khoản", teach: "Thông tin đăng nhập Codex của bạn được dùng chung cho mọi công cụ Codex trên máy tính này. Đăng xuất sẽ đăng xuất tất cả. Mipec ShanFlow không bao giờ lưu trữ thông tin này.", ctl: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t2,
      t3
    ] }) });
    $[6] = t2;
    $[7] = t3;
    $[8] = t4;
  } else {
    t4 = $[8];
  }
  return t4;
}
function _temp6$4(s) {
  return s.openSignIn;
}
function VersionRow(t0) {
  const $ = compilerRuntimeExports.c(19);
  const {
    auth
  } = t0;
  const {
    binary
  } = auth;
  const t1 = binary && (binary.source === "managed" ? `Đã tải bởi Mipec ShanFlow: ${binary.path}` : `Codex đã cài đặt trên máy tính này: ${binary.path}`);
  let t2;
  if ($[0] !== auth) {
    t2 = newerThanTestedLine(auth);
    $[0] = auth;
    $[1] = t2;
  } else {
    t2 = $[1];
  }
  const t3 = auth.restartPending && RESTART_PENDING;
  const t4 = binary?.source === "env" ? ENV_NOTE : void 0;
  let t5;
  if ($[2] !== t2 || $[3] !== t3 || $[4] !== t4) {
    t5 = [t2, t3, t4];
    $[2] = t2;
    $[3] = t3;
    $[4] = t4;
    $[5] = t5;
  } else {
    t5 = $[5];
  }
  let t6;
  if ($[6] !== binary) {
    t6 = binary?.version && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(FactDot, {}),
      binary.version
    ] });
    $[6] = binary;
    $[7] = t6;
  } else {
    t6 = $[7];
  }
  let t7;
  if ($[8] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "prov-state", children: [
      "installed",
      t6
    ] });
    $[8] = t6;
    $[9] = t7;
  } else {
    t7 = $[9];
  }
  let t8;
  if ($[10] !== auth) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx(BinaryLinks, { auth });
    $[10] = auth;
    $[11] = t8;
  } else {
    t8 = $[11];
  }
  let t9;
  if ($[12] !== t7 || $[13] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t7,
      t8
    ] });
    $[12] = t7;
    $[13] = t8;
    $[14] = t9;
  } else {
    t9 = $[14];
  }
  let t10;
  if ($[15] !== t1 || $[16] !== t5 || $[17] !== t9) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Phiên bản", teach: t1, lines: t5, ctl: t9 });
    $[15] = t1;
    $[16] = t5;
    $[17] = t9;
    $[18] = t10;
  } else {
    t10 = $[18];
  }
  return t10;
}
const log$d = trace("settings");
const CLAUDE_EFFORT_TEACH = "Mức độ suy luận mỗi lượt theo các cấp của Claude. Max và Ultra dùng để chạy workflow sẽ được chọn cho từng lần chạy trong khung soạn thảo.";
function write(key, value, apply) {
  log$d("write", {
    scope: "app",
    key,
    value
  });
  apply(value);
}
function AccountRows() {
  const $ = compilerRuntimeExports.c(12);
  const claude = useStore(_temp$h);
  const signedOut = useStore(claudeSignedOut);
  const setUp = useStore(claudeNeedsSetUp);
  const openSignIn = useStore(_temp2$f);
  let t0;
  if ($[0] !== claude?.email || $[1] !== openSignIn || $[2] !== setUp || $[3] !== signedOut) {
    t0 = signedOut ? /* @__PURE__ */ jsxRuntimeExports.jsx(SettingRow, { label: "Tài khoản", teach: "Đăng nhập bằng gói Claude của bạn qua Claude Code, hoặc dùng API trả phí theo lượt sử dụng.", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn sm", onClick: () => openSignIn("settings"), children: setUp ? "Thiết lập…" : "Đăng nhập…" }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Tài khoản", teach: "Tài khoản Anthropic của bạn — gói dịch vụ cung cấp các mô hình Claude. Claude Code lưu thông tin đăng nhập, nên đăng xuất sẽ đăng xuất mọi công cụ Claude Code. Quản lý tại claude.ai.", ctl: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "prov-state", children: claude?.email ?? "—" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn sm", onClick: () => openSignIn("settings", {
        engine: "claude",
        signOut: true
      }), children: "Đăng xuất…" })
    ] }) });
    $[0] = claude?.email;
    $[1] = openSignIn;
    $[2] = setUp;
    $[3] = signedOut;
    $[4] = t0;
  } else {
    t0 = $[4];
  }
  let t1;
  if ($[5] !== claude) {
    t1 = claude?.version && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(FactDot, {}),
      claude.version
    ] });
    $[5] = claude;
    $[6] = t1;
  } else {
    t1 = $[6];
  }
  let t2;
  if ($[7] !== t1) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx(SettingRow, { label: "Phiên bản", teach: "Engine của Claude được tích hợp sẵn trong Mipec ShanFlow và luôn đồng bộ cùng ứng dụng.", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "prov-state", children: [
      "bundled",
      t1
    ] }) });
    $[7] = t1;
    $[8] = t2;
  } else {
    t2 = $[8];
  }
  let t3;
  if ($[9] !== t0 || $[10] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t0,
      t2
    ] });
    $[9] = t0;
    $[10] = t2;
    $[11] = t3;
  } else {
    t3 = $[11];
  }
  return t3;
}
function _temp2$f(s_0) {
  return s_0.openSignIn;
}
function _temp$h(s) {
  return s.account.claude;
}
function NewSessionRows$2() {
  const $ = compilerRuntimeExports.c(21);
  const model = useStore(_temp3$9);
  const setModel = useStore(_temp4$5);
  const thinking = useStore(_temp5$5);
  const setThinking = useStore(_temp6$3);
  const supportedModels = useStore(_temp7$3);
  let t0;
  if ($[0] !== model || $[1] !== supportedModels) {
    t0 = listedModel(model, supportedModels);
    $[0] = model;
    $[1] = supportedModels;
    $[2] = t0;
  } else {
    t0 = $[2];
  }
  let t1;
  if ($[3] !== setModel) {
    t1 = (e) => write("model", e.target.value, setModel);
    $[3] = setModel;
    $[4] = t1;
  } else {
    t1 = $[4];
  }
  let t2;
  if ($[5] !== supportedModels) {
    t2 = engineModels(supportedModels, "claude").map(_temp8$3);
    $[5] = supportedModels;
    $[6] = t2;
  } else {
    t2 = $[6];
  }
  let t3;
  if ($[7] !== t0 || $[8] !== t1 || $[9] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx(SettingRow, { label: "Mô hình", teach: "Các phiên Claude mới sẽ bắt đầu với cấu hình này, trừ khi dự án có ghi đè riêng.", children: /* @__PURE__ */ jsxRuntimeExports.jsx("select", { className: "cascade-pick", value: t0, "aria-label": "Mô hình mặc định", onChange: t1, children: t2 }) });
    $[7] = t0;
    $[8] = t1;
    $[9] = t2;
    $[10] = t3;
  } else {
    t3 = $[10];
  }
  let t4;
  if ($[11] !== setThinking) {
    t4 = (e_0) => write("thinking", e_0.target.value, setThinking);
    $[11] = setThinking;
    $[12] = t4;
  } else {
    t4 = $[12];
  }
  let t5;
  if ($[13] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t5 = EFFORT_OPTIONS.map(_temp9$3);
    $[13] = t5;
  } else {
    t5 = $[13];
  }
  let t6;
  if ($[14] !== t4 || $[15] !== thinking) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx(SettingRow, { label: "Mức nỗ lực", teach: CLAUDE_EFFORT_TEACH, children: /* @__PURE__ */ jsxRuntimeExports.jsx("select", { className: "cascade-pick", value: thinking, "aria-label": "Mức suy luận mặc định", onChange: t4, children: t5 }) });
    $[14] = t4;
    $[15] = thinking;
    $[16] = t6;
  } else {
    t6 = $[16];
  }
  let t7;
  if ($[17] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx(OutputStyleRow, {});
    $[17] = t7;
  } else {
    t7 = $[17];
  }
  let t8;
  if ($[18] !== t3 || $[19] !== t6) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsxs(SetGroup, { label: "Phiên mới", children: [
      t3,
      t6,
      t7
    ] });
    $[18] = t3;
    $[19] = t6;
    $[20] = t8;
  } else {
    t8 = $[20];
  }
  return t8;
}
function _temp9$3(o) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: o.value, children: o.label }, o.value);
}
function _temp8$3(m) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: m.value, children: m.displayName }, m.value);
}
function _temp7$3(s_3) {
  return s_3.supportedModels;
}
function _temp6$3(s_2) {
  return s_2.setThinking;
}
function _temp5$5(s_1) {
  return s_1.thinking;
}
function _temp4$5(s_0) {
  return s_0.setModel;
}
function _temp3$9(s) {
  return s.model;
}
function CompactionRows() {
  const $ = compilerRuntimeExports.c(15);
  const autoCompactCeiling = useStore(_temp0$3);
  const setAutoCompactCeiling = useStore(_temp1$1);
  const autoCompactIdle = useStore(_temp10);
  const setAutoCompactIdle = useStore(_temp11);
  const t0 = autoCompactCeiling ? String(autoCompactCeiling) : "";
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = fmtCeiling(AUTO_COMPACT_DEFAULT_AT);
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  let t2;
  if ($[1] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = CEILING_STOPS.map(_temp12);
    $[1] = t2;
  } else {
    t2 = $[1];
  }
  let t3;
  if ($[2] !== setAutoCompactCeiling) {
    t3 = (v) => write("autoCompactCeiling", v ? Number(v) : 0, setAutoCompactCeiling);
    $[2] = setAutoCompactCeiling;
    $[3] = t3;
  } else {
    t3 = $[3];
  }
  let t4;
  if ($[4] !== t0 || $[5] !== t3) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx(SettingRow, { label: "Ngưỡng tự động nén ngữ cảnh", teach: "Điểm kích hoạt nén ngữ cảnh cho phiên 1M — con số này là ngưỡng bắt đầu nén. Chặt hơn = mỗi lượt rẻ hơn; rộng hơn = giữ nhiều ngữ cảnh hơn với chi phí mỗi lượt cao hơn. Áp dụng cho các mô hình 1M.", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CascadeSelect, { ariaLabel: "Ngưỡng tự động nén ngữ cảnh", value: t0, inheritLabel: `Mặc định (~${t1})`, options: t2, onChange: t3 }) });
    $[4] = t0;
    $[5] = t3;
    $[6] = t4;
  } else {
    t4 = $[6];
  }
  let t5;
  if ($[7] !== setAutoCompactIdle) {
    t5 = (v_0) => write("autoCompactIdle", v_0, setAutoCompactIdle);
    $[7] = setAutoCompactIdle;
    $[8] = t5;
  } else {
    t5 = $[8];
  }
  let t6;
  if ($[9] !== autoCompactIdle || $[10] !== t5) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx(SettingRow, { label: "Tự động nén các phiên nhàn rỗi", teach: "Tóm tắt các phiên đang nhàn rỗi để lần gửi tiếp theo phải xử lý lại ít token hơn.", consq: "Loại bỏ chi tiết thừa để thu gọn các phiên nhàn rỗi — và tự chạy mà không cần hỏi.", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { ariaLabel: "Tự động nén các phiên nhàn rỗi", on: autoCompactIdle, onChange: t5 }) });
    $[9] = autoCompactIdle;
    $[10] = t5;
    $[11] = t6;
  } else {
    t6 = $[11];
  }
  let t7;
  if ($[12] !== t4 || $[13] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsxs(SetGroup, { label: "Nén ngữ cảnh", children: [
      t4,
      t6
    ] });
    $[12] = t4;
    $[13] = t6;
    $[14] = t7;
  } else {
    t7 = $[14];
  }
  return t7;
}
function _temp12(n) {
  return {
    value: String(n),
    label: fmtCeiling(n)
  };
}
function _temp11(s_2) {
  return s_2.setAutoCompactIdle;
}
function _temp10(s_1) {
  return s_1.autoCompactIdle;
}
function _temp1$1(s_0) {
  return s_0.setAutoCompactCeiling;
}
function _temp0$3(s) {
  return s.autoCompactCeiling;
}
function ClaudePanel(t0) {
  const $ = compilerRuntimeExports.c(10);
  const {
    project,
    active
  } = t0;
  useClaudeAccount(active);
  const setSupportedModels = useStore(_temp13);
  let t1;
  let t2;
  if ($[0] !== active || $[1] !== setSupportedModels) {
    t1 = () => {
      if (active) {
        window.api.recheckClaudeModels().then((m) => m.length > 0 && setSupportedModels(m)).catch(_temp14);
      }
    };
    t2 = [active, setSupportedModels];
    $[0] = active;
    $[1] = setSupportedModels;
    $[2] = t1;
    $[3] = t2;
  } else {
    t1 = $[2];
    t2 = $[3];
  }
  reactExports.useEffect(t1, t2);
  let t3;
  let t4;
  let t5;
  let t6;
  if ($[4] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx(EngineHead, { engine: "claude" });
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx(AccountRows, {});
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx(NewSessionRows$2, {});
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx(CompactionRows, {});
    $[4] = t3;
    $[5] = t4;
    $[6] = t5;
    $[7] = t6;
  } else {
    t3 = $[4];
    t4 = $[5];
    t5 = $[6];
    t6 = $[7];
  }
  let t7;
  if ($[8] !== project) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t3,
      t4,
      t5,
      t6,
      /* @__PURE__ */ jsxRuntimeExports.jsx(SetGroup, { label: "Công cụ", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ClaudeTools, { project }) })
    ] });
    $[8] = project;
    $[9] = t7;
  } else {
    t7 = $[9];
  }
  return t7;
}
function _temp14() {
}
function _temp13(s) {
  return s.setSupportedModels;
}
const api$9 = window.api;
function useCodexRoster(projectId, active) {
  const $ = compilerRuntimeExports.c(4);
  const ready = useStore(_temp$g);
  const readable = active && ready && !!projectId;
  const [read, setRead] = reactExports.useState(null);
  let t0;
  let t1;
  if ($[0] !== projectId || $[1] !== readable) {
    t0 = () => {
      if (!readable || !projectId) {
        return;
      }
      let cancelled = false;
      api$9.codexMcpRoster(projectId).then((roster) => {
        if (!cancelled) {
          setRead(roster ? {
            projectId,
            servers: roster.servers
          } : null);
        }
      }, () => {
        if (!cancelled) {
          setRead(null);
        }
      });
      return () => {
        cancelled = true;
      };
    };
    t1 = [projectId, readable];
    $[0] = projectId;
    $[1] = readable;
    $[2] = t0;
    $[3] = t1;
  } else {
    t0 = $[2];
    t1 = $[3];
  }
  reactExports.useEffect(t0, t1);
  return readable && read?.projectId === projectId ? read.servers : null;
}
function _temp$g(s) {
  return s.engineAuth.codex?.state === "ready";
}
const api$8 = window.api;
const log$c = trace("settings");
const CODEX_EFFORT_TEACH = "Các cấp của Codex: Thấp · Trung bình · Cao · Rất cao. Ultra, cho phép Codex tự khởi chạy sub-agent, được chọn cho từng lần chạy trong khung soạn thảo.";
function NewSessionRows$1() {
  const $ = compilerRuntimeExports.c(37);
  const codexModel = useStore(_temp$f);
  const setCodexModel = useStore(_temp2$e);
  const codexThinking = useStore(_temp3$8);
  const setCodexThinking = useStore(_temp4$4);
  const supportedModels = useStore(_temp5$4);
  let T0;
  let T1;
  let t0;
  let t1;
  let t2;
  let t3;
  let t4;
  let t5;
  let t6;
  let t7;
  if ($[0] !== codexModel || $[1] !== setCodexModel || $[2] !== supportedModels) {
    const models = engineModels(supportedModels, "codex").map(_temp6$2);
    const value = listedModel(codexModel, supportedModels);
    T1 = SetGroup;
    t7 = "Phiên mới";
    T0 = SettingRow;
    t5 = "Mô hình";
    t6 = "Các phiên Codex mới sẽ bắt đầu với mô hình này, trừ khi dự án có ghi đè riêng. Danh sách này lấy trực tiếp từ Codex.";
    t0 = "cascade-pick";
    t1 = value;
    t2 = "Mô hình mặc định của Codex";
    if ($[13] !== setCodexModel) {
      t3 = (e) => {
        log$c("write", {
          scope: "app",
          key: "codexModel",
          value: e.target.value
        });
        setCodexModel(e.target.value);
      };
      $[13] = setCodexModel;
      $[14] = t3;
    } else {
      t3 = $[14];
    }
    t4 = withCurrent(models, value).map(_temp7$2);
    $[0] = codexModel;
    $[1] = setCodexModel;
    $[2] = supportedModels;
    $[3] = T0;
    $[4] = T1;
    $[5] = t0;
    $[6] = t1;
    $[7] = t2;
    $[8] = t3;
    $[9] = t4;
    $[10] = t5;
    $[11] = t6;
    $[12] = t7;
  } else {
    T0 = $[3];
    T1 = $[4];
    t0 = $[5];
    t1 = $[6];
    t2 = $[7];
    t3 = $[8];
    t4 = $[9];
    t5 = $[10];
    t6 = $[11];
    t7 = $[12];
  }
  let t8;
  if ($[15] !== t0 || $[16] !== t1 || $[17] !== t2 || $[18] !== t3 || $[19] !== t4) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx("select", { className: t0, value: t1, "aria-label": t2, onChange: t3, children: t4 });
    $[15] = t0;
    $[16] = t1;
    $[17] = t2;
    $[18] = t3;
    $[19] = t4;
    $[20] = t8;
  } else {
    t8 = $[20];
  }
  let t9;
  if ($[21] !== T0 || $[22] !== t5 || $[23] !== t6 || $[24] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsx(T0, { label: t5, teach: t6, children: t8 });
    $[21] = T0;
    $[22] = t5;
    $[23] = t6;
    $[24] = t8;
    $[25] = t9;
  } else {
    t9 = $[25];
  }
  let t10;
  if ($[26] !== setCodexThinking) {
    t10 = (e_0) => {
      log$c("write", {
        scope: "app",
        key: "codexThinking",
        value: e_0.target.value
      });
      setCodexThinking(e_0.target.value);
    };
    $[26] = setCodexThinking;
    $[27] = t10;
  } else {
    t10 = $[27];
  }
  let t11;
  if ($[28] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t11 = EFFORT_OPTIONS.map(_temp8$2);
    $[28] = t11;
  } else {
    t11 = $[28];
  }
  let t12;
  if ($[29] !== codexThinking || $[30] !== t10) {
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsx(SettingRow, { label: "Mức nỗ lực", teach: CODEX_EFFORT_TEACH, children: /* @__PURE__ */ jsxRuntimeExports.jsx("select", { className: "cascade-pick", value: codexThinking, "aria-label": "Mức suy luận mặc định của Codex", onChange: t10, children: t11 }) });
    $[29] = codexThinking;
    $[30] = t10;
    $[31] = t12;
  } else {
    t12 = $[31];
  }
  let t13;
  if ($[32] !== T1 || $[33] !== t12 || $[34] !== t7 || $[35] !== t9) {
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsxs(T1, { label: t7, children: [
      t9,
      t12
    ] });
    $[32] = T1;
    $[33] = t12;
    $[34] = t7;
    $[35] = t9;
    $[36] = t13;
  } else {
    t13 = $[36];
  }
  return t13;
}
function _temp8$2(o) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: o.value, children: o.label }, o.value);
}
function _temp7$2(m_0) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: m_0.value, children: m_0.label }, m_0.value);
}
function _temp6$2(m) {
  return {
    value: m.value,
    label: m.displayName
  };
}
function _temp5$4(s_3) {
  return s_3.supportedModels;
}
function _temp4$4(s_2) {
  return s_2.setCodexThinking;
}
function _temp3$8(s_1) {
  return s_1.codexThinking;
}
function _temp2$e(s_0) {
  return s_0.setCodexModel;
}
function _temp$f(s) {
  return s.codexModel;
}
const rosterLine = (names) => names ? names.join(" · ") || "Không" : "";
function ToolsGroup(t0) {
  const $ = compilerRuntimeExports.c(16);
  const {
    project,
    active
  } = t0;
  const roster = useCodexRoster(project?.id, active);
  let t1;
  if ($[0] !== roster) {
    t1 = roster && roster.filter(_temp9$2).map(_temp0$2);
    $[0] = roster;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const names = t1;
  let t2;
  if ($[2] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "lbl-row", children: /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "Máy chủ MCP" }) });
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  let t3;
  if ($[3] !== names) {
    t3 = rosterLine(names);
    $[3] = names;
    $[4] = t3;
  } else {
    t3 = $[4];
  }
  let t4;
  if ($[5] !== t3) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "info", children: [
      t2,
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Facts, { text: t3 }) })
    ] });
    $[5] = t3;
    $[6] = t4;
  } else {
    t4 = $[6];
  }
  let t5;
  if ($[7] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ctl", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "reset-link", onClick: _temp1, children: "~/.codex/config.toml ↗" }) });
    $[7] = t5;
  } else {
    t5 = $[7];
  }
  let t6;
  if ($[8] !== t4) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "set-row cfg-row", children: [
      t4,
      t5
    ] });
    $[8] = t4;
    $[9] = t6;
  } else {
    t6 = $[9];
  }
  const t7 = project?.id;
  let t8;
  if ($[10] !== active || $[11] !== t7) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx(PluginsRow, { engine: "codex", projectId: t7, active });
    $[10] = active;
    $[11] = t7;
    $[12] = t8;
  } else {
    t8 = $[12];
  }
  let t9;
  if ($[13] !== t6 || $[14] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsxs(SetGroup, { label: "Công cụ", children: [
      t6,
      t8
    ] });
    $[13] = t6;
    $[14] = t8;
    $[15] = t9;
  } else {
    t9 = $[15];
  }
  return t9;
}
function _temp1() {
  return void api$8.openCodexConfig();
}
function _temp0$2(s_0) {
  return s_0.name;
}
function _temp9$2(s) {
  return s.source !== "project";
}
function PrivacyGroup() {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsx(SetGroup, { label: "Quyền riêng tư", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(SettingRow, { label: "Gửi tới OpenAI", teach: CODEX_PRIVACY_TEACH, consq: CODEX_PRIVACY_SENT, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("a", { className: "lnk", href: OPENAI_TERMS_URL, target: "_blank", rel: "noreferrer", children: "Điều khoản ↗" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FactDot, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx("a", { className: "lnk", href: OPENAI_PRIVACY_URL, target: "_blank", rel: "noreferrer", children: "Quyền riêng tư ↗" })
    ] }) });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
}
function CodexDefaults(t0) {
  const $ = compilerRuntimeExports.c(7);
  const {
    project,
    active
  } = t0;
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx(NewSessionRows$1, {});
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  let t2;
  if ($[1] !== active || $[2] !== project) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx(ToolsGroup, { project, active });
    $[1] = active;
    $[2] = project;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  let t3;
  if ($[4] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx(PrivacyGroup, {});
    $[4] = t3;
  } else {
    t3 = $[4];
  }
  let t4;
  if ($[5] !== t2) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t1,
      t2,
      t3
    ] });
    $[5] = t2;
    $[6] = t4;
  } else {
    t4 = $[6];
  }
  return t4;
}
const SIGN_IN_STATES = /* @__PURE__ */ new Set(["signed-out", "rejected"]);
function LeadRow(t0) {
  const $ = compilerRuntimeExports.c(5);
  const {
    auth
  } = t0;
  if (auth?.state === "ready") {
    let t12;
    if ($[0] !== auth) {
      t12 = /* @__PURE__ */ jsxRuntimeExports.jsx(AccountRow, { auth });
      $[0] = auth;
      $[1] = t12;
    } else {
      t12 = $[1];
    }
    return t12;
  }
  if (auth && SIGN_IN_STATES.has(auth.state)) {
    let t12;
    if ($[2] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t12 = /* @__PURE__ */ jsxRuntimeExports.jsx(SignInRow$1, {});
      $[2] = t12;
    } else {
      t12 = $[2];
    }
    return t12;
  }
  let t1;
  if ($[3] !== auth) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx(StatusRow, { auth });
    $[3] = auth;
    $[4] = t1;
  } else {
    t1 = $[4];
  }
  return t1;
}
function CodexPanel(t0) {
  const $ = compilerRuntimeExports.c(22);
  const {
    project,
    active
  } = t0;
  const auth = useStore(_temp$e);
  const loadEngineAuth = useStore(_temp2$d);
  let t1;
  let t2;
  if ($[0] !== active || $[1] !== loadEngineAuth) {
    t1 = () => {
      if (active) {
        loadEngineAuth(void 0, "codex");
      }
    };
    t2 = [loadEngineAuth, active];
    $[0] = active;
    $[1] = loadEngineAuth;
    $[2] = t1;
    $[3] = t2;
  } else {
    t1 = $[2];
    t2 = $[3];
  }
  reactExports.useEffect(t1, t2);
  useEngineRecheck(true, active);
  if (auth?.state === "missing") {
    let t32;
    if ($[4] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t32 = /* @__PURE__ */ jsxRuntimeExports.jsx(EngineHead, { engine: "codex" });
      $[4] = t32;
    } else {
      t32 = $[4];
    }
    let t42;
    if ($[5] !== auth) {
      t42 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        t32,
        /* @__PURE__ */ jsxRuntimeExports.jsx(InstallRows, { auth })
      ] });
      $[5] = auth;
      $[6] = t42;
    } else {
      t42 = $[6];
    }
    return t42;
  }
  let t3;
  if ($[7] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx(EngineHead, { engine: "codex" });
    $[7] = t3;
  } else {
    t3 = $[7];
  }
  let t4;
  let t5;
  if ($[8] !== auth) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx(LeadRow, { auth });
    t5 = auth && /* @__PURE__ */ jsxRuntimeExports.jsx(DownloadRow, { auth });
    $[8] = auth;
    $[9] = t4;
    $[10] = t5;
  } else {
    t4 = $[9];
    t5 = $[10];
  }
  let t6;
  if ($[11] !== auth) {
    t6 = auth && /* @__PURE__ */ jsxRuntimeExports.jsx(VersionRow, { auth });
    $[11] = auth;
    $[12] = t6;
  } else {
    t6 = $[12];
  }
  let t7;
  if ($[13] !== active || $[14] !== project) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx(CodexDefaults, { project, active });
    $[13] = active;
    $[14] = project;
    $[15] = t7;
  } else {
    t7 = $[15];
  }
  let t8;
  if ($[16] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx(CascadeNote, { children: NOT_ENDORSED });
    $[16] = t8;
  } else {
    t8 = $[16];
  }
  let t9;
  if ($[17] !== t4 || $[18] !== t5 || $[19] !== t6 || $[20] !== t7) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t3,
      t4,
      t5,
      t6,
      t7,
      t8
    ] });
    $[17] = t4;
    $[18] = t5;
    $[19] = t6;
    $[20] = t7;
    $[21] = t9;
  } else {
    t9 = $[21];
  }
  return t9;
}
function _temp2$d(s_0) {
  return s_0.loadEngineAuth;
}
function _temp$e(s) {
  return s.engineAuth.codex;
}
function AgyStatusRow(t0) {
  const $ = compilerRuntimeExports.c(10);
  const {
    auth
  } = t0;
  let t1;
  if ($[0] !== auth) {
    t1 = engineReason(auth);
    $[0] = auth;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  let t2;
  if ($[2] !== auth.state) {
    t2 = engineStateWord("antigravity", auth.state);
    $[2] = auth.state;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  let t3;
  if ($[4] !== t2) {
    t3 = [t2];
    $[4] = t2;
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  let t4;
  if ($[6] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx(CheckAgain, { engine: "antigravity" });
    $[6] = t4;
  } else {
    t4 = $[6];
  }
  let t5;
  if ($[7] !== t1 || $[8] !== t3) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Trạng thái", teach: t1, lines: t3, ctl: t4 });
    $[7] = t1;
    $[8] = t3;
    $[9] = t5;
  } else {
    t5 = $[9];
  }
  return t5;
}
function SignInRow(t0) {
  const $ = compilerRuntimeExports.c(12);
  const {
    auth
  } = t0;
  const openSignIn = useStore(_temp$d);
  const signedIn = auth.state === "ready";
  let t1;
  if ($[0] !== auth || $[1] !== signedIn) {
    t1 = signedIn ? payLong(auth) : void 0;
    $[0] = auth;
    $[1] = signedIn;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  let t2;
  if ($[3] !== t1) {
    t2 = [t1];
    $[3] = t1;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  let t3;
  if ($[5] !== auth.state || $[6] !== openSignIn || $[7] !== signedIn) {
    t3 = signedIn ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "prov-state", children: "đã đăng nhập" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn sm", onClick: () => openSignIn("settings", {
        engine: "antigravity",
        signOut: true
      }), children: "Đăng xuất…" })
    ] }) : auth.state === "signed-out" && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn sm", onClick: () => openSignIn("settings", {
      engine: "antigravity"
    }), children: "Đăng nhập…" });
    $[5] = auth.state;
    $[6] = openSignIn;
    $[7] = signedIn;
    $[8] = t3;
  } else {
    t3 = $[8];
  }
  let t4;
  if ($[9] !== t2 || $[10] !== t3) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Tài khoản Google", teach: "Đăng nhập thông qua Antigravity CLI. Mipec ShanFlow không bao giờ đọc thông tin đăng nhập mà nó lưu giữ.", lines: t2, ctl: t3 });
    $[9] = t2;
    $[10] = t3;
    $[11] = t4;
  } else {
    t4 = $[11];
  }
  return t4;
}
function _temp$d(s) {
  return s.openSignIn;
}
function SetUpControls() {
  const $ = compilerRuntimeExports.c(3);
  const openSignIn = useStore(_temp2$c);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsx("a", { className: "lnk", href: AGY_INSTALL_URL, target: "_blank", rel: "noreferrer", children: "Hướng dẫn cài đặt ↗" });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  let t1;
  if ($[1] !== openSignIn) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t0,
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn sm", onClick: () => openSignIn("settings", {
        engine: "antigravity"
      }), children: "Thiết lập…" })
    ] });
    $[1] = openSignIn;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  return t1;
}
function _temp2$c(s) {
  return s.openSignIn;
}
function AgyCliRow(t0) {
  const $ = compilerRuntimeExports.c(7);
  const {
    auth
  } = t0;
  const {
    binary
  } = auth;
  if (!binary) {
    let t12;
    if ($[0] !== auth.state) {
      t12 = auth.state === "missing" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Antigravity CLI", teach: "Công cụ `agy` của Google, được cài đặt trên máy tính này.", ctl: /* @__PURE__ */ jsxRuntimeExports.jsx(SetUpControls, {}) }) : null;
      $[0] = auth.state;
      $[1] = t12;
    } else {
      t12 = $[1];
    }
    return t12;
  }
  const t1 = `Công cụ \`agy\` của Google, tại ${binary.path}`;
  let t2;
  if ($[2] !== binary.version) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "prov-state", children: [
      "đã cài đặt · ",
      binary.version
    ] });
    $[2] = binary.version;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  let t3;
  if ($[4] !== t1 || $[5] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Antigravity CLI", teach: t1, ctl: t2 });
    $[4] = t1;
    $[5] = t2;
    $[6] = t3;
  } else {
    t3 = $[6];
  }
  return t3;
}
const log$b = trace("settings");
const STATUS_STATES = /* @__PURE__ */ new Set(["unknown", "unsupported", "cant-start", "missing", "signed-out"]);
const EFFORTS = EFFORT_OPTIONS.filter((o) => capsOf("antigravity").efforts.includes(o.value));
function NewSessionRows() {
  const $ = compilerRuntimeExports.c(37);
  const model = useStore(_temp$c);
  const setModel = useStore(_temp2$b);
  const thinking = useStore(_temp3$7);
  const setThinking = useStore(_temp4$3);
  const supportedModels = useStore(_temp5$3);
  let T0;
  let T1;
  let t0;
  let t1;
  let t2;
  let t3;
  let t4;
  let t5;
  let t6;
  let t7;
  if ($[0] !== model || $[1] !== setModel || $[2] !== supportedModels) {
    const models = engineModels(supportedModels, "antigravity").map(_temp6$1);
    const value = listedModel(model, supportedModels);
    T1 = SetGroup;
    t7 = "Phiên mới";
    T0 = SettingRow;
    t5 = "Mô hình";
    t6 = "Các phiên Antigravity mới sẽ bắt đầu với mô hình này, trừ khi dự án có ghi đè riêng. Danh sách này lấy từ Gemini.";
    t0 = "cascade-pick";
    t1 = value;
    t2 = "Mô hình mặc định của Antigravity";
    if ($[13] !== setModel) {
      t3 = (e) => {
        log$b("write", {
          scope: "app",
          key: "antigravityModel",
          value: e.target.value
        });
        setModel(e.target.value);
      };
      $[13] = setModel;
      $[14] = t3;
    } else {
      t3 = $[14];
    }
    t4 = withCurrent(models, value).map(_temp7$1);
    $[0] = model;
    $[1] = setModel;
    $[2] = supportedModels;
    $[3] = T0;
    $[4] = T1;
    $[5] = t0;
    $[6] = t1;
    $[7] = t2;
    $[8] = t3;
    $[9] = t4;
    $[10] = t5;
    $[11] = t6;
    $[12] = t7;
  } else {
    T0 = $[3];
    T1 = $[4];
    t0 = $[5];
    t1 = $[6];
    t2 = $[7];
    t3 = $[8];
    t4 = $[9];
    t5 = $[10];
    t6 = $[11];
    t7 = $[12];
  }
  let t8;
  if ($[15] !== t0 || $[16] !== t1 || $[17] !== t2 || $[18] !== t3 || $[19] !== t4) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx("select", { className: t0, value: t1, "aria-label": t2, onChange: t3, children: t4 });
    $[15] = t0;
    $[16] = t1;
    $[17] = t2;
    $[18] = t3;
    $[19] = t4;
    $[20] = t8;
  } else {
    t8 = $[20];
  }
  let t9;
  if ($[21] !== T0 || $[22] !== t5 || $[23] !== t6 || $[24] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsx(T0, { label: t5, teach: t6, children: t8 });
    $[21] = T0;
    $[22] = t5;
    $[23] = t6;
    $[24] = t8;
    $[25] = t9;
  } else {
    t9 = $[25];
  }
  let t10;
  if ($[26] !== setThinking) {
    t10 = (e_0) => {
      log$b("write", {
        scope: "app",
        key: "antigravityThinking",
        value: e_0.target.value
      });
      setThinking(e_0.target.value);
    };
    $[26] = setThinking;
    $[27] = t10;
  } else {
    t10 = $[27];
  }
  let t11;
  if ($[28] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t11 = EFFORTS.map(_temp8$1);
    $[28] = t11;
  } else {
    t11 = $[28];
  }
  let t12;
  if ($[29] !== t10 || $[30] !== thinking) {
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsx(SettingRow, { label: "Mức nỗ lực", teach: "Mức độ suy luận mỗi lượt cho các phiên Antigravity mới, trừ khi dự án có ghi đè riêng.", children: /* @__PURE__ */ jsxRuntimeExports.jsx("select", { className: "cascade-pick", value: thinking, "aria-label": "Mức suy luận mặc định của Antigravity", onChange: t10, children: t11 }) });
    $[29] = t10;
    $[30] = thinking;
    $[31] = t12;
  } else {
    t12 = $[31];
  }
  let t13;
  if ($[32] !== T1 || $[33] !== t12 || $[34] !== t7 || $[35] !== t9) {
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsxs(T1, { label: t7, children: [
      t9,
      t12
    ] });
    $[32] = T1;
    $[33] = t12;
    $[34] = t7;
    $[35] = t9;
    $[36] = t13;
  } else {
    t13 = $[36];
  }
  return t13;
}
function _temp8$1(o) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: o.value, children: o.label }, o.value);
}
function _temp7$1(m_0) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: m_0.value, children: m_0.label }, m_0.value);
}
function _temp6$1(m) {
  return {
    value: m.value,
    label: m.displayName
  };
}
function _temp5$3(s_3) {
  return s_3.supportedModels;
}
function _temp4$3(s_2) {
  return s_2.setAntigravityThinking;
}
function _temp3$7(s_1) {
  return s_1.antigravityThinking ?? AGY_DEFAULT_THINKING;
}
function _temp2$b(s_0) {
  return s_0.setAntigravityModel;
}
function _temp$c(s) {
  return s.antigravityModel ?? AGY_DEFAULT_MODEL;
}
function AntigravityPanel(t0) {
  const $ = compilerRuntimeExports.c(16);
  const {
    active
  } = t0;
  const auth = useStore(_temp9$1);
  const loadEngineAuth = useStore(_temp0$1);
  let t1;
  let t2;
  if ($[0] !== active || $[1] !== loadEngineAuth) {
    t1 = () => {
      if (active) {
        loadEngineAuth(void 0, "antigravity");
      }
    };
    t2 = [loadEngineAuth, active];
    $[0] = active;
    $[1] = loadEngineAuth;
    $[2] = t1;
    $[3] = t2;
  } else {
    t1 = $[2];
    t2 = $[3];
  }
  reactExports.useEffect(t1, t2);
  useEngineRecheck(false, active);
  if (!auth) {
    return null;
  }
  let t3;
  if ($[4] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx(EngineHead, { engine: "antigravity" });
    $[4] = t3;
  } else {
    t3 = $[4];
  }
  let t4;
  if ($[5] !== auth) {
    t4 = STATUS_STATES.has(auth.state) && /* @__PURE__ */ jsxRuntimeExports.jsx(AgyStatusRow, { auth });
    $[5] = auth;
    $[6] = t4;
  } else {
    t4 = $[6];
  }
  let t5;
  let t6;
  if ($[7] !== auth) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx(SignInRow, { auth });
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx(AgyCliRow, { auth });
    $[7] = auth;
    $[8] = t5;
    $[9] = t6;
  } else {
    t5 = $[8];
    t6 = $[9];
  }
  let t7;
  let t8;
  if ($[10] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx(NewSessionRows, {});
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx(CascadeNote, { children: "Mipec ShanFlow không được tạo bởi hay xác nhận bởi Google." });
    $[10] = t7;
    $[11] = t8;
  } else {
    t7 = $[10];
    t8 = $[11];
  }
  let t9;
  if ($[12] !== t4 || $[13] !== t5 || $[14] !== t6) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t3,
      t4,
      t5,
      t6,
      t7,
      t8
    ] });
    $[12] = t4;
    $[13] = t5;
    $[14] = t6;
    $[15] = t9;
  } else {
    t9 = $[15];
  }
  return t9;
}
function _temp0$1(s_0) {
  return s_0.loadEngineAuth;
}
function _temp9$1(s) {
  return s.engineAuth.antigravity;
}
const api$7 = window.api;
const log$a = trace("settings");
const LABEL = "Điều khiển máy tính";
function ComputerUseRow() {
  const $ = compilerRuntimeExports.c(5);
  const [on, setOn] = reactExports.useState(false);
  let t0;
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = () => {
      api$7.getSettings().then((s) => setOn(s.computerUse === "on"));
    };
    t1 = [];
    $[0] = t0;
    $[1] = t1;
  } else {
    t0 = $[0];
    t1 = $[1];
  }
  reactExports.useEffect(t0, t1);
  if (api$7.platform === "linux") {
    return null;
  }
  let t2;
  if ($[2] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = (next) => {
      log$a("write", {
        scope: "app",
        key: "computerUse",
        value: next
      });
      setOn(next);
      api$7.saveSettings({
        computerUse: next ? "on" : "off"
      });
    };
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  const change = t2;
  let t3;
  if ($[3] !== on) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx(SettingRow, { label: LABEL, teach: "Cho phép agent xem màn hình và dùng chuột, bàn phím, chỉ trong những ứng dụng bạn cấp phép cho từng phiên.", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { ariaLabel: LABEL, on, onChange: change }) });
    $[3] = on;
    $[4] = t3;
  } else {
    t3 = $[4];
  }
  return t3;
}
const log$9 = trace("settings");
const MODE_SEG = [{
  value: "default",
  label: "Hỏi trước"
}, {
  value: "acceptEdits",
  label: "Chấp nhận chỉnh sửa"
}, {
  value: "plan",
  label: "Lập kế hoạch"
}, {
  value: "auto",
  label: "Tự động"
}, {
  value: "bypass",
  label: "Bỏ qua kiểm tra"
}];
const CODEX_AUTO_TEACH = "Trong các phiên Codex, trình kiểm duyệt của Codex sẽ tự quyết định và không hỏi bạn.";
const modeTeach = (codex) => `${codex ? "Mọi engine đều chung một câu hỏi: nó được phép làm gì mà không cần hỏi? " : ""}Hỏi trước sẽ xác nhận mọi hành động có tác động. Chấp nhận chỉnh sửa tự động phê duyệt việc ghi tệp. Lập kế hoạch phác thảo kế hoạch trước${codex ? " — Codex không có tùy chọn này, nên các phiên Codex bắt đầu ở chế độ Hỏi trước" : ""}. Tự động cho phép bộ phân loại an toàn phê duyệt các lệnh thông thường và chỉ hỏi bạn với các lệnh rủi ro — kèm lý do hiển thị. Bỏ qua kiểm tra sẽ bỏ qua mọi bước kiểm tra.${codex ? ` ${CODEX_AUTO_TEACH}` : ""}`;
function PermissionsPanel() {
  const $ = compilerRuntimeExports.c(21);
  const mode = useStore(_temp$b);
  const setMode = useStore(_temp2$a);
  const codex = useStore(codexOffered);
  let t0;
  if ($[0] !== codex) {
    t0 = modeTeach(codex);
    $[0] = codex;
    $[1] = t0;
  } else {
    t0 = $[1];
  }
  let t1;
  if ($[2] !== setMode) {
    t1 = (v) => {
      log$9("write", {
        scope: "app",
        key: "permissionMode",
        value: v
      });
      setMode(v);
    };
    $[2] = setMode;
    $[3] = t1;
  } else {
    t1 = $[3];
  }
  let t2;
  if ($[4] !== mode || $[5] !== t1) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx(Seg, { ariaLabel: "Chế độ cấp quyền mặc định", options: MODE_SEG, value: mode, onChange: t1 });
    $[4] = mode;
    $[5] = t1;
    $[6] = t2;
  } else {
    t2 = $[6];
  }
  let t3;
  if ($[7] !== t0 || $[8] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx(SettingRow, { label: "Chế độ cấp quyền mặc định", teach: t0, consq: "Bỏ qua kiểm tra sẽ bỏ qua mọi bước xác nhận — hãy cân nhắc kỹ khi dùng.", children: t2 });
    $[7] = t0;
    $[8] = t2;
    $[9] = t3;
  } else {
    t3 = $[9];
  }
  let t4;
  if ($[10] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx(ComputerUseRow, {});
    $[10] = t4;
  } else {
    t4 = $[10];
  }
  let t5;
  if ($[11] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx(SettingRow, { label: "Hỏi trước khi gửi tới phiên khác", teach: "Áp dụng cho mọi chế độ, mọi engine — kể cả Chấp nhận chỉnh sửa, Tự động hay Bỏ qua kiểm tra. Hai ngoại lệ hiển thị rõ: phiên bạn tin cậy (thẻ tin cậy ở khung soạn thảo) và các phiên lồng bên trong chính phiên đó.", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "prov-state", children: "trừ khi được tin cậy" }) });
    $[11] = t5;
  } else {
    t5 = $[11];
  }
  let t6;
  if ($[12] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsxs(SetGroup, { label: "Luôn bật", children: [
      t5,
      /* @__PURE__ */ jsxRuntimeExports.jsx(SettingRow, { label: "Đánh dấu các hành động có tính phá hủy", teach: "Các thao tác gửi dữ liệu mạng, xóa và push sẽ có giao diện nổi bật riêng trong luồng trước khi bạn phê duyệt.", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "prov-state", children: "mọi chế độ" }) })
    ] });
    $[12] = t6;
  } else {
    t6 = $[12];
  }
  let t7;
  if ($[13] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "theo từng dự án" });
    $[13] = t7;
  } else {
    t7 = $[13];
  }
  let t8;
  if ($[14] !== codex) {
    t8 = codex && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      " ",
      "Các quy tắc “Luôn cho phép ở mọi nơi” trước đây của Codex nằm trong ~/.codex/rules/default.rules, áp dụng cho mọi dự án. Hãy xóa chúng tại đó; các luồng Codex mới sẽ nhận thay đổi sau khi ứng dụng khởi động lại."
    ] });
    $[14] = codex;
    $[15] = t8;
  } else {
    t8 = $[15];
  }
  let t9;
  if ($[16] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsxs(CascadeNote, { children: [
      "Hộp thoại cấp quyền chỉ cho phép một lần, lượt này hoặc phiên này; nó không lưu lại. Các quy tắc đã lưu trước đây được ghi nhớ ",
      t7,
      ". Open the Project scope to see and remove them.",
      t8
    ] });
    $[16] = t8;
    $[17] = t9;
  } else {
    t9 = $[17];
  }
  let t10;
  if ($[18] !== t3 || $[19] !== t9) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t3,
      t4,
      t6,
      t9
    ] });
    $[18] = t3;
    $[19] = t9;
    $[20] = t10;
  } else {
    t10 = $[20];
  }
  return t10;
}
function _temp2$a(s_0) {
  return s_0.setPermissionMode;
}
function _temp$b(s) {
  return s.permissionMode;
}
const GROUP_TITLE = {
  app: "Ứng dụng",
  navigation: "Điều hướng & phiên",
  thread: "Luồng & thẻ quyết định",
  composer: "Khung soạn thảo",
  panels: "Bảng bên",
  lists: "Danh sách, menu & biểu mẫu",
  viewers: "Trình xem & đánh giá",
  terminal: "Terminal",
  browser: "Trình duyệt",
  window: "Khung thời gian"
};
const WORDS = [[/⌘|\bcommand\b/g, " cmd "], [/⌃|\bcontrol\b/g, " ctrl "], [/⌥|\boption\b|\bopt\b/g, " alt "], [/⇧/g, " shift "], [/⏎|\breturn\b/g, " enter "], [/\bescape\b/g, " esc "], [/−/g, "-"], [/\+(?=.)/g, " "]];
function searchText(s) {
  let out = s.toLowerCase();
  for (const [re, to] of WORDS) out = out.replace(re, to);
  return out.replace(/\s+/g, " ").trim();
}
function keysOf(def, p, show) {
  const chords = chordsFor(def, p);
  if (chords.length) return [...new Set(chords.map(show))];
  return def.gesture ? [def.gesture[p]] : [];
}
function haystack(def) {
  const keys = ["mac", "win"].flatMap((p) => keysOf(def, p, (c) => formatChord(c, p)));
  return searchText([def.label, ...def.synonyms ?? [], ...keys].join(" "));
}
function shortcutSections(p, show) {
  const groups = /* @__PURE__ */ new Map();
  for (const def of SHORTCUTS) {
    const keys = keysOf(def, p, show);
    if (def.unlisted || !keys.length) continue;
    const rows = groups.get(def.group) ?? [];
    rows.push({
      id: def.id,
      label: def.label,
      keys,
      hay: haystack(def)
    });
    groups.set(def.group, rows);
  }
  return [...groups].map(([group, rows]) => ({
    group,
    title: GROUP_TITLE[group],
    rows
  }));
}
function KeyChips(t0) {
  const $ = compilerRuntimeExports.c(4);
  const {
    keys
  } = t0;
  let t1;
  if ($[0] !== keys) {
    t1 = keys.map(_temp$a);
    $[0] = keys;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  let t2;
  if ($[2] !== t1) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: t1 });
    $[2] = t1;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  return t2;
}
function _temp$a(k, i) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(reactExports.Fragment, { children: [
    i > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sc-sep", children: "·" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "kbd", children: k })
  ] }, k);
}
function Section(t0) {
  const $ = compilerRuntimeExports.c(10);
  const {
    s
  } = t0;
  let t1;
  if ($[0] !== s.title) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx(SideLbl, { children: s.title });
    $[0] = s.title;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  let t2;
  if ($[2] !== s.rows) {
    t2 = s.rows.map(_temp2$9);
    $[2] = s.rows;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  let t3;
  if ($[4] !== s.group) {
    t3 = s.group === "browser" && /* @__PURE__ */ jsxRuntimeExports.jsxs(CascadeNote, { children: [
      "Trên một trang, ",
      chordLabel("newInPanel"),
      " mở trang mới. ",
      chordLabel("close"),
      ", ",
      chordLabel("rail.slots"),
      " ",
      "và ",
      chordLabel("recent"),
      " vẫn thuộc về ứng dụng."
    ] });
    $[4] = s.group;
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
function _temp2$9(r) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "set-row sc-row", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "info", children: /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: r.label }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ctl", children: /* @__PURE__ */ jsxRuntimeExports.jsx(KeyChips, { keys: r.keys }) })
  ] }, r.id);
}
function ShortcutsPanel(t0) {
  const $ = compilerRuntimeExports.c(24);
  const {
    active
  } = t0;
  const [query, setQuery] = reactExports.useState("");
  const inputRef = reactExports.useRef(null);
  const request = useStore(_temp3$6);
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = shortcutSections(platform(), keyText);
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  const sections = t1;
  const q = searchText(query);
  let t2;
  if ($[1] !== active) {
    t2 = () => {
      if (active) {
        inputRef.current?.focus();
      }
    };
    $[1] = active;
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  let t3;
  if ($[3] !== active || $[4] !== request) {
    t3 = [active, request];
    $[3] = active;
    $[4] = request;
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  reactExports.useEffect(t2, t3);
  const visible = sections.map((s_0) => ({
    ...s_0,
    rows: s_0.rows.filter((r) => r.hay.includes(q))
  })).filter(_temp4$2);
  let t4;
  let t5;
  if ($[6] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t4 = () => setQuery("");
    t5 = chordLabel("palette");
    $[6] = t4;
    $[7] = t5;
  } else {
    t4 = $[6];
    t5 = $[7];
  }
  let t6;
  if ($[8] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t6 = (e) => setQuery(e.target.value);
    $[8] = t6;
  } else {
    t6 = $[8];
  }
  let t7;
  if ($[9] !== query) {
    t7 = (e_0) => {
      if (e_0.key === "Escape" && query && !isComposing(e_0)) {
        e_0.preventDefault();
        e_0.stopPropagation();
        setQuery("");
      }
    };
    $[9] = query;
    $[10] = t7;
  } else {
    t7 = $[10];
  }
  let t8;
  if ($[11] !== query || $[12] !== t7) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx(FilterField, { icon: true, className: "sc-search", ref: inputRef, onClear: t4, placeholder: `Lọc theo tên hoặc phím, ví dụ: “review”, “${t5}”`, "aria-label": "Lọc phím tắt", value: query, onChange: t6, onKeyDown: t7 });
    $[11] = query;
    $[12] = t7;
    $[13] = t8;
  } else {
    t8 = $[13];
  }
  const t9 = visible.map(_temp5$2);
  let t10;
  if ($[14] !== query || $[15] !== visible.length) {
    t10 = visible.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "sc-empty", children: [
      "Không có phím tắt nào khớp với “",
      query.trim(),
      "”."
    ] });
    $[14] = query;
    $[15] = visible.length;
    $[16] = t10;
  } else {
    t10 = $[16];
  }
  let t11;
  if ($[17] !== q) {
    t11 = !q && /* @__PURE__ */ jsxRuntimeExports.jsx(CascadeNote, { children: "Chưa thể thay đổi phím tắt." });
    $[17] = q;
    $[18] = t11;
  } else {
    t11 = $[18];
  }
  let t12;
  if ($[19] !== t10 || $[20] !== t11 || $[21] !== t8 || $[22] !== t9) {
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t8,
      t9,
      t10,
      t11
    ] });
    $[19] = t10;
    $[20] = t11;
    $[21] = t8;
    $[22] = t9;
    $[23] = t12;
  } else {
    t12 = $[23];
  }
  return t12;
}
function _temp5$2(s_2) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { s: s_2 }, s_2.group);
}
function _temp4$2(s_1) {
  return s_1.rows.length > 0;
}
function _temp3$6(s) {
  return s.settingsRequest;
}
const SCOPE_LABEL = {
  user: "Cá nhân",
  system: "Built-in",
  admin: "Tổ chức",
  repo: "Dự án"
};
const groupOf = (s) => s.plugin ? `Plugin — ${s.plugin}` : SCOPE_LABEL[s.scope];
function EngineAppSkills(t0) {
  const $ = compilerRuntimeExports.c(25);
  const {
    engine,
    active
  } = t0;
  let t1;
  let t2;
  if ($[0] !== engine) {
    t1 = () => window.api.appEngineSkills(engine);
    t2 = (path, on) => window.api.setAppEngineSkillEnabled(engine, path, on);
    $[0] = engine;
    $[1] = t1;
    $[2] = t2;
  } else {
    t1 = $[1];
    t2 = $[2];
  }
  const sw = useSkillSwitches(active ? engine : void 0, active, t1, t2);
  let list;
  let t3;
  if ($[3] !== sw.skills) {
    list = sw.skills ?? [];
    t3 = new Set(list.map(groupOf));
    $[3] = sw.skills;
    $[4] = list;
    $[5] = t3;
  } else {
    list = $[4];
    t3 = $[5];
  }
  let t4;
  if ($[6] !== t3) {
    t4 = [...t3];
    $[6] = t3;
    $[7] = t4;
  } else {
    t4 = $[7];
  }
  const groups = t4;
  const t5 = `Các phiên ${ENGINE_NAME[engine]}`;
  let t6;
  if ($[8] !== list) {
    t6 = list.some(_temp$9) ? {
      sub: "áp dụng cho mọi dự án"
    } : {};
    $[8] = list;
    $[9] = t6;
  } else {
    t6 = $[9];
  }
  let t7;
  if ($[10] !== engine || $[11] !== t5 || $[12] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx(EngLbl, { engine, text: t5, ...t6 });
    $[10] = engine;
    $[11] = t5;
    $[12] = t6;
    $[13] = t7;
  } else {
    t7 = $[13];
  }
  let t8;
  if ($[14] !== list.length || $[15] !== sw.skills) {
    t8 = sw.skills && list.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "set-row cfg-row", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "info", children: /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "Chưa có kỹ năng nào" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ctl" })
    ] });
    $[14] = list.length;
    $[15] = sw.skills;
    $[16] = t8;
  } else {
    t8 = $[16];
  }
  let t9;
  if ($[17] !== groups || $[18] !== list || $[19] !== sw) {
    t9 = groups.map((g) => /* @__PURE__ */ jsxRuntimeExports.jsxs(reactExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SideLbl, { children: g }),
      list.filter((s_0) => groupOf(s_0) === g).map((s_1) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "set-row skill-row", "data-tip": s_1.description, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "info", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: s_1.name }),
          sw.unsaved === s_1.path && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { role: "alert", children: "chưa lưu" })
        ] }),
        s_1.readOnly ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ctl" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ctl", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { ariaLabel: s_1.name, on: sw.isOn(s_1), onChange: () => sw.toggle(s_1) }) })
      ] }, s_1.path))
    ] }, g));
    $[17] = groups;
    $[18] = list;
    $[19] = sw;
    $[20] = t9;
  } else {
    t9 = $[20];
  }
  let t10;
  if ($[21] !== t7 || $[22] !== t8 || $[23] !== t9) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t7,
      t8,
      t9
    ] });
    $[21] = t7;
    $[22] = t8;
    $[23] = t9;
    $[24] = t10;
  } else {
    t10 = $[24];
  }
  return t10;
}
function _temp$9(s) {
  return !s.readOnly;
}
function SkillGroup(t0) {
  const $ = compilerRuntimeExports.c(7);
  const {
    label,
    list
  } = t0;
  if (list.length === 0) {
    return null;
  }
  let t1;
  if ($[0] !== label) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx(SideLbl, { children: label });
    $[0] = label;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  let t2;
  if ($[2] !== list) {
    t2 = list.map(_temp$8);
    $[2] = list;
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
function _temp$8(s) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "set-row skill-row", "data-tip": s.description, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "info", children: /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: s.plugin ? s.name.slice(s.plugin.length + 1) : s.name }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ctl" })
  ] }, s.name);
}
function AppSkillsPanel(t0) {
  const $ = compilerRuntimeExports.c(24);
  const {
    project,
    active
  } = t0;
  const engines = useStore(useShallow(_temp3$5));
  const showEngines = engines.length > 0;
  const openSettings = useStore(_temp4$1);
  const [user, setUser] = reactExports.useState(null);
  const plugins = pluginSkills(rosterOf(usePluginRead("claude", project?.id, active)));
  let t1;
  let t2;
  if ($[0] !== active) {
    t1 = () => {
      if (active) {
        window.api.listUserSkills().then((items) => setUser(fromPalette(items)));
      }
    };
    t2 = [active];
    $[0] = active;
    $[1] = t1;
    $[2] = t2;
  } else {
    t1 = $[1];
    t2 = $[2];
  }
  reactExports.useEffect(t1, t2);
  const pluginNames = [...new Set(plugins.flatMap(_temp5$1))];
  let t3;
  if ($[3] !== showEngines) {
    t3 = showEngines && /* @__PURE__ */ jsxRuntimeExports.jsx(EngLbl, { engine: "claude", text: "Các phiên Claude" });
    $[3] = showEngines;
    $[4] = t3;
  } else {
    t3 = $[4];
  }
  let t4;
  if ($[5] !== openSettings || $[6] !== project) {
    t4 = project && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "set-row", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "info", children: /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "Trọng tâm kỹ năng" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ctl", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResetLink, { label: "Chọn theo dự án ↗", onClick: () => openSettings("skillsproj") }) })
    ] });
    $[5] = openSettings;
    $[6] = project;
    $[7] = t4;
  } else {
    t4 = $[7];
  }
  const t5 = user && user.length === 0 && plugins.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "set-row cfg-row", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "info", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "Chưa có kỹ năng nào" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "~/.claude/skills" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ctl" })
  ] });
  let t6;
  if ($[8] !== user) {
    t6 = user ?? [];
    $[8] = user;
    $[9] = t6;
  } else {
    t6 = $[9];
  }
  let t7;
  if ($[10] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx(SkillGroup, { label: "Cá nhân — ~/.claude/skills", list: t6 });
    $[10] = t6;
    $[11] = t7;
  } else {
    t7 = $[11];
  }
  const t8 = pluginNames.map((name) => /* @__PURE__ */ jsxRuntimeExports.jsx(SkillGroup, { label: `Plugin — ${name}`, list: plugins.filter((s_2) => s_2.plugin === name) }, name));
  let t9;
  if ($[12] !== active || $[13] !== engines) {
    let t102;
    if ($[15] !== active) {
      t102 = (e_0) => /* @__PURE__ */ jsxRuntimeExports.jsx(EngineAppSkills, { engine: e_0, active }, e_0);
      $[15] = active;
      $[16] = t102;
    } else {
      t102 = $[16];
    }
    t9 = engines.map(t102);
    $[12] = active;
    $[13] = engines;
    $[14] = t9;
  } else {
    t9 = $[14];
  }
  let t10;
  if ($[17] !== t3 || $[18] !== t4 || $[19] !== t5 || $[20] !== t7 || $[21] !== t8 || $[22] !== t9) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t3,
      t4,
      t5,
      t7,
      t8,
      t9
    ] });
    $[17] = t3;
    $[18] = t4;
    $[19] = t5;
    $[20] = t7;
    $[21] = t8;
    $[22] = t9;
    $[23] = t10;
  } else {
    t10 = $[23];
  }
  return t10;
}
function _temp5$1(s_1) {
  return s_1.plugin ? [s_1.plugin] : [];
}
function _temp4$1(s_0) {
  return s_0.openSettings;
}
function _temp3$5(s) {
  return offeredExternal(s).filter(_temp2$8);
}
function _temp2$8(e) {
  return capsOf(e).skills === "engine";
}
const api$6 = window.api;
const log$8 = trace("settings");
const MODES = [{
  value: "disabled",
  label: "Tắt"
}, {
  value: "regular",
  label: "Bật"
}, {
  value: "auto-allow",
  label: "Bật, lệnh tự chạy không cần hỏi"
}];
const TEACH$1 = "Các lệnh của Claude chạy trong môi trường cô lập: chúng chỉ ghi được trong dự án, và khi kết nối tới máy chủ mới sẽ hỏi bạn trước. Được lưu trong .claude/settings.local.json, cùng nơi với lệnh /sandbox của Claude Code.";
const AUTO = "Lệnh chạy trong sandbox sẽ tự thực thi không cần hỏi, ngay cả ở chế độ Hỏi trước.";
const LOCKED = "Cài đặt của tổ chức bạn quyết định mục này.";
const FALLBACK_TEACH = "Lệnh bị sandbox chặn có thể chạy lại bên ngoài sandbox. Hệ thống sẽ hỏi trước.";
const EXCLUDED_TEACH = "Các mục này luôn chạy bên ngoài sandbox. Thêm mới bằng lệnh /sandbox exclude \"pattern\".";
function SandboxRows(t0) {
  const $ = compilerRuntimeExports.c(29);
  const {
    projectId
  } = t0;
  const [box, setBox] = reactExports.useState(null);
  let t1;
  let t2;
  if ($[0] !== projectId) {
    t1 = () => {
      let live = true;
      api$6.getSandboxSettings(projectId).then((s) => live && setBox(s));
      return () => {
        live = false;
      };
    };
    t2 = [projectId];
    $[0] = projectId;
    $[1] = t1;
    $[2] = t2;
  } else {
    t1 = $[1];
    t2 = $[2];
  }
  reactExports.useEffect(t1, t2);
  if (!box) {
    return null;
  }
  let t3;
  if ($[3] !== projectId) {
    t3 = (e) => {
      log$8("write", {
        scope: "project",
        key: "sandbox",
        ...e
      });
      api$6.setSandboxSettings(projectId, e).then(setBox, _temp$7);
    };
    $[3] = projectId;
    $[4] = t3;
  } else {
    t3 = $[4];
  }
  const edit = t3;
  const on = box.mode !== "disabled";
  const note = box.locked ? LOCKED : box.mode === "auto-allow" ? AUTO : void 0;
  let t4;
  if ($[5] !== note) {
    t4 = note ? {
      consq: note
    } : {};
    $[5] = note;
    $[6] = t4;
  } else {
    t4 = $[6];
  }
  const t5 = box.mode;
  const t6 = box.locked;
  let t7;
  if ($[7] !== edit) {
    t7 = (e_0) => edit({
      mode: e_0.target.value
    });
    $[7] = edit;
    $[8] = t7;
  } else {
    t7 = $[8];
  }
  let t8;
  if ($[9] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t8 = MODES.map(_temp2$7);
    $[9] = t8;
  } else {
    t8 = $[9];
  }
  let t9;
  if ($[10] !== box.locked || $[11] !== box.mode || $[12] !== t7) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsx("select", { className: "cascade-pick", "aria-label": "Sandbox", value: t5, disabled: t6, onChange: t7, children: t8 });
    $[10] = box.locked;
    $[11] = box.mode;
    $[12] = t7;
    $[13] = t9;
  } else {
    t9 = $[13];
  }
  let t10;
  if ($[14] !== t4 || $[15] !== t9) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsx(SettingRow, { label: "Sandbox", teach: TEACH$1, ...t4, children: t9 });
    $[14] = t4;
    $[15] = t9;
    $[16] = t10;
  } else {
    t10 = $[16];
  }
  let t11;
  if ($[17] !== box.fallback || $[18] !== box.locked || $[19] !== edit || $[20] !== on) {
    t11 = on && /* @__PURE__ */ jsxRuntimeExports.jsx(SettingRow, { label: "Chạy dự phòng ngoài sandbox", teach: FALLBACK_TEACH, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { ariaLabel: "Chạy dự phòng ngoài sandbox", on: box.fallback, disabled: box.locked, onChange: (v) => edit({
      fallback: v
    }) }) });
    $[17] = box.fallback;
    $[18] = box.locked;
    $[19] = edit;
    $[20] = on;
    $[21] = t11;
  } else {
    t11 = $[21];
  }
  let t12;
  if ($[22] !== box.excluded || $[23] !== on) {
    t12 = on && box.excluded.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(SettingRow, { label: "Chạy ngoài sandbox", teach: EXCLUDED_TEACH, consq: box.excluded.join(", ") });
    $[22] = box.excluded;
    $[23] = on;
    $[24] = t12;
  } else {
    t12 = $[24];
  }
  let t13;
  if ($[25] !== t10 || $[26] !== t11 || $[27] !== t12) {
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t10,
      t11,
      t12
    ] });
    $[25] = t10;
    $[26] = t11;
    $[27] = t12;
    $[28] = t13;
  } else {
    t13 = $[28];
  }
  return t13;
}
function _temp2$7(m) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: m.value, children: m.label }, m.value);
}
function _temp$7() {
  return useStore.getState().flashHint(SANDBOX_UNSAVED, 4e3);
}
const api$5 = window.api;
const log$7 = trace("settings");
const VERDICT = {
  allow: "Cho phép",
  deny: "Từ chối"
};
const RULES_TEACH = "Được lưu khi bạn chọn \"luôn cho phép\" hoặc \"luôn từ chối\" ở hộp thoại cấp quyền. Xóa một mục thì lần gọi khớp tiếp theo sẽ hỏi lại.";
function NetworkAccessRow(t0) {
  const $ = compilerRuntimeExports.c(18);
  const {
    value,
    inheritLabel,
    teach,
    onChange
  } = t0;
  let t1;
  if ($[0] !== value) {
    t1 = value === void 0 ? void 0 : networkOf(value);
    $[0] = value;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const override = t1;
  const t2 = !!override;
  const t3 = override ? "overridden" : void 0;
  const t4 = override ?? "";
  let t5;
  if ($[2] !== onChange) {
    t5 = (v) => onChange(v ? networkOf(v) : null);
    $[2] = onChange;
    $[3] = t5;
  } else {
    t5 = $[3];
  }
  let t6;
  if ($[4] !== inheritLabel || $[5] !== t4 || $[6] !== t5) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx(CascadeSelect, { ariaLabel: NETWORK_SETTING_LABEL, value: t4, inheritLabel, options: NETWORK_OPTIONS, onChange: t5 });
    $[4] = inheritLabel;
    $[5] = t4;
    $[6] = t5;
    $[7] = t6;
  } else {
    t6 = $[7];
  }
  let t7;
  if ($[8] !== inheritLabel || $[9] !== onChange || $[10] !== override) {
    t7 = override && /* @__PURE__ */ jsxRuntimeExports.jsx(ResetLink, { label: `đặt lại về ${inheritLabel.replace("Kế thừa", "inherit")}`, onClick: () => onChange(null) });
    $[8] = inheritLabel;
    $[9] = onChange;
    $[10] = override;
    $[11] = t7;
  } else {
    t7 = $[11];
  }
  let t8;
  if ($[12] !== t2 || $[13] !== t3 || $[14] !== t6 || $[15] !== t7 || $[16] !== teach) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsxs(SettingRow, { label: NETWORK_SETTING_LABEL, teach, over: t2, ctlClass: t3, children: [
      t6,
      t7
    ] });
    $[12] = t2;
    $[13] = t3;
    $[14] = t6;
    $[15] = t7;
    $[16] = teach;
    $[17] = t8;
  } else {
    t8 = $[17];
  }
  return t8;
}
const fmtSavedAt = (ms) => ms ? new Date(ms).toLocaleDateString(void 0, {
  month: "short",
  day: "numeric"
}) : "";
function ProjectPermissionsPanel(t0) {
  const $ = compilerRuntimeExports.c(43);
  const {
    project
  } = t0;
  const appMode = useStore(_temp$6);
  const setProjectSetting = useStore(_temp2$6);
  let t1;
  if ($[0] !== project.id) {
    t1 = (s_1) => s_1.sessions.some((x) => x.projectId === project.id && isCodexSession(x));
    $[0] = project.id;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const hostsCodex = useStore(t1);
  let t2;
  if ($[2] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = [];
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  const [rules, setRules] = reactExports.useState(t2);
  const shownProject = reactExports.useRef(project.id);
  const override = project.settings?.permissionMode;
  let t3;
  let t4;
  if ($[3] !== project.id) {
    t3 = () => {
      shownProject.current = project.id;
      let cancelled = false;
      api$5.listPermissionRules(project.id).then((r) => {
        if (!cancelled) {
          setRules(r);
        }
      });
      return () => {
        cancelled = true;
      };
    };
    t4 = [project.id];
    $[3] = project.id;
    $[4] = t3;
    $[5] = t4;
  } else {
    t3 = $[4];
    t4 = $[5];
  }
  reactExports.useEffect(t3, t4);
  let t5;
  if ($[6] !== appMode || $[7] !== hostsCodex || $[8] !== override || $[9] !== project.id || $[10] !== project.settings?.network || $[11] !== rules || $[12] !== setProjectSetting) {
    const remove = (toolName) => {
      log$7("removePermissionRule", {
        projectId: project.id,
        toolName
      });
      const pid = project.id;
      api$5.removePermissionRule(pid, toolName).then((r_0) => {
        if (shownProject.current === pid) {
          setRules(r_0);
        }
      });
    };
    const t6 = !!override;
    const t7 = override ? "overridden" : void 0;
    const t8 = override ?? "";
    let t9;
    if ($[14] !== appMode) {
      t9 = modeLabel(appMode);
      $[14] = appMode;
      $[15] = t9;
    } else {
      t9 = $[15];
    }
    const t10 = `Kế thừa — Ứng dụng (${t9})`;
    let t11;
    if ($[16] !== project.id || $[17] !== setProjectSetting) {
      t11 = (v) => {
        log$7("write", {
          scope: "project",
          key: "permissionMode",
          value: v || null
        });
        setProjectSetting(project.id, {
          permissionMode: v ? v : null
        });
      };
      $[16] = project.id;
      $[17] = setProjectSetting;
      $[18] = t11;
    } else {
      t11 = $[18];
    }
    let t12;
    if ($[19] !== t10 || $[20] !== t11 || $[21] !== t8) {
      t12 = /* @__PURE__ */ jsxRuntimeExports.jsx(CascadeSelect, { ariaLabel: "Chế độ cấp quyền", value: t8, inheritLabel: t10, options: MODE_OPTIONS, onChange: t11 });
      $[19] = t10;
      $[20] = t11;
      $[21] = t8;
      $[22] = t12;
    } else {
      t12 = $[22];
    }
    let t13;
    if ($[23] !== appMode || $[24] !== override || $[25] !== project.id || $[26] !== setProjectSetting) {
      t13 = override && /* @__PURE__ */ jsxRuntimeExports.jsx(ResetLink, { label: `đặt lại về kế thừa — Ứng dụng (${modeLabel(appMode)})`, onClick: () => {
        log$7("write", {
          scope: "project",
          key: "permissionMode",
          value: null
        });
        setProjectSetting(project.id, {
          permissionMode: null
        });
      } });
      $[23] = appMode;
      $[24] = override;
      $[25] = project.id;
      $[26] = setProjectSetting;
      $[27] = t13;
    } else {
      t13 = $[27];
    }
    let t14;
    if ($[28] !== t12 || $[29] !== t13 || $[30] !== t6 || $[31] !== t7) {
      t14 = /* @__PURE__ */ jsxRuntimeExports.jsxs(SettingRow, { label: "Chế độ cấp quyền", teach: "Mức độ agent được phép thực hiện trước khi hỏi, áp dụng cho các phiên trong dự án này.", over: t6, ctlClass: t7, children: [
        t12,
        t13
      ] });
      $[28] = t12;
      $[29] = t13;
      $[30] = t6;
      $[31] = t7;
      $[32] = t14;
    } else {
      t14 = $[32];
    }
    let t15;
    if ($[33] !== project.id) {
      t15 = api$5.platform !== "win32" && /* @__PURE__ */ jsxRuntimeExports.jsx(SandboxRows, { projectId: project.id });
      $[33] = project.id;
      $[34] = t15;
    } else {
      t15 = $[34];
    }
    let t16;
    if ($[35] !== hostsCodex || $[36] !== project.id || $[37] !== project.settings?.network || $[38] !== setProjectSetting) {
      t16 = hostsCodex && /* @__PURE__ */ jsxRuntimeExports.jsx(NetworkAccessRow, { value: project.settings?.network, inheritLabel: networkInheritLabel(void 0), teach: NETWORK_PROJECT_TEACH, onChange: (network) => {
        log$7("write", {
          scope: "project",
          key: "network",
          value: network
        });
        setProjectSetting(project.id, {
          network
        });
      } });
      $[35] = hostsCodex;
      $[36] = project.id;
      $[37] = project.settings?.network;
      $[38] = setProjectSetting;
      $[39] = t16;
    } else {
      t16 = $[39];
    }
    let t17;
    if ($[40] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t17 = /* @__PURE__ */ jsxRuntimeExports.jsx(SideLbl, { title: RULES_TEACH, children: "Quy tắc đã ghi nhớ" });
      $[40] = t17;
    } else {
      t17 = $[40];
    }
    let t18;
    if ($[41] !== rules.length) {
      t18 = rules.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(SetEmpty, {});
      $[41] = rules.length;
      $[42] = t18;
    } else {
      t18 = $[42];
    }
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t14,
      t15,
      t16,
      t17,
      t18,
      rules.map((r_1) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "set-row cfg-row", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "info", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("b", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `vd ${r_1.decision}`, children: VERDICT[r_1.decision] }),
            r_1.toolName
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: r_1.savedFrom ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            "đã lưu từ hộp thoại cấp quyền trong ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("i", { children: r_1.savedFrom }),
            r_1.savedAt ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FactDot, {}),
              fmtSavedAt(r_1.savedAt)
            ] }) : null
          ] }) : "đã lưu từ hộp thoại cấp quyền" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ctl", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResetLink, { label: "remove", onClick: () => remove(r_1.toolName) }) })
      ] }, `${r_1.decision}:${r_1.toolName}`))
    ] });
    $[6] = appMode;
    $[7] = hostsCodex;
    $[8] = override;
    $[9] = project.id;
    $[10] = project.settings?.network;
    $[11] = rules;
    $[12] = setProjectSetting;
    $[13] = t5;
  } else {
    t5 = $[13];
  }
  return t5;
}
function _temp2$6(s_0) {
  return s_0.setProjectSetting;
}
function _temp$6(s) {
  return s.permissionMode;
}
const api$4 = window.api;
const log$6 = trace("settings");
const fmtBytes = (n) => n >= 1e3 ? `${(n / 1e3).toFixed(1)}k` : `${n} B`;
const fmtEdited = (ms) => {
  const days = Math.floor((Date.now() - ms) / 864e5);
  if (days < 1) return "đã sửa hôm nay";
  if (days < 7) return `đã sửa ${days} ngày trước`;
  return `đã sửa ${new Date(ms).toLocaleDateString(void 0, {
    month: "short",
    day: "numeric"
  })}`;
};
const FILES = {
  claude: [{
    key: "project",
    scope: "dự án này",
    open: "Mở CLAUDE.md"
  }, {
    key: "global",
    scope: "mọi dự án",
    open: "Mở CLAUDE.md toàn cục"
  }],
  codex: [{
    key: "codexProject",
    scope: "dự án này",
    open: "Mở AGENTS.md"
  }, {
    key: "codexGlobal",
    scope: "mọi dự án",
    open: "Mở AGENTS.md toàn cục"
  }],
  antigravity: [{
    key: "agyProject",
    scope: "dự án này",
    open: "Mở GEMINI.md"
  }, {
    key: "codexProject",
    scope: "dự án này",
    open: "Mở AGENTS.md"
  }]
};
function InstructionsPanel(t0) {
  const $ = compilerRuntimeExports.c(25);
  const {
    project
  } = t0;
  const engines = useStore(useShallow(offeredExternal));
  const showEngines = engines.length > 0;
  const [info, setInfo] = reactExports.useState(null);
  let t1;
  if ($[0] !== project.id) {
    t1 = () => {
      let cancelled = false;
      api$4.getMemoryInfo(project.id).then((i) => {
        if (!cancelled) {
          setInfo(i);
        }
      });
      return () => {
        cancelled = true;
      };
    };
    $[0] = project.id;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const read = t1;
  let t2;
  if ($[2] !== read) {
    t2 = [read];
    $[2] = read;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  reactExports.useEffect(read, t2);
  let t3;
  if ($[4] !== project.id) {
    t3 = (path) => {
      log$6("openConfigFile", {
        projectId: project.id,
        path
      });
      api$4.openConfigFile(project.id, path);
    };
    $[4] = project.id;
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  const open = t3;
  let t4;
  if ($[6] !== open || $[7] !== project.id || $[8] !== read) {
    t4 = (key) => {
      log$6("createInstructionFile", {
        projectId: project.id,
        key
      });
      api$4.createInstructionFile(project.id, key).then((path_0) => {
        open(path_0);
        read();
      });
    };
    $[6] = open;
    $[7] = project.id;
    $[8] = read;
    $[9] = t4;
  } else {
    t4 = $[9];
  }
  const create = t4;
  let t5;
  if ($[10] !== create || $[11] !== info || $[12] !== open || $[13] !== showEngines) {
    t5 = (engine) => /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      showEngines && /* @__PURE__ */ jsxRuntimeExports.jsx(EngLbl, { engine }),
      info && FILES[engine].map((t62) => {
        const {
          key: key_0,
          scope,
          open: title
        } = t62;
        const f = info[key_0];
        if (!f) {
          return null;
        }
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "set-row cfg-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "info", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: f.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              scope,
              /* @__PURE__ */ jsxRuntimeExports.jsx(FactDot, {}),
              f.exists ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                fmtBytes(f.bytes),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FactDot, {}),
                fmtEdited(f.modifiedAt)
              ] }) : "chưa có"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ctl", children: f.exists ? /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn sm", "data-tip": title, onClick: () => open(f.path), children: "Mở ↗" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn sm", "data-tip": "Tạo và mở", onClick: () => create(key_0), children: "Tạo ↗" }) })
        ] }, key_0);
      })
    ] });
    $[10] = create;
    $[11] = info;
    $[12] = open;
    $[13] = showEngines;
    $[14] = t5;
  } else {
    t5 = $[14];
  }
  const group = t5;
  let t6;
  if ($[15] !== group) {
    t6 = group("claude");
    $[15] = group;
    $[16] = t6;
  } else {
    t6 = $[16];
  }
  let t7;
  if ($[17] !== engines || $[18] !== group) {
    let t82;
    if ($[20] !== group) {
      t82 = (e) => /* @__PURE__ */ jsxRuntimeExports.jsx(reactExports.Fragment, { children: group(e) }, e);
      $[20] = group;
      $[21] = t82;
    } else {
      t82 = $[21];
    }
    t7 = engines.map(t82);
    $[17] = engines;
    $[18] = group;
    $[19] = t7;
  } else {
    t7 = $[19];
  }
  let t8;
  if ($[22] !== t6 || $[23] !== t7) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t6,
      t7
    ] });
    $[22] = t6;
    $[23] = t7;
    $[24] = t8;
  } else {
    t8 = $[24];
  }
  return t8;
}
const HOOK_REGISTRY = ["PreToolUse", "PostToolUse", "PostToolUseFailure", "PostToolBatch", "PermissionRequest", "UserPromptSubmit", "UserPromptExpansion", "Dừng", "SubagentStart", "SubagentStop", "PreCompact", "Thông báo", "SessionStart", "SessionEnd", "Thiết lập", "TeammateIdle", "TaskCompleted", "ConfigChange", "WorktreeCreate", "WorktreeRemove", "MessageDisplay"];
function groupHooks(hooks) {
  const byEvent = /* @__PURE__ */ new Map();
  for (const h of hooks) {
    const list = byEvent.get(h.event);
    if (list) list.push(h);
    else byEvent.set(h.event, [h]);
  }
  const registry = new Set(HOOK_REGISTRY);
  const configured = [];
  const emptyEvents = [];
  for (const event of HOOK_REGISTRY) {
    const eventHooks = byEvent.get(event);
    if (eventHooks && eventHooks.length > 0) configured.push({
      event,
      hooks: eventHooks,
      unknown: false
    });
    else emptyEvents.push(event);
  }
  const unknown = [];
  for (const [event, eventHooks] of byEvent) {
    if (!registry.has(event)) unknown.push({
      event,
      hooks: eventHooks,
      unknown: true
    });
  }
  return {
    configured,
    unknown,
    emptyEvents
  };
}
const api$3 = window.api;
const STATE_TEXT = {
  off: "Tắt",
  connected: "Đã kết nối",
  failed: "Kết nối thất bại",
  "needs-auth": "Cần đăng nhập",
  connecting: "Đang kết nối…",
  neutral: "Đã cấu hình"
};
function McpSummary(t0) {
  const $ = compilerRuntimeExports.c(20);
  const {
    projectId,
    scope,
    active
  } = t0;
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = [];
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  const [servers, setServers] = reactExports.useState(t1);
  let t2;
  if ($[1] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = {};
    $[1] = t2;
  } else {
    t2 = $[1];
  }
  const [status, setStatus] = reactExports.useState(t2);
  const [probing, setProbing] = reactExports.useState(true);
  let t3;
  let t4;
  if ($[2] !== projectId || $[3] !== scope) {
    t3 = () => {
      let stale = false;
      api$3.listMcpServerConfigs(projectId).then((list) => {
        if (!stale) {
          setServers(list.filter((s) => s.scope === scope));
        }
      });
      return () => {
        stale = true;
      };
    };
    t4 = [projectId, scope];
    $[2] = projectId;
    $[3] = scope;
    $[4] = t3;
    $[5] = t4;
  } else {
    t3 = $[4];
    t4 = $[5];
  }
  reactExports.useEffect(t3, t4);
  let t5;
  let t6;
  if ($[6] !== active || $[7] !== projectId) {
    t5 = () => {
      if (!active) {
        return;
      }
      let stale_0 = false;
      setProbing(true);
      api$3.mcpProbe(projectId).then((list_0) => {
        if (!stale_0) {
          setStatus(Object.fromEntries(list_0.map(_temp$5)));
        }
      }).catch(_temp2$5).finally(() => {
        if (!stale_0) {
          setProbing(false);
        }
      });
      return () => {
        stale_0 = true;
      };
    };
    t6 = [projectId, active];
    $[6] = active;
    $[7] = projectId;
    $[8] = t5;
    $[9] = t6;
  } else {
    t5 = $[8];
    t6 = $[9];
  }
  reactExports.useEffect(t5, t6);
  if (servers.length === 0) {
    let t72;
    if ($[10] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t72 = /* @__PURE__ */ jsxRuntimeExports.jsx(SetEmpty, {});
      $[10] = t72;
    } else {
      t72 = $[10];
    }
    return t72;
  }
  let t7;
  if ($[11] !== probing || $[12] !== servers || $[13] !== status) {
    let t82;
    if ($[15] !== probing || $[16] !== status) {
      t82 = (s_1) => {
        const dot = !s_1.projectDisabled && probing ? "connecting" : mcpDotState(s_1.projectDisabled, status[s_1.name]);
        const remote = s_1.config.type === "http" || s_1.config.type === "sse";
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "set-row cfg-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "info", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("b", { children: [
              s_1.name,
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tt", children: s_1.config.type }),
              remote && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "egress", children: "rời khỏi máy của bạn" })
            ] }),
            s_1.config.description && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: s_1.config.description })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ctl", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "prov-state", children: STATE_TEXT[dot] }) })
        ] }, `${s_1.scope}:${s_1.name}`);
      };
      $[15] = probing;
      $[16] = status;
      $[17] = t82;
    } else {
      t82 = $[17];
    }
    t7 = servers.map(t82);
    $[11] = probing;
    $[12] = servers;
    $[13] = status;
    $[14] = t7;
  } else {
    t7 = $[14];
  }
  let t8;
  if ($[18] !== t7) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: t7 });
    $[18] = t7;
    $[19] = t8;
  } else {
    t8 = $[19];
  }
  return t8;
}
function _temp2$5() {
}
function _temp$5(s_0) {
  return [s_0.name, s_0.status];
}
const api$2 = window.api;
const log$5 = trace("settings");
function ClaudeMcpGroup(t0) {
  const $ = compilerRuntimeExports.c(8);
  const {
    project,
    active
  } = t0;
  const openMcp = useStore(_temp$4);
  let t1;
  if ($[0] !== openMcp) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx(ToolLbl, { label: "Máy chủ MCP", source: ".mcp.json", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "reset-link", onClick: () => openMcp(), children: "Quản lý ↗" }) });
    $[0] = openMcp;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  let t2;
  if ($[2] !== active || $[3] !== project.id) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx(McpSummary, { projectId: project.id, scope: "project", active });
    $[2] = active;
    $[3] = project.id;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  let t3;
  if ($[5] !== t1 || $[6] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t1,
      t2
    ] });
    $[5] = t1;
    $[6] = t2;
    $[7] = t3;
  } else {
    t3 = $[7];
  }
  return t3;
}
function _temp$4(s) {
  return s.openMcp;
}
function CodexMcpGroup(t0) {
  const $ = compilerRuntimeExports.c(6);
  const {
    project,
    active
  } = t0;
  const roster = useCodexRoster(project.id, active);
  let t1;
  if ($[0] !== project.id || $[1] !== project.path || $[2] !== roster) {
    const servers = roster?.filter(_temp2$4);
    const source = `${project.path}/.codex/config.toml`;
    const t2 = !!servers?.length && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "reset-link", onClick: () => {
      log$5("openConfigFile", {
        projectId: project.id,
        path: source
      });
      api$2.openConfigFile(project.id, source);
    }, children: "Mở ↗" });
    let t3;
    if ($[4] !== t2) {
      t3 = /* @__PURE__ */ jsxRuntimeExports.jsx(ToolLbl, { label: "Máy chủ MCP", source: ".codex/config.toml", children: t2 });
      $[4] = t2;
      $[5] = t3;
    } else {
      t3 = $[5];
    }
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t3,
      servers?.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(SetEmpty, {}),
      servers?.map(_temp3$4)
    ] });
    $[0] = project.id;
    $[1] = project.path;
    $[2] = roster;
    $[3] = t1;
  } else {
    t1 = $[3];
  }
  return t1;
}
function _temp3$4(s_0) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "set-row cfg-row", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "info", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("b", { children: [
      s_0.name,
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tt", children: s_0.transport })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ctl", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "prov-state", "data-tip": "Được thiết lập trong cài đặt Codex của dự án", children: "Luôn bật" }) })
  ] }, s_0.name);
}
function _temp2$4(s) {
  return s.source === "project";
}
const api$1 = window.api;
const log$4 = trace("settings");
const HOOKS_TEACH = "Những gì tự động chạy. Chỉnh sửa trực tiếp tại nguồn — ứng dụng không bao giờ ẩn các tác vụ tự động mà nó tuân theo.";
function HooksGroup(t0) {
  const $ = compilerRuntimeExports.c(17);
  const {
    auto,
    onOpen,
    settingsPath
  } = t0;
  let t1;
  if ($[0] !== auto?.hooks) {
    const grouped = groupHooks(auto?.hooks ?? []);
    t1 = [...grouped.configured, ...grouped.unknown].flatMap(_temp$3);
    $[0] = auto?.hooks;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const hooks = t1;
  let t2;
  if ($[2] !== hooks.length || $[3] !== onOpen || $[4] !== settingsPath) {
    t2 = hooks.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "reset-link", onClick: () => onOpen(settingsPath), children: "Mở ↗" });
    $[2] = hooks.length;
    $[3] = onOpen;
    $[4] = settingsPath;
    $[5] = t2;
  } else {
    t2 = $[5];
  }
  let t3;
  if ($[6] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx(ToolLbl, { label: "Hooks", source: ".claude/settings.json", title: HOOKS_TEACH, children: t2 });
    $[6] = t2;
    $[7] = t3;
  } else {
    t3 = $[7];
  }
  let t4;
  if ($[8] !== auto || $[9] !== hooks.length) {
    t4 = auto && hooks.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(SetEmpty, {});
    $[8] = auto;
    $[9] = hooks.length;
    $[10] = t4;
  } else {
    t4 = $[10];
  }
  let t5;
  if ($[11] !== hooks) {
    t5 = hooks.map(_temp2$3);
    $[11] = hooks;
    $[12] = t5;
  } else {
    t5 = $[12];
  }
  let t6;
  if ($[13] !== t3 || $[14] !== t4 || $[15] !== t5) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t3,
      t4,
      t5
    ] });
    $[13] = t3;
    $[14] = t4;
    $[15] = t5;
    $[16] = t6;
  } else {
    t6 = $[16];
  }
  return t6;
}
function _temp2$3(h, i) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "set-row cfg-row", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "info", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("b", { children: [
      h.event,
      /* @__PURE__ */ jsxRuntimeExports.jsx(FactDot, {}),
      h.matcher || "bất kỳ công cụ nào"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
      "chạy ",
      h.command
    ] })
  ] }) }, `${h.event}:${h.matcher}:${i}`);
}
function _temp$3(g) {
  return g.hooks;
}
function CommandsGroup(t0) {
  const $ = compilerRuntimeExports.c(17);
  const {
    entries,
    loaded,
    onOpen,
    onScaffold
  } = t0;
  const [picking, setPicking] = reactExports.useState(false);
  let t1;
  if ($[0] !== onScaffold) {
    t1 = (kind) => {
      setPicking(false);
      onScaffold(kind);
    };
    $[0] = onScaffold;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const pick = t1;
  let t2;
  if ($[2] !== pick || $[3] !== picking) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx(ToolLbl, { label: "Lệnh & agent", source: ".claude/", children: picking ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: {
      marginLeft: "auto",
      display: "inline-flex"
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "reset-link", onClick: () => pick("command"), children: "Lệnh ↗" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FactDot, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "reset-link", onClick: () => pick("agent"), children: "Agent ↗" })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "reset-link", "data-tip": "Tạo và mở", onClick: () => setPicking(true), children: "Mới ↗" }) });
    $[2] = pick;
    $[3] = picking;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  let t3;
  if ($[5] !== entries.length || $[6] !== loaded) {
    t3 = loaded && entries.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(SetEmpty, {});
    $[5] = entries.length;
    $[6] = loaded;
    $[7] = t3;
  } else {
    t3 = $[7];
  }
  let t4;
  if ($[8] !== entries || $[9] !== onOpen) {
    let t52;
    if ($[11] !== onOpen) {
      t52 = (e) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "set-row cfg-row", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "info", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: e.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            e.kind,
            e.description && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FactDot, {}),
              e.description
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ctl", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "reset-link", "data-tip": `Mở ${e.relPath}`, onClick: () => onOpen(e.path), children: "Mở ↗" }) })
      ] }, e.path);
      $[11] = onOpen;
      $[12] = t52;
    } else {
      t52 = $[12];
    }
    t4 = entries.map(t52);
    $[8] = entries;
    $[9] = onOpen;
    $[10] = t4;
  } else {
    t4 = $[10];
  }
  let t5;
  if ($[13] !== t2 || $[14] !== t3 || $[15] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t2,
      t3,
      t4
    ] });
    $[13] = t2;
    $[14] = t3;
    $[15] = t4;
    $[16] = t5;
  } else {
    t5 = $[16];
  }
  return t5;
}
function ProjectToolsPanel(t0) {
  const $ = compilerRuntimeExports.c(41);
  const {
    project,
    active
  } = t0;
  const codex = useStore(_temp3$3);
  const [auto, setAuto] = reactExports.useState(null);
  let t1;
  if ($[0] !== project.id) {
    t1 = () => {
      let cancelled = false;
      api$1.getProjectAutomation(project.id).then((a) => {
        if (!cancelled) {
          setAuto(a);
        }
      });
      return () => {
        cancelled = true;
      };
    };
    $[0] = project.id;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const read = t1;
  let t2;
  if ($[2] !== read) {
    t2 = [read];
    $[2] = read;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  reactExports.useEffect(read, t2);
  let t3;
  if ($[4] !== project.id) {
    t3 = (path) => {
      log$4("openConfigFile", {
        projectId: project.id,
        path
      });
      api$1.openConfigFile(project.id, path);
    };
    $[4] = project.id;
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  const open = t3;
  let t4;
  if ($[6] !== open || $[7] !== project.id || $[8] !== read) {
    t4 = (kind) => {
      log$4("scaffoldConfigEntry", {
        projectId: project.id,
        kind
      });
      api$1.scaffoldConfigEntry(project.id, kind).then((path_0) => {
        open(path_0);
        read();
      });
    };
    $[6] = open;
    $[7] = project.id;
    $[8] = read;
    $[9] = t4;
  } else {
    t4 = $[9];
  }
  const scaffold = t4;
  let t5;
  if ($[10] !== codex) {
    t5 = codex && /* @__PURE__ */ jsxRuntimeExports.jsx(EngLbl, { engine: "claude" });
    $[10] = codex;
    $[11] = t5;
  } else {
    t5 = $[11];
  }
  let t6;
  if ($[12] !== active || $[13] !== project) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx(ClaudeMcpGroup, { project, active });
    $[12] = active;
    $[13] = project;
    $[14] = t6;
  } else {
    t6 = $[14];
  }
  const t7 = `${project.path}/.claude/settings.json`;
  let t8;
  if ($[15] !== auto || $[16] !== open || $[17] !== t7) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx(HooksGroup, { auto, onOpen: open, settingsPath: t7 });
    $[15] = auto;
    $[16] = open;
    $[17] = t7;
    $[18] = t8;
  } else {
    t8 = $[18];
  }
  let t9;
  if ($[19] !== auto?.commands) {
    t9 = auto?.commands ?? [];
    $[19] = auto?.commands;
    $[20] = t9;
  } else {
    t9 = $[20];
  }
  let t10;
  if ($[21] !== auto?.agents) {
    t10 = auto?.agents ?? [];
    $[21] = auto?.agents;
    $[22] = t10;
  } else {
    t10 = $[22];
  }
  let t11;
  if ($[23] !== t10 || $[24] !== t9) {
    t11 = [...t9, ...t10];
    $[23] = t10;
    $[24] = t9;
    $[25] = t11;
  } else {
    t11 = $[25];
  }
  const t12 = auto !== null;
  let t13;
  if ($[26] !== open || $[27] !== scaffold || $[28] !== t11 || $[29] !== t12) {
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsx(CommandsGroup, { entries: t11, loaded: t12, onOpen: open, onScaffold: scaffold });
    $[26] = open;
    $[27] = scaffold;
    $[28] = t11;
    $[29] = t12;
    $[30] = t13;
  } else {
    t13 = $[30];
  }
  let t14;
  if ($[31] !== active || $[32] !== codex || $[33] !== project) {
    t14 = codex && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(EngLbl, { engine: "codex" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CodexMcpGroup, { project, active })
    ] });
    $[31] = active;
    $[32] = codex;
    $[33] = project;
    $[34] = t14;
  } else {
    t14 = $[34];
  }
  let t15;
  if ($[35] !== t13 || $[36] !== t14 || $[37] !== t5 || $[38] !== t6 || $[39] !== t8) {
    t15 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t5,
      t6,
      t8,
      t13,
      t14
    ] });
    $[35] = t13;
    $[36] = t14;
    $[37] = t5;
    $[38] = t6;
    $[39] = t8;
    $[40] = t15;
  } else {
    t15 = $[40];
  }
  return t15;
}
function _temp3$3(s) {
  return offeredExternal(s).includes("codex");
}
function matchingSkills(list, heading, query) {
  const q = query.trim().toLowerCase();
  if (!q || heading.toLowerCase().includes(q)) return list;
  return list.filter((s) => s.name.toLowerCase().includes(q) || !!s.description?.toLowerCase().includes(q));
}
const log$3 = trace("settings");
const TEACH = "Giới hạn các phiên của dự án này vào những kỹ năng cần thiết — giảm token liệt kê kỹ năng và nhiễu khi chọn công cụ. Đây là bộ lọc, không phải sandbox: các tệp kỹ năng vẫn đọc được bình thường. Các phiên vẫn có thể tự chọn bộ kỹ năng riêng. Thay đổi áp dụng từ lần gửi tiếp theo và sẽ xử lý lại lượt đó từ đầu.";
function ProjectSkillsPanel(t0) {
  const $ = compilerRuntimeExports.c(37);
  const {
    project
  } = t0;
  let t1;
  if ($[0] !== project.id) {
    t1 = (s) => s.skills[project.id];
    $[0] = project.id;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const onDisk = useStore(t1);
  const loadSkills = useStore(_temp$2);
  const setProjectSetting = useStore(_temp2$2);
  const showEngines = useShowEngines();
  const plugins = rosterOf(usePluginRead("claude", project.id));
  const changes = useStore(_temp3$2);
  const openPlugins = useStore(_temp4);
  const skills = onDisk && [...onDisk, ...pluginSkills(plugins)];
  let t2;
  let t3;
  if ($[2] !== loadSkills || $[3] !== onDisk || $[4] !== project.id) {
    t2 = () => {
      if (!onDisk) {
        loadSkills(project.id);
      }
    };
    t3 = [project.id, onDisk, loadSkills];
    $[2] = loadSkills;
    $[3] = onDisk;
    $[4] = project.id;
    $[5] = t2;
    $[6] = t3;
  } else {
    t2 = $[5];
    t3 = $[6];
  }
  reactExports.useEffect(t2, t3);
  let t4;
  if ($[7] !== project.id) {
    t4 = (s_4) => s_4.sessions.find((x) => x.id === s_4.activeId)?.projectId === project.id ? s_4.activeId : null;
    $[7] = project.id;
    $[8] = t4;
  } else {
    t4 = $[8];
  }
  const sessionId = useStore(t4);
  const [doctor, setDoctor] = reactExports.useState(null);
  const [query, setQuery] = reactExports.useState("");
  let t5;
  let t6;
  if ($[9] !== sessionId) {
    t5 = () => {
      let live = true;
      window.api.readSkillDoctor(sessionId).then((d) => live && setDoctor(d));
      return () => {
        live = false;
      };
    };
    t6 = [sessionId];
    $[9] = sessionId;
    $[10] = t5;
    $[11] = t6;
  } else {
    t5 = $[10];
    t6 = $[11];
  }
  reactExports.useEffect(t5, t6);
  const all = (skills ?? []).map(_temp5);
  const pluginNames = [...new Set((skills ?? []).flatMap(_temp6))];
  const idOf = (name) => (plugins?.marketplaces ?? []).flatMap(_temp7).find((p) => p.name === name)?.id ?? name;
  const pluginHeading = (name_0) => /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    "Plugin —",
    " ",
    /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", className: "plug-lnk", "data-tip": "Mở trong mục Plugin", onClick: () => openPlugins({
      engine: "claude",
      focus: idOf(name_0),
      back: "skillsproj"
    }), children: [
      name_0,
      " ↗"
    ] })
  ] });
  const pluginTag = (name_1) => changedSinceOpen(changes[pluginKey("claude", idOf(name_1))]) && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "plg-tag", "data-tip": CHANGED_TIP, children: "phiên mới" });
  const value = skillsOf(project.settings);
  const active = projectSkillSet(project.settings, all);
  const state = tierState(value);
  const setTier = (next) => {
    const v = next === "inherit" ? null : next === "none" ? [] : [...all];
    log$3("write", {
      scope: "project",
      key: "skillTier",
      value: next
    });
    setProjectSetting(project.id, skillsPatch(v));
  };
  const toggle = (name_2) => {
    const base = value ?? [...active];
    const next_0 = base.includes(name_2) ? base.filter((n) => n !== name_2) : [...base, name_2];
    log$3("write", {
      scope: "project",
      key: "skillToggle",
      name: name_2,
      on: !base.includes(name_2),
      count: next_0.length
    });
    setProjectSetting(project.id, skillsPatch(next_0));
  };
  const group = (label, heading, list, tag) => {
    const shown = matchingSkills(list, heading, query);
    if (shown.length === 0) {
      return null;
    }
    const on = list.filter((s_7) => active.has(s_7.name)).length;
    const count = state === "inherit" ? " · bật tất cả" : state === "none" ? " · tắt tất cả" : ` · ${on}/${list.length} đang bật`;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(SideLbl, { children: [
        label,
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sk-count", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Facts, { text: count }) }),
        tag
      ] }),
      shown.map((s_8) => {
        const isOn = state === "inherit" ? true : state === "none" ? false : active.has(s_8.name);
        const use = doctor ? skillUse(doctor.usage, s_8.name) : void 0;
        const tokens = doctor?.listingTokens?.[s_8.name];
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "set-row skill-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "info", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: s_8.plugin ? s_8.name.slice(s_8.plugin.length + 1) : s_8.name }),
            doctor && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `sk-use${!use?.usageCount && tokens ? " unused" : ""}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Facts, { text: doctorLine(use, tokens) }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ctl", children: state === "pick" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { ariaLabel: s_8.name, on: isOn, onChange: () => toggle(s_8.name) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sk-state", children: isOn ? "Bật" : "Tắt" }) })
        ] }, s_8.name);
      })
    ] });
  };
  const list_0 = skills ?? [];
  const groups = [["project", group("Dự án — .claude/skills", "Dự án — .claude/skills", list_0.filter(_temp8))], ["personal", group("Cá nhân — ~/.claude/skills", "Cá nhân — ~/.claude/skills", list_0.filter(_temp9))], ...pluginNames.map((name_3) => [`plugin ${name_3}`, group(pluginHeading(name_3), `Plugin — ${name_3}`, list_0.filter((s_11) => s_11.plugin === name_3), pluginTag(name_3))])].flatMap(_temp0);
  let t7;
  if ($[12] !== showEngines) {
    t7 = showEngines && /* @__PURE__ */ jsxRuntimeExports.jsx(EngLbl, { engine: "claude", text: "Các phiên Claude" });
    $[12] = showEngines;
    $[13] = t7;
  } else {
    t7 = $[13];
  }
  const t8 = `set-row sk-focus${state !== "inherit" ? " over" : ""}`;
  let t9;
  if ($[14] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "info", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "lbl-row", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "Trọng tâm kỹ năng" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(InfoDot, { teach: TEACH })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "những kỹ năng ban đầu cho các phiên tại đây" })
    ] });
    $[14] = t9;
  } else {
    t9 = $[14];
  }
  const t10 = `ctl${state !== "inherit" ? " overridden" : ""}`;
  let t11;
  if ($[15] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t11 = [{
      value: "inherit",
      label: "Kế thừa — Ứng dụng (tất cả)"
    }, {
      value: "pick",
      label: "Chọn"
    }, {
      value: "none",
      label: "Không"
    }];
    $[15] = t11;
  } else {
    t11 = $[15];
  }
  let t12;
  let t13;
  if ($[16] !== setTier || $[17] !== state) {
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsx(Seg, { ariaLabel: "Trọng tâm kỹ năng", options: t11, value: state, onChange: setTier });
    t13 = state !== "inherit" && /* @__PURE__ */ jsxRuntimeExports.jsx(ResetLink, { label: "đặt lại về kế thừa — Ứng dụng (tất cả)", onClick: () => setTier("inherit") });
    $[16] = setTier;
    $[17] = state;
    $[18] = t12;
    $[19] = t13;
  } else {
    t12 = $[18];
    t13 = $[19];
  }
  let t14;
  if ($[20] !== t10 || $[21] !== t12 || $[22] !== t13) {
    t14 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t10, children: [
      t12,
      t13
    ] });
    $[20] = t10;
    $[21] = t12;
    $[22] = t13;
    $[23] = t14;
  } else {
    t14 = $[23];
  }
  let t15;
  if ($[24] !== t14 || $[25] !== t8) {
    t15 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t8, "data-teach": TEACH, children: [
      t9,
      t14
    ] });
    $[24] = t14;
    $[25] = t8;
    $[26] = t15;
  } else {
    t15 = $[26];
  }
  let t16;
  if ($[27] !== all || $[28] !== groups || $[29] !== query || $[30] !== setQuery || $[31] !== skills) {
    t16 = skills && all.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "set-row cfg-row", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "info", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "Chưa phát hiện kỹ năng nào" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "kỹ năng dự án nằm ở .claude/skills/<name>/SKILL.md, kỹ năng người dùng nằm ở ~/.claude/skills" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ctl" })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(FilterField, { icon: true, className: "sk-search", onClear: () => setQuery(""), clearTitle: "Xóa", placeholder: "Lọc kỹ năng", "aria-label": "Lọc kỹ năng", value: query, onChange: (e) => setQuery(e.target.value), onKeyDown: onFilterEscape(query, () => setQuery("")) }),
      groups.length ? groups : query.trim() && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "sc-empty", children: [
        "Không có kỹ năng nào khớp với “",
        query.trim(),
        "”"
      ] })
    ] });
    $[27] = all;
    $[28] = groups;
    $[29] = query;
    $[30] = setQuery;
    $[31] = skills;
    $[32] = t16;
  } else {
    t16 = $[32];
  }
  let t17;
  if ($[33] !== t15 || $[34] !== t16 || $[35] !== t7) {
    t17 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t7,
      t15,
      t16
    ] });
    $[33] = t15;
    $[34] = t16;
    $[35] = t7;
    $[36] = t17;
  } else {
    t17 = $[36];
  }
  return t17;
}
function _temp0(t0) {
  const [key, el] = t0;
  return el ? [/* @__PURE__ */ jsxRuntimeExports.jsx(reactExports.Fragment, { children: el }, key)] : [];
}
function _temp9(s_10) {
  return s_10.scope === "user";
}
function _temp8(s_9) {
  return s_9.scope === "project";
}
function _temp7(m) {
  return m.plugins;
}
function _temp6(s_6) {
  return s_6.plugin ? [s_6.plugin] : [];
}
function _temp5(s_5) {
  return s_5.name;
}
function _temp4(s_3) {
  return s_3.openPlugins;
}
function _temp3$2(s_2) {
  return s_2.pluginChanges;
}
function _temp2$2(s_1) {
  return s_1.setProjectSetting;
}
function _temp$2(s_0) {
  return s_0.loadSkills;
}
const log$2 = trace("settings");
const WEEK_MS = 7 * 24 * 60 * 60 * 1e3;
function filedLine(archivedAt) {
  if (archivedAt === void 0) return "Đã lưu trữ";
  if (Date.now() - archivedAt <= WEEK_MS) return `Đã lưu trữ ${relAgo(archivedAt)}`;
  const day = new Date(archivedAt).toLocaleDateString(void 0, {
    month: "short",
    day: "numeric"
  });
  return `Đã lưu trữ ${day}`;
}
function ProjectArchivedPanel(t0) {
  const $ = compilerRuntimeExports.c(33);
  const {
    project
  } = t0;
  const archivedSessions = useStore(_temp$1);
  const restoreSession = useStore(_temp2$1);
  const [query, setQuery] = reactExports.useState("");
  const [deleting, setDeleting] = reactExports.useState(null);
  let filed;
  let shown;
  let t1;
  let t2;
  if ($[0] !== archivedSessions || $[1] !== project || $[2] !== query || $[3] !== restoreSession) {
    let t32;
    if ($[8] !== project) {
      t32 = (s_1) => s_1.projectId === project.id;
      $[8] = project;
      $[9] = t32;
    } else {
      t32 = $[9];
    }
    filed = archivedSessions.filter(t32).sort(_temp3$1);
    const q = query.trim().toLowerCase();
    shown = filed.filter((s_2) => !q || s_2.title.toLowerCase().includes(q));
    let t42;
    if ($[10] !== restoreSession) {
      t42 = (s_3) => {
        log$2("archived-restore", {
          sid: s_3.id
        });
        restoreSession(s_3.id);
      };
      $[10] = restoreSession;
      $[11] = t42;
    } else {
      t42 = $[11];
    }
    const restore = t42;
    let t52;
    if ($[12] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t52 = () => setQuery("");
      $[12] = t52;
    } else {
      t52 = $[12];
    }
    let t6;
    if ($[13] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t6 = (e) => setQuery(e.target.value);
      $[13] = t6;
    } else {
      t6 = $[13];
    }
    let t7;
    if ($[14] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t7 = () => setQuery("");
      $[14] = t7;
    } else {
      t7 = $[14];
    }
    let t8;
    if ($[15] !== query) {
      t8 = onFilterEscape(query, t7);
      $[15] = query;
      $[16] = t8;
    } else {
      t8 = $[16];
    }
    if ($[17] !== query || $[18] !== t8) {
      t1 = /* @__PURE__ */ jsxRuntimeExports.jsx(FilterField, { icon: true, className: "arch-search", onClear: t52, placeholder: "Lọc các phiên đã lưu trữ", "aria-label": "Lọc các phiên đã lưu trữ", value: query, onChange: t6, onKeyDown: t8 });
      $[17] = query;
      $[18] = t8;
      $[19] = t1;
    } else {
      t1 = $[19];
    }
    let t9;
    if ($[20] !== restore) {
      t9 = (s_4) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "arch-item", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "set-row arch-row", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "info", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: s_4.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: filedLine(s_4.archivedAt) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ctl arch-acts", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "arch-act", "data-tip": "Khôi phục phiên", onClick: () => restore(s_4), children: "Khôi phục" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "arch-act del", "data-tip": "Xóa vĩnh viễn", onClick: () => setDeleting(s_4), children: "Delete" })
        ] })
      ] }) }, s_4.id);
      $[20] = restore;
      $[21] = t9;
    } else {
      t9 = $[21];
    }
    t2 = shown.map(t9);
    $[0] = archivedSessions;
    $[1] = project;
    $[2] = query;
    $[3] = restoreSession;
    $[4] = filed;
    $[5] = shown;
    $[6] = t1;
    $[7] = t2;
  } else {
    filed = $[4];
    shown = $[5];
    t1 = $[6];
    t2 = $[7];
  }
  let t3;
  if ($[22] !== deleting) {
    t3 = deleting && /* @__PURE__ */ jsxRuntimeExports.jsx(DeleteSessionSheet, { session: deleting, onClose: () => setDeleting(null) });
    $[22] = deleting;
    $[23] = t3;
  } else {
    t3 = $[23];
  }
  let t4;
  if ($[24] !== filed.length || $[25] !== query || $[26] !== shown) {
    t4 = filed.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "arch-empty", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "Chưa có mục lưu trữ nào" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Các phiên bạn lưu trữ sẽ được cất tại đây — sẵn sàng khôi phục bất cứ lúc nào." })
    ] }) : shown.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "arch-empty", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("b", { children: [
      "Không có phiên đã lưu trữ nào khớp với “",
      query.trim(),
      "”"
    ] }) });
    $[24] = filed.length;
    $[25] = query;
    $[26] = shown;
    $[27] = t4;
  } else {
    t4 = $[27];
  }
  let t5;
  if ($[28] !== t1 || $[29] !== t2 || $[30] !== t3 || $[31] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t1,
      t2,
      t3,
      t4
    ] });
    $[28] = t1;
    $[29] = t2;
    $[30] = t3;
    $[31] = t4;
    $[32] = t5;
  } else {
    t5 = $[32];
  }
  return t5;
}
function _temp3$1(a, b) {
  return (b.archivedAt ?? b.lastActiveAt) - (a.archivedAt ?? a.lastActiveAt);
}
function _temp2$1(s_0) {
  return s_0.restoreSession;
}
function _temp$1(s) {
  return s.archivedSessions;
}
const api = window.api;
const log$1 = trace("settings");
const CHROME_LABEL = "Dùng Chrome của bạn";
const CHROME_TEACH = "Agent sẽ mở, đọc và nhấp vào các trang trong chính trình duyệt Chrome của bạn (với tài khoản đã đăng nhập của bạn) thông qua tiện ích mở rộng Claude in Chrome. Quyền truy cập trang web sẽ theo cài đặt của tiện ích, không theo ứng dụng này. Trình duyệt bên cạnh luồng vẫn được giữ nguyên.";
const CHROME_CONSQ = "Các phiên Claude · từ lượt tiếp theo";
const CHROME_NEEDS_SIGN_IN = "Cần đăng nhập claude.ai";
const CHROME_UNREAD = "Không thể đọc thông tin đăng nhập";
function ChromeRow(t0) {
  const $ = compilerRuntimeExports.c(15);
  const {
    project
  } = t0;
  const setChrome = useStore(_temp);
  const [auth, setAuth] = reactExports.useState();
  const on = project.browserChrome !== false;
  const without = auth && auth !== "unread" ? auth : void 0;
  let t1;
  let t2;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = () => {
      api.getClaudeAuth().then(setAuth, () => setAuth("unread"));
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
  if ($[2] !== without) {
    t3 = without ? chromeAbsentWhy(without) : CHROME_TEACH;
    $[2] = without;
    $[3] = t3;
  } else {
    t3 = $[3];
  }
  const t4 = without ? CHROME_NEEDS_SIGN_IN : auth === "unread" ? CHROME_UNREAD : CHROME_CONSQ;
  const t5 = !on && auth !== null;
  let t6;
  if ($[4] !== project.id || $[5] !== setChrome) {
    t6 = (on_0) => {
      log$1("write", {
        scope: "project",
        key: "browserChrome",
        value: on_0
      });
      setChrome(project.id, on_0);
    };
    $[4] = project.id;
    $[5] = setChrome;
    $[6] = t6;
  } else {
    t6 = $[6];
  }
  let t7;
  if ($[7] !== on || $[8] !== t5 || $[9] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { on, disabled: t5, ariaLabel: CHROME_LABEL, onChange: t6 });
    $[7] = on;
    $[8] = t5;
    $[9] = t6;
    $[10] = t7;
  } else {
    t7 = $[10];
  }
  let t8;
  if ($[11] !== t3 || $[12] !== t4 || $[13] !== t7) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx(SettingRow, { label: CHROME_LABEL, teach: t3, consq: t4, children: t7 });
    $[11] = t3;
    $[12] = t4;
    $[13] = t7;
    $[14] = t8;
  } else {
    t8 = $[14];
  }
  return t8;
}
function _temp(s) {
  return s.setBrowserChrome;
}
const KEEP_TEACH = "Thông tin đăng nhập và dữ liệu trang web cho các trang của dự án này được giữ lại sau khi khởi động lại. Các phiên đăng nhập tự hết hạn khi thoát vẫn sẽ kết thúc. Thay đổi tùy chọn này sẽ tải lại các trang đang mở; tắt đi sẽ đăng xuất khỏi các trang đó." + (api.platform === "win32" ? " Hồ sơ Windows chuyển vùng (roaming profile) sẽ sao chép chúng sang các máy tính khác." : "");
const SITES_TEACH = "Các trang web đã lưu từ lựa chọn \"Luôn cho phép\" trước đây. Chúng áp dụng cho toàn bộ dự án ở mọi phiên. Xóa một trang thì hệ thống sẽ hỏi lại.";
function BrowserSettingsPanel(t0) {
  const $ = compilerRuntimeExports.c(38);
  const {
    project
  } = t0;
  const setKeepCookies = useStore(_temp2);
  const clearData = useStore(_temp3);
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = [];
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  const [sites, setSites] = reactExports.useState(t1);
  const [armed, setArmed] = reactExports.useState(false);
  const shownProject = reactExports.useRef(project.id);
  let t2;
  let t3;
  if ($[1] !== project.id) {
    t2 = () => {
      shownProject.current = project.id;
      let cancelled = false;
      api.browserSavedSites(project.id).then((r) => {
        if (!cancelled) {
          setSites(r);
        }
      });
      return () => {
        cancelled = true;
      };
    };
    t3 = [project.id];
    $[1] = project.id;
    $[2] = t2;
    $[3] = t3;
  } else {
    t2 = $[2];
    t3 = $[3];
  }
  reactExports.useEffect(t2, t3);
  let t4;
  let t5;
  let t6;
  let t7;
  let t8;
  if ($[4] !== project || $[5] !== setKeepCookies || $[6] !== sites) {
    const forget = (host) => {
      log$1("browserForgetSite", {
        projectId: project.id,
        host
      });
      const pid = project.id;
      api.browserForgetSite(pid, host).then((r_0) => {
        if (shownProject.current === pid) {
          setSites(r_0);
        }
      });
    };
    if ($[12] !== project) {
      t4 = /* @__PURE__ */ jsxRuntimeExports.jsx(ChromeRow, { project });
      $[12] = project;
      $[13] = t4;
    } else {
      t4 = $[13];
    }
    const t92 = project.browserKeepCookies !== false;
    let t102;
    if ($[14] !== project.id || $[15] !== setKeepCookies) {
      t102 = (on) => {
        log$1("write", {
          scope: "project",
          key: "browserKeepCookies",
          value: on
        });
        setKeepCookies(project.id, on);
      };
      $[14] = project.id;
      $[15] = setKeepCookies;
      $[16] = t102;
    } else {
      t102 = $[16];
    }
    if ($[17] !== t102 || $[18] !== t92) {
      t5 = /* @__PURE__ */ jsxRuntimeExports.jsx(SettingRow, { label: "Giữ cookie", teach: KEEP_TEACH, consq: "Được lưu trữ không mã hóa trên máy tính này.", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { on: t92, ariaLabel: "Giữ cookie", onChange: t102 }) });
      $[17] = t102;
      $[18] = t92;
      $[19] = t5;
    } else {
      t5 = $[19];
    }
    if ($[20] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t6 = /* @__PURE__ */ jsxRuntimeExports.jsx(SideLbl, { title: SITES_TEACH, children: "Trang web được phép" });
      $[20] = t6;
    } else {
      t6 = $[20];
    }
    if ($[21] !== sites.length) {
      t7 = sites.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(SetEmpty, {});
      $[21] = sites.length;
      $[22] = t7;
    } else {
      t7 = $[22];
    }
    t8 = sites.map((s_1) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "set-row cfg-row", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "info", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: s_1.host }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: s_1.savedFrom ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          "đã lưu trong ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("i", { children: s_1.savedFrom }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FactDot, {}),
          fmtSavedAt(s_1.savedAt)
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          "saved",
          /* @__PURE__ */ jsxRuntimeExports.jsx(FactDot, {}),
          fmtSavedAt(s_1.savedAt)
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ctl", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResetLink, { label: "remove", onClick: () => forget(s_1.host) }) })
    ] }, s_1.host));
    $[4] = project;
    $[5] = setKeepCookies;
    $[6] = sites;
    $[7] = t4;
    $[8] = t5;
    $[9] = t6;
    $[10] = t7;
    $[11] = t8;
  } else {
    t4 = $[7];
    t5 = $[8];
    t6 = $[9];
    t7 = $[10];
    t8 = $[11];
  }
  let t9;
  if ($[23] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "info", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "Xóa dữ liệu duyệt web" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Các trang web được phép vẫn được giữ lại." })
    ] });
    $[23] = t9;
  } else {
    t9 = $[23];
  }
  let t10;
  if ($[24] !== armed || $[25] !== clearData || $[26] !== project.id) {
    t10 = () => {
      if (!armed) {
        setArmed(true);
        return;
      }
      log$1("clearBrowserData", {
        projectId: project.id
      });
      setArmed(false);
      clearData(project.id);
    };
    $[24] = armed;
    $[25] = clearData;
    $[26] = project.id;
    $[27] = t10;
  } else {
    t10 = $[27];
  }
  const t11 = armed ? "Nhấp lại lần nữa để xóa" : "Xóa…";
  let t12;
  if ($[28] !== t10 || $[29] !== t11) {
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "set-row danger-row", children: [
      t9,
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ctl", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn danger", "data-tip": "Đăng xuất khỏi mọi trang web", onClick: t10, children: t11 }) })
    ] });
    $[28] = t10;
    $[29] = t11;
    $[30] = t12;
  } else {
    t12 = $[30];
  }
  let t13;
  if ($[31] !== t12 || $[32] !== t4 || $[33] !== t5 || $[34] !== t6 || $[35] !== t7 || $[36] !== t8) {
    t13 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t4,
      t5,
      t6,
      t7,
      t8,
      t12
    ] });
    $[31] = t12;
    $[32] = t4;
    $[33] = t5;
    $[34] = t6;
    $[35] = t7;
    $[36] = t8;
    $[37] = t13;
  } else {
    t13 = $[37];
  }
  return t13;
}
function _temp3(s_0) {
  return s_0.clearBrowserData;
}
function _temp2(s) {
  return s.setBrowserKeepCookies;
}
const log = trace("settings");
const scopeOf = (tab) => PROJECT_TABS.includes(tab) ? "project" : "app";
const HOME_TAB = {
  app: "general",
  project: "project"
};

function __normalizeLiveQuota(eng, planUsage, storeLimits) {
  try {
    if (eng === "claude" && planUsage) {
      const wins = [];
      if (planUsage.fiveHour && typeof planUsage.fiveHour.utilization === "number") {
        const u = Math.max(0, Math.min(100, Math.round(planUsage.fiveHour.utilization)));
        wins.push({ label: "5h", usedPct: u, remainingPct: 100 - u, resetsAt: planUsage.fiveHour.resetsAt || null });
      }
      if (planUsage.sevenDay && typeof planUsage.sevenDay.utilization === "number") {
        const u = Math.max(0, Math.min(100, Math.round(planUsage.sevenDay.utilization)));
        wins.push({ label: "7d", usedPct: u, remainingPct: 100 - u, resetsAt: planUsage.sevenDay.resetsAt || null });
      }
      if (wins.length > 0) {
        const minRem = Math.min(...wins.map((w) => w.remainingPct));
        return { remainingPct: minRem, windows: wins, reached: minRem <= 0 };
      }
    }
    let lim = storeLimits && storeLimits[eng];
    if (!lim) {
      try {
        const saved = JSON.parse(localStorage.getItem("engineLimits") || "{}");
        lim = saved && saved[eng];
      } catch {}
    }
    if (lim && typeof lim === "object") {
      const rawWins = Array.isArray(lim.windows) ? lim.windows : [];
      const wins = [];
      for (let i = 0; i < rawWins.length; i++) {
        const w = rawWins[i];
        if (!w || typeof w.utilization !== "number") continue;
        const u = Math.max(0, Math.min(100, Math.round(w.utilization)));
        const lbl = w.label || w.name || w.window || (w.windowMinutes ? (w.windowMinutes >= 1440 ? Math.round(w.windowMinutes / 1440) + "d" : Math.round(w.windowMinutes / 60) + "h") : ("W" + (i + 1)));
        wins.push({ label: String(lbl), usedPct: u, remainingPct: 100 - u, resetsAt: w.resetsAt || null });
      }
      if (wins.length > 0 || lim.reached) {
        const minRem = lim.reached ? 0 : Math.min(...wins.map((w) => w.remainingPct));
        return { remainingPct: minRem, windows: wins, reached: Boolean(lim.reached || minRem <= 0) };
      }
    }
  } catch {}
  return null;
}

function __formatQuotaBadge(q) {
  if (!q || typeof q.remainingPct !== "number") {
    return { text: "Quota: chưa có dữ liệu", color: "inherit", bg: "rgba(128,128,128,0.12)", opacity: 0.72 };
  }
  const rem = Math.max(0, Math.min(100, Math.round(q.remainingPct)));
  const wins = Array.isArray(q.windows) ? q.windows : [];
  let detail = "";
  if (wins.length > 1) {
    detail = wins.map((w) => `${w.label}: còn ${w.remainingPct}%`).join(" · ");
  } else if (wins.length === 1) {
    detail = `Còn ${rem}%`;
    if (wins[0].resetsAt) {
      try {
        const d = new Date(wins[0].resetsAt);
        if (!isNaN(d.getTime())) {
          const hh = String(d.getHours()).padStart(2, "0");
          const mm = String(d.getMinutes()).padStart(2, "0");
          detail += ` · reset ${hh}:${mm}`;
        }
      } catch {}
    }
  } else {
    detail = rem <= 0 ? "Hết quota (0%)" : `Còn ${rem}%`;
  }
  if (q.reached || rem <= 0) {
    return { text: detail, color: "#ef4444", bg: "rgba(239,68,68,0.14)", opacity: 1 };
  }
  if (rem <= 30) {
    return { text: detail, color: "#d97706", bg: "rgba(245,158,11,0.15)", opacity: 1 };
  }
  return { text: detail, color: "#16a34a", bg: "rgba(34,197,94,0.14)", opacity: 1 };
}

function MultiAccountSection({ engine = "all" }) {
  const [state, setState] = reactExports.useState({ autoSwitchOnQuota: true, active: {}, accounts: [] });
  const [busy, setBusy] = reactExports.useState(false);
  const [notice, setNotice] = reactExports.useState("");
  const [editingId, setEditingId] = reactExports.useState(null);
  const [editLabel, setEditLabel] = reactExports.useState("");
  const openSignIn = useStore((s) => s.openSignIn);
  const loadEngineAuth = useStore((s) => s.loadEngineAuth);
  const checkClaudeSignIn = useStore((s) => s.checkClaudeSignIn);
  const planUsage = useStore((s) => s.planUsage);
  const storeEngineLimits = useStore((s) => s.engineLimits);
  const claudeAccount = useStore((s) => s.account?.claude);
  const engineAuth = useStore((s) => s.engineAuth);

  const refresh = reactExports.useCallback(async () => {
    try {
      if (!window.api || typeof window.api.multiAccountList !== "function") return;
      const res = await window.api.multiAccountList();
      if (res && res.ok) {
        setState({
          autoSwitchOnQuota: res.autoSwitchOnQuota !== false,
          active: res.active || {},
          accounts: res.accounts || []
        });
      }
    } catch {}
  }, []);

  reactExports.useEffect(() => {
    refresh();
    if (window.api && typeof window.api.onMultiAccountSwitched === "function") {
      return window.api.onMultiAccountSwitched((info) => {
        if (info && info.state) {
          setState({
            autoSwitchOnQuota: info.state.autoSwitchOnQuota !== false,
            active: info.state.active || {},
            accounts: info.state.accounts || []
          });
        } else {
          refresh();
        }
        if (info && info.toLabel) {
          setNotice("Đã tự động chuyển " + info.engine + " sang tài khoản '" + info.toLabel + "' do hết quota.");
        }
      });
    }
  }, [refresh]);

  const enginesToShow = engine === "all" ? ["claude", "codex", "antigravity"] : [engine];
  const engineLabel = (e) => e === "claude" ? "Claude" : e === "codex" ? "Codex (OpenAI)" : "Antigravity (Google)";

  const getFallbackEmail = (eng) => {
    if (eng === "claude") return claudeAccount?.email || "";
    if (eng === "codex") return engineAuth?.codex?.email || "";
    if (eng === "antigravity") return engineAuth?.antigravity?.email || engineAuth?.antigravity?.account?.email || "";
    return "";
  };

  const handleToggleAutoSwitch = async (checked) => {
    try {
      const res = await window.api.multiAccountSetAutoSwitch(checked);
      if (res && res.state) {
        setState({
          autoSwitchOnQuota: res.state.autoSwitchOnQuota !== false,
          active: res.state.active || {},
          accounts: res.state.accounts || []
        });
      }
    } catch {}
  };

  const handleSaveCurrent = async (eng) => {
    setBusy(true);
    setNotice("");
    try {
      const fallbackEmail = getFallbackEmail(eng);
      const res = await window.api.multiAccountSaveCurrent(eng, "", fallbackEmail);
      if (res && res.ok) {
        if (res.state) setState({ autoSwitchOnQuota: res.state.autoSwitchOnQuota !== false, active: res.state.active || {}, accounts: res.state.accounts || [] });
        setNotice("Đã lưu tài khoản " + engineLabel(eng) + ": " + (res.account?.email || res.account?.label || "OK"));
      } else {
        setNotice(res?.error || "Không thể lưu tài khoản.");
      }
    } catch (err) {
      setNotice("Lỗi: " + String(err?.message || err));
    } finally {
      setBusy(false);
    }
  };

  const handleSwitch = async (acc) => {
    setBusy(true);
    setNotice("");
    try {
      const res = await window.api.multiAccountSwitch(acc.id);
      if (res && res.ok) {
        if (res.state) setState({ autoSwitchOnQuota: res.state.autoSwitchOnQuota !== false, active: res.state.active || {}, accounts: res.state.accounts || [] });
        if (acc.engine === "claude") {
          if (window.api.recheckClaudeModels) window.api.recheckClaudeModels().catch(() => {});
          if (typeof checkClaudeSignIn === "function") await checkClaudeSignIn().catch(() => {});
        } else if (typeof loadEngineAuth === "function") {
          await Promise.resolve(loadEngineAuth("read", acc.engine)).catch(() => {});
        }
        setNotice("Đã chuyển " + engineLabel(acc.engine) + " sang: " + (acc.email || acc.label) + ". Mở phiên mới hoặc khởi động lại app để áp dụng ngay.");
      } else {
        setNotice(res?.error || "Không thể chuyển tài khoản.");
      }
    } catch (err) {
      setNotice("Lỗi: " + String(err?.message || err));
    } finally {
      setBusy(false);
    }
  };

  const handleAddNew = async (eng) => {
    setBusy(true);
    setNotice("");
    try {
      const res = await window.api.multiAccountPrepareNew(eng);
      if (res && res.state) setState({ autoSwitchOnQuota: res.state.autoSwitchOnQuota !== false, active: res.state.active || {}, accounts: res.state.accounts || [] });
      if (eng === "claude") {
        if (typeof checkClaudeSignIn === "function") {
          await Promise.resolve(checkClaudeSignIn("read")).catch(() => {});
        }
        if (typeof openSignIn === "function") {
          openSignIn("settings", { engine: "claude" });
        }
      } else if (eng === "codex") {
        if (typeof loadEngineAuth === "function") {
          await Promise.resolve(loadEngineAuth("read", "codex")).catch(() => {});
        }
        if (typeof openSignIn === "function") {
          openSignIn("settings", { engine: "codex" });
        }
      } else if (eng === "antigravity") {
        if (typeof useStore?.setState === "function") {
          useStore.setState((s) => ({
            engineAuth: {
              ...s.engineAuth,
              antigravity: { ...(s.engineAuth && s.engineAuth.antigravity), state: "signed-out" }
            }
          }));
        }
        if (typeof loadEngineAuth === "function") {
          await Promise.resolve(loadEngineAuth("read", "antigravity")).catch(() => {});
        }
        if (typeof openSignIn === "function") {
          openSignIn("settings", { engine: "antigravity" });
        }
      }
      setNotice("Đã lưu tài khoản cũ và mở đăng nhập mới cho " + engineLabel(eng) + ". Sau khi đăng nhập xong, bấm 'Lưu hiện tại'.");
    } catch (err) {
      setNotice("Lỗi: " + String(err?.message || err));
    } finally {
      setBusy(false);
    }
  };

  const handleRename = async (id) => {
    if (!editLabel.trim()) { setEditingId(null); return; }
    setBusy(true);
    try {
      const res = await window.api.multiAccountRename(id, editLabel.trim());
      if (res && res.state) setState({ autoSwitchOnQuota: res.state.autoSwitchOnQuota !== false, active: res.state.active || {}, accounts: res.state.accounts || [] });
      setEditingId(null);
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (id) => {
    setBusy(true);
    try {
      const res = await window.api.multiAccountDelete(id);
      if (res && res.state) setState({ autoSwitchOnQuota: res.state.autoSwitchOnQuota !== false, active: res.state.active || {}, accounts: res.state.accounts || [] });
    } finally {
      setBusy(false);
    }
  };

  const compactBtnStyle = { padding: "2px 8px", fontSize: 11, lineHeight: "18px", whiteSpace: "nowrap", flexShrink: 0 };

  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
    className: "set-group",
    style: { marginTop: 14, paddingTop: 12, borderTop: "1px solid var(--border, rgba(128,128,128,0.2))", boxSizing: "border-box", width: "100%", maxWidth: "100%" },
    children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
        style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 6, marginBottom: 8 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
            className: "lbl",
            style: { fontWeight: 600, fontSize: 13 },
            children: engine === "all" ? "Quản lý nhiều tài khoản AI" : "Nhiều tài khoản (" + engineLabel(engine) + ")"
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", {
            style: { display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11, cursor: "pointer", opacity: 0.9 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("input", {
                type: "checkbox",
                checked: state.autoSwitchOnQuota !== false,
                onChange: (e) => handleToggleAutoSwitch(e.target.checked)
              }),
              "Tự chuyển khi hết quota"
            ]
          })
        ]
      }),
      notice && /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
        style: { fontSize: 11, padding: "5px 8px", marginBottom: 8, borderRadius: 6, background: "rgba(100,150,255,0.12)", lineHeight: 1.4, wordBreak: "break-word" },
        children: notice
      }),
      enginesToShow.map((eng) => {
        const act = state.active?.[eng];
        const liveQ = __normalizeLiveQuota(eng, planUsage, storeEngineLimits);
        const actDisplayEmail = (act && act.email) || getFallbackEmail(eng) || (act ? (act.meta || "Đã đăng nhập") : "");
        const actQuotaBadge = act ? __formatQuotaBadge(liveQ || act.quota) : null;
        const list = (state.accounts || []).filter((a) => a.engine === eng);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
          key: eng,
          style: { marginBottom: 10, padding: "8px 10px", borderRadius: 8, border: "1px solid var(--border, rgba(128,128,128,0.22))", boxSizing: "border-box", width: "100%" },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
              style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 6, marginBottom: 8 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                  style: { minWidth: 0, flex: "1 1 180px" },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                      style: { fontSize: 12, fontWeight: 600 },
                      children: engineLabel(eng)
                    }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                      style: { display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", marginTop: 2, fontSize: 11 },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", {
                          style: { opacity: 0.85, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: "240px" },
                          title: actDisplayEmail || "Chưa đăng nhập",
                          children: act ? actDisplayEmail : "Chưa đăng nhập"
                        }),
                        actQuotaBadge && /* @__PURE__ */ jsxRuntimeExports.jsx("span", {
                          style: { fontSize: 10, padding: "1px 6px", borderRadius: 99, background: actQuotaBadge.bg, color: actQuotaBadge.color, opacity: actQuotaBadge.opacity, whiteSpace: "nowrap" },
                          children: actQuotaBadge.text
                        })
                      ]
                    })
                  ]
                }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                  style: { display: "flex", gap: 5, flexShrink: 0, alignItems: "center" },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("button", {
                      type: "button",
                      className: "btn sm",
                      style: compactBtnStyle,
                      disabled: busy || !act,
                      onClick: () => handleSaveCurrent(eng),
                      children: "Lưu hiện tại"
                    }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("button", {
                      type: "button",
                      className: "btn sm",
                      style: compactBtnStyle,
                      disabled: busy,
                      onClick: () => handleAddNew(eng),
                      children: "+ Thêm mới"
                    })
                  ]
                })
              ]
            }),
            list.length === 0
              ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                  style: { fontSize: 11, opacity: 0.7 },
                  children: "Chưa có tài khoản nào được lưu. Bấm 'Lưu hiện tại' để lưu phiên đang đăng nhập."
                })
              : /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                  style: { display: "flex", flexDirection: "column", gap: 5 },
                  children: list.map((acc) => {
                    const effectiveQuota = acc.isActive ? (liveQ || acc.quota) : acc.quota;
                    const qBadge = __formatQuotaBadge(effectiveQuota);
                    const primaryName = acc.email || acc.label;
                    const hasCustomAlias = Boolean(acc.email && acc.label && acc.label !== acc.email && !/^(claude|codex|antigravity)\s*#\d+$/i.test(acc.label));
                    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                      key: acc.id,
                      style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6, padding: "6px 8px", borderRadius: 6, background: acc.isActive ? "rgba(80,180,120,0.12)" : "rgba(128,128,128,0.06)", boxSizing: "border-box", width: "100%" },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                          style: { minWidth: 0, flex: 1, overflow: "hidden" },
                          children: [
                            editingId === acc.id
                              ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                                  style: { display: "flex", gap: 4, alignItems: "center" },
                                  children: [
                                    /* @__PURE__ */ jsxRuntimeExports.jsx("input", {
                                      type: "text",
                                      value: editLabel,
                                      onChange: (e) => setEditLabel(e.target.value),
                                      style: { fontSize: 11, padding: "2px 6px", borderRadius: 4, border: "1px solid var(--border, rgba(128,128,128,0.4))", background: "transparent", color: "inherit", minWidth: 0, flex: 1 }
                                    }),
                                    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn sm", style: compactBtnStyle, onClick: () => handleRename(acc.id), children: "OK" }),
                                    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn sm", style: compactBtnStyle, onClick: () => setEditingId(null), children: "Hủy" })
                                  ]
                                })
                              : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                                  style: { display: "flex", alignItems: "center", gap: 5, minWidth: 0 },
                                  children: [
                                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", {
                                      style: { fontSize: 12, fontWeight: acc.isActive ? 600 : 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
                                      title: hasCustomAlias ? `${acc.label} (${acc.email})` : primaryName,
                                      children: hasCustomAlias ? `${acc.label} (${acc.email})` : primaryName
                                    }),
                                    acc.isActive && /* @__PURE__ */ jsxRuntimeExports.jsx("span", {
                                      style: { fontSize: 10, padding: "0px 5px", borderRadius: 99, background: "rgba(34,197,94,0.18)", color: "#16a34a", fontWeight: 600, flexShrink: 0, whiteSpace: "nowrap" },
                                      children: "Đang dùng"
                                    })
                                  ]
                                }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                              style: { marginTop: 2 },
                              children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", {
                                style: { display: "inline-block", fontSize: 10, padding: "1px 6px", borderRadius: 4, background: qBadge.bg, color: qBadge.color, opacity: qBadge.opacity },
                                children: qBadge.text
                              })
                            })
                          ]
                        }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                          style: { display: "flex", gap: 4, flexShrink: 0 },
                          children: [
                            !acc.isActive && /* @__PURE__ */ jsxRuntimeExports.jsx("button", {
                              type: "button",
                              className: "btn sm",
                              style: compactBtnStyle,
                              disabled: busy,
                              onClick: () => handleSwitch(acc),
                              children: "Chuyển"
                            }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("button", {
                              type: "button",
                              className: "btn sm",
                              style: compactBtnStyle,
                              disabled: busy,
                              onClick: () => { setEditingId(acc.id); setEditLabel(acc.label || acc.email || ""); },
                              children: "Đổi tên"
                            }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("button", {
                              type: "button",
                              className: "btn sm",
                              style: compactBtnStyle,
                              disabled: busy,
                              onClick: () => handleDelete(acc.id),
                              children: "Xóa"
                            })
                          ]
                        })
                      ]
                    }, acc.id);
                  })
                })
          ]
        }, eng);
      })
    ]
  });
}

function Settings() {
  const open = useStore((s) => s.settingsOpen);
  const close = useStore((s_0) => s_0.closeSettings);
  const project = useStore((s_1) => {
    const bySelected = s_1.projects.find((p) => p.id === s_1.selectedProjectId);
    if (bySelected) return bySelected;
    const sess = s_1.sessions.find((x) => x.id === s_1.activeId);
    return s_1.projects.find((p_0) => p_0.id === sess?.projectId);
  });
  const usageData = useStore((s_2) => s_2.analytics?.channel === "dev" ? null : s_2.analytics);
  const agyReported = useStore((s_3) => !!s_3.engineAuth.antigravity);
  const archivedCount = useStore((s_4) => s_4.archivedSessions.reduce((n, x_0) => n + (x_0.projectId === project?.id ? 1 : 0), 0));
  const [tab, setTab] = reactExports.useState("general");
  const [query, setQuery] = reactExports.useState("");
  const [noHits, setNoHits] = reactExports.useState(false);
  const mainRef = reactExports.useRef(null);
  const settingsTab = useStore((s_5) => s_5.settingsTab);
  reactExports.useEffect(() => {
    if (open) {
      setTab(settingsTab ?? "general");
      setQuery("");
    }
  }, [open, settingsTab]);
  const loadEngineAuth = useStore((s_6) => s_6.loadEngineAuth);
  const ensureSupportedModels = useStore((s_7) => s_7.ensureSupportedModels);
  reactExports.useEffect(() => {
    if (!open) return;
    void loadEngineAuth("read");
    void ensureSupportedModels();
  }, [open, loadEngineAuth, ensureSupportedModels]);
  const wasOpen = reactExports.useRef(false);
  reactExports.useEffect(() => {
    if (open !== wasOpen.current) {
      wasOpen.current = open;
      log(open ? "open" : "close", {
        tab: settingsTab ?? "general"
      });
    }
  }, [open, settingsTab]);
  const activeTab = scopeOf(tab) === "project" && !project ? "general" : tab;
  const scope = scopeOf(activeTab);
  reactExports.useLayoutEffect(() => {
    const main = mainRef.current;
    if (!main) return;
    const panes = [...main.querySelectorAll(".pane")];
    const q = query.trim().toLowerCase();
    if (!q) {
      main.querySelectorAll(".set-row").forEach((r) => {
        r.style.display = "";
      });
      panes.forEach((p_1) => {
        p_1.hidden = p_1.dataset.pane !== activeTab;
      });
      setNoHits(false);
      return;
    }
    let total = 0;
    panes.forEach((p_2) => {
      let hits = 0;
      p_2.querySelectorAll(".set-row").forEach((row) => {
        const teach = [...row.querySelectorAll("[data-tip]")].map((t) => t.dataset.tip).join(" ");
        const hit = `${row.textContent} ${teach}`.toLowerCase().includes(q);
        row.style.display = hit ? "" : "none";
        if (hit) hits++;
      });
      p_2.hidden = hits === 0;
      total += hits;
    });
    setNoHits(total === 0);
    main.scrollTop = 0;
  }, [query, activeTab, scope, open]);
  if (!open) return null;
  const show = (t_0) => {
    setQuery("");
    setTab(t_0);
    useStore.setState({
      settingsTab: t_0
    });
  };
  const goScope = (sc) => {
    log("scope", {
      to: sc
    });
    show(HOME_TAB[sc]);
  };
  const goTab = (t_1) => {
    log("tab", {
      to: t_1,
      scope
    });
    show(t_1);
  };
  const appTabs = APP_TABS.filter((t_2) => t_2 === "privacy" ? usageData : t_2 === "antigravity" ? agyReported : true);
  const tabs = scope === "app" ? appTabs : PROJECT_TABS;
  const pane = (id, children) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pane", "data-pane": id, hidden: id !== activeTab, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pane-title lbl", children: TAB_TITLE[id] }),
    children
  ] }, id);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(ModalShell, { label: `Cài đặt — phạm vi ${scope}`, onScrimClick: close, modalClass: `settings-modal${query.trim() ? " searching" : ""}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "modal-head", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "Cài đặt" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "seg scope-seg", role: "group", "aria-label": "Phạm vi cài đặt", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: scope === "app" ? "on" : "", onClick: () => goScope("app"), children: "Ứng dụng" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: scope === "project" ? "on" : "", disabled: !project, "data-tip": project ? void 0 : "Chưa mở dự án nào", onClick: () => goScope("project"), children: "Dự án" })
      ] }),
      scope === "project" && project && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "scope", "data-tip": project.path, children: project.name }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "x-btn", "aria-label": "Đóng", "data-tip": "Đóng", onClick: close, children: "✕" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "modal-body", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "modal-nav", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(FilterField, { className: "nav-search", placeholder: "Tìm kiếm cài đặt", "aria-label": `Tìm kiếm cài đặt ${scope}`, value: query, onChange: (e) => setQuery(e.target.value), onKeyDown: onFilterEscape(query, () => setQuery("")) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsNav, { tabs, activeTab, onTab: goTab, archivedCount })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "modal-main", ref: mainRef, children: [
        scope === "app" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          pane("general", /* @__PURE__ */ jsxRuntimeExports.jsx(GeneralPanel, {})),
          usageData && pane("privacy", /* @__PURE__ */ jsxRuntimeExports.jsx(PrivacyPanel, { status: usageData })),
          pane("engines", /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [/* @__PURE__ */ jsxRuntimeExports.jsx(EnginesListPanel, { onOpen: goTab, active: activeTab === "engines" }), /* @__PURE__ */ jsxRuntimeExports.jsx(MultiAccountSection, { engine: "all" })] })),
          pane("claude", /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [/* @__PURE__ */ jsxRuntimeExports.jsx(ClaudePanel, { project, active: activeTab === "claude" }), /* @__PURE__ */ jsxRuntimeExports.jsx(MultiAccountSection, { engine: "claude" })] })),
          pane("codex", /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [/* @__PURE__ */ jsxRuntimeExports.jsx(CodexPanel, { project, active: activeTab === "codex" }), /* @__PURE__ */ jsxRuntimeExports.jsx(MultiAccountSection, { engine: "codex" })] })),
          agyReported && pane("antigravity", /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [/* @__PURE__ */ jsxRuntimeExports.jsx(AntigravityPanel, { active: activeTab === "antigravity" }), /* @__PURE__ */ jsxRuntimeExports.jsx(MultiAccountSection, { engine: "antigravity" })] })),
          pane("permissions", /* @__PURE__ */ jsxRuntimeExports.jsx(PermissionsPanel, {})),
          pane("skillsapp", /* @__PURE__ */ jsxRuntimeExports.jsx(AppSkillsPanel, { project, active: activeTab === "skillsapp" })),
          pane("shortcuts", /* @__PURE__ */ jsxRuntimeExports.jsx(ShortcutsPanel, { active: activeTab === "shortcuts" }))
        ] }),
        scope === "project" && project && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          pane("project", /* @__PURE__ */ jsxRuntimeExports.jsx(ProjectGeneralPanel, { project })),
          pane("projpermissions", /* @__PURE__ */ jsxRuntimeExports.jsx(ProjectPermissionsPanel, { project })),
          pane("projinstructions", /* @__PURE__ */ jsxRuntimeExports.jsx(InstructionsPanel, { project })),
          pane("projtools", /* @__PURE__ */ jsxRuntimeExports.jsx(ProjectToolsPanel, { project, active: activeTab === "projtools" })),
          pane("skillsproj", /* @__PURE__ */ jsxRuntimeExports.jsx(ProjectSkillsPanel, { project })),
          pane("browserproj", /* @__PURE__ */ jsxRuntimeExports.jsx(BrowserSettingsPanel, { project })),
          pane("archivedproj", /* @__PURE__ */ jsxRuntimeExports.jsx(ProjectArchivedPanel, { project }))
        ] }),
        noHits && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "no-hits", children: [
          "Không có cài đặt nào khớp với “",
          query.trim(),
          "” trong phạm vi này — hãy thử phạm vi khác."
        ] })
      ] })
    ] })
  ] });
}
export {
  Settings
};
