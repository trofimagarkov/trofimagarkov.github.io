// ------------------------------------------------------------
// Theme toggle (light/dark), remembered between visits.
// The saved theme is applied in <head> before the page paints.
// ------------------------------------------------------------
document.addEventListener("DOMContentLoaded", function () {
  var toggle = document.getElementById("theme-toggle");
  if (!toggle) return;
  toggle.addEventListener("click", function () {
    var root = document.documentElement;
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });
});

// ------------------------------------------------------------
// Paper buttons
//   <button class="btn" data-toggle="panel-id">  opens/closes a panel
//   <button class="btn" data-copy="pre-id">      copies BibTeX
// ------------------------------------------------------------
document.addEventListener("click", function (e) {
  var btn = e.target.closest("[data-toggle]");
  if (btn) {
    var panel = document.getElementById(btn.getAttribute("data-toggle"));
    if (!panel) return;
    var willOpen = !panel.classList.contains("open");
    // At most one panel open per paper: close the others first
    var paper = btn.closest(".paper, .research-entry");
    if (willOpen && paper) {
      paper.querySelectorAll(".paper-panel.open").forEach(function (p) { p.classList.remove("open"); });
      paper.querySelectorAll("[data-toggle][aria-expanded='true']").forEach(function (b) { b.setAttribute("aria-expanded", "false"); });
    }
    panel.classList.toggle("open", willOpen);
    btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
    return;
  }

  var copyBtn = e.target.closest("[data-copy]");
  if (copyBtn) {
    var src = document.getElementById(copyBtn.getAttribute("data-copy"));
    if (!src || !navigator.clipboard) return;
    navigator.clipboard.writeText(src.textContent.trim()).then(function () {
      var note = copyBtn.parentNode.querySelector(".copy-note");
      if (note) {
        note.textContent = copyBtn.getAttribute("data-copied") || "Copied";
        setTimeout(function () { note.textContent = ""; }, 1800);
      }
    });
  }
});

// Close the language menu when clicking elsewhere or pressing Escape
document.addEventListener("click", function (e) {
  document.querySelectorAll(".lang-menu[open]").forEach(function (m) {
    if (!m.contains(e.target)) m.removeAttribute("open");
  });
});
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") document.querySelectorAll(".lang-menu[open]").forEach(function (m) { m.removeAttribute("open"); });
});

// Language menu opens on hover for mouse users; click/tap still works everywhere
if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  document.querySelectorAll(".lang-menu").forEach(function (m) {
    var t;
    m.addEventListener("mouseenter", function () { clearTimeout(t); m.setAttribute("open", ""); });
    m.addEventListener("mouseleave", function () { t = setTimeout(function () { m.removeAttribute("open"); }, 150); });
    // a click while hovering shouldn't toggle it shut
    m.querySelector("summary").addEventListener("click", function (e) { if (m.matches(":hover")) e.preventDefault(); });
  });
}
