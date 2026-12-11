import { s as styles_default, c as classRenderer_v3_unified_default, a as classDiagram_default, C as ClassDB } from "./chunk-V7JOEXUC-CbVZnHw6.js";
import { _ as __name } from "./mermaid.core-Bn5QW-6B.js";
import "./chunk-5VM5RSS4-Bes7Otno.js";
import "./chunk-XXDRQBXY-CesgZGdD.js";
import "./chunk-VR4S4FIN-BRXgjxuL.js";
import "./chunk-32BRIVSS-BaEGPzeH.js";
import "./index-DP_3JS2N.js";
var diagram = {
  parser: classDiagram_default,
  get db() {
    return new ClassDB();
  },
  renderer: classRenderer_v3_unified_default,
  styles: styles_default,
  init: /* @__PURE__ */ __name((cnf) => {
    if (!cnf.class) {
      cnf.class = {};
    }
    cnf.class.arrowMarkerAbsolute = cnf.arrowMarkerAbsolute;
  }, "init")
};
export {
  diagram
};
