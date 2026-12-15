/* Proxy Player landing page — tiny, dependency-free behaviour. */
(function () {
  "use strict";

  var header = document.getElementById("siteHeader");
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");
  var toast = document.getElementById("toast");
  var toastTimer = null;

  /* Sticky header gets a background once the page scrolls. */
  function onScroll() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Mobile menu. */
  function closeMenu() {
    if (!links || !toggle) return;
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  }

  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    links.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeMenu();
    });

    document.addEventListener("click", function (event) {
      if (!links.classList.contains("open")) return;
      if (links.contains(event.target) || toggle.contains(event.target)) return;
      closeMenu();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });
  }

  /* Copy to clipboard with a small status toast. */
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
    }, 2200);
  }

  function copyText(text, message) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () { showToast(message); },
        function () { fallbackCopy(text, message); }
      );
      return;
    }
    fallbackCopy(text, message);
  }

  function fallbackCopy(text, message) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
      showToast(message);
    } catch (error) {
      showToast("Copy failed — select it manually.");
    }
    document.body.removeChild(area);
  }

  var discordBtn = document.getElementById("copyDiscord");
  if (discordBtn) {
    discordBtn.addEventListener("click", function () {
      copyText(".a3cdq", "Discord handle copied: .a3cdq");
    });
  }

  var downloadBtn = document.getElementById("copyDownload");
  if (downloadBtn) {
    downloadBtn.addEventListener("click", function () {
      var url = "https://github.com/Random-Tools-I-Made/Viewer-Bot/releases/download/v1.3.1/Proxy-Player-1.3.1.zip";
      copyText(url, "Download link copied.");
    });
  }

  /* Keep the footer year current. */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
