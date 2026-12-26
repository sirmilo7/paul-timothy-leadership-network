/* Paul-Timothy Leadership Network: PTLN Bible Games app mode.
   When the games are opened from the Android app, keep players inside the games:
   "back" links go to the games menu (app.html) and online play is hidden.
   The website itself is unchanged for visitors who open it in a browser. */
(function () {
  var KEY = "ptln-app";
  try {
    if (/[?&]source=app(&|$)/.test(location.search) || document.referrer.indexOf("android-app://") === 0) sessionStorage.setItem(KEY, "1");
  } catch (e) {}
  var on = false;
  try { on = sessionStorage.getItem(KEY) === "1"; } catch (e) {}
  if (!on) return;
  document.documentElement.classList.add("ptln-app");
  function fix() {
    var t = window.T || function (s) { return s; };
    Array.prototype.forEach.call(document.querySelectorAll("a[href]"), function (a) {
      var h = a.getAttribute("href");
      if (/^index\.html/.test(h)) {
        a.setAttribute("href", h.replace(/^index\.html/, "app.html"));
        if (a.textContent.trim().charAt(0) === "\u2190") a.textContent = "\u2190 " + t("All games");
      } else if (/^online\.html/.test(h)) {
        (a.closest("p") || a).style.display = "none";
      }
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fix);
  else fix();
})();
