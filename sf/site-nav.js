/* Sam Foundation: one site menu for every page (Sam 2026-12-17: "menu wahedi k behet ejaze bede beri b ye safheye
   moshakhase dige yaa bargardi b home"). Edit MENU here and every page changes.
   Pages with an SF header (header .brand): the menu goes next to the logo and the old page links are hidden
   (sf-nav.css, body.sfn-on). Pages without one (style demos, guides with their own look): a floating "SF Menu" pill.
   Labels: both languages when the page has the EN/DE switch (html[data-lang]), else the page language. */
(function () {
  if (window.__sfnav) return; window.__sfnav = 1;
  var css = document.createElement("link"); css.rel = "stylesheet"; css.href = "/sf/site-nav.css?v=3"; document.head.appendChild(css);
  var MENU = [
    { en: "Websites", de: "Websites", items: [
      { href: "/#projects", en: "Live projects", de: "Live-Projekte", sub_en: "Sites we built, running now", sub_de: "Unsere Seiten, live" },
      { href: "/services/websites/", en: "Websites: packages & prices", de: "Websites: Pakete & Preise" },
      { href: "/services/websites/coaching-brand-site/", en: "Coaching / personal brand", de: "Coaching / Personal Brand" },
      { href: "/services/websites/online-shop/", en: "Online shop", de: "Onlineshop" },
      { href: "/services/websites/event-landing-page/", en: "Event / landing page", de: "Event- / Landingpage" },
      { head_en: "Style demos", head_de: "Stil-Demos" },
      { href: "/services/demo/baeckerei/", en: "Bakery", de: "Bäckerei" },
      { href: "/services/demo/pizzeria/", en: "Pizzeria", de: "Pizzeria" },
      { href: "/services/demo/juwelier/", en: "Jeweller", de: "Juwelier" },
      { href: "/services/demo/therme-spa/", en: "Spa & wellness", de: "Therme & Spa" },
      { href: "/services/demo/immobilien-bad-oeynhausen/", en: "Real estate", de: "Immobilien" }
    ]},
    { en: "Services", de: "Leistungen", items: [
      { href: "/services/", en: "All services", de: "Alle Leistungen" },
      { href: "/services/social-media/", en: "Social media & Reels", de: "Social Media & Reels" },
      { href: "/services/dm-automation/", en: "Comment-to-DM bot", de: "Kommentar-zu-DM-Bot" },
      { href: "/services/ai-follow-up/", en: "AI follow-up agent", de: "KI-Follow-up-Agent" },
      { href: "/services/ai-follow-up/demo/", en: "AI follow-up: live demo", de: "KI-Follow-up: Live-Demo" }
    ]},
    { en: "Free", de: "Gratis", items: [
      { href: "/#audit", en: "Free page audit", de: "Gratis Seiten-Check", sub_en: "60-second voice note", sub_de: "60-Sekunden-Sprachnachricht" },
      { href: "/Hooks/", en: "51 Viral Hooks", de: "51 Viral Hooks" },
      { href: "/guides/comment-to-dm/", en: "Comment-to-DM guide", de: "Kommentar-zu-DM-Guide" },
      { href: "/club/", en: "Sam Foundation Club", de: "Sam Foundation Club", sub_en: "Weekly hooks, scripts, AI templates", sub_de: "Wöchentlich Hooks, Skripte, KI-Vorlagen" },
      { head_en: "AI guides & tools", head_de: "KI-Guides & Tools" },
      { href: "/FDE/", en: "FDE Opportunity Vault", de: "FDE Opportunity Vault", sub_en: "90-day AI agent plan", sub_de: "90-Tage-Plan für KI-Agenten" },
      { href: "/FOUR/", en: "Level 4 AI Roadmap", de: "Level 4 AI Roadmap" },
      { href: "/Claude-eyes/", en: "Claude Eyes for Instagram", de: "Claude Eyes für Instagram" },
      { href: "/youtube-agent/", en: "YouTube Agent for Claude", de: "YouTube-Agent für Claude" },
      { href: "/mcp-guide/", en: "MCP integration guide", de: "MCP-Integrations-Guide" },
      { head_en: "Trading", head_de: "Trading" },
      { href: "/trade/", en: "Trade with Sam", de: "Trade with Sam", sub_en: "First Candle Rule, free guide", sub_de: "First Candle Rule, gratis Guide" },
      { href: "/#resources", en: "All free resources", de: "Alle Gratis-Ressourcen" }
    ]},
    { en: "About", de: "Über uns", items: [
      { href: "/about/", en: "About Sam Foundation", de: "Über Sam Foundation" },
      { href: "/stade/", en: "Stade & Buxtehude (DE)", de: "Stade & Buxtehude" },
      { href: "/#work", en: "Ways to work together", de: "Zusammenarbeit" },
      { href: "https://m.me/1322082717660422", en: "Message us", de: "Nachricht schreiben", ext: 1 },
      { href: "/imprint/", en: "Imprint", de: "Impressum", de_href: "/impressum/" },
      { href: "/privacy-policy/", en: "Privacy", de: "Datenschutz" }
    ]}
  ];
  var CTA = { href: "/#audit", en: "Free audit", de: "Gratis Check" };

  var html = document.documentElement, both = html.hasAttribute("data-lang");
  var de = /^de/i.test(html.lang || "");
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  function L(o, k) {
    k = k || ""; var e = o[k + "en"] || o.en, d = o[k + "de"] || o.de;
    if (both && e !== d) return '<span class="l-en">' + esc(e) + '</span><span class="l-de" lang="de">' + esc(d) + "</span>";
    return esc(de ? d : e);
  }
  var here = location.pathname.replace(/index\.html$/, "");
  function link(it) {
    var href = de && it.de_href ? it.de_href : it.href;
    var cur = !it.ext && href.indexOf("#") < 0 && href === here;
    return '<a href="' + href + '"' + (it.ext ? ' target="_blank" rel="noopener"' : "") + (cur ? ' aria-current="page"' : "") + ">" +
      "<b>" + L(it) + "</b>" + (it.sub_en ? "<small>" + L(it, "sub_") + "</small>" : "") + "</a>";
  }
  function list(g) {
    return g.items.map(function (it) { return it.head_en ? '<p class="sfn-h">' + L(it, "head_") + "</p>" : link(it); }).join("");
  }
  function groupHas(g) { return g.items.some(function (it) { return it.href && it.href === here; }); }

  // full-screen panel (phones, and the floating pill)
  var panel = document.createElement("div");
  panel.className = "sfn-panel"; panel.id = "sfn-panel"; panel.setAttribute("role", "dialog"); panel.setAttribute("aria-modal", "true");
  panel.setAttribute("aria-label", de ? "Menü" : "Menu"); panel.hidden = true;
  panel.innerHTML = '<div class="sfn-ptop"><a class="sfn-home" href="/"><span class="sfn-mark">SF</span>Sam Foundation</a>' +
    '<button type="button" class="sfn-x" aria-label="' + (de ? "Menü schließen" : "Close menu") + '">×</button></div>' +
    '<div class="sfn-pgrid">' + MENU.map(function (g) { return '<section><h2>' + L(g) + "</h2>" + list(g) + "</section>"; }).join("") + "</div>" +
    '<a class="sfn-pcta" href="' + CTA.href + '">' + L(CTA) + "</a>";
  var lastFocus = null;
  function openPanel() { lastFocus = document.activeElement; panel.hidden = false; document.body.classList.add("sfn-lock"); requestAnimationFrame(function () { panel.classList.add("on"); }); panel.querySelector(".sfn-x").focus(); setExp(true); }
  function closePanel() { panel.classList.remove("on"); document.body.classList.remove("sfn-lock"); setTimeout(function () { panel.hidden = true; }, 220); setExp(false); if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  var toggles = [];
  function setExp(v) { toggles.forEach(function (b) { b.setAttribute("aria-expanded", v ? "true" : "false"); }); }
  panel.addEventListener("click", function (e) { if (e.target.closest(".sfn-x") || e.target.closest("a")) closePanel(); });

  function init() {
    document.body.appendChild(panel);
    var hdr = document.querySelector("header.top .brand, header.header .brand");
    var row = hdr && hdr.parentNode;
    if (row) {
      document.body.classList.add("sfn-on");
      var nav = document.createElement("nav");
      nav.className = "sfn"; nav.setAttribute("aria-label", de ? "Seiten" : "Site");
      var hasCta = !!row.querySelector(".sf-btn");
      nav.innerHTML = '<ul class="sfn-bar">' + MENU.map(function (g, i) {
        return '<li class="sfn-g"><button type="button" class="sfn-b' + (groupHas(g) ? " cur" : "") + '" aria-expanded="false" aria-controls="sfn-d' + i + '">' + L(g) +
          '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>' +
          '<div class="sfn-drop" id="sfn-d' + i + '">' + list(g) + "</div></li>";
      }).join("") + "</ul>" + (hasCta ? "" : '<a class="sfn-cta" href="' + CTA.href + '">' + L(CTA) + "</a>") +
        '<button type="button" class="sfn-menu" aria-expanded="false" aria-controls="sfn-panel"><span class="sfn-burger" aria-hidden="true"></span>' + (de ? "Menü" : "Menu") + "</button>";
      hdr.insertAdjacentElement("afterend", nav);
      var mb = nav.querySelector(".sfn-menu"); toggles.push(mb); mb.addEventListener("click", openPanel);
      // dropdowns: click or hover, Esc / outside click closes
      var gs = [].slice.call(nav.querySelectorAll(".sfn-g"));
      function shut(except) { gs.forEach(function (g) { if (g !== except) { g.classList.remove("open"); g.firstChild.setAttribute("aria-expanded", "false"); } }); }
      gs.forEach(function (g) {
        var b = g.firstChild, t = 0;
        b.addEventListener("click", function () { var o = !g.classList.contains("open"); shut(g); g.classList.toggle("open", o); b.setAttribute("aria-expanded", o); });
        g.addEventListener("mouseenter", function () { if (matchMedia("(hover:hover)").matches) { clearTimeout(t); shut(g); g.classList.add("open"); b.setAttribute("aria-expanded", "true"); } });
        g.addEventListener("mouseleave", function () { if (matchMedia("(hover:hover)").matches) { t = setTimeout(function () { g.classList.remove("open"); b.setAttribute("aria-expanded", "false"); }, 160); } });
        g.addEventListener("focusout", function (e) { if (!g.contains(e.relatedTarget)) { g.classList.remove("open"); b.setAttribute("aria-expanded", "false"); } });
      });
      document.addEventListener("click", function (e) { if (!nav.contains(e.target)) shut(null); });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") shut(null); });
    }
    initDrawer(!row);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !panel.hidden) closePanel(); });
  }

  // Side drawer (Sam 2026-12-17): on pages without an SF header (style demos, trade, guides) a slim tab sits on the
  // left edge; it opens a menu that slides in from the side, so the page keeps its own look. Desktop: also opens
  // when the mouse rests at the left edge of the window (on every page). Phones: tap the tab or swipe in from the edge.
  function initDrawer(withTab) {
    var T = { home: de ? "Zurück zur Startseite" : "Back to home", here: de ? "Sie sind hier" : "You are here", menu: de ? "Menü" : "Menu",
      close: de ? "Menü schließen" : "Close menu", hint: de ? "Sam Foundation Menü" : "Sam Foundation menu" };
    var hereName = "";
    MENU.forEach(function (g) { g.items.forEach(function (it) { if (!hereName && it.href && it.href === here) hereName = de ? it.de : it.en; }); });
    if (!hereName) hereName = (document.title || "").split(/\s[|·–—-]\s|:\s/)[0];
    var atHome = here === "/";
    var d = document.createElement("aside");
    d.className = "sfd"; d.id = "sfd"; d.setAttribute("aria-label", T.menu); d.hidden = true;
    d.innerHTML = '<div class="sfd-top"><a class="sfd-brand" href="/"><span class="sfn-mark">SF</span>Sam Foundation</a>' +
      '<button type="button" class="sfd-x" aria-label="' + T.close + '">×</button></div>' +
      (atHome ? "" : '<a class="sfd-home" href="/"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3L5 8l5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' + esc(T.home) + "</a>") +
      (hereName && !atHome ? '<p class="sfd-here">' + esc(T.here) + ": <b>" + esc(hereName) + "</b></p>" : "") +
      '<div class="sfd-groups">' + MENU.map(function (g) {
        return '<details class="sfd-g"' + (groupHas(g) ? " open" : "") + "><summary>" + L(g) +
          '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></summary><div>' + list(g) + "</div></details>";
      }).join("") + "</div>" +
      '<a class="sfd-cta" href="' + CTA.href + '">' + L(CTA) + "</a>";
    var scrim = document.createElement("div"); scrim.className = "sfd-scrim"; scrim.hidden = true;
    document.body.appendChild(scrim); document.body.appendChild(d);
    var tab = null;
    if (withTab) {
      tab = document.createElement("button");
      tab.type = "button"; tab.className = "sfd-tab"; tab.setAttribute("aria-controls", "sfd"); tab.setAttribute("aria-expanded", "false");
      tab.setAttribute("aria-label", T.hint);
      tab.innerHTML = '<span class="sfn-mark">SF</span><span class="sfd-tl">' + esc(T.menu) + '</span><span class="sfd-tip" aria-hidden="true">' + esc(T.hint) + "</span>";
      document.body.appendChild(tab);
      tab.addEventListener("click", function () { open("click"); });
      tab.addEventListener("mouseenter", function () { if (hov()) hoverOpen(); });
      // first visit in this tab: the label peeks out once so people see where the menu is
      var seen = false; try { seen = sessionStorage.getItem("sfd-seen") === "1"; sessionStorage.setItem("sfd-seen", "1"); } catch (e) {}
      if (!seen && !matchMedia("(prefers-reduced-motion:reduce)").matches) {
        setTimeout(function () { tab.classList.add("peek"); setTimeout(function () { tab.classList.remove("peek"); }, 2600); }, 1200);
      }
    }
    var mode = "", lastF = null, t = 0;
    function hov() { return matchMedia("(hover:hover) and (pointer:fine)").matches; }
    function open(m) {
      clearTimeout(t);
      if (mode) { if (m === "click" && mode === "hover") { mode = "click"; scrim.hidden = false; } return; }
      mode = m; lastF = document.activeElement; d.hidden = false; scrim.hidden = m === "hover";
      requestAnimationFrame(function () { d.classList.add("on"); scrim.classList.add("on"); });
      if (tab) tab.setAttribute("aria-expanded", "true");
      if (m !== "hover") d.querySelector(".sfd-x").focus({ preventScroll: true });
    }
    function close() {
      if (!mode) return; var wasHover = mode === "hover"; mode = "";
      d.classList.remove("on"); scrim.classList.remove("on");
      setTimeout(function () { if (!mode) { d.hidden = true; scrim.hidden = true; } }, 260);
      if (tab) tab.setAttribute("aria-expanded", "false");
      if (!wasHover && lastF && lastF.focus) lastF.focus({ preventScroll: true });
    }
    function hoverOpen() { open("hover"); }
    d.addEventListener("focusin", function () { if (mode === "hover") mode = "click"; });
    d.addEventListener("click", function (e) { if (e.target.closest(".sfd-x") || e.target.closest("a")) close(); });
    scrim.addEventListener("click", close);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
    // desktop: mouse rests at the very left edge for a moment -> open
    var et = 0;
    document.addEventListener("mousemove", function (e) {
      if (!hov()) return;
      if (mode === "hover") { var w = d.getBoundingClientRect().right; if (e.clientX > w + 30) { if (!t) t = setTimeout(function () { t = 0; close(); }, 300); } else { clearTimeout(t); t = 0; } return; }
      if (mode) return;
      if (e.clientX <= 4) { if (!et) et = setTimeout(function () { et = 0; hoverOpen(); }, 220); }
      else if (et) { clearTimeout(et); et = 0; }
    }, { passive: true });
    document.documentElement.addEventListener("mouseleave", function () { if (et) { clearTimeout(et); et = 0; } });
    // phones: swipe in from the left edge opens, swipe left on the drawer closes
    var sx = -1, sy = 0;
    document.addEventListener("touchstart", function (e) { var p = e.touches[0]; sx = (!mode && p.clientX < 22) || mode ? p.clientX : -1; sy = p.clientY; }, { passive: true });
    document.addEventListener("touchmove", function (e) {
      if (sx < 0) return; var p = e.touches[0], dx = p.clientX - sx, dy = Math.abs(p.clientY - sy);
      if (dy > 40) { sx = -1; return; }
      if (!mode && dx > 50) { sx = -1; open("swipe"); } else if (mode && dx < -60) { sx = -1; close(); }
    }, { passive: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
