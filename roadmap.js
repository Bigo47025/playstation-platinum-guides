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
      var note = parts[1] || "", hours = parseFloat(parts[2]);
      if (!kind) kind = tags.indexOf("missable") > -1 ? "missables" : tags.indexOf("grind") > -1 ? "grind" : "cleanup";
      if (isNaN(hours) || hours < 0) hours = kind === "grind" ? 2 : 1;
      n++;
      (tasks[kind] = tasks[kind] || []).push({ id: kind[0] + (tasks[kind] ? tasks[kind].length + 1 : 1), title: title.slice(0, 140), note: note.slice(0, 400), tags: tags, hours: Math.min(hours, 500) });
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

  function toMarkdown(game, checked) {
    checked = checked || {};
    var p = progress(game, checked), L = [];
    L.push("# " + game.title + ": PlayStation platinum trophy roadmap");
    L.push("");
    L.push("Difficulty " + game.difficulty + "/10 (" + difficultyLabel(game.difficulty) + ") · about " + game.hours[0] + "–" + game.hours[1] + " hours · progress " + p.done + "/" + p.total + " (" + p.pct + "%)");
    if (game.summary) { L.push(""); L.push(game.summary); }
    stageList(game).forEach(function (s, i) {
      var b = p.by[s.kind];
      L.push(""); L.push("## " + (i + 1) + ". " + s.label + " (" + b.done + "/" + b.total + ")");
      s.tasks.forEach(function (t) {
        var tags = (t.tags || []).length ? " _[" + t.tags.join(", ") + "]_" : "";
        L.push("- [" + (checked[t.id] ? "x" : " ") + "] **" + t.title + "**" + tags + (t.hours ? " (~" + t.hours + "h)" : ""));
        if (t.note) L.push("  " + t.note);
      });
    });
    if (game.tips && game.tips.length) { L.push(""); L.push("## Heads-up"); game.tips.forEach(function (t) { L.push("- " + t); }); }
    L.push(""); L.push("_Made with Platinum Guide Generator. Unofficial. Check your console's trophy list for exact requirements._");
    return L.join("\n") + "\n";
  }

  var api = { STAGES: STAGES, ORDER: ORDER, stageList: stageList, allTasks: allTasks, progress: progress, difficultyLabel: difficultyLabel,
    parseCustom: parseCustom, toMarkdown: toMarkdown, slug: slug };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.Roadmap = api;
})(typeof window !== "undefined" ? window : globalThis);
