// Toggle buttons: <button class="btn" data-toggle="panel-id">Abstract</button>
// Copy buttons:   <button class="btn" data-copy="pre-id">Cite</button>
document.addEventListener("click", function (e) {
  var btn = e.target.closest("[data-toggle]");
  if (btn) {
    var panel = document.getElementById(btn.getAttribute("data-toggle"));
    if (!panel) return;
    var open = panel.classList.toggle("open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    return;
  }

  var copyBtn = e.target.closest("[data-copy]");
  if (copyBtn) {
    var src = document.getElementById(copyBtn.getAttribute("data-copy"));
    if (!src || !navigator.clipboard) return;
    navigator.clipboard.writeText(src.textContent.trim()).then(function () {
      var note = copyBtn.parentNode.querySelector(".copy-note");
      if (note) {
        note.textContent = "Copied";
        setTimeout(function () { note.textContent = ""; }, 1800);
      }
    });
  }
});
