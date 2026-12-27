/* About page: click a photo to see it larger (works without JavaScript too: the link opens the photo). */
(function () {
  "use strict";
  var links = Array.prototype.slice.call(document.querySelectorAll("a.about-zoom"));
  if (!links.length || !window.HTMLDialogElement) return;
  var dlg = document.createElement("dialog");
  dlg.className = "about-lightbox";
  dlg.setAttribute("aria-label", "Photo viewer");
  dlg.innerHTML = '<button type="button" class="lb-close" aria-label="Close photo">×</button>' +
    '<button type="button" class="lb-prev" aria-label="Previous photo">‹</button>' +
    '<button type="button" class="lb-next" aria-label="Next photo">›</button>' +
    '<figure><img alt=""><figcaption></figcaption></figure>';
  document.body.appendChild(dlg);
  var img = dlg.querySelector("img"), cap = dlg.querySelector("figcaption"), i = 0;
  function show(n) {
    i = (n + links.length) % links.length;
    var a = links[i];
    img.src = a.href; img.alt = a.getAttribute("data-alt") || ""; cap.textContent = a.getAttribute("data-cap") || "";
  }
  links.forEach(function (a, n) {
    a.addEventListener("click", function (e) { e.preventDefault(); show(n); dlg.showModal(); });
  });
  if (links.length < 2) { dlg.querySelector(".lb-prev").hidden = true; dlg.querySelector(".lb-next").hidden = true; }
  dlg.querySelector(".lb-close").addEventListener("click", function () { dlg.close(); });
  dlg.querySelector(".lb-prev").addEventListener("click", function () { show(i - 1); });
  dlg.querySelector(".lb-next").addEventListener("click", function () { show(i + 1); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") show(i - 1);
    if (e.key === "ArrowRight") show(i + 1);
  });
})();
