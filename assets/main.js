// Lebanon Crane Rental — Lightweight Navigation & Form Helpers
document.addEventListener("DOMContentLoaded", () => {
  // Mobile menu toggle
  const toggle = document.querySelector("[data-nav-toggle]");
  const menu = document.querySelector("[data-mobile-menu]");
  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      menu.classList.toggle("open", !expanded);
    });
  }

  // Keep FormSubmit _next redirect aligned with current host (GitHub Pages or custom domain)
  const nextInputs = document.querySelectorAll('input[name="_next"]');
  if (nextInputs.length && window.location.protocol.startsWith("http")) {
    const thankYouUrl = new URL("thank-you.html", window.location.href).href;
    nextInputs.forEach((input) => {
      input.value = thankYouUrl;
    });
  }
});
