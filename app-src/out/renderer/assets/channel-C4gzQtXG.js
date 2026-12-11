import { U as Utils, O as Color } from "./mermaid.core-Bn5QW-6B.js";
const channel = (color, channel2) => {
  return Utils.lang.round(Color.parse(color)[channel2]);
};
export {
  channel as c
};
