import { g as compilerRuntimeExports, G as ENGINE_NAME, j as jsxRuntimeExports, a9 as ENGINE_IDS, W as isExternalEngine, r as reactExports, F as FactDot, x as trace } from "./index-DP_3JS2N.js";
import { u as useStore, f as formatTokens, c as cacheHitPct } from "./fileviewer-3jZN5RxJ.js";
import { u as useShallow } from "./newPage-BQLfLZgv.js";
import { J as enginesMixed } from "./antigravity-C9L8UPkJ.js";
import { P as ENGINE_MARK, aQ as useEngineLimits } from "./index-CcsHZGWf.js";
import "./reader-CZPzdkGn.js";
import "./useConfirmKeys-BulFZVo3.js";
import "./ReviewBody-Bb2ORnv6.js";
const segEngines = (s) => ENGINE_IDS.filter((e) => !isExternalEngine(e) || s.engineAuth[e]?.state === "ready" || !!s.usageStats?.engines.includes(e) || s.usageFilters.engine === e);
function useEngineFilter() {
  const $ = compilerRuntimeExports.c(3);
  const picked = useStore(_temp$9);
  const signedIn = useStore(_temp2$5);
  const withData = useStore(_temp3$4);
  const t0 = picked ?? "claude";
  const t1 = signedIn || withData || picked !== void 0 && picked !== "all";
  let t2;
  if ($[0] !== t0 || $[1] !== t1) {
    t2 = {
      current: t0,
      shown: t1
    };
    $[0] = t0;
    $[1] = t1;
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  return t2;
}
function _temp3$4(s_1) {
  return (s_1.usageStats?.engines.length ?? 0) > 1;
}
function _temp2$5(s_0) {
  return enginesMixed(s_0.engineAuth);
}
function _temp$9(s) {
  return s.usageFilters.engine;
}
function RowMark(t0) {
  const $ = compilerRuntimeExports.c(3);
  const {
    engine
  } = t0;
  const Mark = ENGINE_MARK[engine];
  const t1 = ENGINE_NAME[engine];
  let t2;
  if ($[0] !== Mark || $[1] !== t1) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx(Mark, { className: "eng-ic row-mk", role: "img", "aria-label": t1 });
    $[0] = Mark;
    $[1] = t1;
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  return t2;
}
function EngineFootnote(t0) {
  const $ = compilerRuntimeExports.c(7);
  const {
    engines
  } = t0;
  let t1;
  let t2;
  let t3;
  if ($[0] !== engines) {
    t3 = /* @__PURE__ */ Symbol.for("react.early_return_sentinel");
    bb0: {
      const late = engines.filter(_temp4$2);
      if (late.length === 0) {
        t3 = null;
        break bb0;
      }
      t1 = "ins-footnote";
      t2 = late.map(_temp5$1).join(" and ");
    }
    $[0] = engines;
    $[1] = t1;
    $[2] = t2;
    $[3] = t3;
  } else {
    t1 = $[1];
    t2 = $[2];
    t3 = $[3];
  }
  if (t3 !== /* @__PURE__ */ Symbol.for("react.early_return_sentinel")) {
    return t3;
  }
  let t4;
  if ($[4] !== t1 || $[5] !== t2) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: t1, children: [
      t2,
      " lượt từ trước phiên bản này không được tính."
    ] });
    $[4] = t1;
    $[5] = t2;
    $[6] = t4;
  } else {
    t4 = $[6];
  }
  return t4;
}
function _temp5$1(e_0) {
  return ENGINE_NAME[e_0];
}
function _temp4$2(e) {
  return e !== "claude";
}
function EngineSeg(t0) {
  const $ = compilerRuntimeExports.c(13);
  const {
    current,
    onPick
  } = t0;
  let t1;
  if ($[0] !== current || $[1] !== onPick) {
    t1 = (e, label) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { role: "radio", className: e === current ? "on" : "", "aria-checked": e === current, onClick: () => onPick(e), children: label }, e);
    $[0] = current;
    $[1] = onPick;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  const option = t1;
  const engines = useStore(useShallow(segEngines));
  let t2;
  if ($[3] !== option) {
    t2 = option("all", "All");
    $[3] = option;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  let t3;
  if ($[5] !== engines || $[6] !== option) {
    let t42;
    if ($[8] !== option) {
      t42 = (e_0) => {
        const Mark = ENGINE_MARK[e_0];
        return option(e_0, /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Mark, { className: "eng-ic", "aria-hidden": "true" }),
          ENGINE_NAME[e_0]
        ] }));
      };
      $[8] = option;
      $[9] = t42;
    } else {
      t42 = $[9];
    }
    t3 = engines.map(t42);
    $[5] = engines;
    $[6] = option;
    $[7] = t3;
  } else {
    t3 = $[7];
  }
  let t4;
  if ($[10] !== t2 || $[11] !== t3) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "seg eng-seg", role: "radiogroup", "aria-label": "Engine", children: [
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
function InsightsHead(t0) {
  const $ = compilerRuntimeExports.c(8);
  const {
    seg,
    loading,
    onRefresh
  } = t0;
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { children: "Thống kê" });
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  const t2 = `ins-refresh${loading ? " spin" : ""}`;
  let t3;
  if ($[1] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("polyline", { points: "23 4 23 10 17 10" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("polyline", { points: "1 20 1 14 7 14" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" })
    ] });
    $[1] = t3;
  } else {
    t3 = $[1];
  }
  let t4;
  if ($[2] !== onRefresh || $[3] !== t2) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: t2, "data-tip": "Làm mới", onClick: onRefresh, children: [
      t3,
      "Làm mới"
    ] });
    $[2] = onRefresh;
    $[3] = t2;
    $[4] = t4;
  } else {
    t4 = $[4];
  }
  let t5;
  if ($[5] !== seg || $[6] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ins-head", children: [
      t1,
      seg,
      t4
    ] });
    $[5] = seg;
    $[6] = t4;
    $[7] = t5;
  } else {
    t5 = $[7];
  }
  return t5;
}
const SK_BAR_HEIGHTS = [42, 63, 55, 70, 48, 28, 80, 58, 66, 44, 74, 50, 61, 86];
const SK_STATS = [[46, 78, 108], [40, 70, 100], [54, 52, 86], [48, 64, 120]];
function SkRows(t0) {
  const $ = compilerRuntimeExports.c(2);
  const {
    count
  } = t0;
  let t1;
  if ($[0] !== count) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sk-rows", children: Array.from({
      length: count
    }, _temp$8) });
    $[0] = count;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  return t1;
}
function _temp$8(_, i) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sk" }, i);
}
function LoadingSkeleton() {
  const $ = compilerRuntimeExports.c(6);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sk-div", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sk", style: {
        width: 56,
        height: 11
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rule" })
    ] });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  let t1;
  if ($[1] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sk-strip", children: SK_STATS.map(_temp2$4) });
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  let t2;
  if ($[2] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sk", style: {
      width: 128,
      height: 11
    } });
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  let t3;
  if ($[3] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card solo", children: [
      t2,
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sk-bars", children: SK_BAR_HEIGHTS.map(_temp3$3) })
    ] });
    $[3] = t3;
  } else {
    t3 = $[3];
  }
  let t4;
  if ($[4] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sk", style: {
        width: 96,
        height: 11
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SkRows, { count: 5 })
    ] });
    $[4] = t4;
  } else {
    t4 = $[4];
  }
  let t5;
  if ($[5] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ins-skel", role: "status", "aria-label": "Đang tính toán thống kê từ bản ghi phiên", children: [
      t0,
      t1,
      t3,
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sk-cards2", children: [
        t4,
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sk", style: {
            width: 72,
            height: 11
          } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SkRows, { count: 3 })
        ] })
      ] })
    ] });
    $[5] = t5;
  } else {
    t5 = $[5];
  }
  return t5;
}
function _temp3$3(h, i_0) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sk", style: {
    height: `${h}%`
  } }, i_0);
}
function _temp2$4(t0, i) {
  const [lbl, num, sub] = t0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sk-stat", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sk", style: {
      width: lbl,
      height: 10
    } }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sk", style: {
      width: num,
      height: 22
    } }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sk", style: {
      width: sub,
      height: 9
    } })
  ] }, i);
}
function EarlyPanel() {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "early-panel", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 16 16", strokeWidth: 1.3, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "8", cy: "8", r: "6" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 5v3l2 1.3" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "Thống kê sẽ hiển thị dần khi bạn làm việc" }) })
    ] });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
}
function usePlanUsage() {
  const $ = compilerRuntimeExports.c(7);
  const [plan, setPlan] = reactExports.useState(null);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = [];
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  const [history, setHistory] = reactExports.useState(t0);
  const [ready, setReady] = reactExports.useState(false);
  let t1;
  let t2;
  if ($[1] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = () => {
      let disposed = false;
      (async () => {
        try {
          const reading = await window.api.getPlanUsage();
          if (disposed) {
            return;
          }
          setPlan(reading);
          setReady(true);
          if (!reading) {
            return;
          }
          const samples = await window.api.getPlanUsageHistory();
          if (!disposed) {
            setHistory(samples);
          }
        } catch {
          if (!disposed) {
            setReady(true);
          }
        }
      })();
      return () => {
        disposed = true;
      };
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
  if ($[3] !== history || $[4] !== plan || $[5] !== ready) {
    t3 = {
      plan,
      history,
      ready
    };
    $[3] = history;
    $[4] = plan;
    $[5] = ready;
    $[6] = t3;
  } else {
    t3 = $[6];
  }
  return t3;
}
function useEngineLimitHistory(engine, t0) {
  const $ = compilerRuntimeExports.c(10);
  const enabled = t0 === void 0 ? true : t0;
  let t1;
  if ($[0] !== engine) {
    t1 = (s) => s.engineLimits[engine];
    $[0] = engine;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const limits = useStore(t1);
  let t2;
  if ($[2] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = [];
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  const [history, setHistory] = reactExports.useState(t2);
  let t3;
  if ($[3] !== enabled || $[4] !== engine) {
    t3 = () => {
      if (!enabled) {
        return;
      }
      let disposed = false;
      window.api.getEngineLimitHistory(engine).then((samples) => {
        if (!disposed && samples) {
          setHistory(samples);
        }
      }).catch(_temp$7);
      return () => {
        disposed = true;
      };
    };
    $[3] = enabled;
    $[4] = engine;
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  let t4;
  if ($[6] !== enabled || $[7] !== engine || $[8] !== limits) {
    t4 = [engine, enabled, limits];
    $[6] = enabled;
    $[7] = engine;
    $[8] = limits;
    $[9] = t4;
  } else {
    t4 = $[9];
  }
  reactExports.useEffect(t3, t4);
  return history;
}
function _temp$7() {
}
const DAY_MS$1 = 864e5;
const X0 = 10;
const X1 = 330;
const Y0 = 96;
const Y1 = 12;
const x = (t, start, end) => X0 + (t - start) / (end - start) * (X1 - X0);
const y = (utilization) => Y0 - Math.min(100, Math.max(0, utilization)) / 100 * (Y0 - Y1);
function windowPoints(weekly, history, now) {
  const pts = history.filter((s) => s.resetsAt === weekly.resetsAt && s.at <= now).map((s) => ({
    at: s.at,
    utilization: s.utilization
  }));
  pts.push({
    at: now,
    utilization: weekly.utilization
  });
  return pts.sort((a, b) => a.at - b.at);
}
function dayLabels(start, now) {
  const today = new Date(now).setHours(0, 0, 0, 0);
  return Array.from({
    length: 7
  }, (_, i) => {
    const d = new Date(start + i * DAY_MS$1 + DAY_MS$1 / 2);
    const isToday = d.setHours(0, 0, 0, 0) === today;
    const label = new Date(d).toLocaleDateString(void 0, {
      weekday: "short"
    });
    return {
      label,
      cls: isToday ? "cur" : d.getTime() > today ? "fut" : ""
    };
  });
}
function WeekCurve(t0) {
  const $ = compilerRuntimeExports.c(22);
  const {
    weekly,
    history
  } = t0;
  let t1;
  let t2;
  let t3;
  let t4;
  let t5;
  if ($[0] !== history || $[1] !== weekly) {
    const now = Date.now();
    const pts = weekly ? windowPoints(weekly, history, now) : [];
    const end = weekly ? Date.parse(weekly.resetsAt) : now + 7 * DAY_MS$1;
    const start = end - 7 * DAY_MS$1;
    const firstPt = pts[0];
    const lastPt = pts[pts.length - 1];
    const building = !firstPt || !lastPt || pts.length < 3 || lastPt.at - firstPt.at < DAY_MS$1;
    const coords = pts.map((p) => ({
      px: x(p.at, start, end),
      py: y(p.utilization)
    }));
    const line = coords.map(_temp$6).join(" ");
    const first = coords[0];
    const last = coords[coords.length - 1];
    const area = first && last ? `M${first.px},${Y0} L` + coords.map(_temp2$3).join(" L") + ` L${last.px},${Y0} Z` : "";
    t3 = `pu-curve${building ? " building" : ""}`;
    if ($[7] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t4 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pu-trend-h", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "lbl", children: "Tuần này" }) });
      $[7] = t4;
    } else {
      t4 = $[7];
    }
    let t62;
    if ($[8] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t62 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pu-caps", "aria-hidden": "true", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Giới hạn 100%" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Đặt lại" })
      ] });
      $[8] = t62;
    } else {
      t62 = $[8];
    }
    let t72;
    let t82;
    if ($[9] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t72 = /* @__PURE__ */ jsxRuntimeExports.jsx("line", { className: "pu-ceiling", x1: X0, y1: Y1, x2: X1, y2: Y1 });
      t82 = /* @__PURE__ */ jsxRuntimeExports.jsx("line", { className: "pu-reset", x1: X1, y1: Y1, x2: X1, y2: Y0 });
      $[9] = t72;
      $[10] = t82;
    } else {
      t72 = $[9];
      t82 = $[10];
    }
    let t9;
    if ($[11] !== area) {
      t9 = area && /* @__PURE__ */ jsxRuntimeExports.jsx("path", { className: "pu-area", d: area });
      $[11] = area;
      $[12] = t9;
    } else {
      t9 = $[12];
    }
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pu-plot", children: [
      t62,
      /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { className: "pu-chart", viewBox: "0 0 340 104", preserveAspectRatio: "none", role: "img", "aria-label": "Mức sử dụng cộng dồn trong tuần từ lần đặt lại gần nhất đến hiện tại so với giới hạn 100%; các ngày còn lại tới kỳ đặt lại tiếp theo để trống", children: [
        t72,
        t82,
        t9,
        line && /* @__PURE__ */ jsxRuntimeExports.jsx("polyline", { className: "pu-line", points: line }),
        last && /* @__PURE__ */ jsxRuntimeExports.jsx("line", { className: "pu-nowline", x1: last.px, y1: Y1, x2: last.px, y2: Y0 }),
        last && /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { className: "pu-now", cx: last.px, cy: last.py, r: 3.5 })
      ] })
    ] });
    t1 = "pu-days";
    t2 = dayLabels(start, now).map(_temp3$2);
    $[0] = history;
    $[1] = weekly;
    $[2] = t1;
    $[3] = t2;
    $[4] = t3;
    $[5] = t4;
    $[6] = t5;
  } else {
    t1 = $[2];
    t2 = $[3];
    t3 = $[4];
    t4 = $[5];
    t5 = $[6];
  }
  let t6;
  if ($[13] !== t1 || $[14] !== t2) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: t1, children: t2 });
    $[13] = t1;
    $[14] = t2;
    $[15] = t6;
  } else {
    t6 = $[15];
  }
  let t7;
  if ($[16] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pu-building", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 16 16", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "8", cy: "8", r: "6" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 5v3l2 1.3" })
      ] }),
      "Đang tổng hợp lịch sử"
    ] });
    $[16] = t7;
  } else {
    t7 = $[16];
  }
  let t8;
  if ($[17] !== t3 || $[18] !== t4 || $[19] !== t5 || $[20] !== t6) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t3, children: [
      t4,
      t5,
      t6,
      t7
    ] });
    $[17] = t3;
    $[18] = t4;
    $[19] = t5;
    $[20] = t6;
    $[21] = t8;
  } else {
    t8 = $[21];
  }
  return t8;
}
function _temp3$2(d, i) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: d.cls, children: d.label }, i);
}
function _temp2$3(c_0) {
  return `${c_0.px},${c_0.py}`;
}
function _temp$6(c) {
  return `${c.px},${c.py}`;
}
const WARN_PCT = 80;
const REACHED_PCT = 100;
const WEEK_MINS = 10080;
const DAY_MINS = 1440;
const FIVE_HOUR_MINS = 300;
const SEVERITY_RANK = {
  crit: 2,
  warn: 1,
  "": 0
};
const CODEX_NAMES = {
  "5-hour limit": "Khung 5 giờ",
  "Weekly limit": "Hàng tuần"
};
function severity(used) {
  return used >= REACHED_PCT ? "crit" : used >= WARN_PCT ? "warn" : "";
}
function fmtResetAt(resetsAt) {
  const d = new Date(resetsAt);
  const day = d.toLocaleDateString(void 0, {
    weekday: "short"
  });
  const time = d.toLocaleTimeString(void 0, {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  });
  return `${day} ${time}`;
}
function fmtLimitReset(resetsAt, windowMins) {
  if (windowMins === void 0 || windowMins >= DAY_MINS) return fmtResetAt(resetsAt);
  return new Date(resetsAt).toLocaleTimeString(void 0, {
    hour: "numeric",
    minute: "2-digit"
  });
}
const fromBucket = (name, b, windowMins) => b && {
  name,
  used: b.utilization,
  resetsAt: b.resetsAt,
  ...windowMins !== void 0 && {
    windowMins
  }
};
function claudePlan(plan) {
  const subs = [fromBucket("Hàng tuần · Opus", plan.sevenDayOpus), fromBucket("Hàng tuần · Sonnet", plan.sevenDaySonnet), fromBucket("Khung 5 giờ", plan.fiveHour, FIVE_HOUR_MINS)];
  return {
    engine: "claude",
    weekly: fromBucket("Hàng tuần", plan.sevenDay),
    subs: subs.filter((s) => s !== null)
  };
}
const fromWindow = (w) => ({
  name: CODEX_NAMES[w.label] ?? w.label,
  used: w.usedPercent,
  resetsAt: w.resetsAt,
  windowMins: w.windowMins
});
function codexPlan(limits, nowMs) {
  const live = (limits?.windows ?? []).filter((w) => w.resetsAt === void 0 || Date.parse(w.resetsAt) > nowMs);
  if (live.length === 0) return null;
  const weekly = live.find((w) => w.windowMins === WEEK_MINS);
  return {
    engine: "codex",
    weekly: weekly ? fromWindow(weekly) : null,
    subs: live.filter((w) => w !== weekly).map(fromWindow)
  };
}
function tightestLimit(plan) {
  const all = plan.weekly ? [plan.weekly, ...plan.subs] : plan.subs;
  return all.reduce((top, l) => !top || l.used > top.used ? l : top, void 0);
}
function byPressure(plans) {
  return plans.flatMap((plan) => {
    const limit = tightestLimit(plan);
    return limit ? [{
      plan,
      limit
    }] : [];
  }).sort((a, b) => SEVERITY_RANK[severity(b.limit.used)] - SEVERITY_RANK[severity(a.limit.used)] || b.limit.used - a.limit.used);
}
function weeklyBucket(weekly) {
  return weekly?.resetsAt === void 0 ? null : {
    utilization: weekly.used,
    resetsAt: weekly.resetsAt
  };
}
function hasCurve(weekly, history, nowMs) {
  return !!weekly && windowPoints(weekly, history, nowMs).length >= 2;
}
const CARD_SEVERITY = {
  "": "",
  warn: " hot",
  crit: " reached"
};
function SubLimit(t0) {
  const $ = compilerRuntimeExports.c(17);
  const {
    limit
  } = t0;
  let t1;
  if ($[0] !== limit.used) {
    t1 = Math.round(limit.used);
    $[0] = limit.used;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const pct = t1;
  let t2;
  if ($[2] !== limit.used) {
    t2 = severity(limit.used);
    $[2] = limit.used;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  const cls = t2;
  const t3 = `pu-sub${cls && ` ${cls}`}`;
  let t4;
  if ($[4] !== limit.name) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "lbl", children: limit.name });
    $[4] = limit.name;
    $[5] = t4;
  } else {
    t4 = $[5];
  }
  let t5;
  if ($[6] !== pct) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "num", children: [
      pct,
      "%"
    ] });
    $[6] = pct;
    $[7] = t5;
  } else {
    t5 = $[7];
  }
  let t6;
  if ($[8] !== t4 || $[9] !== t5) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "top", children: [
      t4,
      t5
    ] });
    $[8] = t4;
    $[9] = t5;
    $[10] = t6;
  } else {
    t6 = $[10];
  }
  const t7 = `${Math.min(100, pct)}%`;
  let t8;
  if ($[11] !== t7) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hbar", children: /* @__PURE__ */ jsxRuntimeExports.jsx("i", { style: {
      width: t7
    } }) });
    $[11] = t7;
    $[12] = t8;
  } else {
    t8 = $[12];
  }
  let t9;
  if ($[13] !== t3 || $[14] !== t6 || $[15] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t3, children: [
      t6,
      t8
    ] });
    $[13] = t3;
    $[14] = t6;
    $[15] = t8;
    $[16] = t9;
  } else {
    t9 = $[16];
  }
  return t9;
}
function PlanSkeleton() {
  const $ = compilerRuntimeExports.c(6);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sk", style: {
      width: 110,
      height: 30
    } });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  let t1;
  if ($[1] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sk", style: {
      width: 172,
      height: 12,
      marginTop: 12
    } });
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  let t2;
  if ($[2] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sk", style: {
      height: 10
    } });
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  let t3;
  if ($[3] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sk", style: {
      height: 10
    } });
    $[3] = t3;
  } else {
    t3 = $[3];
  }
  let t4;
  if ($[4] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pu-reading", children: [
      t0,
      t1,
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sk-subs", children: [
        t2,
        t3,
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sk", style: {
          height: 10
        } })
      ] })
    ] });
    $[4] = t4;
  } else {
    t4 = $[4];
  }
  let t5;
  if ($[5] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pu-panel pu-skel", "aria-hidden": "true", children: [
      t4,
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sk", style: {
        minHeight: 150
      } })
    ] });
    $[5] = t5;
  } else {
    t5 = $[5];
  }
  return t5;
}
function PlanPanel(t0) {
  const $ = compilerRuntimeExports.c(27);
  const {
    reading,
    history,
    curve
  } = t0;
  const weekly = reading.weekly;
  let t1;
  if ($[0] !== weekly) {
    t1 = weekly ? `${Math.round(weekly.used)}%` : "—";
    $[0] = weekly;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  let t2;
  if ($[2] !== t1) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "num", children: t1 });
    $[2] = t1;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  let t3;
  if ($[4] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "of", children: "của giới hạn tuần" });
    $[4] = t3;
  } else {
    t3 = $[4];
  }
  let t4;
  if ($[5] !== t2) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pu-hero", children: [
      t2,
      t3
    ] });
    $[5] = t2;
    $[6] = t4;
  } else {
    t4 = $[6];
  }
  let t5;
  if ($[7] !== weekly) {
    t5 = weekly?.resetsAt && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pu-read2", children: [
      "Đặt lại ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "reset", children: fmtResetAt(weekly.resetsAt) })
    ] });
    $[7] = weekly;
    $[8] = t5;
  } else {
    t5 = $[8];
  }
  let t6;
  if ($[9] !== weekly) {
    t6 = weekly && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pu-over", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 16 16", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 1L1 14h14L8 1z" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 6v3.5M8 11.6v.1" })
      ] }),
      "Đã đạt giới hạn"
    ] });
    $[9] = weekly;
    $[10] = t6;
  } else {
    t6 = $[10];
  }
  let t7;
  if ($[11] !== reading.subs) {
    t7 = reading.subs.map(_temp$5);
    $[11] = reading.subs;
    $[12] = t7;
  } else {
    t7 = $[12];
  }
  let t8;
  if ($[13] !== t7) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pu-subs", children: t7 });
    $[13] = t7;
    $[14] = t8;
  } else {
    t8 = $[14];
  }
  let t9;
  if ($[15] !== t4 || $[16] !== t5 || $[17] !== t6 || $[18] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pu-reading", children: [
      t4,
      t5,
      t6,
      t8
    ] });
    $[15] = t4;
    $[16] = t5;
    $[17] = t6;
    $[18] = t8;
    $[19] = t9;
  } else {
    t9 = $[19];
  }
  let t10;
  if ($[20] !== curve || $[21] !== history || $[22] !== weekly) {
    t10 = curve && /* @__PURE__ */ jsxRuntimeExports.jsx(WeekCurve, { weekly: weeklyBucket(weekly), history });
    $[20] = curve;
    $[21] = history;
    $[22] = weekly;
    $[23] = t10;
  } else {
    t10 = $[23];
  }
  let t11;
  if ($[24] !== t10 || $[25] !== t9) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pu-panel", children: [
      t9,
      t10
    ] });
    $[24] = t10;
    $[25] = t9;
    $[26] = t11;
  } else {
    t11 = $[26];
  }
  return t11;
}
function _temp$5(s) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(SubLimit, { limit: s }, s.name);
}
function PlanCard(t0) {
  const $ = compilerRuntimeExports.c(14);
  const {
    reading,
    history,
    ready,
    curve: t1,
    mark,
    lines
  } = t0;
  const curve = t1 === void 0 ? true : t1;
  const hot = !lines && reading?.weekly ? CARD_SEVERITY[severity(reading.weekly.used)] : "";
  const t2 = `card plan solo${hot}`;
  let t3;
  let t4;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "lbl", children: "Mức dùng gói" });
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "free-tag", children: "Đã bao gồm" });
    $[0] = t3;
    $[1] = t4;
  } else {
    t3 = $[0];
    t4 = $[1];
  }
  let t5;
  if ($[2] !== mark) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-top", children: [
      mark,
      t3,
      t4
    ] });
    $[2] = mark;
    $[3] = t5;
  } else {
    t5 = $[3];
  }
  let t6;
  if ($[4] !== curve || $[5] !== history || $[6] !== lines || $[7] !== reading || $[8] !== ready) {
    t6 = lines ?? (!reading ? ready ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "early-line", children: "Hiển thị sau phiên đầu tiên của bạn" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(PlanSkeleton, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(PlanPanel, { reading, history, curve }));
    $[4] = curve;
    $[5] = history;
    $[6] = lines;
    $[7] = reading;
    $[8] = ready;
    $[9] = t6;
  } else {
    t6 = $[9];
  }
  let t7;
  if ($[10] !== t2 || $[11] !== t5 || $[12] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t2, children: [
      t5,
      t6
    ] });
    $[10] = t2;
    $[11] = t5;
    $[12] = t6;
    $[13] = t7;
  } else {
    t7 = $[13];
  }
  return t7;
}
function PlanAllLines(t0) {
  const $ = compilerRuntimeExports.c(7);
  const {
    plans,
    onPick
  } = t0;
  let t1;
  if ($[0] !== onPick || $[1] !== plans) {
    let t22;
    if ($[3] !== onPick) {
      t22 = (t3) => {
        const {
          plan,
          limit
        } = t3;
        const Mark = ENGINE_MARK[plan.engine];
        const name = ENGINE_NAME[plan.engine];
        const pct = Math.round(limit.used);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: `pu-eng ${severity(limit.used)}`, "data-tip": `Mức dùng gói ${name}`, onClick: () => onPick(plan.engine), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Mark, { className: "eng-ic", "aria-hidden": "true" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "nm", children: name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w", children: limit.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hbar", children: /* @__PURE__ */ jsxRuntimeExports.jsx("i", { style: {
            width: `${Math.min(100, pct)}%`
          } }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "pct", children: [
            pct,
            "%"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rs", children: limit.resetsAt && `Đặt lại ${fmtLimitReset(limit.resetsAt, limit.windowMins)}` }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "go", "aria-hidden": "true", children: "›" })
        ] }, plan.engine);
      };
      $[3] = onPick;
      $[4] = t22;
    } else {
      t22 = $[4];
    }
    t1 = byPressure(plans).map(t22);
    $[0] = onPick;
    $[1] = plans;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  let t2;
  if ($[5] !== t1) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pu-all", children: t1 });
    $[5] = t1;
    $[6] = t2;
  } else {
    t2 = $[6];
  }
  return t2;
}
function PlanMark(t0) {
  const $ = compilerRuntimeExports.c(3);
  const {
    engine
  } = t0;
  const Mark = ENGINE_MARK[engine];
  const t1 = ENGINE_NAME[engine];
  let t2;
  if ($[0] !== Mark || $[1] !== t1) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx(Mark, { className: "eng-ic", role: "img", "aria-label": t1 });
    $[0] = Mark;
    $[1] = t1;
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  return t2;
}
function PlanSection(t0) {
  const $ = compilerRuntimeExports.c(27);
  const {
    engine,
    mixed,
    planCard,
    onPick
  } = t0;
  const {
    plan,
    history,
    ready
  } = usePlanUsage();
  const codexReady = useStore(_temp$4);
  const {
    limits,
    now
  } = useEngineLimits("codex", codexReady && engine !== "claude");
  const codexHistory = useEngineLimitHistory("codex", codexReady && engine === "codex");
  let t1;
  if ($[0] !== plan) {
    t1 = plan ? claudePlan(plan) : null;
    $[0] = plan;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const claude = t1;
  let codex;
  let t2;
  if ($[2] !== codexHistory || $[3] !== engine || $[4] !== limits || $[5] !== now) {
    t2 = /* @__PURE__ */ Symbol.for("react.early_return_sentinel");
    bb0: {
      codex = codexPlan(limits, now);
      if (engine === "antigravity") {
        t2 = null;
        break bb0;
      }
      if (engine === "codex") {
        if (!codex) {
          t2 = null;
          break bb0;
        }
        const curve = hasCurve(weeklyBucket(codex.weekly), codexHistory, now);
        let t32;
        if ($[8] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
          t32 = /* @__PURE__ */ jsxRuntimeExports.jsx(PlanMark, { engine: "codex" });
          $[8] = t32;
        } else {
          t32 = $[8];
        }
        let t42;
        if ($[9] !== codex || $[10] !== codexHistory || $[11] !== curve) {
          t42 = /* @__PURE__ */ jsxRuntimeExports.jsx(PlanCard, { reading: codex, history: codexHistory, curve, ready: true, mark: t32 });
          $[9] = codex;
          $[10] = codexHistory;
          $[11] = curve;
          $[12] = t42;
        } else {
          t42 = $[12];
        }
        t2 = t42;
        break bb0;
      }
    }
    $[2] = codexHistory;
    $[3] = engine;
    $[4] = limits;
    $[5] = now;
    $[6] = codex;
    $[7] = t2;
  } else {
    codex = $[6];
    t2 = $[7];
  }
  if (t2 !== /* @__PURE__ */ Symbol.for("react.early_return_sentinel")) {
    return t2;
  }
  let t3;
  if ($[13] !== claude || $[14] !== codex) {
    t3 = [claude, codex].filter(_temp2$2);
    $[13] = claude;
    $[14] = codex;
    $[15] = t3;
  } else {
    t3 = $[15];
  }
  const both = t3;
  if (engine === "all" && mixed && both.length > 1) {
    let t42;
    if ($[16] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t42 = [];
      $[16] = t42;
    } else {
      t42 = $[16];
    }
    let t52;
    if ($[17] !== both || $[18] !== onPick) {
      t52 = /* @__PURE__ */ jsxRuntimeExports.jsx(PlanCard, { reading: null, history: t42, ready: true, lines: /* @__PURE__ */ jsxRuntimeExports.jsx(PlanAllLines, { plans: both, onPick }) });
      $[17] = both;
      $[18] = onPick;
      $[19] = t52;
    } else {
      t52 = $[19];
    }
    return t52;
  }
  if (!planCard) {
    return null;
  }
  let t4;
  if ($[20] !== mixed) {
    t4 = mixed && /* @__PURE__ */ jsxRuntimeExports.jsx(PlanMark, { engine: "claude" });
    $[20] = mixed;
    $[21] = t4;
  } else {
    t4 = $[21];
  }
  let t5;
  if ($[22] !== claude || $[23] !== history || $[24] !== ready || $[25] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx(PlanCard, { reading: claude, history, ready, mark: t4 });
    $[22] = claude;
    $[23] = history;
    $[24] = ready;
    $[25] = t4;
    $[26] = t5;
  } else {
    t5 = $[26];
  }
  return t5;
}
function _temp2$2(p) {
  return p !== null;
}
function _temp$4(s) {
  return s.engineAuth.codex?.state === "ready";
}
const WINDOWS = ["1d", "7d", "30d", "all"];
const SEG_LABEL = {
  "1d": "Hôm nay",
  "7d": "7d",
  "30d": "30d",
  all: "Toàn thời gian"
};
function WinDivider(t0) {
  const $ = compilerRuntimeExports.c(9);
  const {
    window: window2,
    onPick
  } = t0;
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "lbl", children: "Khung thời gian" });
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  let t2;
  if ($[1] !== onPick || $[2] !== window2) {
    t2 = WINDOWS.map((w) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: w === window2 ? "on" : void 0, onClick: () => onPick(w), children: SEG_LABEL[w] }, w));
    $[1] = onPick;
    $[2] = window2;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  let t3;
  if ($[4] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "seg", "data-tip": "Áp dụng khung thời gian cho toàn bộ phần bên dưới", children: t2 });
    $[4] = t2;
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  let t4;
  if ($[6] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rule" });
    $[6] = t4;
  } else {
    t4 = $[6];
  }
  let t5;
  if ($[7] !== t3) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "win-divider", children: [
      t1,
      t3,
      t4
    ] });
    $[7] = t3;
    $[8] = t5;
  } else {
    t5 = $[8];
  }
  return t5;
}
const USD = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD"
});
const fmtUsd = (usd) => USD.format(usd);
function listed(parts) {
  return parts.length < 2 ? parts.join("") : `${parts.slice(0, -1).join(", ")} và ${parts.at(-1)}`;
}
function unpricedNote(unpriced) {
  if (unpriced.length === 0) return null;
  const what = listed(unpriced.map((u) => `${formatTokens(u.tokens)} trên ${u.model}`));
  return `Bỏ qua ${what}: không có giá niêm yết`;
}
function CostFigure(t0) {
  const $ = compilerRuntimeExports.c(9);
  const {
    usd,
    unpriced
  } = t0;
  let t1;
  if ($[0] !== unpriced) {
    t1 = unpricedNote(unpriced);
    $[0] = unpriced;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const note = t1;
  let t2;
  if ($[2] !== usd) {
    t2 = fmtUsd(usd);
    $[2] = usd;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  let t3;
  if ($[4] !== note) {
    t3 = note && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "part", "data-tip": note, children: "+" });
    $[4] = note;
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  let t4;
  if ($[6] !== t2 || $[7] !== t3) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t2,
      t3
    ] });
    $[6] = t2;
    $[7] = t3;
    $[8] = t4;
  } else {
    t4 = $[8];
  }
  return t4;
}
const WARM_TEACHING = "Lần đọc nóng (warm read) tốn ít hơn khoảng 10× so với lần đọc lạnh (cold read).";
const COLD_CAUSE = "được mở lại sau khi nhàn rỗi quá thời hạn của cache";
function coldReadRecord(coldWrites) {
  if (coldWrites.count === 0) return "Không có lần đọc lại lạnh nào trong khung thời gian này.";
  const size = formatTokens(coldWrites.tokens);
  return coldWrites.count === 1 ? `Một lần đọc lại lạnh trong khung thời gian này, ~${size}: một phiên ${COLD_CAUSE}.` : `${coldWrites.count} lần đọc lại lạnh trong khung thời gian này, ~${size}: các phiên ${COLD_CAUSE}.`;
}
function warmTip(stats) {
  return stats.caps.coldWrites ? `${WARM_TEACHING} ${coldReadRecord(stats.coldWrites)}` : WARM_TEACHING;
}
function CostTile(t0) {
  const $ = compilerRuntimeExports.c(15);
  const {
    cost
  } = t0;
  let t1;
  if ($[0] !== cost.unpriced) {
    t1 = unpricedNote(cost.unpriced);
    $[0] = cost.unpriced;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const note = t1;
  const t2 = note ?? "Không phải hóa đơn";
  let t3;
  if ($[2] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "lbl", children: "Chi phí" });
    $[2] = t3;
  } else {
    t3 = $[2];
  }
  let t4;
  if ($[3] !== cost.usd) {
    t4 = fmtUsd(cost.usd);
    $[3] = cost.usd;
    $[4] = t4;
  } else {
    t4 = $[4];
  }
  let t5;
  if ($[5] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "num", children: t4 });
    $[5] = t4;
    $[6] = t5;
  } else {
    t5 = $[6];
  }
  let t6;
  if ($[7] !== note) {
    t6 = note && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(FactDot, {}),
      "partial"
    ] });
    $[7] = note;
    $[8] = t6;
  } else {
    t6 = $[8];
  }
  let t7;
  if ($[9] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "sub", children: [
      "theo giá niêm yết",
      t6
    ] });
    $[9] = t6;
    $[10] = t7;
  } else {
    t7 = $[10];
  }
  let t8;
  if ($[11] !== t2 || $[12] !== t5 || $[13] !== t7) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stat", "data-tip": t2, children: [
      t3,
      t5,
      t7
    ] });
    $[11] = t2;
    $[12] = t5;
    $[13] = t7;
    $[14] = t8;
  } else {
    t8 = $[14];
  }
  return t8;
}
function WinStrip(t0) {
  const $ = compilerRuntimeExports.c(26);
  const {
    stats
  } = t0;
  const {
    caps
  } = stats;
  const t1 = caps.cacheReads ? "Đầu vào, đầu ra và đọc cache" : "Đầu vào và đầu ra";
  let t2;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "lbl", children: "Token" });
    $[0] = t2;
  } else {
    t2 = $[0];
  }
  let t3;
  if ($[1] !== stats.totalTokens) {
    t3 = formatTokens(stats.totalTokens);
    $[1] = stats.totalTokens;
    $[2] = t3;
  } else {
    t3 = $[2];
  }
  let t4;
  if ($[3] !== t3) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "num", children: t3 });
    $[3] = t3;
    $[4] = t4;
  } else {
    t4 = $[4];
  }
  let t5;
  if ($[5] !== t1 || $[6] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stat", "data-tip": t1, children: [
      t2,
      t4
    ] });
    $[5] = t1;
    $[6] = t4;
    $[7] = t5;
  } else {
    t5 = $[7];
  }
  let t6;
  if ($[8] !== stats.cost) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx(CostTile, { cost: stats.cost });
    $[8] = stats.cost;
    $[9] = t6;
  } else {
    t6 = $[9];
  }
  let t7;
  if ($[10] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "lbl", children: "Phiên" });
    $[10] = t7;
  } else {
    t7 = $[10];
  }
  let t8;
  if ($[11] !== stats.sessionCount) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "num", children: stats.sessionCount });
    $[11] = stats.sessionCount;
    $[12] = t8;
  } else {
    t8 = $[12];
  }
  let t9;
  if ($[13] !== stats.turns) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "sub", children: [
      stats.turns,
      " lượt"
    ] });
    $[13] = stats.turns;
    $[14] = t9;
  } else {
    t9 = $[14];
  }
  let t10;
  if ($[15] !== t8 || $[16] !== t9) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stat", children: [
      t7,
      t8,
      t9
    ] });
    $[15] = t8;
    $[16] = t9;
    $[17] = t10;
  } else {
    t10 = $[17];
  }
  let t11;
  if ($[18] !== caps.cacheReads || $[19] !== stats) {
    t11 = caps.cacheReads && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stat", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "lbl", children: "Đọc nóng" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "num", children: cacheHitPct(stats.cacheReadInputTokens, stats.totalInputTokens) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "info-i", "data-tip": warmTip(stats), children: "i" })
    ] });
    $[18] = caps.cacheReads;
    $[19] = stats;
    $[20] = t11;
  } else {
    t11 = $[20];
  }
  let t12;
  if ($[21] !== t10 || $[22] !== t11 || $[23] !== t5 || $[24] !== t6) {
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "win-strip", children: [
      t5,
      t6,
      t10,
      t11
    ] });
    $[21] = t10;
    $[22] = t11;
    $[23] = t5;
    $[24] = t6;
    $[25] = t12;
  } else {
    t12 = $[25];
  }
  return t12;
}
const DAY_MS = 864e5;
const MAX_BARS = 60;
function parseDay(day) {
  const [yy, mm, dd] = day.split("-").map(Number);
  return new Date(yy ?? 1970, (mm ?? 1) - 1, dd ?? 1);
}
function localDayKey$1(d) {
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
function fmtDay(day) {
  return parseDay(day).toLocaleDateString(void 0, {
    month: "short",
    day: "numeric"
  });
}
function fmtHour(hour) {
  const d = /* @__PURE__ */ new Date();
  d.setHours(hour, 0, 0, 0);
  return d.toLocaleTimeString(void 0, {
    hour: "numeric"
  });
}
function dayDomain(byDay, window2) {
  const today = /* @__PURE__ */ new Date();
  today.setHours(0, 0, 0, 0);
  let count = window2 === "1d" ? 1 : window2 === "7d" ? 7 : 30;
  if (window2 === "all" || window2 === void 0) {
    const first = byDay[0];
    const span = first ? Math.floor((today.getTime() - parseDay(first.day).getTime()) / DAY_MS) + 1 : 7;
    count = Math.min(MAX_BARS, Math.max(7, span));
  }
  return Array.from({
    length: count
  }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - (count - 1 - i));
    return localDayKey$1(d);
  });
}
function hourDomain() {
  return Array.from({
    length: (/* @__PURE__ */ new Date()).getHours() + 1
  }, (_, h) => h);
}
function dayCells(byDay, window2) {
  const byKey = new Map(byDay.map((b) => [b.day, b]));
  return dayDomain(byDay, window2).map((day) => ({
    key: day,
    label: fmtDay(day),
    bucket: byKey.get(day)
  }));
}
function hourCells(byHour) {
  const byKey = new Map(byHour.map((b) => [b.hour, b]));
  return hourDomain().map((hour) => ({
    key: `h${hour}`,
    label: fmtHour(hour),
    bucket: byKey.get(hour)
  }));
}
function cellValue(b, unit) {
  return unit === "cost" ? b.cost.usd : b.tokens;
}
function cellParts(b, unit) {
  if (unit === "cost") return {
    warm: b.cost.warmUsd,
    cold: b.cost.coldUsd,
    output: b.cost.outputUsd
  };
  return {
    warm: b.cacheReadInputTokens,
    cold: Math.max(0, b.inputTokens - b.cacheReadInputTokens),
    output: Math.max(0, b.tokens - b.inputTokens)
  };
}
const SEGS = [{
  part: "warm",
  cls: "s-hit",
  word: "warm",
  legend: "Đọc nóng",
  color: "var(--m-hit)"
}, {
  part: "cold",
  cls: "s-miss",
  word: "cold",
  legend: "Đọc lạnh",
  color: "var(--m-miss)"
}, {
  part: "output",
  cls: "s-out",
  word: "output",
  legend: "Đầu ra",
  color: "var(--m-out)"
}];
const fmtValue = (v, unit) => unit === "cost" ? fmtUsd(v) : formatTokens(v);
function Segments(t0) {
  const $ = compilerRuntimeExports.c(5);
  const {
    parts
  } = t0;
  const sum = parts.warm + parts.cold + parts.output;
  if (sum <= 0) {
    return null;
  }
  let t1;
  if ($[0] !== parts || $[1] !== sum) {
    t1 = SEGS.map((s) => parts[s.part] > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `tb-seg ${s.cls}`, style: {
      height: `${parts[s.part] / sum * 100}%`
    } }, s.part));
    $[0] = parts;
    $[1] = sum;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  let t2;
  if ($[3] !== t1) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: t1 });
    $[3] = t1;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  return t2;
}
function SplitPop(t0) {
  const $ = compilerRuntimeExports.c(20);
  const {
    b,
    unit
  } = t0;
  let t1;
  let t2;
  let t3;
  let t4;
  let t5;
  let t6;
  if ($[0] !== b || $[1] !== unit) {
    const parts = cellParts(b, unit);
    t3 = " ";
    t4 = "· ";
    if ($[8] !== b.cacheReadInputTokens || $[9] !== b.inputTokens) {
      t5 = cacheHitPct(b.cacheReadInputTokens, b.inputTokens);
      $[8] = b.cacheReadInputTokens;
      $[9] = b.inputTokens;
      $[10] = t5;
    } else {
      t5 = $[10];
    }
    t6 = " warm";
    t1 = "r2";
    t2 = SEGS.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(reactExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tb-mk", style: {
        background: s.color
      } }),
      fmtValue(parts[s.part], unit),
      " ",
      s.word
    ] }, s.part));
    $[0] = b;
    $[1] = unit;
    $[2] = t1;
    $[3] = t2;
    $[4] = t3;
    $[5] = t4;
    $[6] = t5;
    $[7] = t6;
  } else {
    t1 = $[2];
    t2 = $[3];
    t3 = $[4];
    t4 = $[5];
    t5 = $[6];
    t6 = $[7];
  }
  let t7;
  if ($[11] !== t1 || $[12] !== t2) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: t1, children: t2 });
    $[11] = t1;
    $[12] = t2;
    $[13] = t7;
  } else {
    t7 = $[13];
  }
  let t8;
  if ($[14] !== t3 || $[15] !== t4 || $[16] !== t5 || $[17] !== t6 || $[18] !== t7) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t3,
      t4,
      t5,
      t6,
      t7
    ] });
    $[14] = t3;
    $[15] = t4;
    $[16] = t5;
    $[17] = t6;
    $[18] = t7;
    $[19] = t8;
  } else {
    t8 = $[19];
  }
  return t8;
}
function Bar(t0) {
  const $ = compilerRuntimeExports.c(32);
  const {
    cell,
    b,
    max,
    unit,
    split
  } = t0;
  let t1;
  if ($[0] !== b || $[1] !== max || $[2] !== unit) {
    t1 = Math.round(cellValue(b, unit) / max * 100);
    $[0] = b;
    $[1] = max;
    $[2] = unit;
    $[3] = t1;
  } else {
    t1 = $[3];
  }
  const h = Math.max(3, t1);
  const t2 = `${h}%`;
  let t3;
  if ($[4] !== t2) {
    t3 = {
      height: t2
    };
    $[4] = t2;
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  let t4;
  if ($[6] !== b || $[7] !== split || $[8] !== unit) {
    t4 = split ? /* @__PURE__ */ jsxRuntimeExports.jsx(Segments, { parts: cellParts(b, unit) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tb-seg s-tok", style: {
      height: "100%"
    } });
    $[6] = b;
    $[7] = split;
    $[8] = unit;
    $[9] = t4;
  } else {
    t4 = $[9];
  }
  let t5;
  if ($[10] !== t3 || $[11] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tb-bar", style: t3, children: t4 });
    $[10] = t3;
    $[11] = t4;
    $[12] = t5;
  } else {
    t5 = $[12];
  }
  let t6;
  if ($[13] !== cell.label) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: cell.label });
    $[13] = cell.label;
    $[14] = t6;
  } else {
    t6 = $[14];
  }
  let t7;
  if ($[15] !== b.cost || $[16] !== b.tokens || $[17] !== unit) {
    t7 = unit === "cost" ? /* @__PURE__ */ jsxRuntimeExports.jsx(CostFigure, { usd: b.cost.usd, unpriced: b.cost.unpriced }) : formatTokens(b.tokens);
    $[15] = b.cost;
    $[16] = b.tokens;
    $[17] = unit;
    $[18] = t7;
  } else {
    t7 = $[18];
  }
  let t8;
  if ($[19] !== t7) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: t7 });
    $[19] = t7;
    $[20] = t8;
  } else {
    t8 = $[20];
  }
  let t9;
  if ($[21] !== b || $[22] !== split || $[23] !== unit) {
    t9 = split && /* @__PURE__ */ jsxRuntimeExports.jsx(SplitPop, { b, unit });
    $[21] = b;
    $[22] = split;
    $[23] = unit;
    $[24] = t9;
  } else {
    t9 = $[24];
  }
  let t10;
  if ($[25] !== t6 || $[26] !== t8 || $[27] !== t9) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tb-pop", children: [
      t6,
      " · ",
      t8,
      t9
    ] });
    $[25] = t6;
    $[26] = t8;
    $[27] = t9;
    $[28] = t10;
  } else {
    t10 = $[28];
  }
  let t11;
  if ($[29] !== t10 || $[30] !== t5) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tb-cell", children: [
      t5,
      t10
    ] });
    $[29] = t10;
    $[30] = t5;
    $[31] = t11;
  } else {
    t11 = $[31];
  }
  return t11;
}
function EmptyBar(t0) {
  const $ = compilerRuntimeExports.c(6);
  const {
    cell
  } = t0;
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tb-bar" });
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  let t2;
  if ($[1] !== cell.label) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: cell.label });
    $[1] = cell.label;
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  let t3;
  if ($[3] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "r2", children: "chưa có mức dùng" });
    $[3] = t3;
  } else {
    t3 = $[3];
  }
  let t4;
  if ($[4] !== t2) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tb-cell empty", children: [
      t1,
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tb-pop", children: [
        t2,
        t3
      ] })
    ] });
    $[4] = t2;
    $[5] = t4;
  } else {
    t4 = $[5];
  }
  return t4;
}
function UnitSeg(t0) {
  const $ = compilerRuntimeExports.c(4);
  const {
    unit,
    onPick
  } = t0;
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = ["tokens", "cost"];
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  let t2;
  if ($[1] !== onPick || $[2] !== unit) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "seg", role: "group", "aria-label": "Đơn vị", children: t1.map((u) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: u === unit ? "on" : "", "aria-pressed": u === unit, onClick: () => onPick(u), children: u === "tokens" ? "Token" : "Chi phí" }, u)) });
    $[1] = onPick;
    $[2] = unit;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  return t2;
}
function Legend() {
  const $ = compilerRuntimeExports.c(1);
  let t0;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "trend-legend", children: SEGS.map(_temp$3) });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
}
function _temp$3(s) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sw", style: {
      background: s.color
    } }),
    s.legend
  ] }, s.part);
}
function barsLabel(hourly, unit, split) {
  const scope = hourly ? "Theo giờ hôm nay" : "Theo ngày trong khung thời gian";
  return `${scope}${unit === "cost" ? ", tính bằng đô-la theo giá niêm yết" : ""}${split ? ", chia theo đọc nóng, đọc lạnh và đầu ra" : ""}`;
}
function TrendCard(t0) {
  const $ = compilerRuntimeExports.c(45);
  const {
    byDay,
    byHour,
    window: window2,
    split
  } = t0;
  const [unit, setUnit] = reactExports.useState("tokens");
  const hourly = window2 === "1d";
  let cells;
  let t1;
  let t2;
  let t3;
  let t4;
  let t5;
  let t6;
  let t7;
  let ticks;
  if ($[0] !== byDay || $[1] !== byHour || $[2] !== hourly || $[3] !== split || $[4] !== unit || $[5] !== window2) {
    cells = hourly ? hourCells(byHour) : dayCells(byDay, window2);
    const max = Math.max(0, ...cells.map((c) => c.bucket ? cellValue(c.bucket, unit) : 0)) || 1;
    ticks = cells.length > 3 ? [0, Math.floor(cells.length / 3), Math.floor(2 * cells.length / 3)] : [0];
    t5 = "card trend solo";
    let t82;
    if ($[15] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t82 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "lbl", children: "Mức dùng theo thời gian" });
      $[15] = t82;
    } else {
      t82 = $[15];
    }
    if ($[16] !== unit) {
      t6 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-top", children: [
        t82,
        /* @__PURE__ */ jsxRuntimeExports.jsx(UnitSeg, { unit, onPick: setUnit })
      ] });
      $[16] = unit;
      $[17] = t6;
    } else {
      t6 = $[17];
    }
    if ($[18] !== split) {
      t7 = split && /* @__PURE__ */ jsxRuntimeExports.jsx(Legend, {});
      $[18] = split;
      $[19] = t7;
    } else {
      t7 = $[19];
    }
    t1 = "trend-bars";
    t2 = "img";
    if ($[20] !== hourly || $[21] !== split || $[22] !== unit) {
      t3 = barsLabel(hourly, unit, split);
      $[20] = hourly;
      $[21] = split;
      $[22] = unit;
      $[23] = t3;
    } else {
      t3 = $[23];
    }
    let t92;
    if ($[24] !== max || $[25] !== split || $[26] !== unit) {
      t92 = (cell) => cell.bucket && cell.bucket.tokens > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(Bar, { cell, b: cell.bucket, max, unit, split }, cell.key) : /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyBar, { cell }, cell.key);
      $[24] = max;
      $[25] = split;
      $[26] = unit;
      $[27] = t92;
    } else {
      t92 = $[27];
    }
    t4 = cells.map(t92);
    $[0] = byDay;
    $[1] = byHour;
    $[2] = hourly;
    $[3] = split;
    $[4] = unit;
    $[5] = window2;
    $[6] = cells;
    $[7] = t1;
    $[8] = t2;
    $[9] = t3;
    $[10] = t4;
    $[11] = t5;
    $[12] = t6;
    $[13] = t7;
    $[14] = ticks;
  } else {
    cells = $[6];
    t1 = $[7];
    t2 = $[8];
    t3 = $[9];
    t4 = $[10];
    t5 = $[11];
    t6 = $[12];
    t7 = $[13];
    ticks = $[14];
  }
  let t8;
  if ($[28] !== t1 || $[29] !== t2 || $[30] !== t3 || $[31] !== t4) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: t1, role: t2, "aria-label": t3, children: t4 });
    $[28] = t1;
    $[29] = t2;
    $[30] = t3;
    $[31] = t4;
    $[32] = t8;
  } else {
    t8 = $[32];
  }
  let t9;
  if ($[33] !== cells || $[34] !== ticks) {
    t9 = ticks.map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: cells[i]?.label ?? "" }, i));
    $[33] = cells;
    $[34] = ticks;
    $[35] = t9;
  } else {
    t9 = $[35];
  }
  let t10;
  if ($[36] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Hiện tại" });
    $[36] = t10;
  } else {
    t10 = $[36];
  }
  let t11;
  if ($[37] !== t9) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "trend-axis", children: [
      t9,
      t10
    ] });
    $[37] = t9;
    $[38] = t11;
  } else {
    t11 = $[38];
  }
  let t12;
  if ($[39] !== t11 || $[40] !== t5 || $[41] !== t6 || $[42] !== t7 || $[43] !== t8) {
    t12 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t5, children: [
      t6,
      t7,
      t8,
      t11
    ] });
    $[39] = t11;
    $[40] = t5;
    $[41] = t6;
    $[42] = t7;
    $[43] = t8;
    $[44] = t12;
  } else {
    t12 = $[44];
  }
  return t12;
}
const LOW_N = 5;
function WarmCell(t0) {
  const $ = compilerRuntimeExports.c(6);
  const {
    r
  } = t0;
  if (r.inputTokens <= 0) {
    let t12;
    if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t12 = /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "num nodata", children: "—" });
      $[0] = t12;
    } else {
      t12 = $[0];
    }
    return t12;
  }
  let t1;
  if ($[1] !== r.cacheReadInputTokens || $[2] !== r.inputTokens) {
    t1 = cacheHitPct(r.cacheReadInputTokens, r.inputTokens);
    $[1] = r.cacheReadInputTokens;
    $[2] = r.inputTokens;
    $[3] = t1;
  } else {
    t1 = $[3];
  }
  let t2;
  if ($[4] !== t1) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "num", children: t1 });
    $[4] = t1;
    $[5] = t2;
  } else {
    t2 = $[5];
  }
  return t2;
}
function Row(t0) {
  const $ = compilerRuntimeExports.c(34);
  const {
    r,
    top,
    warm
  } = t0;
  const lowN = r.sessions < LOW_N;
  const t1 = lowN ? "lown" : void 0;
  let t2;
  if ($[0] !== r.name) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: r.name });
    $[0] = r.name;
    $[1] = t2;
  } else {
    t2 = $[1];
  }
  const t3 = `hbar${lowN ? "" : " sig"}`;
  let t4;
  if ($[2] !== r.tokens || $[3] !== top) {
    t4 = Math.round(r.tokens / top * 100);
    $[2] = r.tokens;
    $[3] = top;
    $[4] = t4;
  } else {
    t4 = $[4];
  }
  const t5 = `${Math.max(2, t4)}%`;
  let t6;
  if ($[5] !== t5) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx("i", { style: {
      width: t5
    } });
    $[5] = t5;
    $[6] = t6;
  } else {
    t6 = $[6];
  }
  let t7;
  if ($[7] !== t3 || $[8] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "shcell", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: t3, children: t6 }) });
    $[7] = t3;
    $[8] = t6;
    $[9] = t7;
  } else {
    t7 = $[9];
  }
  let t8;
  if ($[10] !== r.inputTokens) {
    t8 = formatTokens(r.inputTokens);
    $[10] = r.inputTokens;
    $[11] = t8;
  } else {
    t8 = $[11];
  }
  let t9;
  if ($[12] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "num io", children: t8 });
    $[12] = t8;
    $[13] = t9;
  } else {
    t9 = $[13];
  }
  let t10;
  if ($[14] !== r.outputTokens) {
    t10 = formatTokens(r.outputTokens);
    $[14] = r.outputTokens;
    $[15] = t10;
  } else {
    t10 = $[15];
  }
  let t11;
  if ($[16] !== t10) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "num io", children: t10 });
    $[16] = t10;
    $[17] = t11;
  } else {
    t11 = $[17];
  }
  let t12;
  if ($[18] !== r || $[19] !== warm) {
    t12 = warm && /* @__PURE__ */ jsxRuntimeExports.jsx(WarmCell, { r });
    $[18] = r;
    $[19] = warm;
    $[20] = t12;
  } else {
    t12 = $[20];
  }
  let t13;
  if ($[21] !== lowN) {
    t13 = lowN && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tag-lown", "data-tip": "Ít hơn 5", children: "Số mẫu ít" });
    $[21] = lowN;
    $[22] = t13;
  } else {
    t13 = $[22];
  }
  let t14;
  if ($[23] !== r.sessions || $[24] !== t13) {
    t14 = /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "num", children: [
      r.sessions,
      t13
    ] });
    $[23] = r.sessions;
    $[24] = t13;
    $[25] = t14;
  } else {
    t14 = $[25];
  }
  let t15;
  if ($[26] !== t1 || $[27] !== t11 || $[28] !== t12 || $[29] !== t14 || $[30] !== t2 || $[31] !== t7 || $[32] !== t9) {
    t15 = /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: t1, children: [
      t2,
      t7,
      t9,
      t11,
      t12,
      t14
    ] });
    $[26] = t1;
    $[27] = t11;
    $[28] = t12;
    $[29] = t14;
    $[30] = t2;
    $[31] = t7;
    $[32] = t9;
    $[33] = t15;
  } else {
    t15 = $[33];
  }
  return t15;
}
function DimTable(t0) {
  const $ = compilerRuntimeExports.c(25);
  const {
    head,
    rows,
    warm
  } = t0;
  let t1;
  if ($[0] !== rows) {
    t1 = Math.max(1, ...rows.map(_temp$2));
    $[0] = rows;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const top = t1;
  let t2;
  if ($[2] !== head) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: head });
    $[2] = head;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  let t3;
  let t4;
  let t5;
  if ($[4] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "Tỷ trọng" });
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "num", children: "Vào" });
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "num", children: "Ra" });
    $[4] = t3;
    $[5] = t4;
    $[6] = t5;
  } else {
    t3 = $[4];
    t4 = $[5];
    t5 = $[6];
  }
  let t6;
  if ($[7] !== warm) {
    t6 = warm && /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "num", children: "Nóng" });
    $[7] = warm;
    $[8] = t6;
  } else {
    t6 = $[8];
  }
  let t7;
  if ($[9] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "num", children: "n" });
    $[9] = t7;
  } else {
    t7 = $[9];
  }
  let t8;
  if ($[10] !== t2 || $[11] !== t6) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
      t2,
      t3,
      t4,
      t5,
      t6,
      t7
    ] }) });
    $[10] = t2;
    $[11] = t6;
    $[12] = t8;
  } else {
    t8 = $[12];
  }
  let t9;
  if ($[13] !== rows || $[14] !== top || $[15] !== warm) {
    let t102;
    if ($[17] !== top || $[18] !== warm) {
      t102 = (r_0) => /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { r: r_0, top, warm }, r_0.key);
      $[17] = top;
      $[18] = warm;
      $[19] = t102;
    } else {
      t102 = $[19];
    }
    t9 = rows.map(t102);
    $[13] = rows;
    $[14] = top;
    $[15] = warm;
    $[16] = t9;
  } else {
    t9 = $[16];
  }
  let t10;
  if ($[20] !== t9) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: t9 });
    $[20] = t9;
    $[21] = t10;
  } else {
    t10 = $[21];
  }
  let t11;
  if ($[22] !== t10 || $[23] !== t8) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "table bymodel", children: [
      t8,
      t10
    ] });
    $[22] = t10;
    $[23] = t8;
    $[24] = t11;
  } else {
    t11 = $[24];
  }
  return t11;
}
function _temp$2(r) {
  return r.tokens;
}
const TYPE_LABEL = {
  main: "Luồng chính",
  nested: "Phiên lồng nhau",
  scheduled: "Lượt chạy theo lịch"
};
function modelRows(byModel, marks) {
  return byModel.map((m) => ({
    ...m,
    key: `${m.engine}:${m.model}`,
    name: marks ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "mdl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(RowMark, { engine: m.engine }),
      m.model
    ] }) : m.model
  }));
}
function typeRows(byType) {
  return byType.filter((t) => t.tokens > 0).map((t) => ({
    ...t,
    key: t.type,
    name: TYPE_LABEL[t.type]
  }));
}
function DimSeg(t0) {
  const $ = compilerRuntimeExports.c(4);
  const {
    dim,
    onPick
  } = t0;
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = ["model", "type"];
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  let t2;
  if ($[1] !== dim || $[2] !== onPick) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "seg", role: "group", "aria-label": "Nhóm theo", children: t1.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: d === dim ? "on" : "", "aria-pressed": d === dim, onClick: () => onPick(d), children: d === "model" ? "Mô hình" : "Loại" }, d)) });
    $[1] = dim;
    $[2] = onPick;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  return t2;
}
function ConcentrateCard(t0) {
  const $ = compilerRuntimeExports.c(12);
  const {
    byModel,
    byType,
    warm,
    marks
  } = t0;
  const [dim, setDim] = reactExports.useState("model");
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "lbl", children: "Nơi tập trung token" });
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  let t2;
  if ($[1] !== dim) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-top", children: [
      t1,
      /* @__PURE__ */ jsxRuntimeExports.jsx(DimSeg, { dim, onPick: setDim })
    ] });
    $[1] = dim;
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  let t3;
  if ($[3] !== byModel || $[4] !== byType || $[5] !== dim || $[6] !== marks || $[7] !== warm) {
    t3 = dim === "model" ? /* @__PURE__ */ jsxRuntimeExports.jsx(DimTable, { head: "Mô hình", rows: modelRows(byModel, marks), warm }) : /* @__PURE__ */ jsxRuntimeExports.jsx(DimTable, { head: "Loại", rows: typeRows(byType), warm });
    $[3] = byModel;
    $[4] = byType;
    $[5] = dim;
    $[6] = marks;
    $[7] = warm;
    $[8] = t3;
  } else {
    t3 = $[8];
  }
  let t4;
  if ($[9] !== t2 || $[10] !== t3) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card", children: [
      t2,
      t3
    ] });
    $[9] = t2;
    $[10] = t3;
    $[11] = t4;
  } else {
    t4 = $[11];
  }
  return t4;
}
const METHOD = "Đếm số lần tự động nén (auto-compaction) trong khung thời gian này. Token: ngữ cảnh trước mỗi lần nén trừ đi prompt của yêu cầu tiếp theo. Các lần nén do bạn tự chạy hoặc khi đang nhàn rỗi không được tính.";
function GuardrailsCard(t0) {
  const $ = compilerRuntimeExports.c(20);
  const {
    guardrails,
    engine,
    marks
  } = t0;
  if (!guardrails || engine !== "all" && isExternalEngine(engine) || guardrails.autoCompactions === 0) {
    return null;
  }
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "lbl", children: "Cơ chế kiểm soát được đo lường" });
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  let t2;
  if ($[1] !== marks) {
    t2 = marks && /* @__PURE__ */ jsxRuntimeExports.jsx(RowMark, { engine: "claude" });
    $[1] = marks;
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  let t3;
  if ($[3] !== t2) {
    t3 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "section-lbl", children: [
      t1,
      t2
    ] });
    $[3] = t2;
    $[4] = t3;
  } else {
    t3 = $[4];
  }
  let t4;
  if ($[5] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "proof-cols", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Loại sự kiện" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "pc-n", children: "Đã đếm" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "pc-t", children: "Token" })
    ] });
    $[5] = t4;
  } else {
    t4 = $[5];
  }
  let t5;
  if ($[6] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "pr-what", children: /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "Tự động nén" }) });
    $[6] = t5;
  } else {
    t5 = $[6];
  }
  let t6;
  if ($[7] !== guardrails.autoCompactions) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "pr-n", children: /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: guardrails.autoCompactions }) });
    $[7] = guardrails.autoCompactions;
    $[8] = t6;
  } else {
    t6 = $[8];
  }
  let t7;
  if ($[9] !== guardrails.tokensAvoided) {
    t7 = formatTokens(guardrails.tokensAvoided);
    $[9] = guardrails.tokensAvoided;
    $[10] = t7;
  } else {
    t7 = $[10];
  }
  let t8;
  if ($[11] !== t7) {
    t8 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "pr-v", children: /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: t7 }) });
    $[11] = t7;
    $[12] = t8;
  } else {
    t8 = $[12];
  }
  let t9;
  if ($[13] !== t6 || $[14] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "proof", children: [
      t4,
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "proof-row", "data-tip": "Tránh đọc lại ngữ cảnh", children: [
        t5,
        t6,
        t8
      ] })
    ] });
    $[13] = t6;
    $[14] = t8;
    $[15] = t9;
  } else {
    t9 = $[15];
  }
  let t10;
  if ($[16] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t10 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "proof-foot", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "pr-method", "data-tip": METHOD, children: [
      "Phương thức & nhật ký sự kiện",
      /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 12 12", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2 6h7M6.5 2.5 10 6 6.5 9.5" }) })
    ] }) });
    $[16] = t10;
  } else {
    t10 = $[16];
  }
  let t11;
  if ($[17] !== t3 || $[18] !== t9) {
    t11 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      t3,
      t9,
      t10
    ] });
    $[17] = t3;
    $[18] = t9;
    $[19] = t11;
  } else {
    t11 = $[19];
  }
  return t11;
}
const TOP_N = 5;
function rankSessions(stats) {
  const rows = [];
  for (const p of stats.byProject) {
    for (const r of p.rows) {
      rows.push({
        engine: r.engine,
        agentSessionId: r.agentSessionId,
        title: r.title,
        projectId: p.projectId,
        projectName: p.projectName,
        tokens: r.tokens,
        cacheReadInputTokens: r.cacheReadInputTokens,
        totalInputTokens: r.totalInputTokens
      });
    }
  }
  return rows.sort((a, b) => b.tokens - a.tokens).slice(0, TOP_N);
}
function TopSessionsCard(t0) {
  const $ = compilerRuntimeExports.c(15);
  const {
    stats,
    marks,
    onOpen
  } = t0;
  let t1;
  let t2;
  let t3;
  let t4;
  if ($[0] !== marks || $[1] !== onOpen || $[2] !== stats) {
    const ranked = rankSessions(stats);
    const top = ranked[0]?.tokens ?? 1;
    t3 = "card";
    if ($[7] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-top", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "lbl", children: "Các phiên dùng nhiều nhất" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "info-i", "data-tip": "Các phiên tốn nhiều token nhất — bao gồm cả phiên đang mở và đã đóng. Nhấp vào một hàng để mở chi tiết Mức dùng của dự án.", children: "i" })
      ] });
      $[7] = t4;
    } else {
      t4 = $[7];
    }
    t1 = "trank";
    t2 = ranked.map((row, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "trank-row", "data-tip": "Mở chi tiết Mức dùng", onClick: () => onOpen(row.projectId), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rk", children: i + 1 }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "who2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: row.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: row.projectName })
      ] }),
      marks && /* @__PURE__ */ jsxRuntimeExports.jsx(RowMark, { engine: row.engine }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hbar sig", children: /* @__PURE__ */ jsxRuntimeExports.jsx("i", { style: {
        width: `${Math.max(2, Math.round(row.tokens / top * 100))}%`
      } }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "rt2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: formatTokens(row.tokens) }),
        stats.caps.cacheReads && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(FactDot, {}),
          cacheHitPct(row.cacheReadInputTokens, row.totalInputTokens)
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "go", children: "↗" })
    ] }, row.agentSessionId));
    $[0] = marks;
    $[1] = onOpen;
    $[2] = stats;
    $[3] = t1;
    $[4] = t2;
    $[5] = t3;
    $[6] = t4;
  } else {
    t1 = $[3];
    t2 = $[4];
    t3 = $[5];
    t4 = $[6];
  }
  let t5;
  if ($[8] !== t1 || $[9] !== t2) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: t1, children: t2 });
    $[8] = t1;
    $[9] = t2;
    $[10] = t5;
  } else {
    t5 = $[10];
  }
  let t6;
  if ($[11] !== t3 || $[12] !== t4 || $[13] !== t5) {
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t3, children: [
      t4,
      t5
    ] });
    $[11] = t3;
    $[12] = t4;
    $[13] = t5;
    $[14] = t6;
  } else {
    t6 = $[14];
  }
  return t6;
}
function ByProjectCard(t0) {
  const $ = compilerRuntimeExports.c(9);
  const {
    stats,
    onOpen
  } = t0;
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t1 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "card-top", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "lbl", children: "Theo dự án" }) });
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  let t2;
  if ($[1] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t2 = /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "Dự án" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "num", children: "Phiên" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "num", children: "Số lượt" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "num", children: "Token" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "num", children: "Chi phí" })
    ] }) });
    $[1] = t2;
  } else {
    t2 = $[1];
  }
  let t3;
  if ($[2] !== onOpen || $[3] !== stats.byProject) {
    let t42;
    if ($[5] !== onOpen) {
      t42 = (p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { "data-tip": `Mở các phiên của ${p.projectName}`, onClick: () => onOpen(p.projectId), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "proj-link", children: p.projectName }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "num", children: p.sessions }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "num", children: p.turns }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "num", children: formatTokens(p.tokens) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "num", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CostFigure, { usd: p.cost.usd, unpriced: p.cost.unpriced }) })
      ] }, p.projectId);
      $[5] = onOpen;
      $[6] = t42;
    } else {
      t42 = $[6];
    }
    t3 = stats.byProject.map(t42);
    $[2] = onOpen;
    $[3] = stats.byProject;
    $[4] = t3;
  } else {
    t3 = $[4];
  }
  let t4;
  if ($[7] !== t3) {
    t4 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card", children: [
      t1,
      /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "table projects", children: [
        t2,
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: t3 })
      ] })
    ] });
    $[7] = t3;
    $[8] = t4;
  } else {
    t4 = $[8];
  }
  return t4;
}
const CELL = 13;
const GAP = 3;
const MIN_WEEKS = 12;
const MAX_WEEKS = 48;
const GUTTER = 26 + 8;
function localDayKey(d) {
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
function level(count) {
  if (count === 0) return 0;
  return count <= 5 ? 1 : count <= 14 ? 2 : count <= 26 ? 3 : 4;
}
function peakHour(promptHours) {
  const max = Math.max(...promptHours, 0);
  if (max === 0) return "—";
  const h = promptHours.indexOf(max);
  const fmt = (hour) => {
    const twelve = hour % 12 === 0 ? 12 : hour % 12;
    return `${twelve} ${hour < 12 ? "AM" : "CH"}`;
  };
  const from = fmt(h);
  const to = fmt((h + 1) % 24);
  const [fh, fm] = from.split(" ");
  const [th, tm] = to.split(" ");
  return fm === tm ? `${fh}–${th} ${tm}` : `${from}–${to}`;
}
function buildGrid(rhythm, weeks) {
  const today = /* @__PURE__ */ new Date();
  today.setHours(0, 0, 0, 0);
  const start = new Date(today);
  start.setDate(today.getDate() - today.getDay() - (weeks - 1) * 7);
  const monthLabels = [];
  const cols = [];
  const counts = [];
  let activeDays = 0;
  let totalDays = 0;
  let prevMonth = -1;
  for (let w = 0; w < weeks; w++) {
    const weekStart = new Date(start);
    weekStart.setDate(start.getDate() + w * 7);
    monthLabels.push(weekStart.getMonth() !== prevMonth ? weekStart.toLocaleDateString(void 0, {
      month: "short"
    }) : "");
    prevMonth = weekStart.getMonth();
    const col = [];
    for (let dow = 0; dow < 7; dow++) {
      const d = new Date(start);
      d.setDate(start.getDate() + w * 7 + dow);
      if (d > today) {
        col.push({
          count: 0,
          title: "",
          lvl: 0,
          fut: true
        });
        continue;
      }
      const count = rhythm.promptsByDay[localDayKey(d)] ?? 0;
      totalDays++;
      if (count > 0) {
        activeDays++;
        counts.push(count);
      }
      const ds = d.toLocaleDateString(void 0, {
        month: "short",
        day: "numeric"
      });
      const title = `${count === 0 ? "chưa có prompt" : `${count} prompt${count === 1 ? "" : "s"}`} · ${ds}`;
      col.push({
        count,
        title,
        lvl: level(count),
        fut: false
      });
    }
    cols.push(col);
  }
  if (monthLabels[0] && monthLabels[1]) monthLabels[0] = "";
  counts.sort((a, b) => a - b);
  const median = counts.length ? counts[Math.floor(counts.length / 2)] ?? 0 : 0;
  return {
    weeks,
    monthLabels,
    cols,
    activeDays,
    totalDays,
    median
  };
}
function useFittedWeeks() {
  const $ = compilerRuntimeExports.c(4);
  const wrapRef = reactExports.useRef(null);
  const [weeks, setWeeks] = reactExports.useState(MIN_WEEKS);
  let t0;
  let t1;
  if ($[0] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t0 = () => {
      const el = wrapRef.current;
      if (!el || typeof ResizeObserver === "undefined") {
        return;
      }
      let timer;
      const fit = () => {
        const avail = el.clientWidth - GUTTER;
        setWeeks(Math.max(MIN_WEEKS, Math.min(MAX_WEEKS, Math.floor((avail + GAP) / (CELL + GAP)))));
      };
      const ro = new ResizeObserver(() => {
        clearTimeout(timer);
        timer = setTimeout(fit, 150);
      });
      ro.observe(el);
      fit();
      return () => {
        clearTimeout(timer);
        ro.disconnect();
      };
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
  if ($[2] !== weeks) {
    t2 = {
      wrapRef,
      weeks
    };
    $[2] = weeks;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  return t2;
}
function RhythmCard(t0) {
  const $ = compilerRuntimeExports.c(75);
  const {
    rhythm
  } = t0;
  const {
    wrapRef,
    weeks
  } = useFittedWeeks();
  let grid;
  let ramp;
  let t1;
  let t10;
  let t11;
  let t12;
  let t13;
  let t14;
  let t2;
  let t3;
  let t4;
  let t5;
  let t6;
  let t7;
  let t8;
  let t9;
  if ($[0] !== rhythm || $[1] !== weeks || $[2] !== wrapRef) {
    grid = buildGrid(rhythm, weeks);
    let t152;
    if ($[19] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t152 = [0, 22, 46, 70, 100];
      $[19] = t152;
    } else {
      t152 = $[19];
    }
    ramp = t152;
    t13 = "card rhythm";
    if ($[20] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t14 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "card-top", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "lbl", "data-tip": "Bỏ qua khung thời gian", children: "Thời điểm làm việc" }) });
      $[20] = t14;
    } else {
      t14 = $[20];
    }
    t11 = "rhythm-body";
    let t162;
    if ($[21] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t162 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rr-k", children: "Ngày hoạt động" });
      $[21] = t162;
    } else {
      t162 = $[21];
    }
    const t172 = `${grid.activeDays} trên ${grid.totalDays}`;
    let t182;
    if ($[22] !== t172) {
      t182 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rr", children: [
        t162,
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rr-v", children: t172 })
      ] });
      $[22] = t172;
      $[23] = t182;
    } else {
      t182 = $[23];
    }
    let t192;
    if ($[24] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t192 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rr-k", children: "Giờ cao điểm" });
      $[24] = t192;
    } else {
      t192 = $[24];
    }
    let t202;
    if ($[25] !== rhythm.promptHours) {
      t202 = peakHour(rhythm.promptHours);
      $[25] = rhythm.promptHours;
      $[26] = t202;
    } else {
      t202 = $[26];
    }
    let t212;
    if ($[27] !== t202) {
      t212 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rr", children: [
        t192,
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rr-v", children: t202 })
      ] });
      $[27] = t202;
      $[28] = t212;
    } else {
      t212 = $[28];
    }
    let t222;
    if ($[29] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t222 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rr-k", children: "Ngày điển hình" });
      $[29] = t222;
    } else {
      t222 = $[29];
    }
    const t232 = grid.median > 0 ? `${grid.median} prompt${grid.median === 1 ? "" : "s"}` : "—";
    let t242;
    if ($[30] !== t232) {
      t242 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rr", children: [
        t222,
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rr-v", children: t232 })
      ] });
      $[30] = t232;
      $[31] = t242;
    } else {
      t242 = $[31];
    }
    if ($[32] !== t182 || $[33] !== t212 || $[34] !== t242) {
      t12 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rhythm-reads", children: [
        t182,
        t212,
        t242
      ] });
      $[32] = t182;
      $[33] = t212;
      $[34] = t242;
      $[35] = t12;
    } else {
      t12 = $[35];
    }
    t10 = "rhythm-grid";
    t7 = "actwrap";
    t8 = wrapRef;
    if ($[36] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
      t9 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "actdays", "aria-hidden": "true", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "T2" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "T4" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "T6" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", {})
      ] });
      $[36] = t9;
    } else {
      t9 = $[36];
    }
    t5 = "actgrid";
    t6 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "actmonths", "aria-hidden": "true", children: grid.monthLabels.map(_temp$1) });
    t1 = "actmap";
    t2 = "img";
    t3 = `Số prompt mỗi ngày trong ${grid.weeks} tuần qua`;
    t4 = grid.cols.map(_temp3$1);
    $[0] = rhythm;
    $[1] = weeks;
    $[2] = wrapRef;
    $[3] = grid;
    $[4] = ramp;
    $[5] = t1;
    $[6] = t10;
    $[7] = t11;
    $[8] = t12;
    $[9] = t13;
    $[10] = t14;
    $[11] = t2;
    $[12] = t3;
    $[13] = t4;
    $[14] = t5;
    $[15] = t6;
    $[16] = t7;
    $[17] = t8;
    $[18] = t9;
  } else {
    grid = $[3];
    ramp = $[4];
    t1 = $[5];
    t10 = $[6];
    t11 = $[7];
    t12 = $[8];
    t13 = $[9];
    t14 = $[10];
    t2 = $[11];
    t3 = $[12];
    t4 = $[13];
    t5 = $[14];
    t6 = $[15];
    t7 = $[16];
    t8 = $[17];
    t9 = $[18];
  }
  let t15;
  if ($[37] !== t1 || $[38] !== t2 || $[39] !== t3 || $[40] !== t4) {
    t15 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: t1, role: t2, "aria-label": t3, children: t4 });
    $[37] = t1;
    $[38] = t2;
    $[39] = t3;
    $[40] = t4;
    $[41] = t15;
  } else {
    t15 = $[41];
  }
  let t16;
  if ($[42] !== t15 || $[43] !== t5 || $[44] !== t6) {
    t16 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t5, children: [
      t6,
      t15
    ] });
    $[42] = t15;
    $[43] = t5;
    $[44] = t6;
    $[45] = t16;
  } else {
    t16 = $[45];
  }
  let t17;
  if ($[46] !== t16 || $[47] !== t7 || $[48] !== t8 || $[49] !== t9) {
    t17 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t7, ref: t8, children: [
      t9,
      t16
    ] });
    $[46] = t16;
    $[47] = t7;
    $[48] = t8;
    $[49] = t9;
    $[50] = t17;
  } else {
    t17 = $[50];
  }
  let t18;
  if ($[51] !== grid.weeks) {
    t18 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
      grid.weeks,
      " tuần trước"
    ] });
    $[51] = grid.weeks;
    $[52] = t18;
  } else {
    t18 = $[52];
  }
  let t19;
  if ($[53] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t19 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Ít hơn" });
    $[53] = t19;
  } else {
    t19 = $[53];
  }
  let t20;
  if ($[54] !== ramp) {
    t20 = ramp.map(_temp4$1);
    $[54] = ramp;
    $[55] = t20;
  } else {
    t20 = $[55];
  }
  let t21;
  if ($[56] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t21 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Nhiều hơn" });
    $[56] = t21;
  } else {
    t21 = $[56];
  }
  let t22;
  if ($[57] !== t20) {
    t22 = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ramp", children: [
      t19,
      t20,
      t21
    ] });
    $[57] = t20;
    $[58] = t22;
  } else {
    t22 = $[58];
  }
  let t23;
  if ($[59] === /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel")) {
    t23 = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Tuần này" });
    $[59] = t23;
  } else {
    t23 = $[59];
  }
  let t24;
  if ($[60] !== t18 || $[61] !== t22) {
    t24 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "actscale", children: [
      t18,
      t22,
      t23
    ] });
    $[60] = t18;
    $[61] = t22;
    $[62] = t24;
  } else {
    t24 = $[62];
  }
  let t25;
  if ($[63] !== t10 || $[64] !== t17 || $[65] !== t24) {
    t25 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t10, children: [
      t17,
      t24
    ] });
    $[63] = t10;
    $[64] = t17;
    $[65] = t24;
    $[66] = t25;
  } else {
    t25 = $[66];
  }
  let t26;
  if ($[67] !== t11 || $[68] !== t12 || $[69] !== t25) {
    t26 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t11, children: [
      t12,
      t25
    ] });
    $[67] = t11;
    $[68] = t12;
    $[69] = t25;
    $[70] = t26;
  } else {
    t26 = $[70];
  }
  let t27;
  if ($[71] !== t13 || $[72] !== t14 || $[73] !== t26) {
    t27 = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: t13, children: [
      t14,
      t26
    ] });
    $[71] = t13;
    $[72] = t14;
    $[73] = t26;
    $[74] = t27;
  } else {
    t27 = $[74];
  }
  return t27;
}
function _temp4$1(mix) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("i", { style: {
    background: mix === 0 ? "var(--card)" : mix === 100 ? "var(--accent)" : `color-mix(in srgb, var(--accent) ${mix}%, var(--card))`
  } }, mix);
}
function _temp3$1(col, w) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "actcol", children: col.map(_temp2$1) }, w);
}
function _temp2$1(cell, dow) {
  return cell.fut ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "actcell fut" }, dow) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `actcell${cell.lvl ? ` l${cell.lvl}` : ""}`, "data-tip": cell.title }, dow);
}
function _temp$1(m, i) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: m }, i);
}
const nav = trace("nav");
function InsightsView() {
  const $ = compilerRuntimeExports.c(34);
  const stats = useStore(_temp);
  const loading = useStore(_temp2);
  const filters = useStore(_temp3);
  const load = useStore(_temp4);
  const openUsage = useStore(_temp5);
  const {
    current: engine,
    shown: mixed
  } = useEngineFilter();
  const window2 = filters.window ?? "7d";
  const marks = mixed && engine === "all";
  let t0;
  if ($[0] !== load) {
    t0 = (e) => {
      nav("insights-engine", {
        engine: e
      });
      load({
        engine: e
      });
    };
    $[0] = load;
    $[1] = t0;
  } else {
    t0 = $[1];
  }
  const pickEngine = t0;
  let t1;
  if ($[2] !== openUsage) {
    t1 = (projectId) => {
      nav("open-usage", {
        projectId
      });
      openUsage(projectId);
    };
    $[2] = openUsage;
    $[3] = t1;
  } else {
    t1 = $[3];
  }
  const openProject = t1;
  let t2;
  if ($[4] !== stats) {
    t2 = !!stats && stats.sessionCount === 0 && Object.keys(stats.rhythm.promptsByDay).length === 0;
    $[4] = stats;
    $[5] = t2;
  } else {
    t2 = $[5];
  }
  const early = t2;
  let t3;
  if ($[6] !== engine || $[7] !== mixed || $[8] !== pickEngine) {
    t3 = mixed && /* @__PURE__ */ jsxRuntimeExports.jsx(EngineSeg, { current: engine, onPick: pickEngine });
    $[6] = engine;
    $[7] = mixed;
    $[8] = pickEngine;
    $[9] = t3;
  } else {
    t3 = $[9];
  }
  let t4;
  if ($[10] !== load) {
    t4 = () => void load();
    $[10] = load;
    $[11] = t4;
  } else {
    t4 = $[11];
  }
  let t5;
  if ($[12] !== loading || $[13] !== t3 || $[14] !== t4) {
    t5 = /* @__PURE__ */ jsxRuntimeExports.jsx(InsightsHead, { seg: t3, loading, onRefresh: t4 });
    $[12] = loading;
    $[13] = t3;
    $[14] = t4;
    $[15] = t5;
  } else {
    t5 = $[15];
  }
  const t6 = stats?.caps.planCard !== false;
  let t7;
  if ($[16] !== engine || $[17] !== mixed || $[18] !== pickEngine || $[19] !== t6) {
    t7 = /* @__PURE__ */ jsxRuntimeExports.jsx(PlanSection, { engine, mixed, planCard: t6, onPick: pickEngine });
    $[16] = engine;
    $[17] = mixed;
    $[18] = pickEngine;
    $[19] = t6;
    $[20] = t7;
  } else {
    t7 = $[20];
  }
  let t8;
  if ($[21] !== early || $[22] !== engine || $[23] !== load || $[24] !== loading || $[25] !== marks || $[26] !== openProject || $[27] !== stats || $[28] !== window2) {
    t8 = !stats ? loading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSkeleton, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "ins-empty", children: "Chưa có dữ liệu." }) : early ? /* @__PURE__ */ jsxRuntimeExports.jsx(EarlyPanel, {}) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(WinDivider, { window: window2, onPick: (w) => void load({
        window: w
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(WinStrip, { stats }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(EngineFootnote, { engines: stats.engines }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TrendCard, { byDay: stats.byDay, byHour: stats.byHour, window: window2, split: stats.caps.cacheReads }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ConcentrateCard, { byModel: stats.byModel, byType: stats.byType, warm: stats.caps.cacheReads, marks }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(GuardrailsCard, { guardrails: stats.guardrails, engine, marks }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(RhythmCard, { rhythm: stats.rhythm }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "cards2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TopSessionsCard, { stats, marks, onOpen: openProject }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ByProjectCard, { stats, onOpen: openProject })
      ] })
    ] });
    $[21] = early;
    $[22] = engine;
    $[23] = load;
    $[24] = loading;
    $[25] = marks;
    $[26] = openProject;
    $[27] = stats;
    $[28] = window2;
    $[29] = t8;
  } else {
    t8 = $[29];
  }
  let t9;
  if ($[30] !== t5 || $[31] !== t7 || $[32] !== t8) {
    t9 = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ins-view", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ins-col", children: [
      t5,
      t7,
      t8
    ] }) });
    $[30] = t5;
    $[31] = t7;
    $[32] = t8;
    $[33] = t9;
  } else {
    t9 = $[33];
  }
  return t9;
}
function _temp5(s_3) {
  return s_3.openUsage;
}
function _temp4(s_2) {
  return s_2.loadUsageStats;
}
function _temp3(s_1) {
  return s_1.usageFilters;
}
function _temp2(s_0) {
  return s_0.usageStatsLoading;
}
function _temp(s) {
  return s.usageStats;
}
export {
  InsightsView
};
