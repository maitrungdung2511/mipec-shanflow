import { s as styles_default, b as stateRenderer_v3_unified_default, a as stateDiagram_default, S as StateDB } from "./chunk-EX3LRPZG-CQMEdoaN.js";
import { _ as __name } from "./mermaid.core-Bn5QW-6B.js";
import "./chunk-XXDRQBXY-CesgZGdD.js";
import "./chunk-VR4S4FIN-BRXgjxuL.js";
import "./chunk-32BRIVSS-BaEGPzeH.js";
import "./index-DP_3JS2N.js";
var diagram = {
  parser: stateDiagram_default,
  get db() {
    return new StateDB(2);
  },
  renderer: stateRenderer_v3_unified_default,
  styles: styles_default,
  init: /* @__PURE__ */ __name((cnf) => {
    if (!cnf.state) {
      cnf.state = {};
    }
    cnf.state.arrowMarkerAbsolute = cnf.arrowMarkerAbsolute;
  }, "init")
};
export {
  diagram
};
