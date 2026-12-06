// Browser test: node tests/browser.test.js [url]   (needs puppeteer-core and Chrome; see README)
const puppeteer = require("puppeteer-core");
const URL_ = process.argv[2] || "http://localhost:8801/";
const wait = ms => new Promise(r => setTimeout(r, ms));
let fails = 0; const ok = (c, m) => { if (!c) { fails++; console.error("FAIL: " + m); } else console.log("ok   " + m); };
(async () => {
  const b = await puppeteer.launch({ executablePath: process.env.CHROME || "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox", "--disable-gpu"] });
  const p = await b.newPage(); await p.setViewport({ width: 1360, height: 900 });
  const errs = []; p.on("pageerror", e => errs.push(e.message)); p.on("console", m => m.type() === "error" && errs.push(m.text())); p.on("requestfailed", r => errs.push("reqfail " + r.url()));
  p.on("dialog", d => d.accept());
  const text = s => p.$eval(s, e => e.textContent);
  await p.goto(URL_ + "#elden-ring", { waitUntil: "networkidle0" });
  await p.evaluate(() => localStorage.clear()); await p.reload({ waitUntil: "networkidle0" });

  ok((await text("#game h2")) === "Elden Ring", "Elden Ring loads from the URL hash");
  ok((await p.$$(".gcard[data-id]")).length === 5, "five seeded games are listed");
  ok((await p.$$(".stage")).length === 5, "five stages render");
  ok((await text(".troph")).includes("Platinum") && (await text(".troph")).includes("Bronze"), "trophy tiers are shown");
  ok((await text("footer")).includes("not affiliated") || (await text("footer")).includes("Not affiliated"), "unofficial disclaimer is in the footer");
  ok((await text("#ringPct")) === "0%", "starts at 0%");

  const boxes = await p.$$(".task input");
  await boxes[0].click(); await boxes[1].click(); await boxes[2].click();
  const pct = await text("#ringPct"); ok(pct !== "0%", "ticking tasks moves the ring (" + pct + ")");
  ok((await text("#ringSub")).startsWith("3 of"), "ring subtitle counts done tasks");
  await p.reload({ waitUntil: "networkidle0" });
  ok((await text("#ringPct")) === pct, "progress survives a reload (localStorage)");
  ok((await p.$$eval(".task input:checked", e => e.length)) === 3, "same three boxes are still ticked");

  const spoilers = await p.$$eval(".note.hide", e => e.length); ok(spoilers > 0, "spoiler notes are blurred by default (" + spoilers + ")");
  await p.click("#t-spoilers"); ok((await p.$$eval(".note.hide", e => e.length)) === 0, "spoiler-safe toggle reveals notes");
  await p.click("#t-hidedone"); ok(await p.$eval(".task.done", e => getComputedStyle(e).display) === "none", "hide completed hides ticked tasks");
  await p.click("#t-hidedone");

  await p.click('.gcard[data-id="ghost-of-tsushima"]');
  ok((await text("#game h2")) === "Ghost of Tsushima" && (await text("#ringPct")) === "0%", "switching games keeps progress separate");
  ok(p.url().endsWith("#ghost-of-tsushima"), "URL hash follows the selected game");
  await p.click('.gcard[data-id="elden-ring"]'); ok((await text("#ringPct")) === pct, "Elden Ring progress is still there");

  // markdown export through the clipboard fallback
  await p.evaluate(() => { window.__copied = ""; Object.defineProperty(navigator, "clipboard", { value: { writeText: t => { window.__copied = t; return Promise.resolve(); } }, configurable: true }); });
  await p.click("#copyBtn"); await p.waitForFunction("window.__copied.length > 0");
  const md = await p.evaluate(() => window.__copied);
  ok(md.startsWith("# Elden Ring: PlayStation platinum trophy guide") && (md.match(/- \[x\]/g) || []).length === 3 && md.includes("## Tips for the tricky trophies"), "Copy Markdown carries the 3 ticked items");

  // guide sections
  ok((await p.$$(".glance li")).length >= 5, "missables-at-a-glance lists the missables with 'when'");
  ok((await p.$$eval(".warns li", e => e.length)) >= 3, "pre-start warnings are shown");
  ok((await p.$$(".tip")).length >= 10, "trophy tips render as cards");
  ok(await p.$eval("#g-mistakes", e => e.textContent.includes("Maliketh")), "common mistakes box is present");
  ok((await p.$$("details.deep")).length === 8, "eight Elden Ring deep-dive sections");
  const armaments = await p.$eval("#g-armaments", e => e.textContent); ok(armaments.includes("Bolt of Gransax") && armaments.includes("Devourer's Scepter"), "legendary armaments list is there");
  ok(await p.$$eval(".when-line", e => e.length) >= 5, "missable tasks show a When line");
  await p.click('.gnav a[href="#g-ngplus"]'); await wait(600);
  ok(await p.$eval("#g-ngplus", e => e.open), "nav link opens its section");

  // write your own guide
  await p.click("#newBtn"); await p.waitForSelector("#builder[open]");
  await p.type("#b-title", "Test Quest");
  await p.click("#bExample"); ok((await text("#bCount")).includes("roadmap tasks"), "example fills the form and counts tasks");
  ok((await p.$eval("#b-title", e => e.value)) === "My Example Game", "example fills every field");
  await p.$eval("#b-title", e => { e.value = "Test Quest"; e.dispatchEvent(new Event("input")); });
  await p.click("#bSave");
  await p.waitForFunction('document.querySelector("#game h2").textContent==="Test Quest"');
  ok((await p.$$(".gcard[data-id]")).length === 6, "custom guide appears in the picker");
  ok(await p.$eval(".pill:last-child", e => e.textContent.includes("Player-written")), "marked as a player-written guide");
  ok((await p.$$(".tip")).length === 2 && (await p.$$("details.deep")).length === 1, "custom tips and extra section render");
  ok(await p.$eval(".mistakes", e => e.textContent.includes("manual save")), "custom common mistakes render");
  ok((await p.$$(".when-line")).length >= 2, "custom 'when' fields render");
  await (await p.$$(".task input"))[0].click();
  await p.reload({ waitUntil: "networkidle0" });
  ok((await text("#game h2")) === "Test Quest" && (await p.$$eval(".task input:checked", e => e.length)) === 1, "custom guide and its progress persist");
  await p.evaluate(() => { window.__copied = ""; Object.defineProperty(navigator, "clipboard", { value: { writeText: t => { window.__copied = t; return Promise.resolve(); } }, configurable: true }); });
  await p.click("#copyBtn"); await p.waitForFunction("window.__copied.length > 0");
  const gmd = await p.evaluate(() => window.__copied);
  ok(["## Overview", "## Missables: when and how", "## Tips for the tricky trophies", "## Common mistakes", "## Collectibles"].every(x => gmd.includes(x)), "exported Markdown has every guide section");
  await p.click("#editBtn"); await p.waitForSelector("#builder[open]");
  ok((await p.$eval("#b-title", e => e.value)) === "Test Quest" && (await p.$eval("#b-roadmap", e => e.value)).includes("Find all 40"), "Edit guide reloads the saved form");
  await p.$eval("#b-summary", e => { e.value = "Edited overview text."; e.dispatchEvent(new Event("input")); }); await p.click("#bSave");
  await p.waitForFunction('document.querySelector(".summary").textContent==="Edited overview text."');
  ok((await p.$$(".gcard[data-id]")).length === 6, "editing replaces the guide instead of duplicating it");
  await p.click(".del"); await p.waitForFunction('document.querySelector("#game h2").textContent==="Elden Ring"');
  ok((await p.$$(".gcard[data-id]")).length === 5, "custom guide can be deleted");

  // finishing everything shows the platinum state
  await p.evaluate(() => document.querySelectorAll(".task input").forEach(c => { if (!c.checked) c.click(); }));
  ok((await text("#ringPct")) === "100%" && await p.$eval("#game", e => e.classList.contains("platinum")), "ticking everything reaches 100% and the platinum state");
  await p.click("#resetBtn"); ok((await text("#ringPct")) === "0%", "reset clears progress");

  // print layout
  await p.emulateMediaType("print");
  ok(await p.$eval(".site", e => getComputedStyle(e).display) === "none", "print hides the site header");
  ok(await p.$eval(".note", e => getComputedStyle(e).display) !== "none", "print shows notes");
  const pdf = await p.pdf({ format: "Letter", printBackground: true }); ok(pdf.length > 20000, "print produces a PDF (" + pdf.length + " bytes)");
  require("fs").writeFileSync("/tmp/pgg-print.pdf", pdf);

  ok(errs.length === 0, "no console or page errors" + (errs.length ? ": " + errs.join(" | ") : ""));
  await b.close(); process.exit(fails ? 1 : 0);
})();
