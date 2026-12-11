import { r as reactExports, i as findCommands, k as findSteps, o as openFind } from "./index-DP_3JS2N.js";
import { K as KeyRouter, r as runCommand } from "./reader-CZPzdkGn.js";
function useKeyRouter(bindings, state, escape) {
  const ref = reactExports.useRef(state);
  ref.current = state;
  reactExports.useEffect(() => new KeyRouter({
    bindings,
    state: () => ref.current,
    escape
  }).install(), [bindings, escape]);
}
function runMenuCommands() {
  return window.api.onMenuCommand((id) => void runCommand(id));
}
const stepTab = (dir) => ({
  when: (s) => s.tabIds.length > 1,
  run: (s) => {
    const n = s.tabIds.length;
    const at = s.tabIds.indexOf(s.activeTab ?? "");
    s.selectTab(s.tabIds[at < 0 ? dir < 0 ? n - 1 : 0 : (at + dir + n) % n]);
  }
});
const VIEWER_BINDINGS = {
  find: {
    run: (s) => void (openFind() || s.openFind())
  },
  ...findSteps,
  zoomIn: {
    run: (s) => s.stepZoom(1)
  },
  zoomOut: {
    run: (s) => s.stepZoom(-1)
  },
  zoomReset: {
    run: (s) => s.resetZoom()
  },
  close: {
    run: (s) => s.closeTab()
  },
  "tab.prev": stepTab(-1),
  "tab.next": stepTab(1)
};
function viewerEscape(e, s) {
  if (s.findOpen) {
    e.preventDefault();
    s.closeFind();
  } else if (s.maximized) {
    e.preventDefault();
    s.restore();
  }
}
const REVIEW_BINDINGS = {
  ...findCommands,
  close: {
    run: () => window.close()
  },
  push: {
    run: (s) => s.askPush()
  }
};
function reviewEscape(e, s) {
  if (!s.commitError && !s.pushFailure) return;
  e.preventDefault();
  s.clearErrors();
}
export {
  REVIEW_BINDINGS as R,
  VIEWER_BINDINGS as V,
  runMenuCommands as a,
  reviewEscape as r,
  useKeyRouter as u,
  viewerEscape as v
};
