/* Platinum Guide Generator: core logic (no DOM, so it also runs in Node).
 * A "game" is: { id, title, stages: [{ kind, tasks: [{ id, title, note, tags, hours }] }], ... }
 * Progress is stored separately as { taskId: true } for each game.
 */
(function (root) {
  "use strict";

  var STAGES = {
    prep:      { label: "Prep",      blurb: "Set yourself up before the real work starts." },
    story:     { label: "Story run", blurb: "The main route. Play it the way you like, but watch for locks." },
    missables: { label: "Missables", blurb: "Things that can lock a trophy or force a replay. Read these early." },
    cleanup:   { label: "Cleanup",   blurb: "Collectibles, side content and everything the story skipped." },
    grind:     { label: "Grind",     blurb: "Repetitive or time-gated work. Save it for last." }
  };
  var ORDER = ["prep", "story", "missables", "cleanup", "grind"];

  function round1(n) { return Math.round(n * 10) / 10; }

  function stageList(game) {
    return ORDER.map(function (k) {
      var s = (game.stages || []).filter(function (x) { return x.kind === k; })[0];
      return s ? { kind: k, label: STAGES[k].label, blurb: s.blurb || STAGES[k].blurb, tasks: s.tasks } : null;
    }).filter(Boolean);
  }

  function allTasks(game) {
    var out = [];
    stageList(game).forEach(function (s) { s.tasks.forEach(function (t) { out.push({ stage: s.kind, task: t }); }); });
    return out;
  }

  /** checked: { taskId: true }. Returns overall and per-stage progress plus hours left. */
  function progress(game, checked) {
    checked = checked || {};
    var total = 0, done = 0, hoursTotal = 0, hoursLeft = 0, by = {};
    allTasks(game).forEach(function (e) {
      var h = e.task.hours || 0, b = by[e.stage] || (by[e.stage] = { done: 0, total: 0, hoursLeft: 0, hoursTotal: 0 });
      total++; b.total++; hoursTotal += h; b.hoursTotal += h;
      if (checked[e.task.id]) { done++; b.done++; } else { hoursLeft += h; b.hoursLeft += h; }
    });
    Object.keys(by).forEach(function (k) { by[k].pct = by[k].total ? Math.round(100 * by[k].done / by[k].total) : 0; by[k].hoursLeft = round1(by[k].hoursLeft); by[k].hoursTotal = round1(by[k].hoursTotal); });
    return { done: done, total: total, pct: total ? Math.round(100 * done / total) : 0, hoursTotal: round1(hoursTotal), hoursLeft: round1(hoursLeft), by: by };
  }

  function difficultyLabel(n) {
    return n <= 2 ? "Chill" : n <= 4 ? "Easy" : n <= 6 ? "Moderate" : n <= 8 ? "Hard" : "Brutal";
  }

  function slug(s) { return String(s || "game").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "game"; }

  var STAGE_ALIASES = { prep: "prep", prepare: "prep", setup: "prep", story: "story", main: "story", campaign: "story",
    missable: "missables", missables: "missables", lock: "missables", locks: "missables",
    cleanup: "cleanup", clean: "cleanup", collect: "cleanup", collectibles: "cleanup", side: "cleanup",
    grind: "grind", farm: "grind", online: "grind" };

  /**
   * Turn pasted text into a game. One task per line:
   *   [stage:] Task title | optional note | optional hours  #missable #grind #spoiler
   * "stage" is prep, story, missables, cleanup or grind. Lines without one go to Cleanup,
   * or to Missables/Grind if they carry that hashtag.
   */
  function parseCustom(text, opts) {
    opts = opts || {};
    var tasks = {}, n = 0;
    String(text || "").split(/\r?\n/).forEach(function (raw) {
      var line = raw.trim().replace(/^[-*•]\s*(\[[ xX]\]\s*)?/, "");
      if (!line) return;
      var tags = [];
      line = line.replace(/#([a-zA-Z]+)/g, function (m, t) { t = t.toLowerCase(); if (["missable", "grind", "spoiler", "online"].indexOf(t) > -1 && tags.indexOf(t) < 0) tags.push(t); return ""; }).trim();
      var kind = null, m = line.match(/^([A-Za-z]+)\s*:\s*(.+)$/);
      if (m && STAGE_ALIASES[m[1].toLowerCase()]) { kind = STAGE_ALIASES[m[1].toLowerCase()]; line = m[2]; }
      var parts = line.split("|").map(function (p) { return p.trim(); });
      var title = parts[0]; if (!title) return;
      var note = parts[1] || "", hours = parseFloat(parts[2]), when = parts[3] || "";
      if (!kind) kind = tags.indexOf("missable") > -1 ? "missables" : tags.indexOf("grind") > -1 ? "grind" : "cleanup";
      if (kind === "missables" && tags.indexOf("missable") < 0) tags.push("missable");
      if (isNaN(hours) || hours < 0) hours = kind === "grind" ? 2 : 1;
      n++;
      (tasks[kind] = tasks[kind] || []).push({ id: kind[0] + (tasks[kind] ? tasks[kind].length + 1 : 1), title: title.slice(0, 140), note: note.slice(0, 400), tags: tags, hours: Math.min(hours, 500), when: when.slice(0, 200) });
    });
    var stages = ORDER.filter(function (k) { return tasks[k]; }).map(function (k) { return { kind: k, tasks: tasks[k] }; });
    var total = stages.reduce(function (a, s) { return a + s.tasks.reduce(function (b, t) { return b + t.hours; }, 0); }, 0);
    var id = opts.id || "custom-" + slug(opts.title) + "-" + Date.now().toString(36);
    return {
      id: id, custom: true, title: (opts.title || "My game").slice(0, 80), platform: opts.platform || "Your list",
      accent: opts.accent || "#8fb4ff", difficulty: Math.min(10, Math.max(1, +opts.difficulty || 5)),
      hours: [Math.max(1, Math.round(total * 0.8)), Math.max(1, Math.round(total * 1.25))],
      trophies: null, minPlaythroughs: 1, online: stages.some(function (s) { return s.tasks.some(function (t) { return t.tags.indexOf("online") > -1; }); }),
      summary: "Your own list, sorted into stages.", stages: stages, tips: [], count: n
    };
  }


  var TIERS = { p: "p", platinum: "p", g: "g", gold: "g", s: "s", silver: "s", b: "b", bronze: "b" };

  /** "Trophy name | tier | tip" per line. Tier (p/g/s/b or the word) is optional and may be left blank. */
  function parseTips(text) {
    var out = [];
    String(text || "").split(/\r?\n/).forEach(function (raw) {
      var line = raw.trim().replace(/^[-*•]\s*/, ""); if (!line) return;
      var p = line.split("|").map(function (x) { return x.trim(); });
      if (!p[0]) return;
      var tier = TIERS[(p[1] || "").toLowerCase()], tip = tier || !p[1] ? (p[2] || "") : p.slice(1).join(" | ");
      out.push({ name: p[0].slice(0, 120), tier: tier || "", tip: tip.slice(0, 600) });
    });
    return out;
  }
  function parseLines(text) {
    return String(text || "").split(/\r?\n/).map(function (l) { return l.trim().replace(/^[-*•]\s*/, ""); }).filter(Boolean).map(function (l) { return l.slice(0, 400); });
  }
  /** "## Section title" then optional intro text, then "- Heading | text" items. */
  function parseSections(text) {
    var out = [], cur = null;
    String(text || "").split(/\r?\n/).forEach(function (raw) {
      var line = raw.trim(); if (!line) return;
      var h = line.match(/^#{1,3}\s+(.+)$/);
      if (h) { cur = { id: slug(h[1]), title: h[1].slice(0, 100), intro: "", items: [] }; out.push(cur); return; }
      if (!cur) { cur = { id: "notes", title: "Notes", intro: "", items: [] }; out.push(cur); }
      var b = line.match(/^[-*•]\s*(.+)$/);
      if (b) { var p = b[1].split("|").map(function (x) { return x.trim(); }); cur.items.push(p.length > 1 ? { h: p[0].slice(0, 100), t: p.slice(1).join(" | ").slice(0, 500) } : { h: "", t: p[0].slice(0, 500) }); }
      else cur.intro += (cur.intro ? " " : "") + line;
    });
    return out;
  }

  /** Build a whole guide from the "Write your own guide" form. */
  function buildGuide(f) {
    f = f || {};
    var g = parseCustom(f.roadmap, { title: f.title, difficulty: f.difficulty, platform: f.platform || "PS4 / PS5", id: f.id });
    var lo = parseFloat(f.hoursMin), hi = parseFloat(f.hoursMax);
    if (lo > 0 && hi >= lo) g.hours = [lo, hi]; else if (lo > 0) g.hours = [lo, Math.round(lo * 1.4)];
    g.minPlaythroughs = f.playthroughs || "1"; g.online = !!f.online;
    var tr = ["p", "g", "s", "b"].map(function (k) { return parseInt(f["t" + k], 10); });
    g.trophies = tr.every(function (n) { return n >= 0; }) && tr.some(function (n) { return n > 0; }) ? { p: tr[0], g: tr[1], s: tr[2], b: tr[3] } : null;
    g.summary = String(f.summary || "").trim().slice(0, 600) || "A player-written guide.";
    g.warnings = parseLines(f.warnings).map(function (t) { var m = /^(missable|info)\s*:\s*(.+)$/i.exec(t); return m ? { tag: m[1].toLowerCase(), text: m[2] } : { tag: "info", text: t }; });
    g.trophyTips = parseTips(f.tips); g.mistakes = parseLines(f.mistakes); g.sections = parseSections(f.sections);
    g.tips = []; g.custom = true; g.guide = true;
    g.missables = g.stages.reduce(function (n, s) { return n + s.tasks.filter(function (t) { return t.tags.indexOf("missable") > -1; }).length; }, 0);
    g.source = { title: f.title, difficulty: f.difficulty, platform: f.platform, hoursMin: f.hoursMin, hoursMax: f.hoursMax, playthroughs: f.playthroughs, online: !!f.online, tp: f.tp, tg: f.tg, ts: f.ts, tb: f.tb, summary: f.summary, warnings: f.warnings, roadmap: f.roadmap, tips: f.tips, mistakes: f.mistakes, sections: f.sections };
    return g;
  }

  var TIER_NAME = { p: "Platinum", g: "Gold", s: "Silver", b: "Bronze" };

  function toMarkdown(game, checked) {
    checked = checked || {};
    var p = progress(game, checked), L = [];
    L.push("# " + game.title + ": PlayStation platinum trophy guide");
    L.push("");
    L.push("**" + (game.platform || "PS4 / PS5") + "** · difficulty " + game.difficulty + "/10 (" + difficultyLabel(game.difficulty) + ") · about " + game.hours[0] + "–" + game.hours[1] + " hours · playthroughs: " + game.minPlaythroughs + " · online: " + (game.online ? "needed for some trophies" : "not needed"));
    if (game.trophies) L.push("Trophies: " + ["p", "g", "s", "b"].map(function (k) { return game.trophies[k] + " " + TIER_NAME[k]; }).join(", "));
    L.push("Progress: " + p.done + "/" + p.total + " tasks (" + p.pct + "%)");
    if (game.summary) { L.push(""); L.push("## Overview"); L.push(""); L.push(game.summary); }
    if (game.warnings && game.warnings.length) { L.push(""); game.warnings.forEach(function (w) { L.push("- " + (w.tag === "missable" ? "**Missable:** " : "") + w.text); }); }
    L.push(""); L.push("## Roadmap");
    stageList(game).forEach(function (s, i) {
      var b = p.by[s.kind];
      L.push(""); L.push("### " + (i + 1) + ". " + s.label + " (" + b.done + "/" + b.total + ")");
      s.tasks.forEach(function (t) {
        var tags = (t.tags || []).length ? " _[" + t.tags.join(", ") + "]_" : "";
        L.push("- [" + (checked[t.id] ? "x" : " ") + "] **" + t.title + "**" + tags + (t.hours ? " (~" + t.hours + "h)" : ""));
        if (t.when) L.push("  _When:_ " + t.when);
        if (t.note) L.push("  " + t.note);
      });
    });
    var miss = allTasks(game).filter(function (e) { return (e.task.tags || []).indexOf("missable") > -1; });
    if (miss.length) { L.push(""); L.push("## Missables: when and how to avoid them"); L.push(""); miss.forEach(function (e) { L.push("- **" + e.task.title + "**" + (e.task.when ? " (" + e.task.when + ")" : "") + (e.task.note ? ": " + e.task.note : "")); }); }
    if (game.trophyTips && game.trophyTips.length) { L.push(""); L.push("## Tips for the tricky trophies"); L.push(""); game.trophyTips.forEach(function (x) { L.push("- **" + x.name + "**" + (x.tier ? " (" + TIER_NAME[x.tier] + ")" : "") + (x.tip ? ": " + x.tip : "")); }); }
    if (game.mistakes && game.mistakes.length) { L.push(""); L.push("## Common mistakes"); L.push(""); game.mistakes.forEach(function (m) { L.push("- " + m); }); }
    (game.sections || []).forEach(function (s) {
      L.push(""); L.push("## " + s.title); if (s.intro) { L.push(""); L.push(s.intro); } L.push("");
      s.items.forEach(function (it) { L.push("- " + (it.h ? "**" + it.h + "**: " : "") + it.t); });
    });
    if (game.tips && game.tips.length) { L.push(""); L.push("## Heads-up"); game.tips.forEach(function (t) { L.push("- " + t); }); }
    L.push(""); L.push("_Made with Platinum Guide Generator, an unofficial fan project not affiliated with Sony. Difficulty and hours are estimates. Confirm requirements on your console's trophy list._");
    return L.join("\n") + "\n";
  }

  var api = { STAGES: STAGES, ORDER: ORDER, stageList: stageList, allTasks: allTasks, progress: progress, difficultyLabel: difficultyLabel,
    parseCustom: parseCustom, parseTips: parseTips, parseLines: parseLines, parseSections: parseSections, buildGuide: buildGuide, toMarkdown: toMarkdown, slug: slug, TIER_NAME: TIER_NAME };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.Roadmap = api;
})(typeof window !== "undefined" ? window : globalThis);
