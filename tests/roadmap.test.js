// Run with: node tests/roadmap.test.js
const assert = require("assert");
global.window = {};
const R = require("../roadmap.js");
require("../games.js");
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
  assert.ok(md.startsWith("# Elden Ring: PlayStation platinum trophy roadmap")); assert.ok(md.includes("- [x] **" + first.title + "**")); assert.ok(md.includes("- [ ] "));
  assert.ok(md.includes("## 3. Missables")); assert.ok(md.includes("## Heads-up")); assert.ok(/progress 1\/32 \(3%\)/.test(md));
});
t("slug is URL-safe", () => { assert.strictEqual(R.slug("Marvel's Spider-Man!"), "marvel-s-spider-man"); assert.strictEqual(R.slug(""), "game"); });
console.log("\n" + n + " tests passed");
