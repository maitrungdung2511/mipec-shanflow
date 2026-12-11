import { a as applyDocZoom, b as applyFontSizes, c as applyMutedContrast } from "./index-DP_3JS2N.js";
async function applyToolWindowSettings() {
  let pref = "system";
  const paint = () => {
    const dark = pref === "system" ? window.matchMedia("(prefers-color-scheme: dark)").matches : pref === "dark";
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  };
  const read = async () => {
    const s = await window.api.getSettings().catch(() => null);
    if (s) {
      pref = s.themePref;
      if (s.density === "compact") document.documentElement.dataset.density = "compact";
      else delete document.documentElement.dataset.density;
      applyDocZoom(s.appFontScale);
      applyFontSizes(s);
      applyMutedContrast(s.mutedTextContrast);
    }
    paint();
  };
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", paint);
  window.addEventListener("focus", () => void read());
  await read();
}
export {
  applyToolWindowSettings as a
};
