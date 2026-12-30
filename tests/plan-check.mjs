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
  const fill = async (page, email, consent) => {
    if (!(await page.locator("#co").evaluate((d) => d.open))) await page.click("#cta");
    await page.fill("#coe", email);
    await page.setChecked("#coc", consent);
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
    const { ctx, page, sent, steps } = await open("?api=" + API + "&utm_source=instagram", (req, n) =>
      n === 1 ? { status: 400, body: { error: "price", price: 159 } } : { status: 200, body: { url: "https://checkout.test/pay" } });
    await fill(page, "not-an-email", true);
    must(await page.locator("#coerr").isVisible(), "a wrong e-mail must show a message");
    await fill(page, "buyer@example.com", false);
    must(/Bedingungen/.test(await page.locator("#coerr").innerText()), "missing consent must show a message");
    must(sent.length === 0, "nothing may be sent before e-mail and consent are right");
    must(await page.locator("#cotm").isVisible(), "the test mode label must show");
    must(/ENTWURF/.test(await page.locator(".ck").innerText()), "the consent text must be marked as a draft");
    await fill(page, "buyer@example.com", true);
    await page.waitForFunction(() => /159/.test(document.getElementById("coerr").textContent), null, { timeout: 5000 }).catch(() => {});
    const b = sent[0]?.body || {};
    must(sent[0]?.url === API + "/api/shop/studio/checkout" && sent[0]?.method === "POST", "wrong checkout address");
    must(JSON.stringify(b.platforms) === '["ig"]' && b.videos === 16 && b.stories === 0, "wrong plan in the data: " + JSON.stringify(b));
    must(b.email === "buyer@example.com" && b.lang === "de" && b.consent === true && b.price === 149, "wrong buyer data: " + JSON.stringify(b));
    must(b.back === PAGE && !("name" in b) && b.terms && b.utm?.utm_source === "instagram", "wrong back / name / terms / utm: " + JSON.stringify(b));
    // anonymous step counting: step, language and source only, each step once
    const names = steps.map((x) => x.step);
    must(names.includes("view") && names.includes("open") && new Set(names).size === names.length, "steps counted wrong: " + names.join(","));
    must(steps.every((x) => Object.keys(x).sort().join() === "lang,src,step" && x.src === "instagram"), "a step may hold only step, lang and src");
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
    await fill(two.page, "buyer@example.com", true);
    must(/nicht geöffnet/.test(await two.page.locator("#coerr").innerText()) && two.sent.length === 0, "without a shop address the page must say payment is closed");
    await two.ctx.close();
  }

  // 5. back from the payment page
  {
    const { ctx, page, sent } = await open("?paid=1&sid=cs_test_abc&api=" + API, (req, n) =>
      n === 1 ? { status: 200, body: { paid: false } } : { status: 200, body: { paid: true, platforms: ["ig", "fb"], videos: 16, stories: 0, price: 198, login: "https://team.samfoundation.tech/studio", manage: "https://billing.stripe.com/p/session/test_1" } });
    await page.waitForSelector("#okl:not([hidden])", { timeout: 9000 }).catch(() => {});
    must(sent[0]?.url === API + "/api/shop/studio/order/cs_test_abc", "wrong order address");
    must((await page.locator("#okl").getAttribute("href")) === "https://team.samfoundation.tech/studio", "the thank-you step must link to the sign-in");
    must((await page.locator("#okm").getAttribute("href")) === "https://billing.stripe.com/p/session/test_1", "the thank-you step must offer manage / cancel");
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

  await browser.close();
  server.close();
  return problems;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const p = await planCheck();
  if (p.length) { console.log("PLAN CHECK FAILED\n- " + p.join("\n- ")); process.exit(1); }
  console.log("PLAN CHECK PASSED");
}
