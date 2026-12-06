/* Platinum Guide Generator: UI. Progress and custom games live in localStorage on this device only. */
(function () {
  "use strict";
  var R = window.Roadmap, SEED = window.PGG_GAMES;
  var K = { custom: "pgg:v1:custom", prefs: "pgg:v1:prefs", checked: function (id) { return "pgg:v1:checked:" + id; } };
  var $ = function (s, el) { return (el || document).querySelector(s); };

  function load(key, fallback) { try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; } }
  function save(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* storage full or blocked: keep working in memory */ } }

  function flat(a) { return Array.isArray(a) ? a.reduce(function (o, x) { return o.concat(flat(x)); }, []) : [a]; }
  function h(tag, attrs, kids) {
    var el = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      var v = attrs[k];
      if (k === "class") el.className = v; else if (k === "text") el.textContent = v;
      else if (k.slice(0, 2) === "on") el.addEventListener(k.slice(2), v);
      else if (v === true) el.setAttribute(k, ""); else if (v !== false && v != null) el.setAttribute(k, v);
    });
    flat(kids).forEach(function (c) { if (c != null && c !== false) el.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return el;
  }
  var NS = "http://www.w3.org/2000/svg";
  function cup(id) { var s = document.createElementNS(NS, "svg"), u = document.createElementNS(NS, "use"); u.setAttribute("href", id || "#cup"); s.appendChild(u); return s; }

  var prefs = Object.assign({ spoilerSafe: true, hideDone: false, compact: false, last: "elden-ring" }, load(K.prefs, {}));
  var custom = load(K.custom, []).filter(function (g) { return g && g.id && Array.isArray(g.stages); });
  var current = null, checked = {}, editingId = null;

  function games() { return SEED.concat(custom); }
  function find(id) { return games().filter(function (g) { return g.id === id; })[0]; }
  function savePrefs() { save(K.prefs, prefs); }

  function toast(msg) {
    var t = $("#toast"); if (!t) { t = h("div", { id: "toast", class: "toast", role: "status" }); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("on"); clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.remove("on"); }, 1800);
  }

  /* ---------- game picker ---------- */
  function renderPicker() {
    var nav = $("#games"); nav.textContent = "";
    games().forEach(function (g) {
      var p = R.progress(g, load(K.checked(g.id), {}));
      var kids = [
        g.showcase ? h("span", { class: "badge", text: "Showcase" }) : null,
        h("h3", { text: g.title }), h("p", { text: g.platform + " · ~" + g.hours[0] + "–" + g.hours[1] + "h" }),
        h("div", { class: "mini" }, [h("div", { class: "bar2" }, [h("i", { style: "width:" + p.pct + "%" })]), h("span", { text: p.pct + "%" })])
      ];
      var b = h("button", { class: "gcard", type: "button", "data-id": g.id, "aria-pressed": String(current && current.id === g.id), style: "--c:" + g.accent, onclick: function () { choose(g.id); } }, kids);
      if (g.custom) {
        var wrap = h("div", { style: "position:relative" }, [b,
          h("button", { class: "del", type: "button", title: "Delete this custom roadmap", "aria-label": "Delete " + g.title, onclick: function () { if (confirm("Delete \"" + g.title + "\" and its saved progress?")) removeCustom(g.id); } }, "×")]);
        nav.appendChild(wrap);
      } else nav.appendChild(b);
    });
    nav.appendChild(h("button", { class: "gcard new", type: "button", id: "newBtn", onclick: function () { openBuilder(); } }, [h("h3", { text: "+ Write your own guide" }), h("p", { text: "Any PlayStation game" })]));
  }

  function choose(id) {
    var g = find(id) || SEED[0]; current = g; prefs.last = g.id; savePrefs();
    checked = load(K.checked(g.id), {});
    if (location.hash.slice(1) !== g.id) history.replaceState(null, "", "#" + g.id);
    renderPicker(); renderGame();
  }

  /* ---------- game view ---------- */
  var RING = 2 * Math.PI * 52;

  function stat(k, v, s, extra) { return h("div", { class: "stat" }, [h("div", { class: "k", text: k }), h("div", { class: "v" }, v), s ? h("div", { class: "s", text: s }) : null, extra]); }

  function trophies(g) {
    if (!g.trophies) return stat("Trophy list", "Your list", R.allTasks(g).length + " tasks");
    var t = g.trophies, total = t.p + t.g + t.s + t.b;
    var row = h("div", { class: "troph" }, [["p", "t-p", "Platinum"], ["g", "t-g", "Gold"], ["s", "t-s", "Silver"], ["b", "t-b", "Bronze"]].map(function (x) { return h("span", { class: x[1], title: x[2] + " trophies" }, [cup(x[0] === "p" ? "#cupP" : "#cup"), h("b", { text: String(t[x[0]]) }), h("em", { text: x[2] })]); }));
    return stat("Trophies", String(total), null, row);
  }

  function renderGame() {
    var g = current, root = $("#game"); root.textContent = "";
    root.style.setProperty("--c", g.accent); root.style.setProperty("--accent", g.accent);
    root.className = "game" + (prefs.hideDone ? " hidedone" : "") + (prefs.compact ? " compact" : "");
    var missCount = g.missables != null ? g.missables : R.allTasks(g).filter(function (e) { return (e.task.tags || []).indexOf("missable") > -1; }).length;

    var ring = h("div", { class: "ring" }, [
      (function () { var s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", "0 0 120 120");
        ["tr", "fg"].forEach(function (c) { var ci = document.createElementNS(NS, "circle"); ci.setAttribute("class", c); ci.setAttribute("cx", 60); ci.setAttribute("cy", 60); ci.setAttribute("r", 52); if (c === "fg") { ci.setAttribute("stroke-dasharray", RING); ci.setAttribute("stroke-dashoffset", RING); } s.appendChild(ci); }); return s; })(),
      h("div", { class: "pct" }, [h("b", { id: "ringPct", text: "0%" }), h("small", { id: "ringSub", text: "" })])
    ]);

    var head = h("div", { class: "ghead" }, [
      h("div", {}, [
        h("h2", { text: g.title }),
        h("div", { class: "meta" }, [h("span", { class: "pill", text: g.platform }), g.showcase ? h("span", { class: "pill gold", text: "Showcase guide · Platinum earned" }) : null, h("span", { class: "pill", text: g.custom ? "Player-written guide" : "PlayStation trophy guide" })]),
        h("p", { class: "summary", text: g.summary })
      ]),
      h("div", { class: "ringbox" }, [ring, h("div", { class: "left" }, [h("b", { id: "hLeft", text: "" }), h("span", { text: "hours left (est.)" }), h("div", { class: "won", text: "Platinum unlocked!" })])])
    ]);

    var stats = h("div", { class: "stats" }, [
      stat("Difficulty", g.difficulty + "/10 · " + R.difficultyLabel(g.difficulty), "our estimate", h("div", { class: "meter" }, [h("i", { style: "width:" + g.difficulty * 10 + "%" })])),
      stat("Time", g.hours[0] + "–" + g.hours[1] + " h", "about " + R.progress(g, {}).hoursTotal + " h in the checklist"),
      trophies(g),
      stat("Missables", String(missCount), missCount ? "read stage 3 early" : "free roaming after the story", null)
    ]);
    var extra = h("div", { class: "stats", style: "grid-template-columns:repeat(2,1fr);border-top:1px solid var(--line)" }, [
      stat("Playthroughs", String(g.minPlaythroughs), null), stat("Online play", g.online ? "Needed for some trophies" : "Not needed", null)]);

    root.appendChild(h("div", { class: "panel" }, [head, stats, extra]));

    root.appendChild(h("div", { class: "tools no-print" }, [
      toggle("spoilers", "Spoiler-safe notes", prefs.spoilerSafe, function (v) { prefs.spoilerSafe = v; savePrefs(); applyNotes(); }),
      toggle("hidedone", "Hide completed", prefs.hideDone, function (v) { prefs.hideDone = v; savePrefs(); root.classList.toggle("hidedone", v); }),
      toggle("compact", "Titles only", prefs.compact, function (v) { prefs.compact = v; savePrefs(); root.classList.toggle("compact", v); }),
      h("span", { class: "grow" }),
      h("button", { class: "btn", type: "button", id: "printBtn", onclick: function () { window.print(); } }, "Print"),
      h("button", { class: "btn", type: "button", id: "copyBtn", onclick: copyMd }, "Copy Markdown"),
      h("button", { class: "btn", type: "button", id: "mdBtn", onclick: function () { download(".md", "text/markdown", R.toMarkdown(g, checked)); } }, "Save .md"),
      h("button", { class: "btn", type: "button", id: "jsonBtn", onclick: function () { download(".json", "application/json", JSON.stringify({ app: "platinum-guide-generator", version: 1, game: g, checked: checked }, null, 2)); } }, "Export .json"),
      g.custom && g.source && typeof g.source === "object" ? h("button", { class: "btn", type: "button", id: "editBtn", onclick: function () { openBuilder(g); } }, "Edit guide") : null,
      h("button", { class: "btn danger", type: "button", id: "resetBtn", onclick: reset }, "Reset")
    ]));

    if (g.warnings && g.warnings.length) root.appendChild(h("div", { class: "warns", id: "g-overview" }, [h("h3", { text: "Before you start" }), h("ul", {}, g.warnings.map(function (w) { return h("li", { class: w.tag }, [h("span", { class: "chip " + (w.tag === "missable" ? "missable" : "info"), text: w.tag === "missable" ? "missable" : "note" }), w.text]); }))]));
    var navItems = [["g-overview", "Overview", g.warnings && g.warnings.length], ["g-missables", "Missables", true], ["g-roadmap", "Roadmap", true], ["g-tips", "Trophy tips", g.trophyTips && g.trophyTips.length], ["g-mistakes", "Common mistakes", g.mistakes && g.mistakes.length]];
    (g.sections || []).forEach(function (s) { navItems.push(["g-" + s.id, s.title.replace(/\s*\(.*\)$/, ""), true]); });
    root.appendChild(h("nav", { class: "gnav no-print", "aria-label": "Guide sections" }, navItems.filter(function (n) { return n[2]; }).map(function (n) { return h("a", { href: "#" + n[0], onclick: function (e) { e.preventDefault(); var t = document.getElementById(n[0]); if (t) { if (t.tagName === "DETAILS") t.open = true; t.scrollIntoView({ behavior: "smooth", block: "start" }); } } }, n[1]); })));

    var missTasks = R.allTasks(g).filter(function (e) { return (e.task.tags || []).indexOf("missable") > -1; });
    var missBox = h("div", { class: "glance", id: "g-missables" }, [h("h3", { text: "Missables at a glance" })]);
    if (missTasks.length) missBox.appendChild(h("ul", {}, missTasks.map(function (e) { return h("li", {}, [h("b", { text: e.task.title }), e.task.when ? h("span", { class: "when", text: e.task.when }) : null]); })));
    else missBox.appendChild(h("p", { class: "none", text: "No missable trophies in this guide. Check the roadmap for anything that gets harder later." }));
    root.appendChild(missBox);
    root.appendChild(h("h2", { class: "sec", id: "g-roadmap", text: "Step-by-step roadmap" }));

    var tl = h("ol", { class: "timeline" });
    R.stageList(g).forEach(function (s, i) {
      var tasks = h("ul", { class: "tasks" });
      s.tasks.forEach(function (t) { tasks.appendChild(taskRow(t)); });
      tl.appendChild(h("li", { class: "stage" + (s.kind === "missables" ? " miss" : ""), "data-stage": s.kind }, [
        h("div", { class: "num", text: String(i + 1) }),
        h("section", { class: "scard" }, [
          h("div", { class: "shead" }, [
            h("div", { class: "row" }, [h("h3", { text: s.label }), h("span", { class: "count", "data-count": s.kind })]),
            h("p", { text: s.blurb }), h("div", { class: "sbar" }, [h("i", { "data-bar": s.kind })])]),
          tasks])
      ]));
    });
    root.appendChild(tl);
    if (g.trophyTips && g.trophyTips.length) {
      root.appendChild(h("h2", { class: "sec", id: "g-tips", text: "Tips for the tricky trophies" }));
      root.appendChild(h("div", { class: "tipgrid" }, g.trophyTips.map(function (x) {
        return h("div", { class: "tip" + (x.tier ? " tier-" + x.tier : "") }, [h("div", { class: "tname" }, [x.tier ? (function () { var s = cup(x.tier === "p" ? "#cupP" : "#cup"); s.setAttribute("class", "ticon"); return s; })() : null, h("b", { text: x.name }), x.tier ? h("em", { text: R.TIER_NAME[x.tier] }) : null]), h("p", { text: x.tip })]);
      })));
    }
    if (g.mistakes && g.mistakes.length) root.appendChild(h("div", { class: "mistakes", id: "g-mistakes" }, [h("h3", { text: "Common mistakes" }), h("ul", {}, g.mistakes.map(function (m) { return h("li", { text: m }); }))]));
    (g.sections || []).forEach(function (s, i) {
      var d = h("details", { class: "deep", id: "g-" + s.id }, [h("summary", {}, [h("span", { text: s.title }), h("small", { text: s.items.length + " entries" })]),
        s.intro ? h("p", { class: "intro", text: s.intro }) : null,
        h("dl", {}, s.items.map(function (it) { return h("div", { class: "di" }, [h("dt", {}, [it.h || "", it.tag ? h("span", { class: "chip " + (it.tag === "missable" ? "missable" : "online"), text: it.tag }) : null]), h("dd", { text: it.t })]); }))]);
      if (i === 0) d.setAttribute("open", "");
      root.appendChild(d);
    });
    if (g.tips && g.tips.length) root.appendChild(h("div", { class: "tips" }, [h("h3", { text: "Heads-up" }), h("ul", {}, g.tips.map(function (t) { return h("li", { text: t }); }))]));
    root.appendChild(h("p", { class: "printonly", text: "Printed from Platinum Guide Generator (unofficial fan tool). Confirm trophy requirements on your console." }));
    applyNotes(); update();
  }

  function toggle(id, label, on, fn) {
    var i = h("input", { type: "checkbox", id: "t-" + id }); i.checked = !!on; i.addEventListener("change", function () { fn(i.checked); });
    return h("label", { class: "tog" }, [i, label]);
  }

  function taskRow(t) {
    var cb = h("input", { type: "checkbox", id: "task-" + t.id, "data-task": t.id });
    cb.checked = !!checked[t.id];
    cb.addEventListener("change", function () { if (cb.checked) checked[t.id] = true; else delete checked[t.id]; save(K.checked(current.id), checked); update(); renderPickerProgress(); });
    var chips = (t.tags || []).map(function (x) { return h("span", { class: "chip " + x, text: x }); });
    var hasSpoiler = (t.tags || []).indexOf("spoiler") > -1;
    var note = t.note ? h("p", { class: "note", "data-spoiler": hasSpoiler ? "1" : null, text: t.note }) : null;
    var when = t.when ? h("p", { class: "when-line" }, [h("b", { text: "When: " }), t.when]) : null;
    return h("li", { class: "task", "data-id": t.id }, [cb, h("div", {}, [
      h("div", { class: "tline" }, [h("label", { class: "ttitle", for: "task-" + t.id, text: t.title }), chips, t.hours ? h("span", { class: "hrs", text: "~" + t.hours + "h" }) : null]), when, note])]);
  }

  function applyNotes() {
    [].forEach.call(document.querySelectorAll(".note[data-spoiler]"), function (n) {
      var hide = prefs.spoilerSafe && !n.dataset.revealed;
      n.classList.toggle("hide", hide);
      if (hide) { n.setAttribute("title", "Spoiler hidden. Click to reveal."); n.onclick = function () { n.dataset.revealed = "1"; applyNotes(); }; }
      else { n.removeAttribute("title"); n.onclick = null; }
    });
  }

  function update() {
    var g = current, p = R.progress(g, checked);
    var fg = $("#game .ring .fg"); if (fg) fg.setAttribute("stroke-dashoffset", RING * (1 - p.pct / 100));
    $("#ringPct").textContent = p.pct + "%"; $("#ringSub").textContent = p.done + " of " + p.total;
    $("#hLeft").textContent = "~" + p.hoursLeft + " h";
    $("#game").classList.toggle("platinum", p.total > 0 && p.done === p.total);
    R.stageList(g).forEach(function (s) {
      var b = p.by[s.kind], c = $('[data-count="' + s.kind + '"]'), bar = $('[data-bar="' + s.kind + '"]'), st = $('[data-stage="' + s.kind + '"]');
      c.textContent = b.done + " of " + b.total + (b.hoursLeft ? " · ~" + b.hoursLeft + " h left" : " · done");
      bar.style.width = b.pct + "%"; st.classList.toggle("complete", b.done === b.total);
    });
    [].forEach.call(document.querySelectorAll(".task"), function (li) { li.classList.toggle("done", !!checked[li.dataset.id]); });
  }
  function renderPickerProgress() {
    [].forEach.call(document.querySelectorAll(".gcard[data-id]"), function (b) {
      var g = find(b.dataset.id), p = R.progress(g, b.dataset.id === current.id ? checked : load(K.checked(g.id), {}));
      b.querySelector(".bar2 i").style.width = p.pct + "%"; b.querySelector(".mini span").textContent = p.pct + "%";
    });
  }

  /* ---------- actions ---------- */
  function reset() {
    if (!Object.keys(checked).length) { toast("Nothing to reset"); return; }
    if (!confirm("Clear all saved progress for " + current.title + "?")) return;
    checked = {}; save(K.checked(current.id), checked);
    [].forEach.call(document.querySelectorAll(".task input"), function (c) { c.checked = false; });
    update(); renderPickerProgress(); toast("Progress cleared");
  }
  function copyMd() {
    var md = R.toMarkdown(current, checked);
    var done = function () { toast("Markdown copied"); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(md).then(done, function () { fallbackCopy(md); done(); });
    else { fallbackCopy(md); done(); }
  }
  function fallbackCopy(text) { var ta = h("textarea", { style: "position:fixed;opacity:0" }); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch (e) {} ta.remove(); }
  function download(ext, type, text) {
    var a = h("a", { href: URL.createObjectURL(new Blob([text], { type: type })), download: R.slug(current.title) + "-roadmap" + ext });
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000); toast("Saved " + a.download);
  }
  function removeCustom(id) {
    custom = custom.filter(function (g) { return g.id !== id; }); save(K.custom, custom);
    try { localStorage.removeItem(K.checked(id)); } catch (e) {}
    if (current.id === id) choose(SEED[0].id); else renderPicker();
  }

  /* ---------- "write your own guide" ---------- */
  var EX = {
    title: "My Example Game", platform: "PS5", difficulty: 4, hoursMin: 25, hoursMax: 35, playthroughs: "1", online: false, tp: 1, tg: 1, ts: 6, tb: 20,
    summary: "A relaxed platinum. One missable ending and a long collectible hunt, but nothing needs skill.",
    warnings: "missable: The secret ending can only be seen on your first playthrough.\ninfo: No trophy is tied to difficulty.",
    roadmap: "prep: Check which difficulty the trophies need | Some games lock trophies to one setting | 0.2\nstory: Finish the campaign | Take your time, no rush | 12\nstory: Beat the final boss #spoiler | Save before the fight | 1\nmissable: Choose the secret ending | Pick the third option at the final choice | 0.5 | Before the last mission\ncleanup: Find all 40 collectibles | Use a map | 6\ngrind: Win 25 ranked matches | About an hour a night | 10 | Any time after the tutorial #online",
    tips: "Secret Ending | g | Make a manual save before the last choice so you can try both paths.\nCollector | s | Use the map markers, and clear one region at a time.",
    mistakes: "Skipping the manual save before the final choice.\nSpending upgrade points before you know the build.",
    sections: "## Collectibles\nWhere the 40 items hide.\n- Region 1 | 10 items near the first town.\n- Region 2 | 12 items, three need a key."
  };
  var FIELDS = ["title", "platform", "difficulty", "hoursMin", "hoursMax", "playthroughs", "tp", "tg", "ts", "tb", "summary", "warnings", "roadmap", "tips", "mistakes", "sections"];
  var fid = function (k) { return $("#b-" + k); };
  var dlg = $("#builder");
  function fillForm(src) {
    src = src || {};
    FIELDS.forEach(function (k) { var el = fid(k); if (el) el.value = src[k] != null ? src[k] : (k === "platform" ? "PS4 / PS5" : k === "difficulty" ? 5 : k === "playthroughs" ? "1" : ""); });
    fid("online").checked = !!src.online; $("#bDiffOut").textContent = fid("difficulty").value; countHint();
  }
  function readForm() { var f = {}; FIELDS.forEach(function (k) { f[k] = fid(k).value; }); f.online = fid("online").checked; return f; }
  function openBuilder(edit) {
    editingId = edit && edit.custom ? edit.id : null;
    fillForm(edit && edit.source && typeof edit.source === "object" ? edit.source : null);
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
    fid("title").focus();
  }
  function closeBuilder() { if (dlg.close) dlg.close(); else dlg.removeAttribute("open"); }
  function countHint() {
    var g = R.buildGuide(readForm()), n = R.allTasks(g).length;
    $("#bCount").textContent = n ? n + " roadmap task" + (n === 1 ? "" : "s") + " in " + g.stages.length + " stage" + (g.stages.length === 1 ? "" : "s") + ", " + g.trophyTips.length + " trophy tip" + (g.trophyTips.length === 1 ? "" : "s") + ", " + g.sections.length + " extra section" + (g.sections.length === 1 ? "" : "s") + "." : "Add at least one roadmap line to create a guide.";
    return n;
  }
  function addCustom(g) {
    if (editingId) { var i = custom.findIndex(function (x) { return x.id === editingId; }); if (i > -1) { g.id = editingId; custom[i] = g; } else custom.push(g); }
    else custom.push(g);
    save(K.custom, custom); choose(g.id);
  }
  FIELDS.forEach(function (k) { var el = fid(k); if (el) el.addEventListener("input", countHint); });
  fid("difficulty").addEventListener("input", function () { $("#bDiffOut").textContent = this.value; });
  $("#bExample").addEventListener("click", function () { fillForm(EX); });
  $("#builderClose").addEventListener("click", closeBuilder); $("#bCancel").addEventListener("click", closeBuilder);
  $("#builderForm").addEventListener("submit", function (e) {
    e.preventDefault();
    if (!countHint()) { fid("roadmap").focus(); return; }
    var f = readForm(); f.title = f.title.trim() || "My game";
    var g = R.buildGuide(f);
    closeBuilder(); addCustom(g); toast(editingId ? "Guide updated" : "Guide created"); editingId = null;
  });
  $("#bImport").addEventListener("change", function () {
    var f = this.files[0], input = this; if (!f) return;
    var rd = new FileReader();
    rd.onload = function () {
      try {
        var d = JSON.parse(rd.result), g = d.game;
        if (!g || !Array.isArray(g.stages) || !g.title) throw new Error("not a roadmap file");
        g.id = find(g.id) ? g.id + "-" + Date.now().toString(36) : g.id; g.custom = true; g.showcase = false;
        g.accent = /^#[0-9a-f]{6}$/i.test(g.accent) ? g.accent : "#8fb4ff"; g.hours = Array.isArray(g.hours) ? g.hours : [1, 2]; g.difficulty = +g.difficulty || 5;
        save(K.checked(g.id), d.checked && typeof d.checked === "object" ? d.checked : {});
        closeBuilder(); addCustom(g); toast("Imported " + g.title);
      } catch (err) { $("#bCount").textContent = "Could not read that file: " + err.message; }
      input.value = "";
    };
    rd.readAsText(f);
  });

  window.addEventListener("hashchange", function () { var id = location.hash.slice(1); if (id && find(id) && (!current || id !== current.id)) choose(id); });
  var start = location.hash.slice(1);
  choose(find(start) ? start : find(prefs.last) ? prefs.last : SEED[0].id);
})();
