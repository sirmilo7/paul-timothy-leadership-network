/* Paul-Timothy Leadership Network: English / French / Spanish switcher.
   Load lang/strings.js first, then this file, both in <head>.
   - Picks the language from ?lang=, then the saved choice, then the browser language.
   - T(english, vars) returns the text in the current language; {name} style placeholders are filled from vars.
   - TR(ref) translates Bible book names in a reference ("John 3:16" -> "Jean 3:16").
   - After the page loads, plain English text and alt/aria-label/placeholder/title attributes are swapped from the dictionary. */
(function () {
  var LANGS = ["en", "fr", "es"];
  var NAMES = { en: "English", fr: "Français", es: "Español" };
  function pick() {
    try {
      var q = new URLSearchParams(location.search).get("lang");
      if (q && LANGS.indexOf(q) >= 0) { try { localStorage.setItem("pt-lang", q) } catch (e) {} explicit = true; return q }
    } catch (e) {}
    try { var s = localStorage.getItem("pt-lang"); if (s && LANGS.indexOf(s) >= 0) { explicit = true; return s } } catch (e) {}
    var pageLang = document.documentElement.getAttribute("data-ak");
    if (pageLang) return pageLang;
    var n = ((navigator.languages && navigator.languages[0]) || navigator.language || "en").slice(0, 2).toLowerCase();
    return LANGS.indexOf(n) >= 0 ? n : "en";
  }
  var explicit = false;
  var lang = pick();
  /* Akosua Wondering has one file per language: send visitors to the file in their chosen language */
  var AK = { en: "akosua-wondering.html", fr: "akosua-wondering-fr.html", es: "akosua-wondering-es.html" };
  var akPage = document.documentElement.getAttribute("data-ak");
  if (akPage && explicit && akPage !== lang) {
    location.replace(AK[lang] + "?lang=" + lang + location.hash);
    return;
  }
  window.PT_LANG = lang;
  document.documentElement.lang = lang;
  var ALL = window.PT_STRINGS || {};
  var dict = ALL[lang] || {};

  function fill(s, v) {
    if (!v) return s;
    return s.replace(/\{(\w+)\}/g, function (m, k) { return v[k] != null ? v[k] : m });
  }
  function tx(s, v) {
    var out = lang === "en" ? s : (dict[s] != null ? dict[s] : s);
    return fill(out, v);
  }
  window.T = tx;

  var BOOKS = {
    fr: { "Genesis": "Genèse", "Exodus": "Exode", "Leviticus": "Lévitique", "Numbers": "Nombres", "Deuteronomy": "Deutéronome", "Joshua": "Josué", "Judges": "Juges", "Ruth": "Ruth", "1 Samuel": "1 Samuel", "2 Samuel": "2 Samuel", "1 Kings": "1 Rois", "2 Kings": "2 Rois", "1 Chronicles": "1 Chroniques", "2 Chronicles": "2 Chroniques", "Ezra": "Esdras", "Nehemiah": "Néhémie", "Esther": "Esther", "Job": "Job", "Psalms": "Psaumes", "Psalm": "Psaume", "Proverbs": "Proverbes", "Ecclesiastes": "Ecclésiaste", "Song of Solomon": "Cantique des cantiques", "Isaiah": "Ésaïe", "Jeremiah": "Jérémie", "Lamentations": "Lamentations", "Ezekiel": "Ézéchiel", "Daniel": "Daniel", "Hosea": "Osée", "Joel": "Joël", "Amos": "Amos", "Obadiah": "Abdias", "Jonah": "Jonas", "Micah": "Michée", "Nahum": "Nahum", "Habakkuk": "Habacuc", "Zephaniah": "Sophonie", "Haggai": "Aggée", "Zechariah": "Zacharie", "Malachi": "Malachie", "Matthew": "Matthieu", "Mark": "Marc", "Luke": "Luc", "John": "Jean", "Acts": "Actes", "Romans": "Romains", "1 Corinthians": "1 Corinthiens", "2 Corinthians": "2 Corinthiens", "Galatians": "Galates", "Ephesians": "Éphésiens", "Philippians": "Philippiens", "Colossians": "Colossiens", "1 Thessalonians": "1 Thessaloniciens", "2 Thessalonians": "2 Thessaloniciens", "1 Timothy": "1 Timothée", "2 Timothy": "2 Timothée", "Titus": "Tite", "Philemon": "Philémon", "Hebrews": "Hébreux", "James": "Jacques", "1 Peter": "1 Pierre", "2 Peter": "2 Pierre", "1 John": "1 Jean", "2 John": "2 Jean", "3 John": "3 Jean", "Jude": "Jude", "Revelation": "Apocalypse" },
    es: { "Genesis": "Génesis", "Exodus": "Éxodo", "Leviticus": "Levítico", "Numbers": "Números", "Deuteronomy": "Deuteronomio", "Joshua": "Josué", "Judges": "Jueces", "Ruth": "Rut", "1 Samuel": "1 Samuel", "2 Samuel": "2 Samuel", "1 Kings": "1 Reyes", "2 Kings": "2 Reyes", "1 Chronicles": "1 Crónicas", "2 Chronicles": "2 Crónicas", "Ezra": "Esdras", "Nehemiah": "Nehemías", "Esther": "Ester", "Job": "Job", "Psalms": "Salmos", "Psalm": "Salmo", "Proverbs": "Proverbios", "Ecclesiastes": "Eclesiastés", "Song of Solomon": "Cantares", "Isaiah": "Isaías", "Jeremiah": "Jeremías", "Lamentations": "Lamentaciones", "Ezekiel": "Ezequiel", "Daniel": "Daniel", "Hosea": "Oseas", "Joel": "Joel", "Amos": "Amós", "Obadiah": "Abdías", "Jonah": "Jonás", "Micah": "Miqueas", "Nahum": "Nahúm", "Habakkuk": "Habacuc", "Zephaniah": "Sofonías", "Haggai": "Hageo", "Zechariah": "Zacarías", "Malachi": "Malaquías", "Matthew": "Mateo", "Mark": "Marcos", "Luke": "Lucas", "John": "Juan", "Acts": "Hechos", "Romans": "Romanos", "1 Corinthians": "1 Corintios", "2 Corinthians": "2 Corintios", "Galatians": "Gálatas", "Ephesians": "Efesios", "Philippians": "Filipenses", "Colossians": "Colosenses", "1 Thessalonians": "1 Tesalonicenses", "2 Thessalonians": "2 Tesalonicenses", "1 Timothy": "1 Timoteo", "2 Timothy": "2 Timoteo", "Titus": "Tito", "Philemon": "Filemón", "Hebrews": "Hebreos", "James": "Santiago", "1 Peter": "1 Pedro", "2 Peter": "2 Pedro", "1 John": "1 Juan", "2 John": "2 Juan", "3 John": "3 Juan", "Jude": "Judas", "Revelation": "Apocalipsis" }
  };
  var bookRe = null;
  window.TR = function (ref) {
    if (!ref || lang === "en") return ref || "";
    var map = BOOKS[lang];
    if (!bookRe) {
      var keys = Object.keys(map).sort(function (a, b) { return b.length - a.length });
      bookRe = new RegExp("\\b(" + keys.join("|") + ")\\b", "g");
    }
    return ref.replace(bookRe, function (m) { return map[m] }).replace(/ to /g, lang === "fr" ? " à " : " a ").replace(/\(title\)/, lang === "fr" ? "(titre)" : "(título)");
  };
  /* Bible version label shown after references */
  window.BV = function () { return lang === "fr" ? "(LSG)" : lang === "es" ? "(RV 1909)" : "(KJV)" };

  var ATTRS = ["alt", "aria-label", "placeholder", "title"];
  function translateNode(root) {
    if (lang === "en") return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode;
        if (!p || /^(SCRIPT|STYLE|NOSCRIPT)$/.test(p.nodeName)) return NodeFilter.FILTER_REJECT;
        if (p.closest && p.closest("[data-noi18n]")) return NodeFilter.FILTER_REJECT;
        return n.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
      }
    });
    var nodes = [], n;
    while ((n = w.nextNode())) nodes.push(n);
    nodes.forEach(function (t) {
      var v = t.nodeValue, k = v.replace(/\s+/g, " ").trim();
      if (dict[k] != null) {
        var lead = /^\s/.test(v) ? " " : "", trail = /\s$/.test(v) ? " " : "";
        t.nodeValue = lead + dict[k] + trail;
      }
    });
    var els = root.querySelectorAll ? root.querySelectorAll("[alt],[aria-label],[placeholder],[title]") : [];
    Array.prototype.forEach.call(els, function (el) {
      if (el.closest("[data-noi18n]")) return;
      ATTRS.forEach(function (a) {
        var v = el.getAttribute(a);
        if (v && dict[v.trim()] != null) el.setAttribute(a, dict[v.trim()]);
      });
    });
  }
  window.PT_TRANSLATE = translateNode;

  function carryLang() {
    /* keep the chosen language when following links between the site's pages */
    if (lang === "en") return;
    Array.prototype.forEach.call(document.querySelectorAll("a[href]"), function (a) {
      var h = a.getAttribute("href");
      var m = /^([\w-]+\.html)(\?[^#]*)?(#.*)?$/.exec(h);
      if (m) {
        var file = m[1] === AK.en ? AK[lang] : m[1];
        a.setAttribute("href", file + (m[2] ? m[2] + "&" : "?") + "lang=" + lang + (m[3] || ""));
      }
    });
  }

  function switcher() {
    var box = document.createElement("div");
    box.className = "pt-lang";
    box.setAttribute("role", "group");
    box.setAttribute("aria-label", tx("Language"));
    box.setAttribute("data-noi18n", "");
    box.innerHTML = LANGS.map(function (l) {
      return '<button type="button" lang="' + l + '" data-l="' + l + '" aria-pressed="' + (l === lang) + '" title="' + NAMES[l] + '">' + l.toUpperCase() + "</button>";
    }).join("");
    box.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b || b.dataset.l === lang) return;
      try { localStorage.setItem("pt-lang", b.dataset.l) } catch (er) {}
      var u = new URL(location.href);
      u.searchParams.set("lang", b.dataset.l);
      if (akPage) u.pathname = u.pathname.replace(/[^\/]*$/, AK[b.dataset.l]);
      location.href = u.toString();
    });
    var slot = document.querySelector("[data-lang-slot]");
    if (slot) slot.appendChild(box);
    else { box.classList.add("pt-float"); document.body.appendChild(box) }
    var css = document.createElement("style");
    css.textContent = ".pt-lang{display:inline-flex;gap:2px;padding:3px;border-radius:999px;background:rgba(0,0,0,.28);box-shadow:inset 0 0 0 1px rgba(255,255,255,.35);vertical-align:middle}" +
      ".pt-lang.pt-float{position:fixed;top:10px;right:10px;z-index:20}" +
      ".pt-lang button{all:unset;cursor:pointer;font:700 13px/1 system-ui,sans-serif;letter-spacing:.04em;color:#fff;min-width:34px;min-height:30px;display:grid;place-items:center;border-radius:999px;padding:0 6px;box-sizing:border-box}" +
      ".pt-lang button[aria-pressed=true]{background:#f37021;color:#fff}" +
      ".pt-lang button:focus-visible{outline:3px solid #00a3e8;outline-offset:2px}";
    document.head.appendChild(css);
  }

  function boot() {
    if (lang !== "en") {
      var t = document.title.trim();
      if (dict[t] != null) document.title = dict[t];
      var md = document.querySelector('meta[name="description"]');
      if (md && dict[md.content.trim()] != null) md.content = dict[md.content.trim()];
      translateNode(document.body);
      carryLang();
    }
    switcher();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
