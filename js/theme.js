// Light/dark theme switch, shared by every page.
// Loaded in the <head> so a saved dark theme applies before the page appears.
(function () {
  const KEY = "theme";
  let theme = "light";

  // The browser can block storage; the switch then only lasts for this page.
  function loadSavedTheme() {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved === "light" || saved === "dark") theme = saved;
    } catch (error) {}
  }

  function saveTheme() {
    try {
      localStorage.setItem(KEY, theme);
    } catch (error) {}
  }

  function showTheme() {
    document.documentElement.dataset.theme = theme;
    const button = document.querySelector(".theme-toggle");
    if (button) {
      const other = theme === "dark" ? "light" : "dark";
      button.textContent = "Switch to " + other + " theme";
      button.hidden = false;
    }
  }

  loadSavedTheme();
  showTheme();

  document.addEventListener("DOMContentLoaded", function () {
    showTheme();
    document.querySelector(".theme-toggle").addEventListener("click", function () {
      theme = theme === "dark" ? "light" : "dark";
      saveTheme();
      showTheme();
    });
  });

  // The browser's Back button can bring back an old copy of a page,
  // so check again for a theme chosen on another page.
  window.addEventListener("pageshow", function () {
    loadSavedTheme();
    showTheme();
  });
})();
