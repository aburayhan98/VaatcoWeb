/**
 * Standalone Theme Toggle for sub-pages that do not load script.js
 * (product-list.html, dealers.html). Shares localStorage key with script.js.
 */
(function () {
  function applySavedTheme() {
    try {
      if (localStorage.getItem("vaatco_public_theme") === "dark") {
        document.body.classList.add("theme-dark");
      }
    } catch (e) {}
  }

  function updateIcon(btn) {
    const icon = btn.querySelector("i");
    if (!icon) return;
    if (document.body.classList.contains("theme-dark")) {
      icon.classList.remove("fa-moon");
      icon.classList.add("fa-sun");
    } else {
      icon.classList.remove("fa-sun");
      icon.classList.add("fa-moon");
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    applySavedTheme();
    const themeBtn = document.getElementById("themeToggle");
    if (!themeBtn) return;
    updateIcon(themeBtn);
    themeBtn.addEventListener("click", function () {
      document.body.classList.toggle("theme-dark");
      const mode = document.body.classList.contains("theme-dark")
        ? "dark"
        : "light";
      try {
        localStorage.setItem("vaatco_public_theme", mode);
      } catch (e) {}
      updateIcon(themeBtn);
    });
  });
})();
