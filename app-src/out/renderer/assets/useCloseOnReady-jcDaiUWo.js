import { g as compilerRuntimeExports, r as reactExports } from "./index-DP_3JS2N.js";
function useCloseOnReady(ready, close) {
  const $ = compilerRuntimeExports.c(5);
  const [openedReady] = reactExports.useState(ready);
  let t0;
  let t1;
  if ($[0] !== close || $[1] !== openedReady || $[2] !== ready) {
    t0 = () => {
      if (ready && !openedReady) {
        close();
      }
    };
    t1 = [ready, openedReady, close];
    $[0] = close;
    $[1] = openedReady;
    $[2] = ready;
    $[3] = t0;
    $[4] = t1;
  } else {
    t0 = $[3];
    t1 = $[4];
  }
  reactExports.useEffect(t0, t1);
}
export {
  useCloseOnReady as u
};
