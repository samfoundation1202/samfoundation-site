## 2027-01-01 night (Sam in the DM-bot chat): audit code for people from TikTok
- What: field "Got a code from us on TikTok?" in the home section Free audit, and a code form on /audit/ when the address has no id (sf/audit-main.js, .css). Lookup: bot.samfoundation.tech/api/public/audit-code/<code>.
- Why: TikTok hides comments with a link, so nobody from TikTok could open the audit.

## 2027-01-01 (Sam in chat): /Hooks/ "Sam Foundation" filter from 10 to 110 cards
- What: the filter now shows our own 10 reels, then the 28 clips we cut into our own reels ("In our reels"), then the 72 other clips we studied ("Analysed by Sam Foundation"). Creator name and link stay on every card.
- Why: Sam wants every video we built with, and every video we found and analysed but did not use, marked as ours to have analysed.
- Source: kb/sheets/video-sources.csv, our_reel_dates up to 2026-12-31 (plus #148, used in sabk-2026-12-07-1). Hooks 1-51 (PDF) have no record there, so they carry no label.
- Update: when a clip goes into a published reel, add "used" as the 8th value of its row in `more`.

## 2026-12-31 evening (Sam in chat): /Hooks/ from 51 to 151 hooks
- What: 100 new cards (52-151), each the opening of a real video from our desk studies, trend list or clip pool, with a line to use, "Why it works", @account, views on the day we looked and the platform. New filters: New, Suspense, Reveal, Quiz, Business. Player also for YouTube and TikTok (loads only on click). The PDF stays the 51-hook PDF and is named so. Home card text updated. Deep links #hook-100+ work and also after the weekly list loads.
- Why: Sam wants the vault as big as possible from the videos we already studied.
- Checked: all 100 example links answered on 31.12.; counts per filter, copy buttons, YouTube player, 390 px and 1280 px without horizontal scroll. TikTok on phones shows its own "Watch now" page.
- Update: new rows go into `more` in Hooks/index.html; numbers 151/161 in the texts by hand.

## 2026-12-31 (OPEN [site], Sam on card app-2026-12-26-beatplank-3): BeatPlank v4 = new coach body + lean holds
- What: fuer/beatplank/index.html. Coach rebuilt as a more athletic figure (broader shoulders, V-taper torso, bigger arms/thighs, shirt-coloured shoulder caps); lean poses stronger (sideways shift 0.25 to 0.4, roll 0.26 to 0.38); every lean note now holds its pose about 1 s before returning (visual plateau, scoring unchanged).
- Why: Sam: coach and its shape not approved, position good, left/right must stay a few moments.
- Checked: headless Chromium demo run, 1 s frame sheet: lean frames show the pose over 2 consecutive frames, no page errors, no horizontal scroll. Not tested with a real camera.

## 2026-12-30 (Sam in chat): /Hooks/ shows the first viewer quote
- What: card in "What creators are saying" with a public Facebook comment of 27.12 (17k views in 12 hours after copying our snow reel). Name shortened to "Russel L.", no photo, no profile link, slang cut and marked with […], source, date and "not checked by us".
- Why: Sam wants the comment on the site; without the person's OK only a shortened public quote is allowed (kb/projects/testimonials.md). With an OK: full name and photo can follow. If the person objects: remove the figure.pquote block.

## 2026-12-29 night (DM-bot chat, Sam "4. ok"): privacy policy s.7, YouTube
- What: new point "Our own YouTube channel only": search of public videos, analysis comments under other creators' videos (max 3 a day, each text approved first), one first comment under our own new videos; search data deleted after 30 days. The sentence "nothing is posted automatically" now speaks only about replies, because the first comment is posted without a click.
- Why: the published text must match what the bot does before Google is told about the new use.

## 2026-12-26 evening (OPEN [site], Sam on card app-2026-12-26-beatplank-2): BeatPlank v3 = frame-exact coach + premium look
- What: fuer/beatplank/index.html. Coach pose is now a pure function of the song clock (keyframe timeline per note: depth + lean, eased, arrives with zero speed exactly on the hit time, holds for the exact hold length), no springs. Look: neon highway, bloom, rim-lit materials, new athlete model, stage/floor, smoother easing, UI.
- Why: Sam: much better, but animation not 100% in sync with the moves and the picture has no beauty.
- Checked: headless Chromium frame-stepped demo run (30 fps, 1000 frames): all 17 notes, push peaks/lean holds hit at 0.0 ms offset, hold start/end 0.0 ms, 0 fails, no page errors, no horizontal scroll. Screen recording (41 s) sent to Sam. Not tested with a real camera/person (VPS has none).

## 2026-12-26 later (OPEN [site], Sam on card app-2026-12-26-beatplank): BeatPlank v2 = real workout coach, no tapping
- What: fuer/beatplank/index.html rebuilt. Device stands on the floor, the user does the moves: camera body detection in the browser (MediaPipe Pose Landmarker lite, loaded from jsDelivr/Google only after "Mit Kamera starten", picture stays on the device) measures shoulder depth (push-up) and sideways shift (lean) in shoulder-width units after a calibration in the countdown; rep counter = real completed reps, notes judged on the beat (±0.5 s, perfekt ±0.2 s), hold notes (unten / links / rechts halten), final plank 5 s (+500 if held). 3D coach (three.js, own design: neon-green top, pink headband, toon shading + outline) shows every move on the beat with spring motion, effort face on the way down, lean L/R. Big neon highway with equaliser skyline, German voice cues (speechSynthesis: "In die Plank!", "Runter!", "Halten!", "Links!", "Stark!"), WebAudio track with arp. Modes: Kamera / ohne Kamera (coach only, no score) / Demo (simulated body, ?demo=1). Camera preview with skeleton + depth meter, "Ich sehe dich nicht" pause.
- Why: Sam: the first version was a finger game with a basic figure; he wants an app that gets people up and really exercising, like the sample level.
- Checked: headless Chromium 405x720: demo runs to the end screen (11/12 reps, 94 %), no page errors, no horizontal scroll; camera path with a fake camera loads MediaPipe ("Graph successfully started running") and waits with "Ich sehe dich nicht". Not tested with a real person (VPS has no camera).

## 2026-12-26 (OPEN [site], Sam idea-2026-12-26-626216): BeatPlank prototype, /fuer/beatplank/
- What: new noindex page, not linked. German mobile-first browser game: push-ups/plank to the beat. Countdown "In die Plank!" 3-2-1 "Los!", 3-lane neon highway (Links lehnen / Runter / Rechts lehnen), note types Runter (tap = 1 Wdh.), Halten (hold bar), Links/Rechts (lean), rep counter n/N, 3 levels (Anfänger 90 BPM 12 Wdh., Fortgeschritten 108/20, Profi 124/30), Finale Plank 5..1, end screen "Geschafft!" with points, reps, hit rate, "Knie am Boden? Ehrlich bleiben.", Nochmal + Score teilen. Beat made live with WebAudio, own drawing (no files, no copied name or art from the sample reel). Input: tap pads or A / Space / D. `?demo` plays itself (for recordings), `?rec` hides page chrome, `?level=0-2`. Note "Kamera-Wiederholungscheck kommt bald". No price, payment or ads (later, need Sam's OK).
- Why: Sam wants a sellable German fitness/AI app for everyone in Germany who likes AI content and sports apps; this is the playable first version for his Taeed.
- Checked: headless Chromium (puppeteer-core + chrome-headless-shell) at 405x720 mobile, Anfänger/Fortgeschritten/Profi demo runs to the end screen, no page errors, no horizontal scroll.

## 2026-12-24 later (OPEN [site], Sam on card demo-klinik-2027): LCD plays a Beispielvideo, room names always visible
- What: each room gets a wall LCD straight ahead of the entrance (also visible from above) that plays a short looping Beispielvideo of that room's treatment: Hydrafacial (Reinigen/Peelen/Pflegen), Laser (Markieren/Impulse/Abschluss), HIFU (Anlegen/Bündeln/Abschluss), Beratung (Fragen/Wünsche/Ablauf). Tapping the LCD or its yellow dot (now beside the screen) restarts the video; the camera no longer swings for the LCD, and the automatic swing on phones is gone. The small device screens show the same clip. From above, every room has a permanent label with icon, name and purpose (readable at 375 px). Still exactly 4 rooms; ?tour=1 works and shows the LCD video; the desk monitor in Beratung was replaced by the wall LCD; the LCD hides in the time view so it does not cover the slots.
- Clips: own animation drawn live on a canvas (no files, no stock, no licence, no people, no patient footage, no before/after, no clinic name, no healing claims), badge "Beispielvideo" on every frame. Loads with the room; reduced motion shows one still poster frame. Real clips can replace the drawing later.
- Checked: Playwright + SwiftShader at 1280 and 375 px for the overview and all 4 rooms, ?tour=1 normal and reduced motion (finishes, no page errors, no horizontal scroll). Home page not touched.

## 2026-12-24 (OPEN [site]): klinik-2027 polish, 4 fixes
- What: (1) time slots slide away from the device (grid narrower, shifted per room) so no slot is covered; (2) lamp rods now reach the ceiling; (3) walls get plaster texture, baseboards, a soft glowing cove under the ceiling and a wood slat panel; (4) phone 375 px: overview camera is steeper and closer, dollhouse is larger. ?tour=1 timing unchanged.
- Checked: Playwright + SwiftShader screenshots of all 4 rooms (room view + time view) at 1280 and 375 px, no console errors. tests/check.mjs covers only the home page and fails in the sandbox on untouched main (known); home page not touched.

## 2026-12-23 evening (OPEN [site], Sam via Telegram): 3D booking demo for a clinic, /fuer/klinik-2027/
- What: new noindex page, not linked. Real WebGL (self-hosted three.js 0.160 already in sf/demos/vendor): practice as open dollhouse with 4 rooms, hover lights a room, click flies the camera through the door to the treatment chair, drag to look, tap device/lamp for one line, lights dim and free times glow on the wall, chosen time turns gold, appointment card with sample code and DEMO stamp. `?tour=1` plays the whole path alone (~21 s, no page chrome, sets window.__tourDone). Optional name only from `#name=` (text only), default "Ihre Klinik".
- Why: Sam wants a booking demo for an aesthetics clinic in the style of the ascenta.studio cinema reel. No clinic name, photo, price or fact is in the code (NDA, public repo). Everything is marked Beispiel, no result promises.
- Checked: Playwright + SwiftShader screenshots of every beat at 1280 and 375 px, reduced motion, no-WebGL fallback (?gl=0), no horizontal scroll, no console errors, tour finishes.

## 2026-12-23 (daily run)

## 2026-12-23: /fuer/stadeum-2027/ (lead demo, noindex, not linked)
WebGL 3D ticket demo (three.js 0.160.0 self-hosted in sf/vendor/): hall from above, hover block, camera flight into block, free/taken seats, view from seat with look-around, simulated ticket. Beispiel-Saalplan, invented events and prices, '?tour=1' plays the path without page chrome. Checked in headless Chromium desktop, 375px, reduced motion; no errors, no horizontal scroll.
No site change shipped. check.mjs fails identically on untouched main (ws-card / pj-hud scrollers, audit-main.js blocked). Deploy status was healthy (a0174f7 live), no Undo. See Needs Sam in .site/backlog.md.

## 2026-12-09 (by hand, DM-bot chat, Sam: "live beshe"): Home scroll story (style of the weblove/VIGA TikTok)
- What: index.html only. #what rebuilt as 6 scroll scenes (lift: crane lifts the I of FOUNDATION; road: SF truck, wheels turn by distance, 5 offer cards slide sideways with floor counter and "Alex pays now"; portal: container doors open, fly inside; build: time-lapse of Alex's Garage, crane places each floor, FLOORS BUILT counter; floor picker: hover/tap a floor to step inside with the real product screenshot; closing hook with the free audit card). Same scroll language on 7 more sections: numbers count with the scroll, tool logos follow the scroll, Our work and Free resources as horizontal roads with counters (site screenshots scroll inside the cards), audit steps light up and a voice note fills 0:00-1:00, Six ways cards are lowered in by a crane, final call slides in. Removed 4 stray </div> after the audit section. Prices are the real starting prices from /services/; Alex's Garage is marked as an example.
- Why: Sam wants the TikTok style 100% (every part moves with the scroll), first on What we do, then on most sections. Version 2 in Three.js is planned for the week of 2026-12-14 (kb services-shop.md).
- Checked: local preview at 1280x800 and 375x812: all scenes, no horizontal scroll, cards fit on phones; reduced motion shows the old static layout with no errors; no console errors from our code (only the known Senja widget error, waits for a 2nd testimonial). Skipped scenes settle to their end state.

## 2026-12-08 (by hand, DM-bot chat, Sam: "to hooks y bakhsh ekhtesas bede b hooks haye samfoundation"): Sam Foundation hooks on /Hooks/
- What: 5th filter "Sam Foundation" with our 10 best reels by views (sf/sf-hooks.js, loaded with a weekly version), one card after every 2nd hook in the first 20; stat "hook types" 4 -> 5. New .site/sf_hooks.py writes the list from the views in the sam-hooks-autopilot repo (top 10, at least 2,000 views).
- Why: Sam wants our own proven reels next to the 51 examples, and the list kept fresh every week (site routine, Mondays: run .site/sf_hooks.py, commit if changed).
- Checked: local preview: order hook-01 hook-02 sf-1 hook-03 hook-04 sf-2 ..., filter counts All 61 / Sam Foundation 10, cards open the Facebook reel.

## 2026-12-07 (daily routine): Cleaner footer on phones
- What: CSS only in index.html (max-width 640px): divider line above the footer, tighter nav rows, copyright left and Back to top right on one row.
- Why: the stacked footer looked loose; this reads as finished and saves height.
- Checked: tests/check.mjs home checks pass, only the audit sub-checks fail (sandbox, same as before). Viewed mobile-full.png footer crop.

## 2026-12-06 (daily routine): Offer cards react to hover and keyboard focus
- What: CSS only in index.html: the offer card number turns gold on hover, and the gold top line and number also show when focus is inside the card (keyboard users).
- Why: consistent with the other gold details; gives keyboard users the same feedback as mouse users.
- Checked: tests/check.mjs: home and other pages pass; only the audit sub-checks fail (audit-main.js does not run in this sandbox, same as before).

## 2026-12-03 (by hand, SEO, Sam OK "Are, bezar"): IndexNow key file
- 2026-12-05 Section labels get a gold line that draws in before them (page-local CSS in index.html, no layout shift, static under reduced motion). Checked: check.mjs home page and all other pages passed at 1280/375/reduced; only the audit-page checks failed here because the sandbox cannot load audit-main.js from the live site (not touched by this change). Screenshot reviewed.
- What: new root file a20e7add6d634ad3d3c683ecb1c17fbf.txt (the IndexNow key, public by design); host deploy script now allows a 32-hex .txt at the root (server backup deploy.php.before-indexnow-20261203). No visible page change.
- Why: Bing Webmaster Tools was set up today; with IndexNow new or changed pages are announced to Bing/Yandex at once instead of waiting for a crawl.
- Checked: deploy.php php -l ok, whitelist test (key file yes, x.txt no); key URL answers 200 after deploy.

## 2026-12-03 (daily routine): Proof numbers get a gold underline
- What: CSS only in index.html: a short gold line under each proof number draws in (transform only) shortly after the count-up. Static under reduced motion and without JS; the 14px bottom padding is fixed, so no layout shift.
- Why: finishes the proof strip with the brand accent; reads as deliberate and polished.
- Checked: tests/check.mjs: only the audit sub-checks fail (audit-main.js does not run in this sandbox, same as before); mobile reduced-motion screenshot crop viewed. Audit notes endpoint not read (service suspended).

## 2026-12-02 (daily routine): Closing call-to-action glows and pulses
- What: CSS only in index.html: the final CTA card gets a slow breathing gold glow (opacity/transform) and its primary button a soft ring pulse. Both off under reduced motion; card clips them (no overflow).
- Why: draws the eye to the one action at the end of the page; same living-detail spirit as the pills.
- Checked: tests/check.mjs: only the audit sub-checks fail (audit-main.js does not run in this sandbox, same as before); 375px and 1280px screenshots viewed, no horizontal scroll. Audit design-notes endpoint returned Not Found, so no notes were read.

## 2026-12-02 (by hand, SEO): /about/ and /guides/comment-to-dm/ go live
- What: the host deploy script now allows about/ and guides/ (server backup deploy.php.before-about-guides-20261202), so the About page and the comment-to-DM guide built on 01.12 deploy with this commit. The old WordPress 301 /about/ -> / is removed from the mu-plugin (backup in /home/adminsf/old-public/). Server-only pages /FDE/ and /mcp-guide/ got a real title, description and canonical (backups in /home/adminsf/old-public/titles-20261202/).
- Why: both pages were in the sitemap but answered 301 / 404 (OPEN [hosting] 2026-12-01); FDE and mcp-guide had titles "— Samfoundation" and "mcp-guide".
- Checked: every sitemap URL answers 200 after the deploy.

## 2026-12-01 About page (Sam's OK on seo-day-4)
New /about/ (EN+DE), footer link on home, sitemap entry, about/ allowed in .site/host/deploy.php copy (host copy must be uploaded by hand). Checked at 1280 and 375px, no horizontal scroll.

# 2026-12-01 SEO day 5 (Sam approved A, B, C)
- New /guides/comment-to-dm/ (EN+DE, FAQPage JSON-LD), Hooks 'Share the vault' block + #hook-NN anchors, home link line, sitemap entry, deploy.php allows guides/. Checked: tests/check.mjs passes for the guide page; remaining failures (audit, 12 lines) are pre-existing. Host deploy.php must be updated by hand to the repo copy for guides/ to go live.

# Daily site changes

## 2026-12-04 (daily routine): Footer links get a gold underline
- What: CSS only in index.html: footer nav links get a gold line that draws in (transform only) on hover and keyboard focus; off under reduced motion.
- Why: consistent with the other gold details; clearer hover/focus feedback.
- Checked: tests/check.mjs: only the audit sub-checks fail (audit-main.js does not run in this sandbox, same as before); 375px footer screenshot viewed, no horizontal scroll.

Newest first. One entry per day, written by the daily routine (or by hand). Each entry: date, title, what changed, why, how it was checked.

## 2026-12-08 (by hand, Sam's request): Testimonials inside the Hooks "Delivery confirmed" box
- What: under the yellow "Your video can get you 14 days of the Club free" card, a small box "ALREADY SHARED BY OTHERS" with the same Senja widget (8b71edbc), in the current dark style.
- Why: Sam wants people to see real testimonials (Ali Ahmad Yasin) right where we ask for theirs, so they are motivated to send one.
- Checked: live after deploy, success state opened in the browser.

## 2026-12-08 (by hand, approved by Sam): Real testimonials back on /Hooks, /services/ and home
- What: the Senja widget "51 Hooks Testimonials" (8b71edbc) is shown again on /Hooks (after the grid), /services/ (#proof) and the home page (#proof, before "Work with us"). It only shows approved Senja entries.
- Why: the first real testimonial arrived (Ali Ahmad Yasin, 08.12, approved by Sam); the 8 test entries removed on 22.11 are no longer in Senja. Sam wants every testimonial used everywhere, goal 15 (Senja free plan).
- Checked: widget script answers 200; one senja-embed per page; live check after deploy.

## 2026-12-01 (daily routine): Bot points connect with a drawing line
- What: CSS only in index.html: a thin line draws between the three numbered points in the DM bot section and the badges pop in (transform only). Static without JS and under reduced motion.
- Why: same treatment as the audit steps; reads as one flow, more polished than three loose rows.
- Checked: 375px screenshot of the points viewed; tests/check.mjs: all home/trade/stade/services checks pass; only the audit sub-checks fail (audit-main.js does not run in this sandbox, same as on the unchanged tree).

## 2026-11-28 (daily routine): Audit steps connect with a drawing line
- What: CSS only in index.html: a thin line draws from each step number to the next in the free audit section and the numbers pop in (transform only). Static without JS and under reduced motion.
- Why: shows the path comment, details, audit as one flow; more polished than three loose rows.
- Checked: tests/check.mjs: only the audit sub-checks fail (audit-main.js does not run in this sandbox, same as before); step screenshot at 375px viewed. DM bot service still suspended, audit notes not read.

## 2026-11-27 (daily routine): Tools strip pauses on press (phones)
- What: two CSS lines in index.html: the tools strip pauses while pressed (:active), and keeps vertical page scroll (touch-action: pan-y).
- Why: hover pause does not exist on touch screens; phone visitors could not stop the strip to read it.
- Checked: tests/check.mjs run: all home/trade/stade/services checks pass; only the audit sub-checks fail (audit-main.js does not run in this sandbox, same as on the unchanged tree). The DM bot service audit notes were not read (service suspended).

## 2026-11-26 (daily routine): 192/512 icons (manifest blocked by host)
- Correction: the host does not deploy .webmanifest or .json from sf/ (404 live), so the manifest and its link were removed again; only the icons remain. Manifest is in Needs Sam.
- What: new sf/manifest.json (name, short name, theme/background colour, 192 and 512 px icons sf/icon-192.png, sf/icon-512.png rendered from the existing SF favicon) and one `<link rel="manifest">` in index.html. No visible page change.
- Why: Android/Chrome showed a generic tile and no brand name when the site was saved or shared; now it shows the SF mark and name.
- Checked: manifest JSON parses, icons viewed, tests/check.mjs run. Audit design notes could not be read (DM bot service still suspended). Backlog item "tools strip pause on keyboard focus" dropped: the strip has no focusable items.

## 2026-11-25 (by hand, SEO week day 1): Sitemap, robots.txt, brand data for Google
- What: new /sitemap.xml with the 20 real static pages (home, services and sub-pages, Hooks, Club, Stade, Trade, the 5 free resources FOUR, FDE, Claude-eyes, youtube-agent, mcp-guide, privacy policy) and a new /robots.txt that points to it (before, both came from the old WordPress and listed 130 old WordPress URLs and none of the new pages). Home JSON-LD is now Organization + WebSite with the brand spellings "Sam Foundation", "SamFoundation", "samfoundation", the Facebook page, Instagram and Threads @samfoudation and TikTok @samfoundation1202; og:site_name on home and Hooks. /Hooks gets a real title, description, canonical and share tags; /trade gets a canonical. deploy.php allows robots.txt and sitemap.xml.
- Server (Sam OK 2026-11-25): https and www now 301 to https://samfoundation.tech; old WordPress pages 301 to the matching new page or get noindex (mu-plugin sf-seo-cleanup.php; Terms, Contact, Lady Nicole portfolio, free resources stay indexable); WordPress sitemap off; site name "Sam Foundation"; 23 backup files and the old /Test/ copy moved to /home/adminsf/old-public/2026-11-25/.
- Why: Google has only 3 pages of the site indexed, no sitemap was ever submitted in Search Console, and a search for "samfoundation" shows US nonprofits with the same name, not us (SEO week, kb/projects/seo.md).
- Checked: sitemap.xml parses as XML; every sitemap URL answers 200; JSON-LD parses; no visible change on any page.

## 2026-11-25 (daily routine): Organization data for search
- What: one JSON-LD Organization block in the head of index.html (name, url, logo, image, description, Facebook page). Only facts already on the page.
- Why: lets Google show the right name and logo; no visual change, no risk to layout.
- Checked: JSON parses; tests/check.mjs: no failures outside the audit sub-checks (those fail in this sandbox on the unchanged tree too). The DM bot service is still suspended, so audit design notes could not be read.

## 2026-11-24 (daily routine): Apple touch icon
- What: new sf/apple-touch-icon.png (180x180, the SF mark from the existing favicon) and one `<link rel="apple-touch-icon">` in index.html. No visible page change.
- Why: iOS home-screen and bookmark tiles showed a blank or screenshot icon; now they show the brand mark.
- Checked: tests/check.mjs: all home/trade/stade/services pages pass; only the audit sub-checks fail (audit-main.js does not run in this sandbox, same as on the unchanged tree). Icon image viewed.

## 2026-11-23 (by hand, approved by Sam): Impressum, privacy policy, Hooks thank-you screen
- What: /impressum/ (DE, binding) and /imprint/ (EN) with §5 DDG details from Sam (name, postal address, sayed@, §19 UStG, no VAT ID, no phone, no Steuernummer), noindex so the address does not show in search. Footer link on home, services (build-services.py), stade, trade, Hooks (new small footer) and the Club pages (uploaded by hand, not in git). /privacy-policy/ is now a static page built by .site/build-legal.py: controller Sayed Mosavi + sayed@ (address only on the Impressum), Hostinger server, Zoho EU email, Senja, Telegram, Google Calendar/Meet; Render, Neon and ElevenLabs removed; new sections Hooks emails and legal bases (GDPR Art. 6(1)(a)(b)(c)(f)), right to complain (LfD Niedersachsen). deploy.php allows impressum/, imprint/, privacy-policy/ (server backup deploy.php.before-legal-202611231013). /Hooks: consent box bigger (yellow frame, bold "Yes, send me 1 new hook every week", still unticked); thank-you screen: big yellow testimonial card (best 3 videos a month get 14 days of Club Level 1), a "Yes, email me weekly hooks" button only for people who did not tick the box (bot accepts it within 2 hours of signing up, never after unsubscribe), smaller product links, "Back to the hooks" as a small link.
- Why: legal fixes Sam approved (Impressum, privacy policy, consent label); Sam asked that testimonial and weekly emails stand out on the Hooks thank-you screen.
- Checked: local preview at 375px (no horizontal scroll) for /impressum/, /privacy-policy/, /services/dm-automation/ footer, /Hooks form and thank-you screen; no email or lead was sent.

## 2026-11-22 (by hand, approved by Sam): /Hooks redesign
- What: calm Sam Foundation look (yellow accent, gradient only on the SF mark). Hero with a looping muted hook reel in a phone frame (sf/work/p/hooks-hero-v1.mp4, 0.9 MB, poster .jpg), a hook that types itself and changes every few seconds, count-ups (51 hooks, 4 types, 437K+ views on hook #1). New "How to use a hook in 3 steps" with moving demos and a line that fills. Sticky filter bar with counts per type and search. New cards: number, type, the hook as a quote, "Watch the example" row that plays the reel inside the card, Copy script / Open on Instagram. Header links: The hooks, Services, Club, Get the PDF. All logic (filters, search, copy, videos, email form, consent, tracking) unchanged.
- Why: Sam asked for a beautiful design of the Hooks page (PAGE-PROTOCOL.md: living hero, motion on every screen height).
- Checked: desktop 1280 and mobile 375 screenshots, no horizontal scroll at 375, filter (Negative = 8 cards), video embed opens, no console errors; reduced motion shows final states.

## 2026-11-22 (by hand, approved by Sam): Consent checkbox on the /Hooks email form
- What: an unchecked checkbox "Yes, also send me tips and the monthly testimonial campaign (max. 1 email per week). Unsubscribe anytime." under the email field; the lead sent to the bot carries marketing:true|false.
- Why: German law needs consent for marketing emails; only people who tick it get campaign emails.
- Checked: unchecked by default; bot payload has marketing:false without the tick and marketing:true with it; PDF send unchanged.

## 2026-11-22 (by hand): Test testimonials removed from /Hooks and /services/
- What: the Senja widget (8 testimonials) is removed from /Hooks (page and email success state) and /services/. The "Share your experience" link stays.
- Why: all 8 were test entries written by Sam; showing them as client reviews is not allowed. Real ones come from the testimonial campaign.
- Checked: no senja-embed or widget script left on both pages; success state markup intact.

## 2026-11-22 (by hand, approved by Sam): Sales path on /Hooks, testimonials, GA4 on the shop
- What: /Hooks is now in the repo (Hooks/index.html, copied from the live file) and in the deploy whitelist. New "Hooks get the views" block after the grid with 3 cards (Comment-to-DM bot -> /services/dm-automation/, Club -> /club/, free audit -> /#audit) plus a link to /services/, and the same 3 links in the email success state; every click fires hooks_product_click {product, place}. The Senja testimonials (8 reviews) are now visible on the page above the filters and on /services/. GA4 G-2Q1PRBX503 on all /services/ pages; the cart fires add_to_cart, begin_checkout and purchase (once per order, value = first payment). utm_* from any landing URL are kept 30 days and go into the Stripe checkout metadata. The Hooks email form also sends the lead to the bot (fire-and-forget, never blocks the PDF send).
- Why: Sam's sales path for /Hooks (sam-hooks-autopilot CURRENT.md OPEN [site] 2026-11-22).
- Checked: tests/check.mjs passes for every page except the known audit sub-checks; on /Hooks with utm in the URL: utm saved, product click event fires, testimonials render, email form succeeds even when the bot endpoint fails, success state shows the 3 links; no horizontal scroll on mobile.

## 2026-11-22 (by hand, approved by Sam): Part 2 services shop: social media, DM bot, AI follow-up agent
- What: /services/ hub (4 services) and 3 new service pages in EN + DE: /services/social-media/ (reel in a phone frame, 3 of our reels, Start 490 / Business 990 / Premium 1,890 EUR per month), /services/dm-automation/ (comment-to-DM simulation, demo links, Starter 9 / Growth 19 / Pro 49 EUR per month with 7 free days, setup 79 EUR add-on), /services/ai-follow-up/ (agent flow animation, interactive demo with sample leads, Start 990 / Business 1,990 / Premium 3,490 EUR one-time) plus /services/ai-follow-up/demo/. Cart shows monthly items as "/ month" and one-time + monthly totals; DM bot plan and social media cannot share one checkout. Header nav "Services"; home panels 01, 02, 04 link to the pages; home DM bot prices now in EUR with a § 19 UStG note and a buy-online link.
- Why: Part 2 of Sam's services shop (kb projects/services-shop.md); prices approved by Sam 2026-11-22.
- Checked: tests/check.mjs passes for every page incl. the 5 new ones (desktop 1280, mobile 375, reduced motion; the audit sub-check fails on the live audit page, unrelated); cart, add-on and tier picker tested in the browser; Stripe test sessions created for one-time, subscription, trial and mixed carts.

## 2026-11-22 (daily routine): Balanced headline line breaks
- What: `text-wrap:balance` on `.sf-h1`/`.sf-h2` (page-local CSS in index.html). No copy, links or prices touched.
- Why: avoids orphan words on the last line of headings, cleaner typography on phones.
- Checked: tests/check.mjs run with the preinstalled Chromium; all home/trade/stade/shop checks pass, only the audit sub-checks fail (audit-main.js does not run in this sandbox, same as on the unchanged tree). Desktop full screenshot reviewed. The audit-notes API (samfoundation-dm-bot.onrender.com) answers "Service suspended", so audit design notes could not be read today.

## 2026-11-21 (by hand, approved by Sam): Website shop at /services/websites/
- What: hub /services/websites/ and 3 product pages (event-landing-page, coaching-brand-site, online-shop), English + Deutsch in one page (EN/DE switch, remembered). Each product page: scrolling live-demo screenshot in the hero, "Live in X days – or 10 % back", 6 page-by-page cards with real demo screens (sf/work/p/), who it is for, what is included, a 4-step timeline that fills, Start/Business/Premium picker with animated price, Add to cart, FAQ, phone buy bar. Cart drawer + toast in sf/shop.js / sf/shop.css; checkout goes to bot.samfoundation.tech/api/shop/checkout (Stripe test key only; closed until the key is set). Prices are final prices, § 19 UStG note. Home "Websites" card links to the shop. Pages are generated by .site/build-services.py. Host deploy now also allows services/**/index.html.
- Why: Sam wants samfoundation.tech ready to sell, starting with web design (kb projects/services-shop.md); prices, times and the 10 % promise approved by Sam.
- Checked: tests/check.mjs passes for home, /trade/, /stade/, the hub and the 3 product pages (desktop 1280, mobile 375, reduced motion); cart, tier picker and DE switch tested in the browser. The audit sub-check fails on the live audit page, unrelated.

## 2026-11-21 (by hand, approved by Sam): "Our work" projects section
- What: new section #projects before "What we do" (nav link "Projects"): a "Working on now" strip that rolls through 5 current jobs, count-ups (3 client websites, 2 sites under care, 1 local landing page, 2 own AI systems), 4 live project cards with a slowly scrolling screenshot (sf/work/*.jpg), status, chips and Live demo / Open the page buttons, and 4 ongoing-work cards with a pulse bar. Client names in the copy are anonymised. Animations pause off-screen and stop under reduced motion.
- Why: Sam wants the site to prove we have worked and are working, to win bigger paid projects (case-study list in kb projects/services-shop.md).
- Checked: tests/check.mjs home, /trade/, /stade/ pass (desktop 1280, mobile 375, reduced motion); desktop and mobile screenshots reviewed by Sam. The audit sub-check fails on the live audit page, unrelated to this change.

## 2026-11-21 (daily routine): Pointer spotlight on resource and offer cards
- What: the 6 resource cards and 6 offer cards get a soft yellow glow that follows the mouse (one `<i class="spot">` per card added by a small script, opacity-only fade, rAF-throttled). Off on touch devices and under reduced motion; no copy, links or prices touched.
- Why: premium hover detail in Sam's taste (Aceternity/Magic UI spotlight cards), shows which card is about to be opened.
- Checked: hover screenshot at 1280px reviewed. tests/check.mjs: home page checks pass; the audit sub-check fails in this sandbox on the unchanged tree too (audit-main.js does not run here), unrelated to this change.

## 2026-11-18 (daily routine): Bot heading with a rotating keyword pill
- What: the DM bot heading is now "[PRICE] comments become conversations." The gold pill rolls through PRICE, MENU, BOOK (same component as "Comment or DM", now reads its words from `data-words`). Screen readers and reduced motion get the plain sentence "PRICE, MENU or BOOK comments become conversations."
- Why: motion on the words that lead to action, using only keywords already on the page; at most one rotating word per screen height.
- Checked: tests/check.mjs passed (desktop, 375px, reduced motion); heading screenshots at 1280 and 375 reviewed, no horizontal scroll.

## 2026-11-17 (by hand): German landing page /stade/ goes live
- What: the host deploy now also allows stade/index.html and stade/media/* (same rules as trade/), so samfoundation.tech/stade/ is served. The page itself came from the draft branch claude/stade-landing-page (merged in 17f9b41, approved by Sam on Telegram).
- Why: Sam asked for /stade/ to be live now; two agency emails link to it.
- Checked: tests/check.mjs passed for /stade/ (desktop 1280, mobile 375, reduced motion).
## 2026-11-17 (daily routine): Back to top link in the footer
- What: footer link "Back to top" with a small yellow arrow (44px tall tap target, visible focus ring, arrow lifts on hover); smooth scroll, instant under reduced motion, focus moves to main content. Also added `<link rel="canonical">` (no visual change).
- Why: standard on professional long pages; helps phone visitors; canonical helps search results.
- Checked: tests/check.mjs passed (desktop, 375px, reduced motion); footer screenshot at 375px reviewed.

## 2026-11-16 (daily routine): Reading-progress line under the header
- What: a 2px yellow line at the bottom of the sticky header fills left to right as the page scrolls (scaleX only, updated once per frame, passive listener). Hidden under reduced motion.
- Why: a quiet sense of position and polish, like top SaaS pages; no new claims or content.
- Checked: tests/check.mjs passed (desktop, 375px, reduced motion); progress value verified while scrolling.

## 2026-11-16 (by hand, asked by Sam): Trade guides hub at /trade/ with the CANDLE guide
- What: new page `trade/index.html` (samfoundation.tech/trade/), the home for every free guide promised in a @tradewithsam1202 reel caption. Each guide is a section with its keyword as anchor; the first is `#candle`, the First Candle Rule from reel DfsG2sSRpL4. Hero: the reel's chart, cropped and sped up (`trade/media/candle-loop.mp4`, 68 KB, poster jpg). 6 steps, each with its own SVG chart that builds that step (Replay button); "A wick is not a break" with 3 animated mini charts; a 7-box pre-trade checklist with a progress meter (remembered on the device); risk rules and a not-financial-advice note (the reel's income claim is not repeated).
- Deploy: the host script now also allows `trade/index.html` and `trade/media/*` (copy in `.site/host/deploy.php`); the host file must be uploaded by hand once.
- Check: `tests/check.mjs` now checks `/trade/` too (desktop 1280, mobile 375, reduced motion) and skips the live link test for pages that exist in this repo.
- Next guide: add a section with the keyword as id, a link in the "Free guides from the reels" bar, and media under `trade/media/`.

## 2026-11-15 (by hand, chosen by Sam): "Comment or DM" as a rotating gold pill
- What: in the audit section heading and in step 1, "Comment or DM" is now a gold pill with the word in black. "Comment" and "DM" take turns every 2 seconds and the letters roll up one by one; the pill resizes with the word. In the heading, AUDIT is now white next to the pill.
- Why: Sam asked for the words to move like the patterns he likes; he picked this style (React Bits "Rotating Text") from 5 live options. His taste is now written down in `.site/taste.md` for the daily routine.
- Checked: tests/check.mjs passed (desktop 1280, mobile 375, reduced motion); screen readers and reduced motion get the plain text "Comment or DM".

## 2026-11-15 (daily routine): Shorter cookie banner on phones
- What: at 420px and below the banner keeps its three equal buttons in one row (was stacked) and uses tighter padding and text size.
- Why: the stacked banner covered about half of the first phone screen on a first visit; equal prominence of Accept/Reject/Customize is kept.
- Checked: tests/check.mjs passed; 375px screenshot reviewed, no horizontal scroll.

## 2026-11-14 (daily routine): Primary button in the mobile menu
- What: the mobile menu panel ends with a yellow "Message us on Facebook" button (same m.me link as the page's final CTA).
- Why: a clear primary action in the menu is standard on professional sites and shortens the path to contact on phones.
- Checked: tests/check.mjs passed (local Chromium via PW_EXE); 375px screenshot of the open menu reviewed, no horizontal scroll.

## 2026-11-13 (daily routine): Share preview image for link sharing
- What: new `sf/og-image.png` (1200x630, SF mark, "Grow your business with AI", site address; text taken from the page title and description) plus `og:image`, size, alt and `twitter:card` meta tags in `index.html`.
- Why: the page had no share image, so links on Facebook, WhatsApp and Telegram looked bare. A branded card is standard on professional sites.
- Also: audit notes d8464c9e and 12aca5b8 (REFER card stand-out) are marked done: the 2026-11-12 referral panel already covers them. Note: the exact line "Introduce a business to us..." comes from the offer text in the template data; I could not see the template here.
- Checked: tests/check.mjs passed (with the local Chromium, the Playwright download is blocked in this environment); image reviewed.

## 2026-11-12: Audit page, living offer cards
- What: `liveOffers` in `sf/audit-main.js` adds a small moving picture to each offer card, built only from that offer's own text: DIY and DFY steps light up one by one with a progress bar (green ticks for done-for-you), BUILD and OFFER show their 3 steps, the Club cycles through its weekly drops. The first card gets "Best fit for you" only when it is first in the person's own offer list. Runs only while the cards are on screen; reduced motion shows everything lit and still.
- Why: Sam pointed at the offer cards as static after the referral panel went live.
- Checked: local copy of the live template with Piezul's real audit data at 1280px, iPhone 13 and 375px reduced motion; no errors, no horizontal scroll; tests/check.mjs passed.

## 2026-11-12: Audit page loads the live version at once
- What: the audit design moved to `sf/audit-main.css` and `sf/audit-main.js`. `sf/audit.js` is now a small loader: it reads `sf/site-status.json` (no cache) and loads audit-main.* with the live commit as `?v=`, falling back to the hourly version after 2.5 s. `sf/audit.css` stays empty because the template links it.
- Why: the template loads audit.css/js with an hourly `?v=` and the host caches for a year, so anyone who opened an audit in the hour before a deploy kept the old design until the hour turned (Sam saw the old Refer card after the panel went live).
- Checked: local copy of the live template with mocked API, with and without site-status.json; tests/check.mjs passed.

## 2026-11-12: Audit page, Refer a business as a living panel
- What: `sf/audit.js` takes the REFER card out of the offer grid and builds its own panel under it: a 3-step path (line draws, dots pop, the highlight walks 1-2-3 while on screen), "Introduce a business" opens a 2-step form (business + link with live ticks, then contact, note and consent) with a progress bar, a done state, and "Your introductions" with each business's real stage from the new `GET /api/public/audits/:id/referrals` on the DM bot. The page's own hidden form is removed; the same POST endpoint and consent rule are used. No percentages or amounts shown. Styles in `sf/audit.css`; reduced motion shows the final state.
- Why: Sam wanted the referral offer to feel alive and personal, not one card among four.
- Checked: local copy of the live audit template with mocked API at 1280px, iPhone 13 and 375px reduced motion: no console errors, no horizontal scroll, full introduce flow (Next and Send stay locked until valid).

## 2026-11-12 (daily routine): Mobile menu button
- What: under 820px the header shows a menu button (hamburger turns into a cross) that opens a panel with the five section links. Closes on link tap, Escape, outside tap; current section highlighted in yellow; aria-expanded/controls; only opacity/transform animate.
- Why: nav links were hidden on phones, so visitors could not jump to sections. Standard on professional sites.
- Checked: tests/check.mjs passed; Playwright at 375px: menu opens, link jumps to #bot and closes it, no horizontal scroll; screenshot reviewed.

## 2026-11-11 (by hand, from Sam's Telegram notes): audit page motion, services cards, surprise
- What: new `sf/audit.css` and `sf/audit.js`, loaded by public_html/audit/index.html (uploaded once by hand, backup audit/index.before-motion.html). Sections rise in, score bars fill, play icon pulses until played, stronger services cards with hover, surprise section "We'll do your first fix for you" (DFY offer, tracked) with a teaser under the voice note.
- Why: Sam's design notes on audit pages. From now on the daily routine applies these notes (see the top of .site/backlog.md).
- Checked: local preview with real audit data, desktop width; page stays visible if the script fails; reduced motion respected. The deploy card for this change was wrongly titled "EU cookie banner" because last-change.json was not updated; fixed afterwards.

## 2026-11-11 (daily routine): EU cookie banner with consent-gated Google Analytics
- What: bottom card on first visit with Accept all / Reject all / Customize (same size and style, nothing pre-ticked, page stays usable). Categories: Necessary (always on, only stores the choice) and Analytics (Google Analytics G-2Q1PRBX503). Google Analytics no longer loads until Analytics is accepted; rejecting or withdrawing stops it and deletes _ga cookies. Choice saved in localStorage for 180 days, re-asked if the version changes. "Cookie settings" button in the footer reopens it.
- Why: Sam's request (GDPR/ePrivacy). The site sets no ads cookies, so no Ads category is listed. There is no separate cookie policy page in this repo, so the cookies are listed in the banner and it links to /privacy-policy/. The privacy policy text should mention Google Analytics and the cookie choice.
- Checked: tests/check.mjs passed; Playwright run: 0 Google requests before consent and after Reject, 1 after accepting Analytics; screenshots at 375px and 1280px.

## 2026-11-10 (daily routine): Active section in the header + skip link
- What: nav links get a yellow underline for the section in view (IntersectionObserver, `aria-current`); header gets a soft shadow after scrolling; "Skip to content" link; anchor scroll offset under the sticky header.
- Why: orientation and accessibility, like professional SaaS sites. Only transform/opacity animated; nothing new under reduced motion beyond a short underline.
- Checked: tests/check.mjs passed; screenshot of active state at #bot.

## 2026-11-10 (by hand, before the routine)
- Hero headline: line 1 fixed, line 2 types AI agents / DM automation / websites that sell / Reels that hook / one system.
- Moving strip "Built with the tools your business already uses" (13 real tools, Simple Icons).
- Bot section: early access form, personal demo at /?demo=ID#bot.

## 2026-11-17 (draft, not deployed): German landing page /stade/
- What: new `stade/index.html` in German for businesses in Stade, Buxtehude and Landkreis Stade. Hero with a live German Messenger demo (comment TERMIN, the bot offers time slots, booking, the owner gets notified), three service cards with small moving pictures (automatic replies, AI Reels, AI consulting and workshops for individuals and teams), a 3-step timeline that draws in, a section for local agencies (white-label), and a free page check CTA (Messenger + email to sayed@samfoundation.tech with a copy button). LocalBusiness structured data with areaServed. No prices, numbers or testimonials.
- Why: Sam wants to try finding local clients (people and businesses) in Stade. Competitors there use city landing pages (The Videograph, FUTRIZE); ours is a real page, not a template.
- Checked: tests/check.mjs (now also covers /stade/) passed at 1280, 375 and 375 reduced motion; mobile header fixed so it fits at 375px.

## 2026-12-17 server-only pages into git
- What: FDE/, FOUR/, Claude-eyes/, youtube-agent/, mcp-guide/, club/ index.html copied 1:1 from live into the repo, plus the shared menu (site-nav.js v3). club: its in-page links hidden, Member login kept. mcp-guide: overflow-x clip (it had a 105px mobile h-scroll on live).
- Deploy: .site/host/deploy.php now allows these 6 index.html files. The host copy must be uploaded by hand (ssh sfvps); until then the deploy skips them and live stays as it was. After that, edit these pages ONLY in git (a hand edit on the server is overwritten by the next deploy). Other files in those folders (club/club.css, club/login/, images) stay server-only.
- 2026-12-17 evening: host deploy.php updated by Sam on the server (backup deploy.before-serverpages-20261217.php); the 6 server pages now deploy from git. This commit only triggers the deploy (the host skips a commit id it already deployed).

## 2026-12-29 (branch claude/project-thread-wn5u0i, NOT for main until Sam has seen it): SAM Studio plan page, buying path
- What: `/services/plan/` now ends in a pay step instead of Messenger: plan -> e-mail + consent (text marked DRAFT until the lawyer has checked it) -> shop server -> Stripe Checkout, and a thank-you / cancelled state on the way back. Only Instagram, YouTube, Facebook and Telegram can be bought; TikTok and Threads are shown as not available yet. Facebook and Telegram say clearly: no comment warm-up, no story sets, no cover. Story sets need Instagram or YouTube. Name SAM Studio, a small moving panel window in the first screen, link to the free sample, "what is inside" and questions. Gift is now called SAM AI credit.
- Not changed: prices and the formula. Page stays noindex,nofollow.
- Safe by default: `CONFIG.shopApi` is empty, so the pay step says "payment is not open" and offers Messenger. `CONFIG.testMode` shows "test mode". Step counting (`CONFIG.count`) is on but sends nothing while `shopApi` is empty: step, language and source only, no cookie, no id.
- Checked: new `tests/plan-check.mjs` (shop server faked) passes; `tests/check.mjs` now covers the plan page and runs that test. The other failures of check.mjs (home page width, audit page) are the same on main.
- 2026-12-29 evening: VIP note added (DE/EN) under the video slider, in "what is inside" and in the questions: all plan videos are automatic edits; a more professional VIP edit can be ordered and is charged separately per video. No VIP price and no buy button.
- 2026-12-29 late: two fixes after the first Stripe sandbox run. (a) Local test only: the `?api=` override is remembered for the tab, so the thank-you window also opens when the payment page sends the buyer back without it. (b) Back from paying with no shop address or no usable payment id: the window says "payment is being checked" instead of showing the plain page.
- 2026-12-30: DM bot shown as "Bald verfügbar" / "Coming soon" under "what is inside" (no price, no date, nothing to press). "Für wen" now says everybody: private persons, creators, coaches and businesses.
- 2026-12-31 (same branch, test mode, NOT for main until Sam says yes): legal part of SAM Studio, texts written by ourselves (version 2026-12-31, not checked by a lawyer). New pages `/services/plan/agb/` and `/widerruf/` (built word for word from `.site/plan-legal/*.md` by `.site/build-plan-legal.py`; the withdrawal text is the official model, never reword it), forms `/services/plan/widerrufen/` ("Widerruf bestätigen") and `/kuendigen/` ("jetzt kündigen"), both without sign-in, with a confirmation to save and a ready e-mail when the shop server cannot be reached; the "why" question only after the notice. Both buttons in the footer of the plan page and of these pages. Pay step: two empty tick boxes (AGB + Widerrufsbelehrung as links; start before the withdrawal period ends), plan / price / cancel rule / VAT note above the button "Zahlungspflichtig bestellen", order number in the thank-you window. Privacy page: new section 15 "SAM Studio customers", written from what the panel code stores.
- Shop address: `SHOP_API` in `.site/build-plan-legal.py` must be set together with `CONFIG.shopApi` in the plan page (both empty now).
- 2026-12-31: privacy section 15 is marked 'Draft, not final yet' on the page until Yasin has confirmed the open facts. Remove the mark and fill the facts in only then.
- 2026-12-31: plan page passes on the code of a personal link (?fw=, letters, digits, - and _, at most 20) as fw at checkout; nothing visible. Privacy draft section 15 got the free-week paragraph.
