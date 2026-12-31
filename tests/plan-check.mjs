// SAM Studio plan page (/services/plan/): the buying path up to the pay button.
// Run alone: cd tests && node plan-check.mjs   (check.mjs runs it too)
// The shop server is faked here (http://shop.test), so nothing is paid and nothing leaves this machine.
// Contract with the shop server (agreed with chat 1, 2026-12-29):
//   POST {api}/api/shop/studio/checkout {platforms, videos, stories, email, name?, lang, consent, terms, price, back, utm?}
//   200 {url} | 400 {error, price?} | 429 | 503 | 500 ; back?paid=1&sid=cs_... -> GET {api}/api/shop/studio/order/{sid}
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const TYPES = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png" };

export async function planCheck() {
  const problems = [];
  const must = (ok, what) => { if (!ok) problems.push("plan page: " + what); };
  const server = http.createServer((req, res) => {
    const url = decodeURIComponent(req.url.split("?")[0]);
    const file = path.join(ROOT, url.endsWith("/") ? url + "index.html" : url);
    if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end("not found"); }
    res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" });
    fs.createReadStream(file).pipe(res);
  });
  await new Promise((r) => server.listen(8813, "127.0.0.1", r));
  const PAGE = "http://127.0.0.1:8813/services/plan/";
  const API = "http://shop.test";
  const browser = await chromium.launch({ executablePath: process.env.PW_EXE || undefined });

  async function open(query, answer) {
    const ctx = await browser.newContext({ viewport: { width: 375, height: 812 }, reducedMotion: "reduce" });
    const page = await ctx.newPage();
    const sent = [], steps = [];
    page.on("pageerror", (e) => problems.push("plan page: page error: " + e.message));
    await ctx.route(API + "/**", async (route) => {
      const req = route.request();
      if (req.method() === "OPTIONS") return route.fulfill({ status: 204, headers: { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "content-type" } });
      if (req.url() === API + "/api/shop/studio/step") { steps.push(JSON.parse(req.postData() || "{}")); return route.fulfill({ status: 204, headers: { "Access-Control-Allow-Origin": "*" } }); }
      sent.push({ url: req.url(), method: req.method(), body: req.postData() ? JSON.parse(req.postData()) : null });
      const a = answer(req, sent.length);
      return route.fulfill({ status: a.status, contentType: "application/json", headers: { "Access-Control-Allow-Origin": "*" }, body: JSON.stringify(a.body) });
    });
    await ctx.route("https://checkout.test/**", (route) => route.fulfill({ status: 200, contentType: "text/html", body: "<title>pay</title>" }));
    await page.goto(PAGE + query, { waitUntil: "load" });
    return { ctx, page, sent, steps };
  }
  const fill = async (page, email, consent, start = consent) => {
    if (!(await page.locator("#co").evaluate((d) => d.open))) await page.click("#cta");
    await page.fill("#coe", email);
    await page.setChecked("#coc", consent);
    await page.setChecked("#cost", start);
    await page.click("#cob");
  };

  // 1. only Instagram, YouTube, Facebook and Telegram can be bought
  {
    const { ctx, page } = await open("?api=" + API, () => ({ status: 500, body: {} }));
    for (const id of ["tt", "th"]) {
      must(await page.locator(`.chip[data-id=${id}]`).isDisabled(), `${id} must not be selectable`);
      await page.locator(`.chip[data-id=${id}]`).click({ force: true });
      must((await page.locator(`.chip[data-id=${id}]`).getAttribute("aria-pressed")) === "false", `${id} got selected`);
    }
    for (const id of ["ig", "yt", "fb", "tg"]) must(await page.locator(`.chip[data-id=${id}]`).isEnabled(), `${id} must be selectable`);
    must(/Warm-up/.test(await page.locator(".pnote").first().innerText()), "the Facebook / Telegram note is missing");
    // the DM bot is only announced: no price, no date, nothing to press
    const soon = page.locator("#soon");
    must(/Bald verfügbar/.test(await soon.innerText()) && /DM-Bot/.test(await soon.innerText()), "the DM bot 'bald verfügbar' note is missing");
    must(!/€|\d/.test(await soon.innerText()) && (await soon.locator("a,button").count()) === 0, "the DM bot note must have no price, date or button");
    must(/VIP-Schnitt/.test(await page.locator("[data-th=vip]").innerText()) && /extra/.test(await page.locator("[data-th=vip]").innerText()), "the VIP note is missing");
    // 2. Facebook alone: no story sets, and the list says what is not included
    await page.click(".chip[data-id=ig]"); // cannot remove the last one
    await page.click(".chip[data-id=fb]");
    await page.click(".chip[data-id=ig]");
    must(await page.locator("#st").isDisabled(), "story switch must be off without Instagram or YouTube");
    must(/Ohne Kommentar-Warm-up/.test(await page.locator("#inc").innerText()), "Facebook-only list must say there is no warm-up");
    must(!/inkl\. Kommentar-Warm-up/.test(await page.locator("#inc").innerText()), "Facebook-only list still promises a warm-up");
    // a ready plan with story sets brings Instagram back
    await page.click(".plan[data-i='1']");
    must((await page.locator(".chip[data-id=ig]").getAttribute("aria-pressed")) === "true", "a plan with story sets needs Instagram or YouTube");
    must(!/m\.me/.test((await page.locator("#cta").getAttribute("href")) || ""), "the main button must not go to Messenger");
    await ctx.close();
  }

  // 3. e-mail and consent are checked before anything is sent; then the agreed data goes out
  {
    const { ctx, page, sent, steps } = await open("?api=" + API + "&utm_source=instagram&fw=Ab_c-12", (req, n) =>
      n === 1 ? { status: 400, body: { error: "price", price: 159 } } : { status: 200, body: { url: "https://checkout.test/pay" } });
    await fill(page, "not-an-email", true);
    must(await page.locator("#coerr").isVisible(), "a wrong e-mail must show a message");
    await fill(page, "buyer@example.com", false);
    must(/AGB/.test(await page.locator("#coerr").innerText()), "missing consent must show a message");
    await fill(page, "buyer@example.com", true, false);
    must(/zweite Kästchen/.test(await page.locator("#coerr").innerText()), "the second box (start before the withdrawal period ends) is needed too");
    must(!(await page.locator("#coc").evaluate((e) => e.defaultChecked)) && !(await page.locator("#cost").evaluate((e) => e.defaultChecked)), "both boxes must start empty");
    must(sent.length === 0, "nothing may be sent before e-mail and consent are right");
    must(await page.locator("#cotm").isVisible(), "the test mode label must show");
    must((await page.locator(".ck a[href='/services/plan/agb/']").count()) === 1 && (await page.locator(".ck a[href='/services/plan/widerruf/']").count()) === 1, "AGB and Widerrufsbelehrung must be links in the first box");
    must((await page.locator("#cobt").innerText()).trim() === "Zahlungspflichtig bestellen", "the order button must read 'Zahlungspflichtig bestellen'");
    const fin = await page.locator("#cofin").innerText();
    must(/149 € \/ Monat/.test(fin) && /monatlich kündbar zum Ende des bezahlten Monats/.test(fin) && /Gemäß § 19 UStG wird keine Umsatzsteuer berechnet/.test(fin), "plan, price, cancel rule and VAT note must stand above the button: " + fin);
    must((await page.locator("footer a[href='/services/plan/widerrufen/']").innerText()) === "Vertrag widerrufen" && (await page.locator("footer a[href='/services/plan/kuendigen/']").innerText()) === "Verträge hier kündigen", "the two buttons must be on the plan page");
    await fill(page, "buyer@example.com", true);
    await page.waitForFunction(() => /159/.test(document.getElementById("coerr").textContent), null, { timeout: 5000 }).catch(() => {});
    const b = sent[0]?.body || {};
    must(sent[0]?.url === API + "/api/shop/studio/checkout" && sent[0]?.method === "POST", "wrong checkout address");
    must(JSON.stringify(b.platforms) === '["ig"]' && b.videos === 16 && b.stories === 0, "wrong plan in the data: " + JSON.stringify(b));
    must(b.email === "buyer@example.com" && b.lang === "de" && b.consent === true && b.start === true && b.terms === "2026-12-31" && b.price === 149, "wrong buyer data: " + JSON.stringify(b));
    must(b.back === PAGE && !("name" in b) && b.terms && b.utm?.utm_source === "instagram", "wrong back / name / terms / utm: " + JSON.stringify(b));
    // anonymous step counting: step, language and source only, each step once
    const names = steps.map((x) => x.step);
    must(names.includes("view") && names.includes("open") && new Set(names).size === names.length, "steps counted wrong: " + names.join(","));
    must(steps.every((x) => Object.keys(x).sort().join() === "lang,src,step" && x.src === "instagram"), "a step may hold only step, lang and src");
    must(b.fw === "Ab_c-12", "the code of a personal link (?fw=) must be passed on at checkout");
    must(!/free|gratis|kostenlose woche/i.test(await page.locator("#controls").innerText()), "the plan page must not mention a free week");
    // the server knows a different price: the page shows it and sends it the second time
    must(/159/.test(await page.locator("#coerr").innerText()) && /159/.test(await page.locator("#cop").innerText()), "the server's price must be shown");
    await page.click("#cob");
    await page.waitForURL("https://checkout.test/pay", { timeout: 5000 }).catch(() => {});
    must(sent[1]?.body?.price === 159, "the second try must send the server's price");
    must(page.url() === "https://checkout.test/pay", "the page must go to the checkout address");
    await ctx.close();
  }

  // 4. payment closed on the server, and no shop address at all: a clear message, never a dead button
  {
    const { ctx, page } = await open("?api=" + API, () => ({ status: 503, body: { error: "closed" } }));
    await fill(page, "buyer@example.com", true);
    await page.waitForFunction(() => !document.getElementById("coerr").hidden, null, { timeout: 5000 }).catch(() => {});
    must(/nicht geöffnet/.test(await page.locator("#coerr").innerText()), "503 must say payment is closed");
    must(/m\.me/.test(await page.locator("#comsg").getAttribute("href")), "the question link must stay");
    await ctx.close();
    const two = await open("", () => ({ status: 500, body: {} }));
    await two.page.goto(PAGE + "?fw=bad code!", { waitUntil: "load" });
    await fill(two.page, "buyer@example.com", true);
    must(/nicht geöffnet/.test(await two.page.locator("#coerr").innerText()) && two.sent.length === 0, "without a shop address the page must say payment is closed");
    await two.ctx.close();
  }

  // 5. back from the payment page
  {
    const { ctx, page, sent } = await open("?paid=1&sid=cs_test_abc&api=" + API, (req, n) =>
      n === 1 ? { status: 200, body: { paid: false } } : { status: 200, body: { paid: true, platforms: ["ig", "fb"], videos: 16, stories: 0, price: 198, number: "S-12", login: "https://team.samfoundation.tech/studio", manage: "https://billing.stripe.com/p/session/test_1" } });
    await page.waitForSelector("#okl:not([hidden])", { timeout: 9000 }).catch(() => {});
    must(sent[0]?.url === API + "/api/shop/studio/order/cs_test_abc", "wrong order address");
    must((await page.locator("#okl").getAttribute("href")) === "https://team.samfoundation.tech/studio", "the thank-you step must link to the sign-in");
    must((await page.locator("#okm").getAttribute("href")) === "https://billing.stripe.com/p/session/test_1", "the thank-you step must offer manage / cancel");
    must(/S-12/.test(await page.locator("#okn").innerText()), "the thank-you step must show the order number");
    must(!/paid=|sid=/.test(page.url()), "paid and sid must leave the address bar");
    await ctx.close();
    // back from paying WITHOUT ?api= in the address (the shop server sends the buyer to the plain page): same tab still knows it
    const tab = await open("?api=" + API, (req, n) => ({ status: 200, body: { paid: true, platforms: ["ig"], videos: 16, stories: 0, price: 149 } }));
    await tab.page.goto(PAGE + "?paid=1&sid=cs_test_tab", { waitUntil: "load" });
    await tab.page.waitForSelector("#okl:not([hidden])", { timeout: 9000 }).catch(() => {});
    must(tab.sent[0]?.url === API + "/api/shop/studio/order/cs_test_tab", "the return without ?api= must still ask the shop server (local test)");
    await tab.ctx.close();
    // shop address empty on return: the buyer is told the payment is being checked, never the plain page without a word
    const blank = await open("?paid=1&sid=cs_test_x", () => ({ status: 500, body: {} }));
    must(await blank.page.locator("#ok").evaluate((d) => d.open) && /bestätigt/.test(await blank.page.locator("#okp").innerText()), "return with no shop address must say the payment is being checked");
    must(blank.sent.length === 0, "return with no shop address must not call anything");
    await blank.ctx.close();
    const no = await open("?paid=0&api=" + API, () => ({ status: 500, body: {} }));
    must(await no.page.locator("#back").isVisible(), "a cancelled payment must show a note");
    must(no.sent.length === 0, "a cancelled payment must not call the server");
    await no.ctx.close();
  }

  // 6. the legal pages and the two forms (no sign-in)
  const BASE = PAGE.replace("services/plan/", "");
  {
    const { ctx, page } = await open("", () => ({ status: 500, body: {} }));
    for (const [dir, word] of [["agb", "Allgemeine Geschäftsbedingungen für SAM Studio"], ["widerruf", "Muster-Widerrufsformular"]]) {
      await page.goto(BASE + "services/plan/" + dir + "/", { waitUntil: "load" });
      must((await page.locator("main").innerText()).includes(word), dir + " page: text is missing");
      must((await page.locator("footer a[href='/services/plan/widerrufen/']").count()) === 1 && (await page.locator("footer a[href='/services/plan/kuendigen/']").count()) === 1, dir + " page: the two buttons are missing in the footer");
    }
    // the built pages must hold the source texts word for word
    const norm = (t) => t.replace(/\s+/g, " ").trim();
    for (const dir of ["agb", "widerruf"]) {
      await page.goto(BASE + "services/plan/" + dir + "/", { waitUntil: "load" });
      const shown = norm(await page.locator("main").innerText());
      for (const line of fs.readFileSync(path.join(ROOT, ".site", "plan-legal", dir + ".md"), "utf8").split("\n")) {
        const l = norm(line.replace(/\*\*/g, "").replace(/^- /, ""));
        if (l && !shown.includes(l)) { must(false, dir + " page differs from its source text: " + l.slice(0, 60)); break; }
      }
    }
    await ctx.close();
  }
  {
    // withdrawal: checked, sent, confirmed with date and time
    const { ctx, page, sent } = await open("", () => ({ status: 200, body: { ok: true, ref: "w-abc", at: "2027-01-02T10:15:30Z", mail: true } }));
    await page.goto(BASE + "services/plan/widerrufen/?api=" + API, { waitUntil: "load" });
    must((await page.locator("#go").innerText()).trim() === "Widerruf bestätigen", "withdraw button must read 'Widerruf bestätigen'");
    await page.click("#go");
    must(await page.locator("#err").isVisible() && sent.length === 0, "withdraw: empty form must not be sent");
    await page.fill("#name", "Test Person"); await page.fill("#email", "buyer@example.com"); await page.fill("#order", "S-12");
    await page.click("#go");
    await page.waitForSelector("#done:not([hidden])", { timeout: 5000 }).catch(() => {});
    const b = sent[0]?.body || {};
    must(sent[0]?.url === API + "/api/shop/studio/withdraw" && b.name === "Test Person" && b.email === "buyer@example.com" && b.order === "S-12" && b.lang === "de", "withdraw: wrong data " + JSON.stringify(b));
    const done = await page.locator("#done").innerText();
    must(/2\. Januar 2027/.test(done) && /11:15:30/.test(done) && /w-abc/.test(done) && /S-12/.test(done), "withdraw: confirmation must show content, date and time: " + done.replace(/\n/g, " | "));
    await ctx.close();
    // server down: the notice is never blocked, a ready e-mail is offered
    const down = await open("", () => ({ status: 500, body: {} }));
    await down.page.goto(BASE + "services/plan/widerrufen/?api=" + API, { waitUntil: "load" });
    await down.page.fill("#name", "Test Person"); await down.page.fill("#email", "buyer@example.com"); await down.page.fill("#order", "S-12");
    await down.page.click("#go");
    await down.page.waitForSelector("#alt:not([hidden])", { timeout: 5000 }).catch(() => {});
    must(/^mailto:sayed@samfoundation\.tech\?subject=Widerruf/.test((await down.page.locator("#altm").getAttribute("href")) || ""), "withdraw: server down must offer a ready e-mail");
    await down.ctx.close();
  }
  {
    // cancellation: ordinary by default, reason only for 'cause', confirmation with end date, 'why' only afterwards
    const { ctx, page, sent } = await open("", (req) => /\/why$/.test(req.url()) ? { status: 204, body: {} } : { status: 200, body: { ok: true, id: 7, token: "tok", ref: "tok", at: "2027-01-02T10:15:30Z", end: "2027-01-31", mail: false } });
    await page.goto(BASE + "services/plan/kuendigen/?api=" + API, { waitUntil: "load" });
    must((await page.locator("#go").innerText()).trim() === "jetzt kündigen", "cancel button must read 'jetzt kündigen'");
    must(await page.locator("#why").isHidden(), "cancel: the question why must not show before the notice is sent");
    must(await page.locator("#reasonbox").isHidden(), "cancel: the reason field shows only for an important reason");
    await page.check("input[name=kind][value=cause]");
    await page.fill("#name", "Test Person"); await page.fill("#email", "buyer@example.com");
    await page.click("#go");
    must(await page.locator("#err").isVisible() && sent.length === 0, "cancel: an important reason needs its reason");
    await page.check("input[name=kind][value=ordinary]");
    await page.click("#go");
    await page.waitForSelector("#done:not([hidden])", { timeout: 5000 }).catch(() => {});
    const b = sent[0]?.body || {};
    must(sent[0]?.url === API + "/api/shop/studio/cancel" && b.kind === "ordinary" && b.end === "earliest" && b.contract === "SAM Studio" && !("reason" in b), "cancel: wrong data " + JSON.stringify(b));
    const done = await page.locator("#done").innerText();
    must(/31\. Januar 2027/.test(done) && /11:15:30/.test(done) && /K-7/.test(done) && /speichere oder drucke/.test(done), "cancel: confirmation must show end date, time and the save note when no mail went out: " + done.replace(/\n/g, " | "));
    await page.check("input[name=why][value=price]"); await page.click("#wgo");
    await page.waitForSelector("#wok:not([hidden])", { timeout: 5000 }).catch(() => {});
    must(sent[1]?.url === API + "/api/shop/studio/cancel/why" && sent[1]?.body?.why === "price" && sent[1]?.body?.ref === "tok", "cancel: wrong 'why' data " + JSON.stringify(sent[1]?.body));
    await ctx.close();
    // no shop address at all: still a ready e-mail
    const none = await open("", () => ({ status: 500, body: {} }));
    await none.page.goto(BASE + "services/plan/kuendigen/", { waitUntil: "load" });
    await none.page.fill("#name", "Test Person"); await none.page.fill("#email", "buyer@example.com");
    await none.page.click("#go");
    must(/^mailto:sayed@samfoundation\.tech\?subject=K/.test((await none.page.locator("#altm").getAttribute("href")) || "") && none.sent.length === 0, "cancel: without a shop address a ready e-mail must be offered");
    await none.ctx.close();
  }

  await browser.close();
  server.close();
  return problems;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const p = await planCheck();
  if (p.length) { console.log("PLAN CHECK FAILED\n- " + p.join("\n- ")); process.exit(1); }
  console.log("PLAN CHECK PASSED");
}
