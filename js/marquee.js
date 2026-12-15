/* "Why choose Ashland": infinite right-to-left scroll. Pauses on hover/focus and via a button; off with "reduce motion". */
(function () {
  "use strict";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var ul = document.querySelector("#why .why-list");
  if (!ul || ul.classList.contains("is-marquee")) return;
  Array.prototype.slice.call(ul.children).forEach(function (li) {
    var c = li.cloneNode(true);
    c.setAttribute("aria-hidden", "true");
    ul.appendChild(c);
  });
  var wrap = document.createElement("div");
  wrap.className = "why-marquee-wrap";
  ul.parentNode.insertBefore(wrap, ul);
  wrap.appendChild(ul);
  ul.classList.add("is-marquee");
  /*  */
})();
var b = document.createElement("button");
  b.type = "button"; b.className = "marquee-toggle"; b.textContent = "Pause scrolling"; b.setAttribute("aria-pressed", "false");
  b.addEventListener("click", function () {
    var p = wrap.classList.toggle("is-paused");
    b.textContent = p ? "Play scrolling" : "Pause scrolling";
    b.setAttribute("aria-pressed", String(p));
  });
  wrap.parentNode.insertBefore(b, wrap.nextSibling);