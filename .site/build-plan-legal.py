#!/usr/bin/env python3
"""Builds the SAM Studio legal pages under services/plan/:
  agb/        terms            (text: .site/plan-legal/agb.md)
  widerruf/   withdrawal text  (text: .site/plan-legal/widerruf.md, the official model of the law: NEVER reword it)
  widerrufen/ form "Vertrag widerrufen"      (par. 356a BGB)
  kuendigen/  form "Verträge hier kündigen"  (par. 312k BGB)
Run from the repo root: python3 .site/build-plan-legal.py
The two .md files are copied word for word from the project's legal-texts.md (version 2026-12-31, written by ourselves,
not checked by a lawyer). Change the text there first, then copy it here and raise VERSION here and CONFIG.terms in
services/plan/index.html together.
SHOP_API must be the same address as CONFIG.shopApi in services/plan/index.html. Empty = the forms offer a ready
e-mail instead, so a notice is never blocked."""
import html, os, re

VERSION = "2026-12-31"
SHOP_API = ""
EMAIL = "sayed@samfoundation.tech"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ICON = ("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E"
        "%3Cstop offset='0' stop-color='%23FEC702'/%3E%3Cstop offset='.5' stop-color='%23FA7E1E'/%3E%3Cstop offset='1' stop-color='%23D62976'/%3E%3C/linearGradient%3E%3C/defs%3E"
        "%3Crect width='64' height='64' rx='14' fill='url(%23g)'/%3E%3Ctext x='32' y='42' font-family='Arial' font-weight='700' font-size='26' text-anchor='middle' fill='%231a0f00'%3ESF%3C/text%3E%3C/svg%3E")

CSS = """
@font-face{font-family:"Inter";src:url(/sf/demos/fonts/inter-var.woff2) format("woff2");font-weight:100 900;font-display:swap}
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-text-size-adjust:100%}
body{background:var(--sf-bg,#0b0b0c);color:var(--sf-text,#ededed);font-family:"Inter",var(--sf-font);font-size:16px;line-height:1.65;min-height:100vh;overflow-x:clip}
:root{--acc:var(--sf-accent,#FEC702);--line:var(--sf-line,rgba(255,255,255,.1));--mut:var(--sf-muted,#a1a1aa)}
a{color:var(--acc)}
button{font:inherit;color:inherit;cursor:pointer}
:focus-visible{outline:2px solid var(--acc);outline-offset:3px}
.wrap{max-width:760px;margin:0 auto;padding:0 16px}
.top{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:18px 16px}
.top a.home{color:inherit;text-decoration:none;font-weight:800}
.lng{display:flex;border:1px solid var(--line);border-radius:99px;padding:3px}
.lng button{border:0;background:none;padding:5px 11px;border-radius:99px;font-size:12.5px;font-weight:800;color:var(--mut)}
.lng button[aria-pressed="true"]{background:var(--acc);color:#111}
main{padding:28px 16px 40px}
.kick{font-size:13px;font-weight:700;color:var(--acc)}
h1{font-size:clamp(28px,6vw,42px);line-height:1.12;font-weight:800;margin:8px 0 14px;letter-spacing:-.02em}
h2{font-size:18px;font-weight:800;margin:30px 0 8px;padding-top:18px;border-top:1px solid var(--line)}
p{margin:0 0 12px}
p,li{overflow-wrap:anywhere}
.mut{color:var(--mut);font-size:14.5px}
ul{padding-left:20px;margin:0 0 12px}
.card{background:rgba(255,255,255,.035);border:1px solid var(--line);border-radius:22px;padding:clamp(18px,4vw,28px);margin-top:20px}
label,legend{display:block;font-size:13.5px;font-weight:700;margin:16px 0 6px}
fieldset{border:0}
input[type=text],input[type=email],input[type=date],textarea{width:100%;padding:13px 14px;border-radius:12px;border:1px solid var(--line);background:rgba(255,255,255,.05);color:#fff;font:inherit;font-size:16px;color-scheme:dark}
textarea{min-height:110px;resize:vertical}
[aria-invalid=true]{border-color:var(--sf-warn,#FA7E1E)!important}
.opt{display:flex;gap:10px;align-items:flex-start;font-weight:500;margin:8px 0}
.opt input{width:20px;height:20px;margin-top:2px;accent-color:#FEC702;flex:none}
.btn{display:flex;align-items:center;justify-content:center;width:100%;margin-top:22px;padding:16px;border-radius:14px;background:var(--acc);color:#111;font-weight:900;font-size:16.5px;border:0;text-decoration:none;transition:transform .2s}
.btn:hover{transform:translateY(-2px)}
.btn[disabled]{opacity:.6;cursor:wait}
.btn.ghost{background:none;border:1px solid var(--line);color:inherit;font-weight:800}
.err{margin-top:14px;padding:10px 12px;border-radius:12px;border:1px solid rgba(250,126,30,.55);background:rgba(250,126,30,.08);font-size:14px}
[hidden]{display:none!important}
dl{display:grid;grid-template-columns:auto 1fr;gap:6px 16px;margin:14px 0;font-size:15px}
dt{color:var(--mut)}
dd{overflow-wrap:anywhere}
.okmark{display:inline-grid;place-items:center;width:44px;height:44px;border-radius:50%;background:rgba(254,199,2,.14);color:var(--acc);font-size:22px;font-weight:900;animation:pop .45s}
@keyframes pop{from{opacity:0;transform:scale(.6)}}
.done{animation:rise .35s}
@keyframes rise{from{opacity:0;transform:translateY(12px)}}
footer{padding:26px 16px 40px;color:var(--mut);font-size:13px;text-align:center}
footer a{color:var(--mut)}
.lbtn{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-bottom:16px}
.lbtn a{padding:10px 16px;border-radius:12px;border:1px solid var(--line);background:rgba(255,255,255,.04);color:var(--sf-text,#ededed);font-weight:800;font-size:14px;text-decoration:none}
.lbtn a:hover{border-color:var(--acc)}
@media print{body{background:#fff;color:#000}.top,footer,.noprint,.btn{display:none!important}.card{border:1px solid #999}dt{color:#333}a{color:#000}}
@media (prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important}}
"""

FOOT = """<footer>
<div class="lbtn"><a href="/services/plan/widerrufen/">Vertrag widerrufen</a><a href="/services/plan/kuendigen/">Verträge hier kündigen</a></div>
<p>© 2026 Sam Foundation · <a href="/services/plan/">SAM Studio</a> · <a href="/services/plan/agb/">AGB</a> · <a href="/services/plan/widerruf/">Widerrufsbelehrung</a> · <a href="/privacy-policy/">Datenschutz</a> · <a href="/impressum/">Impressum</a></p>
</footer>"""


def page(path, title, desc, body, lang_toggle=False, script=""):
    lng = ('<div class="lng" role="group" aria-label="Sprache / Language"><button type="button" data-l="de" aria-pressed="true">DE</button>'
           '<button type="button" data-l="en" aria-pressed="false">EN</button></div>') if lang_toggle else ""
    return f"""<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{title} | SAM Studio | Sam Foundation</title>
<meta name="description" content="{desc}">
<meta name="robots" content="noindex,nofollow">
<link rel="canonical" href="https://samfoundation.tech{path}">
<meta name="theme-color" content="#0b0b0c">
<link rel="icon" href="{ICON}">
<link rel="preload" href="/sf/demos/fonts/inter-var.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/sf/sf-tokens.css">
<style>{CSS}</style>
</head>
<body>
<header class="top wrap"><a class="home" href="/services/plan/">← SAM Studio</a>{lng}</header>
<main class="wrap">
{body}
</main>
{FOOT}
{script}
</body>
</html>
"""


def inline(text):
    t = html.escape(text, quote=False)
    t = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", t)
    # the visible words stay exactly as written; addresses only become clickable
    t = re.sub(r"(https://samfoundation\.tech/[A-Za-z0-9/_-]+)", r'<a href="\1">\1</a>', t)
    t = re.sub(r"(?<![/\w@])(samfoundation\.tech/[A-Za-z0-9/_-]+)", r'<a href="https://\1">\1</a>', t)
    t = t.replace(EMAIL, f'<a href="mailto:{EMAIL}">{EMAIL}</a>')
    return t


def md(text):
    """Tiny converter for the two legal texts: a fully bold line is a heading, '- ' is a list item, the rest paragraphs."""
    out, first, in_list = [], True, False
    for line in text.splitlines():
        line = line.strip()
        if not line:
            continue
        item = line.startswith("- ")
        if in_list and not item:
            out.append("</ul>"); in_list = False
        m = re.fullmatch(r"\*\*(.+)\*\*", line)
        if m and "**" not in m.group(1):
            tag = "h1" if first else "h2"
            out.append(f"<{tag}>{html.escape(m.group(1), quote=False)}</{tag}>"); first = False
        elif item:
            if not in_list:
                out.append("<ul>"); in_list = True
            out.append(f"<li>{inline(line[2:])}</li>")
        else:
            out.append(f"<p>{inline(line)}</p>")
    if in_list:
        out.append("</ul>")
    return "\n".join(out)


def read(name):
    with open(os.path.join(ROOT, ".site", "plan-legal", name), encoding="utf-8") as f:
        return f.read()


NOTE = ('<p class="kick">SAM Studio · Rechtliches</p>\n{doc}\n'
        f'<p class="mut" style="margin-top:28px">Textfassung {VERSION}. The German text is the binding one.</p>')

# ---------------------------------------------------------------- the two forms
COMMON_JS = """
var SHOP_API = %(api)s, MAIL = %(mail)s, TERMS = %(terms)s;
var QS = new URLSearchParams(location.search), LOCAL = /^(localhost|127\\.0\\.0\\.1)$/.test(location.hostname), API = SHOP_API;
// the shop address can be swapped with ?api= ONLY on a developer's own machine (tests, Sam's local try)
if (LOCAL) try { var qa = QS.get("api"); if (qa) sessionStorage.setItem("sf-plan-api", qa); API = sessionStorage.getItem("sf-plan-api") || API; } catch (e) { API = QS.get("api") || API; }
API = (API || "").replace(/\\/+$/, "");
var LANG = (function () { var q = (location.search.match(/[?&]lang=(de|en)/) || [])[1]; if (q) return q; try { return localStorage.getItem("sf-plan-lang") || "de"; } catch (e) { return "de"; } })();
var $ = function (id) { return document.getElementById(id); };
function L() { return T[LANG]; }
function texts() {
  var t = L(); document.documentElement.lang = LANG;
  [].forEach.call(document.querySelectorAll("[data-t]"), function (e) { e.textContent = t[e.getAttribute("data-t")]; });
  [].forEach.call(document.querySelectorAll(".lng button"), function (b) { b.setAttribute("aria-pressed", b.dataset.l === LANG); });
}
[].forEach.call(document.querySelectorAll(".lng button"), function (b) {
  b.addEventListener("click", function () { LANG = b.dataset.l; try { localStorage.setItem("sf-plan-lang", LANG); } catch (e) {} texts(); if (window.relang) relang(); });
});
function when(iso) {
  var d = iso ? new Date(iso) : new Date(); if (isNaN(d)) d = new Date();
  return d.toLocaleString(LANG === "de" ? "de-DE" : "en-GB", { dateStyle: "long", timeStyle: "medium", timeZone: "Europe/Berlin" }) + (LANG === "de" ? " Uhr (Berlin)" : " (Berlin time)");
}
function day(v) {
  var d = new Date(/^\\d{4}-\\d{2}-\\d{2}$/.test(v) ? v + "T12:00:00Z" : v); if (isNaN(d)) return String(v);
  return d.toLocaleDateString(LANG === "de" ? "de-DE" : "en-GB", { dateStyle: "long", timeZone: "Europe/Berlin" });
}
function okMail(v) { return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(v); }
function bad(id, msg) { var e = $(id); if (e) { e.setAttribute("aria-invalid", "true"); e.focus(); } $("err").textContent = msg; $("err").hidden = false; return false; }
function clean() { $("err").hidden = true; $("alt").hidden = true; [].forEach.call(document.querySelectorAll("[aria-invalid]"), function (e) { e.removeAttribute("aria-invalid"); }); }
function rows(list) { $("sum").innerHTML = ""; list.forEach(function (r) { var a = document.createElement("dt"), b = document.createElement("dd"); a.textContent = r[0]; b.textContent = r[1]; $("sum").appendChild(a); $("sum").appendChild(b); }); }
// the server cannot be reached: the notice must never be blocked, so offer the same text as a ready e-mail
function fallback(subject, body) {
  $("alt").hidden = false; $("altm").href = "mailto:" + MAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  $("alt").scrollIntoView({ block: "center" });
}
function send(path, body, done, subject, mailBody) {
  if (!API) return fallback(subject, mailBody);
  var b = $("go"); b.disabled = true;
  fetch(API + path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
    .then(function (res) { return res.json().catch(function () { return {}; }).then(function (j) { return { s: res.status, j: j || {} }; }); })
    .then(function (o) {
      b.disabled = false;
      if (o.s === 200 && o.j.ok) return done(o.j);
      if (o.s === 400 && L().e[o.j.error]) return bad(FIELD[o.j.error], L().e[o.j.error]);
      if (o.s === 429) return bad(null, L().e.limit);
      fallback(subject, mailBody);
    })
    .catch(function () { b.disabled = false; fallback(subject, mailBody); });
}
$("print").addEventListener("click", function () { window.print(); });
"""

WITHDRAW_BODY = """<p class="kick">SAM Studio</p>
<h1 data-t="h"></h1>
<p class="mut" data-t="lead"></p>
<form class="card" id="f" novalidate>
  <label for="name" data-t="name"></label><input id="name" type="text" autocomplete="name" maxlength="100" required>
  <label for="email" data-t="email"></label><input id="email" type="email" autocomplete="email" inputmode="email" maxlength="200" required>
  <label for="order" data-t="order"></label><input id="order" type="text" maxlength="100" required>
  <p class="err" id="err" role="alert" hidden></p>
  <button class="btn" id="go" type="submit" data-t="go"></button>
  <div class="err" id="alt" hidden><p data-t="alt"></p><a class="btn ghost" id="altm" data-t="altm"></a></div>
</form>
<section class="card done" id="done" hidden aria-live="polite">
  <span class="okmark">✓</span>
  <h2 style="border:0;padding:0;margin-top:12px" data-t="dh"></h2>
  <p id="dmail"></p>
  <dl id="sum"></dl>
  <button class="btn ghost noprint" id="print" type="button" data-t="print"></button>
</section>
<p class="mut" style="margin-top:20px"><a href="/services/plan/widerruf/" data-t="more"></a></p>"""

WITHDRAW_JS = """
var T = {
  de: { h: "Vertrag widerrufen", lead: "Hier widerrufst du deinen SAM-Studio-Vertrag ohne Anmeldung. Du bekommst sofort eine Eingangsbestätigung per E-Mail.",
    name: "Name", email: "E-Mail-Adresse", order: "Bestellnummer oder Kaufdatum", go: "Widerruf bestätigen",
    alt: "Das Formular ist gerade nicht erreichbar. Dein Widerruf gilt genauso per E-Mail. Öffne die fertige E-Mail und sende sie ab:", altm: "E-Mail mit diesem Text öffnen",
    dh: "Dein Widerruf ist eingegangen", mailYes: "Die Eingangsbestätigung ist per E-Mail an dich unterwegs.", mailNo: "Die E-Mail konnte gerade nicht gesendet werden. Bitte speichere oder drucke diese Seite als Nachweis.",
    what: "Erklärung", whatV: "Widerruf des Vertrags über SAM Studio", at: "Eingang", ref: "Vorgangsnummer", print: "Speichern oder drucken", more: "Zur Widerrufsbelehrung",
    subject: "Widerruf SAM Studio", mail: function (n, m, o) { return "Hiermit widerrufe ich den von mir abgeschlossenen Vertrag über SAM Studio.\\n\\nName: " + n + "\\nE-Mail: " + m + "\\nBestellnummer oder Kaufdatum: " + o + "\\nDatum: " + when(); },
    e: { name: "Bitte gib deinen Namen ein.", email: "Bitte gib eine gültige E-Mail-Adresse ein.", order: "Bitte gib die Bestellnummer oder das Kaufdatum ein.", limit: "Zu viele Versuche. Bitte warte kurz und probiere es noch einmal." } },
  en: { h: "Withdraw from the contract", lead: "Here you withdraw from your SAM Studio contract without signing in. You get a confirmation of receipt by e-mail at once.",
    name: "Name", email: "E-mail address", order: "Order number or purchase date", go: "Confirm withdrawal",
    alt: "The form cannot be reached right now. Your withdrawal counts just the same by e-mail. Open the ready e-mail and send it:", altm: "Open the e-mail with this text",
    dh: "Your withdrawal has arrived", mailYes: "The confirmation of receipt is on its way to you by e-mail.", mailNo: "The e-mail could not be sent right now. Please save or print this page as proof.",
    what: "Statement", whatV: "Withdrawal from the SAM Studio contract", at: "Received", ref: "Case number", print: "Save or print", more: "Read the withdrawal information (German)",
    subject: "Widerruf SAM Studio", mail: function (n, m, o) { return "Hiermit widerrufe ich den von mir abgeschlossenen Vertrag über SAM Studio.\\n\\nName: " + n + "\\nE-Mail: " + m + "\\nBestellnummer oder Kaufdatum: " + o + "\\nDatum: " + when(); },
    e: { name: "Please enter your name.", email: "Please enter a valid e-mail address.", order: "Please enter the order number or the purchase date.", limit: "Too many tries. Please wait a moment and try again." } }
};
var FIELD = { name: "name", email: "email", order: "order" }, last = null;
function show(j, v) {
  last = { j: j, v: v }; var t = L();
  $("f").hidden = true; $("done").hidden = false; $("dmail").textContent = j.mail === false ? t.mailNo : t.mailYes;
  rows([[t.what, t.whatV], [t.name, v.name], [t.email, v.email], [t.order, v.order], [t.at, when(j.at || j.received_at)], [t.ref, j.id ? "W-" + j.id : String(j.ref || "")]]);
  $("done").scrollIntoView({ block: "start" });
}
window.relang = function () { if (last) show(last.j, last.v); };
$("f").addEventListener("submit", function (ev) {
  ev.preventDefault(); clean(); var t = L(), v = { name: $("name").value.trim(), email: $("email").value.trim(), order: $("order").value.trim() };
  if (!v.name) return bad("name", t.e.name);
  if (!okMail(v.email)) return bad("email", t.e.email);
  if (!v.order) return bad("order", t.e.order);
  send("/api/shop/studio/withdraw", { name: v.name, email: v.email, order: v.order, lang: LANG, terms: TERMS }, function (j) { show(j, v); }, t.subject, t.mail(v.name, v.email, v.order));
});
texts();
"""

CANCEL_BODY = """<p class="kick">SAM Studio</p>
<h1 data-t="h"></h1>
<p class="mut" data-t="lead"></p>
<form class="card" id="f" novalidate>
  <fieldset><legend data-t="kind"></legend>
    <label class="opt"><input type="radio" name="kind" value="ordinary" checked><span data-t="k1"></span></label>
    <label class="opt"><input type="radio" name="kind" value="cause"><span data-t="k2"></span></label>
  </fieldset>
  <div id="reasonbox" hidden><label for="reason" data-t="reason"></label><textarea id="reason" maxlength="1000"></textarea></div>
  <label for="name" data-t="name"></label><input id="name" type="text" autocomplete="name" maxlength="100" required>
  <label for="email" data-t="email"></label><input id="email" type="email" autocomplete="email" inputmode="email" maxlength="200" required>
  <label for="contract" data-t="contract"></label><input id="contract" type="text" maxlength="100" value="SAM Studio">
  <fieldset><legend data-t="end"></legend>
    <label class="opt"><input type="radio" name="end" value="earliest" checked><span data-t="e1"></span></label>
    <label class="opt"><input type="radio" name="end" value="date"><span data-t="e2"></span></label>
  </fieldset>
  <div id="datebox" hidden><label for="date" data-t="date"></label><input id="date" type="date"></div>
  <p class="err" id="err" role="alert" hidden></p>
  <button class="btn" id="go" type="submit" data-t="go"></button>
  <div class="err" id="alt" hidden><p data-t="alt"></p><a class="btn ghost" id="altm" data-t="altm"></a></div>
</form>
<section class="card done" id="done" hidden aria-live="polite">
  <span class="okmark">✓</span>
  <h2 style="border:0;padding:0;margin-top:12px" data-t="dh"></h2>
  <p id="dmail"></p>
  <dl id="sum"></dl>
  <button class="btn ghost noprint" id="print" type="button" data-t="print"></button>
</section>
<form class="card noprint" id="why" hidden novalidate>
  <fieldset><legend data-t="wh"></legend>
    <label class="opt"><input type="radio" name="why" value="time"><span data-t="w1"></span></label>
    <label class="opt"><input type="radio" name="why" value="price"><span data-t="w2"></span></label>
    <label class="opt"><input type="radio" name="why" value="missing"><span data-t="w3"></span></label>
    <label class="opt"><input type="radio" name="why" value="other"><span data-t="w4"></span></label>
  </fieldset>
  <label for="comment" data-t="wc"></label><textarea id="comment" maxlength="400" style="min-height:80px"></textarea>
  <button class="btn ghost" id="wgo" type="submit" data-t="wgo"></button>
  <p class="mut" id="wok" hidden style="margin-top:14px" data-t="wok"></p>
</form>"""

CANCEL_JS = """
var T = {
  de: { h: "Verträge hier kündigen", lead: "Hier kündigst du dein SAM-Studio-Abo ohne Anmeldung. Du bekommst sofort eine Bestätigung mit Datum, Uhrzeit und Enddatum.",
    kind: "Art der Kündigung", k1: "Ordentliche Kündigung", k2: "Außerordentliche Kündigung aus wichtigem Grund", reason: "Kündigungsgrund",
    name: "Name", email: "E-Mail-Adresse (die du bei der Bestellung benutzt hast)", contract: "Vertrag (zum Beispiel Bestellnummer)",
    end: "Zu wann soll der Vertrag enden?", e1: "Zum frühestmöglichen Zeitpunkt", e2: "Zu einem späteren Datum", date: "Gewünschtes Enddatum", go: "jetzt kündigen",
    alt: "Das Formular ist gerade nicht erreichbar. Deine Kündigung gilt genauso per E-Mail. Öffne die fertige E-Mail und sende sie ab:", altm: "E-Mail mit diesem Text öffnen",
    dh: "Deine Kündigung ist eingegangen", mailYes: "Die Bestätigung ist per E-Mail an dich unterwegs.", mailNo: "Die E-Mail konnte gerade nicht gesendet werden. Bitte speichere oder drucke diese Seite als Nachweis.",
    what: "Erklärung", ord: "Ordentliche Kündigung des Vertrags", cause: "Außerordentliche Kündigung des Vertrags aus wichtigem Grund", at: "Eingang", ends: "Vertragsende", endsLater: "Das Enddatum bekommst du per E-Mail.", wish: "Gewünschtes Ende", earliest: "frühestmöglich", ref: "Vorgangsnummer", print: "Speichern oder drucken",
    wh: "Magst du uns sagen, warum du gehst? (freiwillig)", w1: "Ich hatte keine Zeit dafür", w2: "Zu teuer", w3: "Mir hat etwas gefehlt", w4: "Etwas anderes", wc: "Kommentar (freiwillig)", wgo: "Antwort senden", wok: "Danke für deine Antwort.",
    subject: "Kündigung SAM Studio", mail: function (v) { return "Hiermit kündige ich meinen Vertrag " + (v.kind === "cause" ? "außerordentlich aus wichtigem Grund" : "ordentlich") + " " + (v.end === "earliest" ? "zum frühestmöglichen Zeitpunkt" : "zum " + day(v.end)) + ".\\n\\n" + (v.reason ? "Grund: " + v.reason + "\\n" : "") + "Name: " + v.name + "\\nE-Mail: " + v.email + "\\nVertrag: " + v.contract + "\\nDatum: " + when(); },
    e: { kind: "Bitte wähle die Art der Kündigung.", reason: "Bitte nenne den wichtigen Grund.", name: "Bitte gib deinen Namen ein.", email: "Bitte gib eine gültige E-Mail-Adresse ein.", contract: "Bitte nenne den Vertrag.", end: "Bitte wähle ein Datum ab morgen, höchstens ein Jahr voraus.", limit: "Zu viele Versuche. Bitte warte kurz und probiere es noch einmal." } },
  en: { h: "Cancel contracts here", lead: "Here you cancel your SAM Studio subscription without signing in. You get a confirmation with date, time and end date at once.",
    kind: "Kind of cancellation", k1: "Ordinary cancellation", k2: "Cancellation for an important reason, without notice", reason: "Reason",
    name: "Name", email: "E-mail address (the one you used for the order)", contract: "Contract (for example the order number)",
    end: "When should the contract end?", e1: "At the earliest possible time", e2: "On a later date", date: "End date you want", go: "Cancel now",
    alt: "The form cannot be reached right now. Your cancellation counts just the same by e-mail. Open the ready e-mail and send it:", altm: "Open the e-mail with this text",
    dh: "Your cancellation has arrived", mailYes: "The confirmation is on its way to you by e-mail.", mailNo: "The e-mail could not be sent right now. Please save or print this page as proof.",
    what: "Statement", ord: "Ordinary cancellation of the contract", cause: "Cancellation of the contract for an important reason", at: "Received", ends: "Contract ends", endsLater: "You get the end date by e-mail.", wish: "End you asked for", earliest: "earliest possible", ref: "Case number", print: "Save or print",
    wh: "Would you tell us why you are leaving? (optional)", w1: "I had no time for it", w2: "Too expensive", w3: "Something was missing", w4: "Something else", wc: "Comment (optional)", wgo: "Send answer", wok: "Thank you for your answer.",
    subject: "Kündigung SAM Studio", mail: function (v) { return T.de.mail(v); },
    e: { kind: "Please pick the kind of cancellation.", reason: "Please name the important reason.", name: "Please enter your name.", email: "Please enter a valid e-mail address.", contract: "Please name the contract.", end: "Please pick a date from tomorrow, at most one year ahead.", limit: "Too many tries. Please wait a moment and try again." } }
};
var FIELD = { kind: null, reason: "reason", name: "name", email: "email", contract: "contract", end: "date" }, last = null;
function pick(n) { var e = document.querySelector('input[name="' + n + '"]:checked'); return e ? e.value : ""; }
function iso(d) { return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
(function () { var a = new Date(), b = new Date(); a.setDate(a.getDate() + 1); b.setFullYear(b.getFullYear() + 1); $("date").min = iso(a); $("date").max = iso(b); })();
function toggles() { $("reasonbox").hidden = pick("kind") !== "cause"; $("datebox").hidden = pick("end") !== "date"; }
[].forEach.call(document.querySelectorAll('input[name="kind"],input[name="end"]'), function (e) { e.addEventListener("change", toggles); });
function show(j, v) {
  last = { j: j, v: v }; var t = L(), end = j.end_at || j.end;
  $("f").hidden = true; $("done").hidden = false; $("why").hidden = false; $("dmail").textContent = j.mail === false ? t.mailNo : t.mailYes;
  var list = [[t.what, v.kind === "cause" ? t.cause : t.ord]];
  if (v.reason) list.push([t.reason, v.reason]);
  list.push([t.name, v.name], [t.email, v.email], [t.contract, v.contract], [t.wish, v.end === "earliest" ? t.earliest : day(v.end)], [t.at, when(j.at || j.received_at)], [t.ends, end ? day(end) : t.endsLater], [t.ref, j.id ? "K-" + j.id : String(j.ref || "")]);
  rows(list); $("done").scrollIntoView({ block: "start" });
}
window.relang = function () { if (last) show(last.j, last.v); };
$("f").addEventListener("submit", function (ev) {
  ev.preventDefault(); clean(); var t = L();
  var v = { kind: pick("kind"), reason: $("reason").value.trim(), name: $("name").value.trim(), email: $("email").value.trim(), contract: $("contract").value.trim() || "SAM Studio", end: pick("end") === "date" ? $("date").value : "earliest" };
  if (v.kind !== "cause") v.reason = "";
  if (v.kind === "cause" && !v.reason) return bad("reason", t.e.reason);
  if (!v.name) return bad("name", t.e.name);
  if (!okMail(v.email)) return bad("email", t.e.email);
  if (v.end !== "earliest" && (!/^\\d{4}-\\d{2}-\\d{2}$/.test(v.end) || v.end < $("date").min || v.end > $("date").max)) return bad("date", t.e.end);
  var body = { kind: v.kind, name: v.name, email: v.email, contract: v.contract, end: v.end, lang: LANG };
  if (v.reason) body.reason = v.reason;
  send("/api/shop/studio/cancel", body, function (j) { show(j, v); }, t.subject, t.mail(v));
});
// the question "why" comes only AFTER the notice has been sent, and nobody has to answer it
$("why").addEventListener("submit", function (ev) {
  ev.preventDefault(); if (!last || !API) return;
  var w = pick("why"), c = $("comment").value.trim(); if (!w && !c) return;
  var j = last.j, body = { why: w || "other" }; if (c) body.comment = c;
  if (j.ref) body.ref = j.ref; if (j.id) body.id = j.id; if (j.token) body.token = j.token;
  $("wgo").disabled = true;
  fetch(API + "/api/shop/studio/cancel/why", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).catch(function () {}).then(function () { $("wgo").hidden = true; $("wok").hidden = false; });
});
texts(); toggles();
"""


def script(js):
    import json
    common = COMMON_JS % {"api": json.dumps(SHOP_API), "mail": json.dumps(EMAIL), "terms": json.dumps(VERSION)}
    return "<script>\n(function () {" + common + js + "})();\n</script>"


def write(rel, text):
    path = os.path.join(ROOT, rel)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        f.write(text)
    print("wrote", rel)


write("services/plan/agb/index.html", page("/services/plan/agb/", "AGB", "Allgemeine Geschäftsbedingungen für das Abo SAM Studio von Sam Foundation.", NOTE.format(doc=md(read("agb.md")))))
write("services/plan/widerruf/index.html", page("/services/plan/widerruf/", "Widerrufsbelehrung", "Widerrufsbelehrung und Muster-Widerrufsformular für das Abo SAM Studio von Sam Foundation.", NOTE.format(doc=md(read("widerruf.md")))))
write("services/plan/widerrufen/index.html", page("/services/plan/widerrufen/", "Vertrag widerrufen", "Hier widerrufst du deinen SAM-Studio-Vertrag online, ohne Anmeldung, mit sofortiger Eingangsbestätigung.", WITHDRAW_BODY, True, script(WITHDRAW_JS)))
write("services/plan/kuendigen/index.html", page("/services/plan/kuendigen/", "Verträge hier kündigen", "Hier kündigst du dein SAM-Studio-Abo online, ohne Anmeldung, mit sofortiger Bestätigung und Enddatum.", CANCEL_BODY, True, script(CANCEL_JS)))
