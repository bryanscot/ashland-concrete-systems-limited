# Adds a right-to-left infinite scroll to the "Why choose Ashland" section. Run from the project root.
import os
JS = '''/* "Why choose Ashland": infinite right-to-left scroll. Pauses on hover/focus and via a button; off with "reduce motion". */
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
  var b = document.createElement("button");
  b.type = "button"; b.className = "marquee-toggle"; b.textContent = "Pause scrolling"; b.setAttribute("aria-pressed", "false");
  b.addEventListener("click", function () {
    var p = wrap.classList.toggle("is-paused");
    b.textContent = p ? "Play scrolling" : "Pause scrolling";
    b.setAttribute("aria-pressed", String(p));
  });
  wrap.parentNode.insertBefore(b, wrap.nextSibling);
})();
'''
CSS = '''
/* Why choose Ashland: right-to-left marquee (built by js/marquee.js) */
.why-marquee-wrap{overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent);mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent)}
.why-list.is-marquee{display:flex;width:max-content;gap:0;animation:why-scroll 45s linear infinite}
.why-list.is-marquee>li{flex:0 0 min(78vw,300px);opacity:1!important;transform:none!important}
.why-marquee-wrap:hover .why-list.is-marquee,.why-marquee-wrap:focus-within .why-list.is-marquee,.why-marquee-wrap.is-paused .why-list.is-marquee{animation-play-state:paused}
@keyframes why-scroll{to{transform:translateX(-50%)}}
.marquee-toggle{display:block;margin:.75rem 0 0 auto;min-height:44px;padding:.35rem .9rem;border:1px solid var(--line,#d5dae3);border-radius:8px;background:none;color:var(--navy);font:600 .85rem var(--font-body,inherit);cursor:pointer}
'''
def rw(f, fn):
    s = open(f, encoding="utf-8", newline="").read(); crlf = "\r\n" in s
    t = fn(s.replace("\r\n", "\n"))
    if t is None: return False
    open(f, "w", encoding="utf-8", newline="").write(t.replace("\n", "\r\n") if crlf else t); return True
open("js/marquee.js", "w", encoding="utf-8", newline="").write(JS)
print("css:", "done" if rw("css/style.css", lambda s: None if "why-scroll" in s else s.rstrip("\n") + "\n" + CSS) else "already there")
def tag(s):
    if "js/marquee.js" in s: return None
    a = '<script src="js/animate.js"></script>'
    if s.count(a) != 1: print("NOT APPLIED: animate.js script tag not found in index.html"); return None
    return s.replace(a, a + '\n<script src="js/marquee.js"></script>')
print("index.html:", "done" if rw("index.html", tag) else "unchanged")
