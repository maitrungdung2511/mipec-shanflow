import { c as createFlowDiagram, s as styles_default } from "./flowDiagram-23GEKE2U-HVa6CUH_.js";
import { _ as __name } from "./mermaid.core-Bn5QW-6B.js";
import "./chunk-5VM5RSS4-Bes7Otno.js";
import "./chunk-XXDRQBXY-CesgZGdD.js";
import "./chunk-VR4S4FIN-BRXgjxuL.js";
import "./chunk-32BRIVSS-BaEGPzeH.js";
import "./index-DP_3JS2N.js";
import "./channel-C4gzQtXG.js";
var getStyles = /* @__PURE__ */ __name((options) => `${styles_default(options)}
  .swimlane.cluster rect {
    stroke: ${options.clusterBorder} !important;
  }
  [data-look="neo"].cluster rect {
    filter: none;
  }
`, "getStyles");
var styles_default2 = getStyles;
var diagram = createFlowDiagram({ defaultLayout: "swimlane", styles: styles_default2 });
export {
  diagram
};
