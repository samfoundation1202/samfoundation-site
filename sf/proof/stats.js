// Our own tracking numbers (real, nothing estimated) on the service pages.
// Data: /sf/proof/site-stats.txt = copy of sam-hooks-autopilot ops/site_stats.json (written daily by the tracking run).
// Usage: <div data-sf-stats="page,comments"></div>. Aggregates only: no names, no links.
(function () {
  var els = document.querySelectorAll("[data-sf-stats]");
  if (!els.length) return;
  var css = ".sfs{display:grid;gap:16px}.sfs-range{font:500 var(--sf-fs-xs,13px)/1.4 var(--sf-font-mono,monospace);color:var(--sf-muted,#a1a1aa);letter-spacing:.02em}"
    + ".sfs-kpis{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.sfs-k{padding:18px 18px 16px;border:1px solid var(--sf-line,rgba(255,255,255,.1));border-radius:16px;background:var(--sf-card,rgba(255,255,255,.04))}"
    + ".sfs-k b{display:block;font-size:clamp(26px,4vw,38px);line-height:1.1;letter-spacing:-.02em;color:var(--sf-accent,#FEC702);font-variant-numeric:tabular-nums}.sfs-k .lb{display:block;margin-top:6px;color:var(--sf-muted,#a1a1aa);font-size:14px;line-height:1.4}"
    + ".sfs-chart{padding:18px;border:1px solid var(--sf-line,rgba(255,255,255,.1));border-radius:16px;background:var(--sf-card,rgba(255,255,255,.04))}.sfs-chart h3{display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px 12px;margin:0 0 12px;font-size:15px;font-weight:600;color:var(--sf-text,#ededed)}"
    + ".sfs-chart svg{display:block;width:100%;height:auto}.sfs-ax{display:flex;justify-content:space-between;margin-top:8px;font:12px var(--sf-font-mono,monospace);color:var(--sf-muted,#a1a1aa)}"
    + ".sfs-bar{transform-box:fill-box;transform-origin:bottom;transform:scaleY(0);transition:transform .9s cubic-bezier(.2,.8,.2,1)}.sfs.in .sfs-bar{transform:scaleY(1)}"
    + ".sfs-pl{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.sfs-p{padding:14px 16px;border:1px solid var(--sf-line,rgba(255,255,255,.1));border-radius:14px}.sfs-p h4{margin:0 0 6px;font-size:14px;color:var(--sf-text,#ededed)}.sfs-p p{margin:0;font-size:13px;line-height:1.5;color:var(--sf-muted,#a1a1aa)}.sfs-p p b{color:var(--sf-text,#ededed);font-variant-numeric:tabular-nums}"
    + ".sfs-src{margin:0;font-size:12px;color:var(--sf-muted,#a1a1aa)}"
    + "@media (max-width:760px){.sfs-kpis{grid-template-columns:1fr 1fr}.sfs-kpis .sfs-k:first-child{grid-column:1/-1}.sfs-pl{grid-template-columns:1fr 1fr}}"
    + "@media (prefers-reduced-motion:reduce){.sfs-bar{transition:none;transform:none}}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  function n(v, lang) { return Number(v).toLocaleString(lang === "de" ? "de-DE" : "en-US"); }
  function d(iso, lang) { var t = new Date(iso + "T12:00:00Z"); return t.toLocaleDateString(lang === "de" ? "de-DE" : "en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }); }
  var only = null; // "en" on pages without the EN/DE switch (home)
  function both(en, de) { if (only === "en") return en; if (only === "de") return de; return '<span class="l-en">' + en + '</span><span class="l-de" lang="de">' + de + "</span>"; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function chart(daily, best) {
    var W = 560, H = 150, gap = 3, bw = (W - gap * (daily.length - 1)) / daily.length;
    var max = Math.max.apply(null, daily.map(function (x) { return x.follows; })) || 1;
    var bars = daily.map(function (x, i) {
      var h = Math.max(2, Math.round((x.follows / max) * (H - 4))), isBest = x.date === best;
      return '<rect class="sfs-bar" style="transition-delay:' + (i * 25) + 'ms" x="' + (i * (bw + gap)).toFixed(1) + '" y="' + (H - h) + '" width="' + bw.toFixed(1) + '" height="' + h + '" rx="2" fill="' + (isBest ? "#FEC702" : "rgba(254,199,2,.38)") + '"><title>' + esc(x.date) + ": " + x.follows + "</title></rect>";
    }).join("");
    return '<svg viewBox="0 0 ' + W + " " + H + '" preserveAspectRatio="none" aria-hidden="true">' + bars + "</svg>";
  }
  function render(el, s) {
    var show = (el.getAttribute("data-sf-stats") || "page").split(",");
    only = el.getAttribute("data-only");
    var r0 = s.range[0], r1 = s.range[1], days = (s.daily || []).length, h = '<div class="sfs">';
    if (show.indexOf("page") > -1 && s.totals_28d) {
      h += '<p class="sfs-range">' + both("Facebook page “Sam Foundation” · " + d(r0, "en") + " – " + d(r1, "en") + " (" + days + " days)", "Facebook-Seite „Sam Foundation“ · " + d(r0, "de") + " – " + d(r1, "de") + " (" + days + " Tage)") + "</p>";
      h += '<div class="sfs-kpis">'
        + '<div class="sfs-k"><b>' + both(n(s.totals_28d.follows, "en"), n(s.totals_28d.follows, "de")) + "</b><span class=\"lb\">" + both("new follows in " + days + " days", "neue Follows in " + days + " Tagen") + "</span></div>"
        + '<div class="sfs-k"><b>' + both(n(s.totals_28d.visits, "en"), n(s.totals_28d.visits, "de")) + "</b><span class=\"lb\">" + both("page visits in " + days + " days", "Seitenbesuche in " + days + " Tagen") + "</span></div>"
        + '<div class="sfs-k"><b>' + both(n(s.totals_7d.follows, "en"), n(s.totals_7d.follows, "de")) + "</b><span class=\"lb\">" + both("new follows in the last 7 days", "neue Follows in den letzten 7 Tagen") + "</span></div></div>";
      if (days) h += '<div class="sfs-chart"><h3>' + both("New follows per day", "Neue Follows pro Tag") + (s.best_day ? '<small style="font:500 12px var(--sf-font-mono,monospace);color:var(--sf-accent,#FEC702)">' + both("Best day " + d(s.best_day.date, "en") + ": " + n(s.best_day.follows, "en"), "Bester Tag " + d(s.best_day.date, "de") + ": " + n(s.best_day.follows, "de")) + "</small>" : "") + "</h3>" + chart(s.daily, s.best_day && s.best_day.date)
        + '<div class="sfs-ax"><span>' + both(d(r0, "en"), d(r0, "de")) + "</span>"
        + "<span>" + both(d(r1, "en"), d(r1, "de")) + "</span></div></div>";
    }
    var c = s.comments_7d;
    if (show.indexOf("comments") > -1 && c && c.by_platform) {
      var names = { facebook: "Facebook", instagram: "Instagram", tiktok: "TikTok", youtube: "YouTube" };
      h += '<p class="sfs-range">' + both("Our own comments on other posts · 7 days to " + d(c.stats_date, "en") + " · " + n(c.comments_total, "en") + " comments, " + n(c.likes_total, "en") + " likes",
        "Unsere eigenen Kommentare unter fremden Posts · 7 Tage bis " + d(c.stats_date, "de") + " · " + n(c.comments_total, "de") + " Kommentare, " + n(c.likes_total, "de") + " Likes") + "</p><div class=\"sfs-pl\">";
      Object.keys(names).forEach(function (k) {
        var p = c.by_platform[k]; if (!p) return;
        h += '<div class="sfs-p"><h4>' + names[k] + "</h4><p>" + both("<b>" + n(p.comments, "en") + "</b> comments · <b>" + n(p.likes, "en") + "</b> likes · <b>" + n(p.replies, "en") + "</b> replies",
          "<b>" + n(p.comments, "de") + "</b> Kommentare · <b>" + n(p.likes, "de") + "</b> Likes · <b>" + n(p.replies, "de") + "</b> Antworten") + "</p></div>";
      });
      h += "</div>";
    }
    h += '<p class="sfs-src">' + both("Source: Meta Business Suite insights of our own page and our own comment tracking. Real numbers, nothing estimated. Updated " + d(s.updated, "en") + ".",
      "Quelle: Meta-Business-Suite-Statistiken unserer eigenen Seite und unser eigenes Kommentar-Tracking. Echte Zahlen, nichts geschätzt. Stand " + d(s.updated, "de") + ".") + "</p></div>";
    el.innerHTML = h;
    var box = el.firstChild;
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { box.classList.add("in"); io.disconnect(); } }); }, { threshold: .25 });
      io.observe(box);
    } else box.classList.add("in");
  }
  fetch("/sf/proof/site-stats.txt?d=" + new Date().toISOString().slice(0, 10), { cache: "no-cache" })
    .then(function (r) { if (!r.ok) throw 0; return r.json(); })
    .then(function (s) { els.forEach(function (el) { render(el, s); }); })
    .catch(function () { els.forEach(function (el) { var sec = el.closest("section"); if (sec) sec.hidden = true; }); });
})();
