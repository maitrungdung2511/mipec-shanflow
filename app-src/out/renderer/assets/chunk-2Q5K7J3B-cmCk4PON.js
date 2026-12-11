import { _ as __name } from "./mermaid.core-Bn5QW-6B.js";
var ImperativeState = class {
  constructor(init) {
    this.init = init;
    this.records = this.init();
  }
  static {
    __name(this, "ImperativeState");
  }
  reset() {
    this.records = this.init();
  }
};
export {
  ImperativeState as I
};
