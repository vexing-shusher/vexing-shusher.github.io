/** Blocking head script. Runs before paint. Every storage call is guarded. */
export const themeBootScript = `
try {
  var theme = localStorage.getItem("theme");
  if (theme === "light" || theme === "dark") {
    document.documentElement.setAttribute("data-theme", theme);
  }
} catch (e) {}
try {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var seen = sessionStorage.getItem("boot-seen");
  var path = location.pathname;
  var home = path === "/" || path === "";
  if (!reduce && seen !== "1" && home) {
    document.documentElement.setAttribute("data-boot", "1");
  }
} catch (e) {}
`.trim();
