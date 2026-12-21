/** Names only. The colours of each preset are in src/app/globals.css. */
export const MODES = [["light", "Light"], ["dark", "Dark"], ["system", "System"]] as const;
export const PRESETS = [["default", "Default"], ["vercel", "Vercel"], ["tokyo", "Tokyo"]] as const;

/** <html data-mode data-theme> is the one source of truth, and .dark follows from it.
 *  Runs in <head> before the first paint, so a saved theme never flashes. Follows the system and other tabs live. */
export const THEME_SCRIPT = `(() => {
  const root = document.documentElement, system = matchMedia("(prefers-color-scheme: dark)");
  const read = (key, other) => { try { return localStorage.getItem(key) || other } catch { return other } };
  const apply = () => root.classList.toggle("dark", root.dataset.mode === "dark" || (root.dataset.mode === "system" && system.matches));
  const load = () => { root.dataset.mode = read("theme", "system"); root.dataset.theme = read("preset", "default"); apply() };
  load();
  system.addEventListener("change", apply);
  addEventListener("storage", load);
  addEventListener("themechange", apply);
})()`;

function set(attribute: "mode" | "theme", key: string, value: string) {
  const root = document.documentElement;
  const apply = () => {
    root.dataset.switching = "";
    root.dataset[attribute] = value;
    try { localStorage.setItem(key, value); } catch {}
    dispatchEvent(new Event("themechange"));
    void getComputedStyle(document.body).color; // applies the new colours while transitions are off
    requestAnimationFrame(() => requestAnimationFrame(() => delete root.dataset.switching));
  };
  // The whole page crossfades as one picture, so no part changes colour before another.
  if ("startViewTransition" in document && !matchMedia("(prefers-reduced-motion: reduce)").matches) document.startViewTransition(apply).ready.catch(() => {}); // a quick second click skips the first fade
  else apply();
}
export const setMode = (mode: string) => set("mode", "theme", mode);
export const setPreset = (preset: string) => set("theme", "preset", preset);

export function watchTheme(onChange: () => void) {
  const seen = new MutationObserver(onChange);
  seen.observe(document.documentElement, { attributeFilter: ["data-mode", "data-theme", "class"] });
  return () => seen.disconnect();
}
