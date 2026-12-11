import { s as shortcut, p as platform, d as chordsFor, e as chordMatches, f as fromDomEvent } from "./index-DP_3JS2N.js";
function pressed(id, e) {
  const def = shortcut(id);
  const p = platform();
  return !!def && chordsFor(def, p).some((c) => chordMatches(c, fromDomEvent(e), p));
}
export {
  pressed as p
};
