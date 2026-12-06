// Run with: node tests/roadmap.test.js
const assert = require("assert");
global.window = {};
const R = require("../assets/js/roadmap.js");
require("../assets/js/games.js");
require("../assets/js/guides.js");
const GAMES = window.PGG_GAMES;
let n = 0;
const t = (name, fn) => { fn(); n++; console.log("ok   " + name); };

t("every seeded game has unique task ids and valid stage kinds", () => {
  GAMES.forEach(g => {
    const ids = R.allTasks(g).map(e => e.task.id);
    assert.strictEqual(new Set(ids).size, ids.length, g.title + " has duplicate ids");
    g.stages.forEach(s => assert.ok(R.ORDER.includes(s.kind), g.title + " bad stage " + s.kind));
    assert.ok(g.stages.some(s => s.kind === "missables"), g.title + " lacks a missables stage");
  });
});
t("task hours land inside each game's advertised range", () => {
  GAMES.forEach(g => {
    const h = R.progress(g, {}).hoursTotal;
    assert.ok(h >= g.hours[0] && h <= g.hours[1], g.title + " checklist " + h + "h outside " + g.hours);
  });
});
t("trophy counts add up and difficulty is 1-10", () => {
  GAMES.forEach(g => { const x = g.trophies; assert.ok(x.p === 1); assert.ok(x.g > 0 && x.s > 0 && x.b > 0); assert.ok(g.difficulty >= 1 && g.difficulty <= 10); });
  const e = GAMES.find(g => g.id === "elden-ring"); assert.strictEqual(e.trophies.p + e.trophies.g + e.trophies.s + e.trophies.b, 42);
});
t("progress counts done tasks and hours left", () => {
  const g = GAMES[0], all = R.allTasks(g), first = all[0].task;
  const p0 = R.progress(g, {}); assert.strictEqual(p0.done, 0); assert.strictEqual(p0.pct, 0); assert.strictEqual(p0.hoursLeft, p0.hoursTotal);
  const p1 = R.progress(g, { [first.id]: true }); assert.strictEqual(p1.done, 1); assert.ok(p1.hoursLeft <= p0.hoursLeft);
  const everything = {}; all.forEach(e => everything[e.task.id] = true);
  const p2 = R.progress(g, everything); assert.strictEqual(p2.pct, 100); assert.strictEqual(p2.hoursLeft, 0); assert.strictEqual(p2.done, p2.total);
});
t("difficulty labels", () => { assert.strictEqual(R.difficultyLabel(1), "Chill"); assert.strictEqual(R.difficultyLabel(3), "Easy"); assert.strictEqual(R.difficultyLabel(6), "Moderate"); assert.strictEqual(R.difficultyLabel(8), "Hard"); assert.strictEqual(R.difficultyLabel(10), "Brutal"); });
t("parseCustom sorts lines into stages", () => {
  const g = R.parseCustom("story: Finish campaign | any difficulty | 10\nCollect 40 relics | use a map | 5\nWin 10 matches #grind\nDon't miss the secret ending #missable #spoiler\nprep: Read the trophy list | | 0.5", { title: "Test Game", difficulty: 7 });
  const kinds = g.stages.map(s => s.kind); assert.deepStrictEqual(kinds, ["prep", "story", "missables", "cleanup", "grind"]);
  assert.strictEqual(g.title, "Test Game"); assert.strictEqual(g.difficulty, 7);
  const miss = g.stages.find(s => s.kind === "missables").tasks[0]; assert.deepStrictEqual(miss.tags.sort(), ["missable", "spoiler"]);
  assert.strictEqual(R.progress(g, {}).hoursTotal, 0.5 + 10 + 1 + 5 + 2);
});
t("parseCustom ignores blanks, handles bullets and checkbox syntax, caps silly values", () => {
  const g = R.parseCustom("\n  \n- [ ] Buy the game | | 0\n* [x] Do the thing | note | 99999", {});
  const tasks = R.allTasks(g).map(e => e.task); assert.strictEqual(tasks.length, 2);
  assert.strictEqual(tasks[0].title, "Buy the game"); assert.strictEqual(tasks[1].hours, 500);
  assert.strictEqual(R.parseCustom("", {}).stages.length, 0);
});
t("parseCustom ids are unique inside a stage", () => {
  const g = R.parseCustom("a\nb\nc\nd #grind\ne #grind", {});
  const ids = R.allTasks(g).map(e => e.task.id); assert.strictEqual(new Set(ids).size, ids.length);
});
t("parseCustom marks online lists", () => { assert.strictEqual(R.parseCustom("Win a match #online", {}).online, true); assert.strictEqual(R.parseCustom("Win a match", {}).online, false); });
t("toMarkdown renders checkboxes, stages and heads-up", () => {
  const g = GAMES[0], first = R.allTasks(g)[0].task, md = R.toMarkdown(g, { [first.id]: true });
  assert.ok(md.startsWith("# Elden Ring: PlayStation platinum trophy guide")); assert.ok(md.includes("- [x] **" + first.title + "**")); assert.ok(md.includes("- [ ] "));
  assert.ok(md.includes("### 3. Missables") && md.includes("## Missables: when and how")); assert.ok(md.includes("## Heads-up")); assert.ok(/Progress: 1\/33 tasks \(3%\)/.test(md));
});
t("slug is URL-safe", () => { assert.strictEqual(R.slug("Marvel's Spider-Man!"), "marvel-s-spider-man"); assert.strictEqual(R.slug(""), "game"); });

t("every game has a written guide: warnings, trophy tips and common mistakes", () => {
  GAMES.forEach(g => { assert.ok(g.warnings.length >= 2, g.title + " warnings"); assert.ok(g.trophyTips.length >= 3, g.title + " trophy tips"); assert.ok(g.mistakes.length >= 3, g.title + " mistakes");
    g.trophyTips.forEach(x => { assert.ok(x.name && x.tip, g.title + " tip needs name and text"); assert.ok(!x.tier || "pgsb".includes(x.tier)); }); });
});
t("missable tasks in the seeded games say when to act", () => {
  GAMES.forEach(g => R.allTasks(g).filter(e => e.task.tags.includes("missable") && g.missables > 0).forEach(e => assert.ok(e.task.when, g.title + ": " + e.task.title + " lacks a 'when'")));
});
t("Elden Ring deep-dive facts: 9 armaments, 6 ashes, 7 spells, 8 talismans and the Bolt of Gransax warning", () => {
  const e = GAMES.find(x => x.id === "elden-ring"), sec = id => e.sections.find(s => s.id === id);
  assert.strictEqual(sec("armaments").items.length, 9); assert.strictEqual(sec("ashes").items.length, 6); assert.strictEqual(sec("spells").items.length, 7); assert.strictEqual(sec("talismans").items.length, 8);
  assert.ok(sec("armaments").items.some(i => i.h === "Bolt of Gransax" && i.tag === "missable"));
  ["endings", "timing", "ngplus", "bosses"].forEach(id => assert.ok(sec(id), "missing " + id));
});
t("Elden Ring boss list matches the 30 boss trophies", () => {
  const e = GAMES.find(x => x.id === "elden-ring"); const names = ["Margit","Leonine Misbegotten","Godrick","Red Wolf of Radagon","Rennala","Royal Knight Loretta","Magma Wyrm Makar","Radahn","Valiant Gargoyles","Ancestor Spirit","Regal Ancestor Spirit","Mimic Tear","Dragonkin Soldier of Nokstella","Astel","Lichdragon Fortissax","Elemer of the Briar","Rykard","Godskin Noble","Godfrey","Morgott","Mohg, the Omen","Commander Niall","Fire Giant","Shardbearer Mohg","Loretta, Knight of the Haligtree","Malenia","Godskin Duo","Maliketh","Placidusax","Hoarah Loux"];
  const text = e.sections.find(s => s.id === "bosses").items.map(i => i.t).join(" ");
  names.forEach(n => assert.ok(text.includes(n), "boss list lacks " + n)); assert.strictEqual(names.length, 30);
});
t("buildGuide turns the form into a full guide", () => {
  const g = R.buildGuide({ title: "Mine", difficulty: 4, hoursMin: 10, hoursMax: 20, online: true, tp: 1, tg: 1, ts: 2, tb: 3, summary: "short", warnings: "missable: careful\nplain note", roadmap: "story: A | n | 3 | start\nmissable: B | how | 1 | before boss", tips: "Hard | g | do this\nEasy | | tip", mistakes: "oops", sections: "## S\nintro\n- H | T" });
  assert.deepStrictEqual(g.hours, [10, 20]); assert.deepStrictEqual(g.trophies, { p: 1, g: 1, s: 2, b: 3 }); assert.strictEqual(g.online, true);
  assert.deepStrictEqual(g.warnings, [{ tag: "missable", text: "careful" }, { tag: "info", text: "plain note" }]);
  assert.strictEqual(g.trophyTips[0].tier, "g"); assert.strictEqual(g.trophyTips[1].tier, ""); assert.strictEqual(g.sections[0].items[0].h, "H"); assert.strictEqual(g.missables, 1);
  const m = g.stages.find(s => s.kind === "missables").tasks[0]; assert.strictEqual(m.when, "before boss");
  const md = R.toMarkdown(g, {}); ["## Overview", "## Roadmap", "## Missables: when and how", "## Tips for the tricky trophies", "## Common mistakes", "## S", "_When:_ before boss"].forEach(x => assert.ok(md.includes(x), "markdown lacks " + x));
});
t("buildGuide copes with an empty form", () => { const g = R.buildGuide({}); assert.strictEqual(R.allTasks(g).length, 0); assert.strictEqual(g.trophies, null); assert.ok(g.summary); });
console.log("\n" + n + " tests passed");
