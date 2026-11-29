const themeToggle = document.querySelector("[data-theme-toggle]");
const themeColor = document.querySelector('meta[name="theme-color"]');

function setTheme(theme, persist = false) {
  const isLight = theme === "light";

  document.documentElement.dataset.theme = theme;
  themeToggle.setAttribute("aria-label", `Switch to ${isLight ? "dark" : "light"} mode`);
  themeToggle.setAttribute("aria-pressed", String(isLight));
  themeColor.setAttribute("content", isLight ? "#f5f3ed" : "#000000");
  if (persist) {
    localStorage.setItem("site-theme", theme);
  }
}

setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");

themeToggle.addEventListener("click", () => {
  setTheme(document.documentElement.dataset.theme === "light" ? "dark" : "light", true);
});
