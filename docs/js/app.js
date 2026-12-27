/* Cloud Quest — static learning app */
(function () {
  "use strict";

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  let save = CloudQuestStorage.load();
  let route = { name: "home" };
  let ui = { submitted: false, result: null, rankOrder: null, draft: null };
  let lastFocusedPath = "";

  function meta() { return window.CloudQuestData.meta; }
  function realms() { return meta().realms; }
  function realmById(id) { return realms().find((r) => r.id === id); }
  function encounters(id) { return (window.CloudQuestData.encounters[id] || []); }
  function encounterById(rid, id) { return encounters(rid).find((e) => e.id === id); }
  function concepts(rid) { const c = window.CloudQuestData.concepts || {}; return rid ? c[rid] || null : c; }
  function lessonPack(rid) { const all = window.CloudQuestData.lessons || {}; return rid ? all[rid] || null : all; }
  function lessonsOf(rid) { const p = lessonPack(rid); return (p && p.lessons) || []; }
  function lessonById(rid, id) { return lessonsOf(rid).find((l) => l.id === id) || null; }
  function lessonKey(rid, id) { return rid + "/" + id; }
  function lessonRead(rid, id) { return !!(save.lessons && save.lessons[lessonKey(rid, id)] && save.lessons[lessonKey(rid, id)].read); }
  function lessonForEncounter(rid, enc) {
    const list = lessonsOf(rid);
    const skill = enc.skill || "";
    return list.find((l) => (l.encounterIds || []).indexOf(enc.id) >= 0)
      || list.find((l) => (l.skills || []).indexOf(skill) >= 0)
      || null;
  }
  function objectiveProgress(rid, lesson) {
    const ids = lesson.encounterIds || [];
    let attempted = 0, correct = 0;
    ids.forEach((id) => {
      const p = progressFor(id);
      if (p && p.attempts > 0) attempted += 1;
      if (p && p.correct) correct += 1;
    });
    return {
      read: lessonRead(rid, lesson.id),
      practised: attempted > 0,
      attempted, correct, total: ids.length,
      score: ids.length ? Math.round((correct / ids.length) * 100) : 0,
    };
  }
  function sectionsOf(rid) { const r = realmById(rid); return (r && r.sections) || []; }
  function classById(id) { return meta().classes.find((c) => c.id === id); }

  function levelFor(xp) {
    let current = meta().levels[0];
    let next = null;
    for (const lv of meta().levels) {
      if (xp >= lv.xp) current = lv;
    }
    const idx = meta().levels.findIndex((l) => l.name === current.name);
    next = meta().levels[idx + 1] || null;
    return { current, next, idx };
  }

  function persist() { CloudQuestStorage.save(save); }

  function addJournal(text) {
    save.journal.unshift({ t: new Date().toISOString(), text: text });
    if (save.journal.length > 40) save.journal.length = 40;
  }

  function progressFor(encId) { return save.progress[encId] || null; }

  function realmStats(rid) {
    const list = encounters(rid);
    let attempted = 0, correct = 0;
    for (const e of list) {
      const p = progressFor(e.id);
      if (p && p.attempts > 0) attempted += 1;
      if (p && p.correct) correct += 1;
    }
    return { total: list.length, attempted, correct, complete: attempted === list.length && list.length > 0, champion: correct === list.length && list.length > 0 };
  }

  function firstOpenInRealm(rid) {
    for (const e of encounters(rid)) {
      const p = progressFor(e.id);
      if (!p || !p.correct) return e;
    }
    return encounters(rid)[0] || null;
  }

  function continueTarget() {
    if (save.last && save.last.realmId && save.last.encounterId) {
      const e = encounterById(save.last.realmId, save.last.encounterId);
      if (e) {
        const p = progressFor(e.id);
        if (!p || !p.correct) return { realmId: save.last.realmId, encounterId: e.id };
        const next = firstOpenInRealm(save.last.realmId);
        if (next && !(progressFor(next.id) && progressFor(next.id).correct)) {
          return { realmId: save.last.realmId, encounterId: next.id };
        }
      }
    }
    for (const r of realms()) {
      const next = firstOpenInRealm(r.id);
      if (next && !(progressFor(next.id) && progressFor(next.id).correct)) {
        return { realmId: r.id, encounterId: next.id };
      }
    }
    return null;
  }

  function parseHash() {
    const raw = (location.hash || "#/").replace(/^#/, "");
    const parts = raw.split("/").filter(Boolean);
    if (parts.length === 0 || parts[0] === "home") return { name: "home" };
    if (parts[0] === "map") return { name: "map" };
    if (parts[0] === "journal") return { name: "journal" };
    if (parts[0] === "about") return { name: "about" };
    if (parts[0] === "codex") return { name: "codex", realmId: parts[1] || null, sectionId: parts[2] || null };
    if (parts[0] === "learn" && parts[1] === "search") return { name: "learn-search", query: decodeURIComponent(parts.slice(2).join("/") || "") };
    if (parts[0] === "learn") return { name: "learn", realmId: parts[1] || null, lessonId: parts[2] || null };
    if (parts[0] === "realm" && parts[1]) return { name: "realm", realmId: parts[1] };
    if (parts[0] === "quest" && parts[1] && parts[2]) return { name: "quest", realmId: parts[1], encounterId: parts[2] };
    return { name: "home" };
  }

  function go(path) {
    if (!path.startsWith("#")) path = "#" + path;
    if (location.hash === path) render();
    else location.hash = path;
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", save.theme === "dark" ? "dark" : "light");
    const btn = $("#theme-toggle");
    if (btn) {
      const dark = save.theme === "dark";
      btn.setAttribute("aria-pressed", dark ? "true" : "false");
      btn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
      btn.title = dark ? "Light theme" : "Dark theme";
    }
  }

  function updateChrome() {
    const lv = levelFor(save.xp);
    const xpEl = $("#xp-pill");
    if (xpEl) {
      xpEl.innerHTML = "";
      const b = document.createElement("span");
      b.className = "xp-level";
      b.textContent = lv.current.name;
      const sep = document.createElement("small");
      sep.className = "xp-sep";
      sep.textContent = " · ";
      const s = document.createElement("small");
      s.className = "xp-amount";
      s.textContent = save.xp + " XP";
      xpEl.append(b, sep, s);
    }
    const path = location.hash || "#/";
    $$(".site-nav a[data-nav]").forEach((a) => {
      const href = a.getAttribute("href");
      const on = href === path || (href === "#/map" && path.startsWith("#/realm")) || (href === "#/map" && path.startsWith("#/quest")) || (href === "#/codex" && path.startsWith("#/codex")) || (href === "#/learn" && path.startsWith("#/learn"));
      if (on) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }

  function el(tag, attrs, ...kids) {
    const node = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v === null || v === undefined || v === false) continue;
        if (k === "class") node.className = v;
        else if (k === "text") node.textContent = v;
        else if (k === "html") node.innerHTML = v;
        else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2), v);
        else if (k === "dataset") Object.assign(node.dataset, v);
        else node.setAttribute(k, v === true ? "" : v);
      }
    }
    for (const kid of kids) {
      if (kid == null || kid === false) continue;
      node.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
    }
    return node;
  }

  function svgNs(tag, attrs, ...kids) {
    const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
    }
    for (const kid of kids) if (kid) node.append(kid);
    return node;
  }

  /* ----- views ----- */

  function isFirstVisit() {
    return !save.classId && !save.onboarded;
  }

  function renderHome() {
    const hasClass = !!save.classId;
    const first = isFirstVisit();
    const cont = continueTarget();
    const wrap = el("div", { class: "wrap" });
    if (first) {
      wrap.append(
        el("p", { class: "kicker", text: "A learning quest" }),
        el("h1", { id: "title", text: "Welcome to Cloud Quest" }),
        el("p", { class: "lede", text: "A short study quest through cloud and AI fundamentals (Microsoft AZ-900 and AI-901) and agent building on Google, AWS, and Azure. Choose a class to begin, or skip and go straight to the map. Every class walks the same realms — this is flavour, not a barrier." })
      );
      wrap.append(classPicker({ allowSkip: true }));
      wrap.append(el("p", { class: "disclaimer" },
        "Cloud Quest is an unofficial study aid. It is not affiliated with, endorsed by, or sponsored by Microsoft, Google, or Amazon Web Services. Progress stays on this device."
      ));
      return wrap;
    }
    const hero = el("section", { class: "hero", "aria-labelledby": "title" });
    const copy = el("div");
    copy.append(
      el("p", { class: "kicker", text: "A learning quest" }),
      el("h1", { id: "title", text: "Cloud Quest" }),
      el("p", { class: "lede", text: "Seven realms share this map: everyday cloud ideas, the basics of AI, Microsoft Azure fundamentals (AZ-900), Azure AI fundamentals (AI-901), and an agent frontier with Google ADK, AWS, and Azure agent building. Walk a realm and answer encounters as you go. Your progress stays on this device." })
    );
    const actions = el("div", { class: "actions" });
    if (cont) {
      actions.append(
        el("a", { class: "btn-primary", href: "#/quest/" + cont.realmId + "/" + cont.encounterId, text: "Continue where you left off" }),
        el("a", { class: "btn-secondary", href: "#/map", text: "Open the map" })
      );
    } else {
      actions.append(
        el("a", { class: "btn-primary", href: "#/learn", text: "Start with the lessons" }),
        el("a", { class: "btn-secondary", href: "#/map", text: "Open the map" }),
        el("a", { class: "btn-secondary", href: "#/journal", text: "Party journal" })
      );
    }
    copy.append(actions);
    if (hasClass) {
      const c = classById(save.classId);
      copy.append(el("p", { class: "muted tiny", text: "You travel as a " + (c ? c.name : "adventurer") + " — " + (c ? c.motto : "") }));
    }
    hero.append(copy, el("div", { class: "card hero-panel" }, heroArt()));
    wrap.append(hero);

    if (!hasClass) {
      wrap.append(classPicker({ allowSkip: false }));
    }

    wrap.append(
      el("section", { "aria-labelledby": "how-title" },
        el("h2", { id: "how-title", text: "How it works" }),
        el("ul", {},
          el("li", { text: "Start with Learn: each realm has detailed lessons organised by the official outline, with domain weights where the exam publishes them." }),
          el("li", { text: "Then practise: encounters are mixed multiple choice, true or false, scenarios, matching, and ranking." }),
          el("li", { text: "After you answer, you get an explanation, a link back to the lesson, and a link to the official documentation." }),
          el("li", { text: "XP, levels, and realm badges are tracked in this browser only. You can resume later on the same device." })
        )
      ),
      el("p", { class: "disclaimer" },
        "Cloud Quest is an unofficial study aid. It is not affiliated with, endorsed by, or sponsored by Microsoft. Exam coverage follows the official outlines: AZ-900 (skills as of 20 July 2026), AI-901 (15 April 2026), AI-103 (16 April 2026), AWS AIP-C01 (standard exam guide, refreshed 17 March 2026), and the Google Professional Agentic Architect exam guide (PDF dated 5 November 2026). The questions are original practice material, not exam dumps."
      )
    );
    return wrap;
  }

  function classPicker(opts) {
    opts = opts || {};
    const sec = el("section", { id: "classes", "aria-labelledby": "class-title" });
    sec.append(
      el("h2", { id: "class-title", text: "Choose a class" }),
      el("p", { class: "muted", text: "Every class walks the same realms. Pick the one that sounds like you." })
    );
    const grid = el("div", { class: "class-grid" });
    for (const c of meta().classes) {
      const btn = el("button", { class: "class-card", type: "button", "data-class": c.id, "aria-pressed": save.classId === c.id ? "true" : "false" },
        el("h3", { text: c.name }),
        el("p", { class: "motto", text: c.motto }),
        el("p", { text: c.blurb })
      );
      btn.addEventListener("click", () => pickClass(c.id));
      grid.append(btn);
    }
    sec.append(grid);
    if (opts.allowSkip) {
      const skip = el("button", { type: "button", class: "btn-secondary", id: "skip-class", text: "Skip and go to the map" });
      skip.addEventListener("click", skipClass);
      sec.append(el("div", { class: "actions" }, skip));
    }
    return sec;
  }

  function markOnboarded() {
    save.onboarded = true;
  }

  function pickClass(id) {
    const first = !save.classId;
    save.classId = id;
    markOnboarded();
    if (first) addJournal("You set out as a " + classById(id).name + ". " + classById(id).motto);
    persist();
    go("#/map");
  }

  function skipClass() {
    markOnboarded();
    addJournal("You entered the map without choosing a class. You can pick one later from Home.");
    persist();
    go("#/map");
  }

  function heroArt() {
    const svg = svgNs("svg", { viewBox: "0 0 520 340", role: "img", "aria-label": "A worn map of neighbouring realms around a small camp." });
    svg.append(
      svgNs("rect", { x: "0", y: "0", width: "520", height: "340", fill: "transparent" }),
      land(30, 28, 220, 140, "#d7e6ef", "Commons", "Cloud"),
      land(270, 28, 220, 140, "#dce8d4", "Grove", "AI theory"),
      land(30, 180, 220, 132, "#c9def5", "Citadel", "AZ-900"),
      land(270, 180, 220, 132, "#f0d4c4", "Foundry", "AI-901"),
      svgNs("circle", { cx: "260", cy: "170", r: "18", fill: "#f4e7c3", stroke: "#7a5610", "stroke-width": "3" })
    );
    return svg;
  }

  function land(x, y, w, h, fill, title, sub) {
    const g = svgNs("g");
    g.append(
      svgNs("rect", { x, y, width: w, height: h, rx: "18", fill, stroke: "#8a7548", "stroke-width": "2" }),
      svgNs("text", { x: x + 16, y: y + 48, fill: "#1c1710", "font-family": "Cinzel, serif", "font-size": "22", "font-weight": "700" }, document.createTextNode(title)),
      svgNs("text", { x: x + 16, y: y + 74, fill: "#4a4338", "font-family": "Atkinson Hyperlegible, sans-serif", "font-size": "14" }, document.createTextNode(sub))
    );
    return g;
  }


  // Name the official source of a link (Microsoft Learn, Google, AWS) for link labels.
  function sourceName(url) {
    const u = String(url || "");
    if (u.startsWith("https://learn.microsoft.com/")) return "Microsoft Learn";
    if (u.startsWith("https://adk.dev/")) return "ADK docs";
    if (/^https:\/\/([a-z]+\.)?(cloud\.google\.com|services\.google\.com)\//.test(u)) return "Google Cloud";
    if (/^https:\/\/(docs\.aws\.amazon\.com|aws\.amazon\.com)\//.test(u)) return "AWS docs";
    if (u.startsWith("https://strandsagents.com/")) return "Strands Agents docs";
    return "Official docs";
  }

  function renderQuestMap() {
    const board = el("div", { class: "quest-map", role: "navigation", "aria-label": "Quest map of the seven realms" });
    const paths = svgNs("svg", { class: "quest-paths", viewBox: "0 0 100 100", preserveAspectRatio: "none", "aria-hidden": "true" });
    // Two camps: one between the fundamentals realms, one leading down to the agent frontier.
    [[25, 17, 50, 33], [75, 17, 50, 33], [25, 50, 50, 33], [75, 50, 50, 33],
     [25, 50, 50, 67], [75, 50, 50, 67], [17, 83, 50, 67], [50, 83, 50, 67], [83, 83, 50, 67]].forEach(([x1, y1, x2, y2]) => {
      paths.append(svgNs("line", { x1: String(x1), y1: String(y1), x2: String(x2), y2: String(y2) }));
    });
    const compass = svgNs("svg", { class: "map-compass", viewBox: "0 0 44 44", "aria-hidden": "true" });
    compass.append(
      svgNs("circle", { cx: "22", cy: "22", r: "18", fill: "none", stroke: "currentColor", "stroke-width": "1.5" }),
      svgNs("polygon", { points: "22,4 25,22 22,18 19,22", fill: "currentColor" }),
      svgNs("polygon", { points: "22,40 25,22 22,26 19,22", fill: "currentColor", opacity: "0.45" }),
      svgNs("text", { x: "22", y: "11", "text-anchor": "middle", fill: "currentColor", "font-size": "7", "font-family": "Cinzel, serif", "font-weight": "700" }, document.createTextNode("N"))
    );
    board.append(paths, compass, el("div", { class: "map-camp", "aria-hidden": "true" }), el("div", { class: "map-camp map-camp-2", "aria-hidden": "true" }));
    for (const r of realms()) {
      const st = realmStats(r.id);
      const badge = st.champion ? "Champion" : st.complete ? "Explorer" : "";
      const progress = st.correct + " correct · " + st.attempted + " of " + st.total + " tried";
      const label = r.name + ". " + r.tagline + ". " + progress + (badge ? ". " + badge + " badge." : ".");
      const link = el("a", {
        class: "map-region accent-" + r.accent,
        href: "#/realm/" + r.id,
        "data-realm": r.id,
        "aria-label": label
      },
        el("p", { class: "kicker", text: r.exam ? r.exam : "Theory" }),
        el("h2", { text: r.name }),
        el("p", { class: "map-topic", text: r.tagline }),
        el("p", { class: "map-progress", text: progress })
      );
      if (badge) {
        link.append(el("div", { class: "map-badge" }, el("span", { class: "badge", text: badge + " badge" })));
      }
      board.append(link);
    }
    return board;
  }

  function renderMap() {
    const wrap = el("div", { class: "wrap" });
    wrap.append(
      el("p", { class: "kicker", text: "Quest map" }),
      el("h1", { text: "The seven realms" }),
      el("p", { class: "lede", text: "Choose a region on the map to enter it. The two theory realms are a gentle on-ramp; the Citadel and the Foundry follow the Microsoft fundamentals exams; the three realms of the agent frontier teach agent building on Google, AWS, and Azure and follow their current professional or associate exams." })
    );
    const cont = continueTarget();
    const actions = el("div", { class: "actions" });
    if (cont) {
      const r = realmById(cont.realmId);
      actions.append(el("a", { class: "btn-primary", href: "#/quest/" + cont.realmId + "/" + cont.encounterId, text: "Continue: " + (r ? r.short : "next encounter") }));
    }
    actions.append(el("a", { class: "btn-secondary", href: "#/codex", text: "Codex: study notes" }));
    actions.append(el("a", { class: "btn-secondary", href: "#/journal", text: "Journal" }));
    wrap.append(actions, renderQuestMap());
    return wrap;
  }

  function renderRealm(rid) {
    const r = realmById(rid);
    if (!r) return notFound();
    const st = realmStats(rid);
    const wrap = el("div", { class: "wrap" });
    wrap.append(
      el("nav", { class: "crumb", "aria-label": "Breadcrumb" },
        el("a", { href: "#/map", text: "Map" }),
        document.createTextNode(" / "),
        el("span", { text: r.name })
      ),
      el("p", { class: "kicker", text: r.exam ? r.exam + (r.examNote ? " · " + r.examNote : "") : "Open theory" }),
      el("h1", { text: r.name }),
      r.cert ? el("p", { class: "realm-cert", text: "Prepares for: " + r.cert + (r.exam && /^[A-Z]{2,3}-[A-Z]?\d/.test(r.exam) ? " (" + r.exam + ")" : "") }) : null,
      el("p", { class: "lede", text: r.blurb }),
      el("p", { class: "muted", text: r.lore }),
      el("p", { class: "muted tiny", text: st.correct + " correct · " + st.attempted + " of " + st.total + " attempted" })
    );
    const next = firstOpenInRealm(rid);
    const actions = el("div", { class: "actions" });
    if (lessonPack(rid)) actions.append(el("a", { class: "btn-primary", href: "#/learn/" + rid, text: "Read the lessons" }));
    if (next) actions.append(el("a", { class: lessonPack(rid) ? "btn-secondary" : "btn-primary", href: "#/quest/" + rid + "/" + next.id, text: st.attempted ? "Continue practice" : "Begin practice" }));
    if (concepts(rid)) actions.append(el("a", { class: "btn-secondary", href: "#/codex/" + rid, text: "Short notes" }));
    if (r.guide) actions.append(el("a", { class: "btn-secondary", href: r.guide, target: "_blank", rel: "noopener noreferrer", text: r.guideLabel || "Official study guide" }));
    if (r.path) actions.append(el("a", { class: "btn-secondary", href: r.path, target: "_blank", rel: "noopener noreferrer", text: "Certification page" }));
    wrap.append(actions);

    const all = encounters(rid);
    const secs = sectionsOf(rid);
    if (!secs.length) {
      wrap.append(encounterList(rid, all, 0));
      return wrap;
    }
    let offset = 0;
    secs.forEach((s) => {
      const items = all.filter((e) => e.section === s.id);
      if (!items.length) return;
      const done = items.filter((e) => { const p = progressFor(e.id); return p && p.correct; }).length;
      const block = el("section", { class: "section-block", "aria-labelledby": "sec-" + s.id });
      block.append(
        el("div", { class: "section-head" },
          el("h2", { id: "sec-" + s.id, text: s.name }),
          el("p", { class: "muted tiny", text: (s.weight ? "Exam weight " + s.weight + " · " : "") + items.length + " encounters · " + done + " correct" }),
          lessonPack(rid) ? el("a", { class: "tiny", href: "#/learn/" + rid, text: "Read the lessons for this realm" }) : null,
          concepts(rid) ? el("a", { class: "tiny", href: "#/codex/" + rid + "/" + s.id, text: "Short notes for this section" }) : null
        ),
        encounterList(rid, items, offset)
      );
      offset += items.length;
      wrap.append(block);
    });
    return wrap;
  }

  function encounterList(rid, items, offset) {
    const list = el("ol", { class: "encounter-list", start: String(offset + 1) });
    items.forEach((e, j) => {
      const i = offset + j;
      const p = progressFor(e.id);
      const dot = el("span", { class: "status-dot" + (p && p.correct ? " ok" : p && p.attempts ? " bad" : ""), "aria-hidden": "true" });
      let status = "Not started";
      if (p && p.correct) status = "Correct";
      else if (p && p.attempts) status = "Tried";
      const li = el("li", {},
        el("a", { class: "encounter-link", href: "#/quest/" + rid + "/" + e.id },
          el("span", { class: "idx", text: String(i + 1).padStart(2, "0") }),
          el("span", {},
            el("strong", { text: e.title }),
            el("span", { class: "muted tiny", text: " · " + e.skill + (e.technical ? " · More technical" : "") + " · " + status })
          ),
          dot
        )
      );
      list.append(li);
    });
    return list;
  }

  function sectionName(rid, sid) {
    const s = sectionsOf(rid).find((x) => x.id === sid);
    return s ? s.name : sid;
  }

  function learnLink(learn, label) {
    return el("a", { href: learn.url, target: "_blank", rel: "noopener noreferrer", text: label || learn.title });
  }

  function renderCodex(rid, sid) {
    if (!rid) return renderCodexHome();
    const r = realmById(rid);
    const c = concepts(rid);
    if (!r || !c) return notFound();
    if (sid) return renderCodexSection(r, c, sid);
    const wrap = el("div", { class: "wrap codex" });
    wrap.append(
      el("nav", { class: "crumb", "aria-label": "Breadcrumb" },
        el("a", { href: "#/codex", text: "Codex" }),
        document.createTextNode(" / "),
        el("span", { text: r.name })
      ),
      el("p", { class: "kicker", text: (r.exam ? r.exam + " · " : "") + "Study notes" }),
      el("h1", { text: c.overview.title })
    );
    c.overview.summary.forEach((para) => wrap.append(el("p", { class: "lede", text: para })));
    if (c.overview.tips && c.overview.tips.length) {
      const tips = el("ul", { class: "codex-tips" });
      c.overview.tips.forEach((t) => tips.append(el("li", { text: t })));
      wrap.append(el("div", { class: "notice" }, el("p", { class: "kicker", text: "Before you start" }), tips));
    }
    wrap.append(el("p", { class: "tiny" }, "Source: ", learnLink(c.overview.learn)));
    const grid = el("div", { class: "codex-grid" });
    sectionsOf(rid).forEach((s) => {
      const sc = c.sections[s.id];
      if (!sc) return;
      grid.append(
        el("a", { class: "codex-card", href: "#/codex/" + rid + "/" + s.id },
          el("p", { class: "kicker", text: s.weight ? "Exam weight " + s.weight : s.count + " encounters" }),
          el("h2", { text: s.name }),
          el("p", { class: "muted", text: sc.summary }),
          el("p", { class: "tiny", text: sc.topics.length + " topics · " + s.count + " encounters" })
        )
      );
    });
    wrap.append(grid);
    const actions = el("div", { class: "actions" });
    actions.append(el("a", { class: "btn-primary", href: "#/realm/" + rid, text: "Practise in " + r.short }));
    if (r.guide) actions.append(el("a", { class: "btn-secondary", href: r.guide, target: "_blank", rel: "noopener noreferrer", text: "Official study guide" }));
    wrap.append(actions);
    return wrap;
  }

  function renderCodexHome() {
    const wrap = el("div", { class: "wrap codex" });
    wrap.append(
      el("p", { class: "kicker", text: "The Codex" }),
      el("h1", { text: "Study notes for every realm" }),
      el("p", { class: "lede", text: "Short, original summaries of what each section covers, with a link to the official page that teaches it. Read a section, then practise its encounters." }),
      el("p", { class: "muted tiny", text: "Unofficial notes written for study. They paraphrase official Microsoft, Google, and AWS documentation and are not exam questions." })
    );
    const grid = el("div", { class: "codex-grid" });
    realms().forEach((r) => {
      const c = concepts(r.id);
      if (!c) return;
      const topics = Object.values(c.sections).reduce((n, s) => n + s.topics.length, 0);
      grid.append(
        el("a", { class: "codex-card accent-" + r.accent, href: "#/codex/" + r.id },
          el("p", { class: "kicker", text: r.exam || "Open theory" }),
          el("h2", { text: r.name }),
          el("p", { class: "muted", text: c.overview.title }),
          el("p", { class: "tiny", text: sectionsOf(r.id).length + " sections · " + topics + " topics" })
        )
      );
    });
    wrap.append(grid);
    return wrap;
  }

  function renderCodexSection(r, c, sid) {
    const rid = r.id;
    const sc = c.sections[sid];
    const s = sectionsOf(rid).find((x) => x.id === sid);
    if (!sc || !s) return notFound();
    const wrap = el("div", { class: "wrap codex" });
    wrap.append(
      el("nav", { class: "crumb", "aria-label": "Breadcrumb" },
        el("a", { href: "#/codex", text: "Codex" }),
        document.createTextNode(" / "),
        el("a", { href: "#/codex/" + rid, text: r.short }),
        document.createTextNode(" / "),
        el("span", { text: s.name })
      ),
      el("p", { class: "kicker", text: (r.exam ? r.exam + " · " : "") + (s.weight ? "Exam weight " + s.weight : "Study notes") }),
      el("h1", { text: s.name }),
      el("p", { class: "lede", text: sc.summary })
    );
    if (sc.learn) wrap.append(el("p", { class: "tiny" }, "Learning path: ", learnLink(sc.learn)));
    sc.topics.forEach((t, i) => {
      const art = el("article", { class: "card codex-topic", "aria-labelledby": "topic-" + i });
      const ul = el("ul", {});
      t.points.forEach((p) => ul.append(el("li", { text: p })));
      art.append(
        el("h2", { id: "topic-" + i, text: t.title }),
        ul,
        el("p", { class: "tiny" }, "Read on " + sourceName(t.learn.url) + ": ", learnLink(t.learn))
      );
      wrap.append(art);
    });
    const items = encounters(rid).filter((e) => e.section === sid);
    const next = items.find((e) => { const p = progressFor(e.id); return !(p && p.correct); }) || items[0];
    const secs = sectionsOf(rid);
    const k = secs.findIndex((x) => x.id === sid);
    const actions = el("div", { class: "actions" });
    if (next) actions.append(el("a", { class: "btn-primary", href: "#/quest/" + rid + "/" + next.id, text: "Practise this section (" + items.length + ")" }));
    if (k > 0) actions.append(el("a", { class: "btn-secondary", href: "#/codex/" + rid + "/" + secs[k - 1].id, text: "Previous section" }));
    if (k < secs.length - 1) actions.append(el("a", { class: "btn-secondary", href: "#/codex/" + rid + "/" + secs[k + 1].id, text: "Next section" }));
    wrap.append(actions);
    return wrap;
  }

  function renderQuest(rid, eid) {
    const r = realmById(rid);
    const e = encounterById(rid, eid);
    if (!r || !e) return notFound();
    save.last = { realmId: rid, encounterId: eid };
    persist();

    const list = encounters(rid);
    const idx = list.findIndex((x) => x.id === eid);
    const wrap = el("div", { class: "wrap" });
    wrap.append(
      el("nav", { class: "crumb", "aria-label": "Breadcrumb" },
        el("a", { href: "#/map", text: "Map" }),
        document.createTextNode(" / "),
        el("a", { href: "#/realm/" + rid, text: r.short }),
        document.createTextNode(" / "),
        el("span", { text: "Encounter " + (idx + 1) + " of " + list.length })
      )
    );
    const card = el("article", { class: "card", "aria-labelledby": "enc-title" });
    const heading = el("div", { class: "toolbar" },
      el("p", { class: "kicker", text: e.skill }),
      e.technical ? el("span", { class: "badge badge-tech", text: "More technical" }) : null
    );
    card.append(heading, el("h1", { id: "enc-title", text: e.title }));
    if (e.flavor) card.append(el("p", { class: "muted", text: e.flavor }));
    card.append(el("p", { class: "prompt", text: e.prompt }));
    card.append(renderQuestion(e));
    const actions = el("div", { class: "actions" });
    const submit = el("button", { class: "btn-primary", type: "button", id: "submit-answer", text: "Check answer" });
    submit.addEventListener("click", () => onSubmit(r, e, list, idx));
    actions.append(submit);
    card.append(actions);
    const resultHost = el("div", { id: "result-host" });
    card.append(resultHost);
    wrap.append(card);
    const lesson = lessonForEncounter(rid, e);
    if (lesson) {
      wrap.append(el("p", { class: "tiny codex-hint" }, "Read the lesson: ", el("a", { href: "#/learn/" + rid + "/" + lesson.id, text: lesson.title })));
    } else if (e.section && concepts(rid)) {
      wrap.append(el("p", { class: "tiny codex-hint" }, "Study notes: ", el("a", { href: "#/codex/" + rid + "/" + e.section, text: sectionName(rid, e.section) })));
    }

    if (ui.submitted && ui.encounterId === e.id) {
      submit.disabled = true;
      paintResult(e, ui.result, r, list, idx, resultHost);
      lockQuestion(e, card);
    }
    return wrap;
  }

  function optionId(enc, opt) { return "opt-" + enc.id + "-" + opt.id; }

  function renderQuestion(e) {
    if (e.type === "mc" || e.type === "tf" || e.type === "scenario") {
      const fs = el("fieldset", { class: "option-list" });
      fs.append(el("legend", { class: "visually-hidden", text: "Choose one answer" }));
      e.options.forEach((opt) => {
        const id = optionId(e, opt);
        const lab = el("label", { class: "option", for: id },
          el("input", { type: "radio", name: "answer", id: id, value: opt.id }),
          el("span", { text: opt.text })
        );
        fs.append(lab);
      });
      return fs;
    }
    if (e.type === "multi") {
      const fs = el("fieldset", { class: "option-list" });
      fs.append(el("legend", { class: "visually-hidden", text: "Select all that apply" }));
      e.options.forEach((opt) => {
        const id = optionId(e, opt);
        fs.append(el("label", { class: "option", for: id },
          el("input", { type: "checkbox", name: "answer", id: id, value: opt.id }),
          el("span", { text: opt.text })
        ));
      });
      return fs;
    }
    if (e.type === "match") return renderMatch(e);
    if (e.type === "rank") return renderRank(e);
    return el("p", { text: "This encounter type is not supported." });
  }

  function ensureRankOrder(e) {
    if (!ui.rankOrder || ui.encounterId !== e.id) {
      ui.rankOrder = e.options.map((o) => o.id);
      for (let i = ui.rankOrder.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [ui.rankOrder[i], ui.rankOrder[j]] = [ui.rankOrder[j], ui.rankOrder[i]];
      }
      ui.encounterId = e.id;
      ui.picked = null;
    }
  }

  function ensureMatchMap(e) {
    if (!ui.matchMap || ui.encounterId !== e.id) {
      ui.matchMap = {};
      ui.picked = null;
      ui.encounterId = e.id;
    }
  }

  function renderMatch(e) {
    ensureMatchMap(e);
    const wrap = el("div", { class: "match-board", id: "match-form" });
    const help = el("p", { class: "tiny muted", id: "match-help", text: "Drag a phrase onto a term, or tap a phrase and then a term. Keyboard: Tab, then Enter to pick or place. Escape cancels." });
    const rows = el("div", { class: "match-rows" });
    e.options.left.forEach((left) => {
      const rightId = ui.matchMap[left.id];
      const right = rightId && e.options.right.find((r) => r.id === rightId);
      const slot = el("div", {
        class: "match-slot" + (right ? " filled" : ""),
        tabindex: ui.submitted ? "-1" : "0",
        role: "button",
        "data-slot": left.id,
        "aria-label": right
          ? "Match for " + left.text + ": " + right.text + ". Activate to pick it up or replace it."
          : "Empty match for " + left.text + ". Drop or place a phrase here."
      });
      if (right) slot.append(matchChip(e, right));
      else slot.append(el("span", { class: "match-placeholder", text: "Drop or tap a phrase here" }));
      rows.append(el("div", { class: "match-pair" },
        el("div", { class: "match-term", text: left.text }),
        slot
      ));
    });
    const used = new Set(Object.values(ui.matchMap));
    const bank = el("div", { class: "match-bank", tabindex: ui.submitted ? "-1" : "0", "aria-label": "Phrase bank. Drop a phrase here to return it." });
    bank.append(el("p", { class: "kicker", text: "Phrases" }));
    const chips = el("div", { class: "match-chips" });
    e.options.right.forEach((right) => {
      if (!used.has(right.id)) chips.append(matchChip(e, right));
    });
    if (!chips.childElementCount) {
      chips.append(el("p", { class: "muted tiny", text: "Every phrase has been placed. Drag one off a term to move it." }));
    }
    bank.append(chips);
    wrap.append(bank, help, rows);
    if (!ui.submitted) bindMatchInteractions(wrap, e);
    return wrap;
  }

  function matchChip(e, right) {
    const chip = el("button", {
      type: "button",
      class: "match-chip" + (ui.picked === right.id ? " selected" : ""),
      "data-chip": right.id,
      "aria-pressed": ui.picked === right.id ? "true" : "false"
    }, right.text);
    if (ui.submitted) chip.disabled = true;
    return chip;
  }

  function placeMatch(e, leftId, rightId) {
    Object.keys(ui.matchMap).forEach((k) => {
      if (ui.matchMap[k] === rightId) delete ui.matchMap[k];
    });
    if (leftId) ui.matchMap[leftId] = rightId;
    ui.picked = null;
    announce(leftId ? "Placed a match." : "Returned a phrase to the bank.");
  }

  function unplaceMatch(rightId) {
    Object.keys(ui.matchMap).forEach((k) => {
      if (ui.matchMap[k] === rightId) delete ui.matchMap[k];
    });
    ui.picked = null;
  }

  function bindMatchInteractions(root, e) {
    let drag = null;
    const slotAt = (x, y) => {
      const node = document.elementFromPoint(x, y);
      if (node) {
        const slot = node.closest(".match-slot");
        if (slot && root.contains(slot)) return slot;
        const bank = node.closest(".match-bank");
        if (bank && root.contains(bank)) return bank;
      }
      const areas = $$(".match-slot, .match-bank", root);
      let best = null, bestDist = 48;
      areas.forEach((el) => {
        const r = el.getBoundingClientRect();
        const dx = Math.max(r.left - x, 0, x - r.right);
        const dy = Math.max(r.top - y, 0, y - r.bottom);
        const dist = Math.hypot(dx, dy);
        if (dist < bestDist) { bestDist = dist; best = el; }
      });
      return best;
    };
    const clearTargets = () => $$(".is-target", root).forEach((n) => n.classList.remove("is-target"));

    root.addEventListener("click", (ev) => {
      if (drag && drag.moved) return;
      const chip = ev.target.closest(".match-chip");
      const slot = ev.target.closest(".match-slot");
      const bank = ev.target.closest(".match-bank");
      if (slot && ui.picked) {
        placeMatch(e, slot.getAttribute("data-slot"), ui.picked);
        render();
        return;
      }
      if (chip) {
        const id = chip.getAttribute("data-chip");
        if (ui.picked === id) {
          if (chip.closest(".match-slot")) {
            unplaceMatch(id);
            render();
            return;
          }
          ui.picked = null;
        } else {
          ui.picked = id;
        }
        render();
        return;
      }
      if (bank && ui.picked && !ev.target.closest(".match-chip")) {
        unplaceMatch(ui.picked);
        render();
      }
    });

    root.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape") {
        ui.picked = null;
        render();
        return;
      }
      const chip = ev.target.closest && ev.target.closest(".match-chip");
      const slot = ev.target.classList && ev.target.classList.contains("match-slot") ? ev.target : null;
      const bank = ev.target.classList && ev.target.classList.contains("match-bank") ? ev.target : null;
      if ((ev.key === "Enter" || ev.key === " ") && chip) {
        ev.preventDefault();
        chip.click();
      } else if ((ev.key === "Enter" || ev.key === " ") && slot) {
        ev.preventDefault();
        if (ui.picked) {
          placeMatch(e, slot.getAttribute("data-slot"), ui.picked);
          render();
        } else if (slot.querySelector(".match-chip")) {
          slot.querySelector(".match-chip").click();
        }
      } else if ((ev.key === "Enter" || ev.key === " " || ev.key === "Backspace" || ev.key === "Delete") && bank && ui.picked) {
        ev.preventDefault();
        unplaceMatch(ui.picked);
        render();
      }
    });

    root.querySelectorAll(".match-chip").forEach((chip) => {
      chip.addEventListener("pointerdown", (ev) => {
        if (ev.button && ev.button !== 0) return;
        const rightId = chip.getAttribute("data-chip");
        const startX = ev.clientX, startY = ev.clientY;
        drag = { moved: false, rightId: rightId };
        const ghost = chip.cloneNode(true);
        ghost.classList.add("drag-ghost");
        ghost.style.left = "-9999px";
        const onMove = (e2) => {
          if (Math.hypot(e2.clientX - startX, e2.clientY - startY) > 6) {
            if (!drag.moved) {
              drag.moved = true;
              chip.classList.add("dragging");
              document.body.appendChild(ghost);
              try { chip.setPointerCapture(ev.pointerId); } catch (err) {}
            }
          }
          if (!drag.moved) return;
          ghost.style.left = (e2.clientX - 16) + "px";
          ghost.style.top = (e2.clientY - 16) + "px";
          clearTargets();
          const t = slotAt(e2.clientX, e2.clientY);
          if (t) t.classList.add("is-target");
        };
        const onUp = (e2) => {
          document.removeEventListener("pointermove", onMove);
          document.removeEventListener("pointerup", onUp);
          document.removeEventListener("pointercancel", onUp);
          if (ghost.parentNode) ghost.parentNode.removeChild(ghost);
          chip.classList.remove("dragging");
          clearTargets();
          if (drag && drag.moved) {
            const t = slotAt(e2.clientX, e2.clientY);
            if (t && t.classList.contains("match-slot")) placeMatch(e, t.getAttribute("data-slot"), rightId);
            else if (t && t.classList.contains("match-bank")) unplaceMatch(rightId);
            render();
          }
          setTimeout(function () { drag = null; }, 0);
        };
        document.addEventListener("pointermove", onMove);
        document.addEventListener("pointerup", onUp);
        document.addEventListener("pointercancel", onUp);
      });
    });
  }

  function renderRank(e) {
    ensureRankOrder(e);
    const wrap = el("div", { class: "rank-board" });
    wrap.append(el("p", { class: "tiny muted", text: "Drag the handle to reorder, or use the arrows. You can also tap one item and then another to move it. Keyboard: arrow keys when an item is focused." }));
    const list = el("ul", { class: "rank-list", id: "rank-list" });
    ui.rankOrder.forEach((id, index) => {
      const opt = e.options.find((o) => o.id === id);
      const up = el("button", { type: "button", "data-rank-move": "up", "data-index": String(index), "aria-label": "Move up: " + opt.text }, "▲");
      const down = el("button", { type: "button", "data-rank-move": "down", "data-index": String(index), "aria-label": "Move down: " + opt.text }, "▼");
      up.addEventListener("click", () => moveRank(e, index, -1));
      down.addEventListener("click", () => moveRank(e, index, 1));
      if (ui.submitted) { up.disabled = true; down.disabled = true; }
      const handle = el("button", { type: "button", class: "drag-handle", "data-handle": "1", "aria-label": "Drag to reorder: " + opt.text, tabindex: "-1" }, "↕");
      if (ui.submitted) handle.disabled = true;
      const item = el("li", {
        class: "rank-item" + (ui.picked === id ? " selected" : ""),
        "data-id": id,
        tabindex: ui.submitted ? "-1" : "0",
        "aria-label": "Position " + (index + 1) + " of " + ui.rankOrder.length + ": " + opt.text
      },
        handle,
        el("span", { class: "rank-text", text: (index + 1) + ". " + opt.text }),
        el("div", { class: "rank-btns" }, up, down)
      );
      list.append(item);
    });
    wrap.append(list);
    if (!ui.submitted) bindRankInteractions(list, e);
    return wrap;
  }

  function moveRank(e, index, dir) {
    if (ui.submitted) return;
    const next = index + dir;
    if (next < 0 || next >= ui.rankOrder.length) return;
    [ui.rankOrder[index], ui.rankOrder[next]] = [ui.rankOrder[next], ui.rankOrder[index]];
    ui.encounterId = e.id;
    const focusId = ui.rankOrder[next];
    render();
    const item = $(".rank-item[data-id=\"" + focusId + "\"]");
    if (item) item.focus();
  }

  function moveRankTo(e, from, to) {
    if (from === to || from < 0 || to < 0 || to >= ui.rankOrder.length) return;
    const item = ui.rankOrder.splice(from, 1)[0];
    ui.rankOrder.splice(to, 0, item);
    ui.picked = null;
    ui.encounterId = e.id;
  }

  function bindRankInteractions(list, e) {
    let drag = null;
    const itemAt = (y) => {
      const items = $$(".rank-item", list);
      for (let i = 0; i < items.length; i++) {
        const r = items[i].getBoundingClientRect();
        if (y < r.top + r.height / 2) return i;
      }
      return items.length - 1;
    };
    const syncDom = () => {
      ui.rankOrder = $$(".rank-item", list).map((n) => n.getAttribute("data-id"));
      $$(".rank-item", list).forEach((n, i) => {
        const opt = e.options.find((o) => o.id === n.getAttribute("data-id"));
        const text = n.querySelector(".rank-text");
        if (text && opt) text.textContent = (i + 1) + ". " + opt.text;
        n.setAttribute("aria-label", "Position " + (i + 1) + " of " + ui.rankOrder.length + ": " + (opt ? opt.text : ""));
        $$("[data-rank-move]", n).forEach((b) => b.setAttribute("data-index", String(i)));
      });
    };

    list.addEventListener("click", (ev) => {
      if (drag && drag.moved) return;
      if (ev.target.closest("button")) return;
      const item = ev.target.closest(".rank-item");
      if (!item) return;
      const id = item.getAttribute("data-id");
      if (!ui.picked) {
        ui.picked = id;
        render();
        return;
      }
      if (ui.picked === id) {
        ui.picked = null;
        render();
        return;
      }
      const from = ui.rankOrder.indexOf(ui.picked);
      const to = ui.rankOrder.indexOf(id);
      moveRankTo(e, from, to);
      render();
    });

    list.addEventListener("keydown", (ev) => {
      const item = ev.target.closest && ev.target.closest(".rank-item");
      if (!item || ev.target.closest("button[data-rank-move]")) return;
      const index = ui.rankOrder.indexOf(item.getAttribute("data-id"));
      if (ev.key === "ArrowUp") {
        ev.preventDefault();
        moveRank(e, index, -1);
      } else if (ev.key === "ArrowDown") {
        ev.preventDefault();
        moveRank(e, index, 1);
      }
    });

    list.querySelectorAll(".rank-item").forEach((item) => {
      const handle = item.querySelector(".drag-handle") || item;
      handle.addEventListener("pointerdown", (ev) => {
        if (ev.button && ev.button !== 0) return;
        const startX = ev.clientX, startY = ev.clientY;
        drag = { moved: false, id: item.getAttribute("data-id") };
        const onMove = (e2) => {
          if (Math.hypot(e2.clientX - startX, e2.clientY - startY) > 6) {
            if (!drag.moved) {
              drag.moved = true;
              item.classList.add("dragging");
              try { handle.setPointerCapture(ev.pointerId); } catch (err) {}
            }
          }
          if (!drag.moved) return;
          const to = itemAt(e2.clientY);
          const items = $$(".rank-item", list);
          const target = items[to];
          if (target && target !== item) {
            const from = items.indexOf(item);
            if (from < to) list.insertBefore(item, target.nextSibling);
            else list.insertBefore(item, target);
            syncDom();
          }
        };
        const onUp = () => {
          document.removeEventListener("pointermove", onMove);
          document.removeEventListener("pointerup", onUp);
          document.removeEventListener("pointercancel", onUp);
          item.classList.remove("dragging");
          if (drag && drag.moved) {
            syncDom();
            ui.picked = null;
            announce("List reordered.");
          }
          setTimeout(function () { drag = null; }, 0);
        };
        document.addEventListener("pointermove", onMove);
        document.addEventListener("pointerup", onUp);
        document.addEventListener("pointercancel", onUp);
      });
    });
  }


  function readAnswer(e) {
    if (e.type === "mc" || e.type === "tf" || e.type === "scenario") {
      const picked = $("input[name=answer]:checked");
      return picked ? picked.value : null;
    }
    if (e.type === "multi") {
      return $$("input[name=answer]:checked").map((i) => i.value);
    }
    if (e.type === "match") {
      ensureMatchMap(e);
      const out = {};
      let complete = true;
      e.options.left.forEach((left) => {
        if (!ui.matchMap[left.id]) complete = false;
        else out[left.id] = ui.matchMap[left.id];
      });
      return complete ? out : null;
    }
    if (e.type === "rank") return ui.rankOrder && ui.rankOrder.slice();
    return null;
  }

  function isCorrect(e, value) {
    if (value == null) return false;
    if (e.type === "mc" || e.type === "tf" || e.type === "scenario") return value === e.answer;
    if (e.type === "multi") {
      const a = new Set(e.answer);
      const b = new Set(value);
      if (a.size !== b.size) return false;
      for (const x of a) if (!b.has(x)) return false;
      return true;
    }
    if (e.type === "match") {
      return e.options.left.every((left) => value[left.id] === e.answer[left.id]);
    }
    if (e.type === "rank") {
      return value.length === e.answer.length && value.every((id, i) => id === e.answer[i]);
    }
    return false;
  }

  function onSubmit(r, e, list, idx) {
    const value = readAnswer(e);
    if (value == null || (Array.isArray(value) && value.length === 0)) {
      announce("Please choose an answer before checking.");
      const first = $("input, .match-chip, .match-slot, .rank-item, button[data-rank-move]");
      if (first) first.focus();
      return;
    }
    const correct = isCorrect(e, value);
    recordAttempt(r, e, correct);
    ui.submitted = true;
    ui.result = { correct: correct, value: value };
    ui.encounterId = e.id;
    render();
    const host = $("#result-host");
    if (host) host.focus();
  }

  function recordAttempt(r, e, correct) {
    const prev = save.progress[e.id] || { attempts: 0, correct: false, firstCorrect: false };
    prev.attempts += 1;
    if (correct && !prev.correct) {
      const first = prev.attempts === 1;
      prev.correct = true;
      prev.firstCorrect = first;
      save.xp += first ? meta().xp.correctFirst : meta().xp.correctRetry;
    }
    prev.lastCorrect = correct;
    prev.at = new Date().toISOString();
    save.progress[e.id] = prev;

    const st = realmStats(r.id);
    if (st.complete && !save.realmBonus[r.id]) {
      save.realmBonus[r.id] = { explorer: true, champion: st.champion, at: prev.at };
      save.xp += meta().xp.realmBonus;
      addJournal("You completed " + r.name + " and earned the Explorer badge." + (st.champion ? " Every encounter was correct — Champion." : ""));
    } else if (st.champion && save.realmBonus[r.id] && !save.realmBonus[r.id].champion) {
      save.realmBonus[r.id].champion = true;
      addJournal("You earned the Champion badge in " + r.name + " by answering every encounter correctly.");
    }
    persist();
  }

  function lockQuestion(e, root) {
    $$("input, select, button[data-rank-move], .drag-handle, .match-chip", root).forEach((n) => { n.disabled = true; });
    if (e.type === "mc" || e.type === "tf" || e.type === "scenario" || e.type === "multi") {
      const correctSet = new Set(e.type === "multi" ? e.answer : [e.answer]);
      const chosen = new Set();
      if (ui.result && ui.result.value != null) {
        if (Array.isArray(ui.result.value)) ui.result.value.forEach((v) => chosen.add(v));
        else chosen.add(ui.result.value);
      }
      $$(".option", root).forEach((lab) => {
        const input = $("input", lab);
        lab.classList.add("disabled");
        if (correctSet.has(input.value)) lab.classList.add("correct");
        else if (chosen.has(input.value)) lab.classList.add("wrong");
      });
    }
    if (e.type === "match" && ui.result && ui.result.value) {
      e.options.left.forEach((left) => {
        const slot = root.querySelector('[data-slot="' + left.id + '"]');
        if (!slot) return;
        slot.classList.add(ui.result.value[left.id] === e.answer[left.id] ? "correct" : "wrong");
      });
    }
  }

  function paintResult(e, result, r, list, idx, host) {
    host = host || $("#result-host");
    if (!host || !result) return;
    host.tabIndex = -1;
    host.innerHTML = "";
    const box = el("div", { class: "result " + (result.correct ? "ok" : "bad"), role: "status" });
    box.append(
      el("h2", { text: result.correct ? "Correct" : "Not quite" }),
      el("p", { text: e.explanation })
    );
    if (!result.correct) box.append(el("p", { class: "tiny", text: "You can try this encounter again, or go on and come back later." }));
    const lesson = lessonForEncounter(r.id, e);
    if (lesson) {
      box.append(el("p", { class: "tiny" }, el("a", { href: "#/learn/" + r.id + "/" + lesson.id, text: "Read the lesson: " + lesson.title })));
    }
    if (e.learn && e.learn.url) {
      box.append(el("a", { class: "learn-link", href: e.learn.url, target: "_blank", rel: "noopener noreferrer", text: sourceName(e.learn.url) + ": " + e.learn.title }));
    }
    const nav = el("div", { class: "actions" });
    if (!result.correct) {
      const retry = el("button", { class: "btn-secondary", type: "button", text: "Try again" });
      retry.addEventListener("click", () => { ui.submitted = false; ui.result = null; ui.rankOrder = null; ui.matchMap = null; ui.picked = null; render(); });
      nav.append(retry);
    }
    const next = list[idx + 1];
    if (next) nav.append(el("a", { class: "btn-primary", href: "#/quest/" + r.id + "/" + next.id, text: "Next encounter" }));
    else nav.append(el("a", { class: "btn-primary", href: "#/realm/" + r.id, text: "Back to the realm" }));
    box.append(nav);
    host.append(box);
  }

  function renderJournal() {
    const wrap = el("div", { class: "wrap" });
    const lv = levelFor(save.xp);
    wrap.append(
      el("p", { class: "kicker", text: "Party journal" }),
      el("h1", { text: "Progress" }),
      el("p", { class: "lede", text: (save.classId && classById(save.classId) ? "You travel as a " + classById(save.classId).name + ". " : "") + "Your notes and badges are stored in this browser, not on a server." })
    );
    const stats = el("div", { class: "stat-row" },
      el("div", { class: "stat" }, el("b", { text: String(save.xp) }), el("span", { text: "Experience" })),
      el("div", { class: "stat" }, el("b", { text: lv.current.name }), el("span", { text: lv.next ? "Next: " + lv.next.name + " at " + lv.next.xp + " XP" : "Highest rank" }))
    );
    let tried = 0, correct = 0, total = 0;
    for (const r of realms()) {
      const st = realmStats(r.id);
      tried += st.attempted; correct += st.correct; total += st.total;
    }
    stats.append(el("div", { class: "stat" }, el("b", { text: correct + " / " + total }), el("span", { text: "Correct answers (" + tried + " tried)" })));
    wrap.append(stats);

    const badges = el("section", { "aria-labelledby": "badges-title" });
    badges.append(el("h2", { id: "badges-title", text: "Realm badges" }));
    const row = el("div", { class: "stat-row" });
    for (const r of realms()) {
      const st = realmStats(r.id);
      const label = st.champion ? "Champion" : st.complete ? "Explorer" : "Not yet earned";
      const seal = el("div", { class: "badge-seal" + (st.complete ? "" : " off"), title: r.name + " — " + label },
        el("span", { text: r.short + " · " + label })
      );
      row.append(el("div", { class: "stat" }, seal, el("p", { class: "tiny", text: st.correct + " / " + st.total + " correct" })));
    }
    badges.append(row);
    wrap.append(badges);

    const log = el("section", { "aria-labelledby": "log-title" });
    log.append(el("h2", { id: "log-title", text: "Recent notes" }));
    if (!save.journal.length) log.append(el("p", { class: "muted", text: "No journal entries yet. Choose a class and complete an encounter to begin the record." }));
    else {
      const ul = el("ol");
      save.journal.forEach((j) => {
        const when = formatTime(j.t);
        ul.append(el("li", {}, el("strong", { text: when + " — " }), document.createTextNode(j.text)));
      });
      log.append(ul);
    }
    wrap.append(log);

    const danger = el("div", { class: "actions" });
    const reset = el("button", { class: "btn-ghost", type: "button", id: "reset-progress", text: "Reset all progress" });
    reset.addEventListener("click", onReset);
    danger.append(reset, el("a", { class: "btn-secondary", href: "#/map", text: "Back to the map" }));
    wrap.append(danger);
    return wrap;
  }

  function formatTime(iso) {
    try {
      const d = new Date(iso);
      return d.toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" });
    } catch (e) { return iso; }
  }

  function onReset() {
    if (!confirm("This will clear your class, XP, badges, and answers from this browser. Continue?")) return;
    save = CloudQuestStorage.reset();
    ui = { submitted: false, result: null, rankOrder: null, draft: null };
    go("#/");
  }

  function renderAbout() {
    const wrap = el("div", { class: "wrap" });
    wrap.append(
      el("h1", { text: "About Cloud Quest" }),
      el("p", { class: "lede", text: "A static, self-hostable learning app for beginners and for public workshops such as Pleven AI Days. It runs in the browser, works offline after the first load, and never sends your progress to a server." }),
      el("div", { class: "disclaimer" },
        el("p", { text: "Cloud Quest is unofficial and is not affiliated with, endorsed by, or sponsored by Microsoft, Google, or Amazon Web Services. Microsoft, Azure, Microsoft Foundry, Microsoft Entra, Google Cloud, Gemini, Agent Development Kit, AWS, Amazon Bedrock, and the names of exams and services are trademarks of their respective owners." }),
        el("p", { text: "Questions, explanations, and Codex notes are original practice material written for study. They are not copied from Microsoft Learn, Google or AWS documentation, official practice assessments, or third-party question banks, and they are not a dump of any exam." })
      ),
      el("h2", { text: "The Codex" }),
      el("p", {}, "Each realm has short study notes, grouped by the sections of its study guide (or by topic for the theory realms), with links to the official pages they summarise. ", el("a", { href: "#/codex", text: "Open the Codex" }), document.createTextNode(".")),
      el("h2", { text: "What the realms cover" }),
      el("ul", {},
        el("li", { text: "The Cloud Commons — general cloud theory: service types, shared responsibility, cost models, and the usual benefits of the cloud." }),
        el("li", { text: "The Arcane Grove — general AI theory: machine learning, generative and agentic systems, prompts, tokens, hallucinations, and responsible use." }),
        el("li", { text: "The Azure Citadel — Exam AZ-900, following the skills measured as of 20 July 2026." }),
        el("li", { text: "The Foundry of Minds — Exam AI-901 (which replaced AI-900), following the skills measured as of 15 April 2026. Foundry implementation is taught conceptually; more technical items are marked." })
      ),
      el("p", {},
        "Official outlines: ",
        el("a", { href: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-900", target: "_blank", rel: "noopener noreferrer", text: "AZ-900 study guide" }),
        document.createTextNode(" and "),
        el("a", { href: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-901", target: "_blank", rel: "noopener noreferrer", text: "AI-901 study guide" }),
        document.createTextNode(".")
      ),
      el("h2", { text: "Privacy" }),
      el("p", { text: "Progress is saved in your browser's localStorage. There is no account, no analytics, and no network call except when you follow an official documentation link or when the page itself is first loaded (and cached for offline use)." }),
      el("p", {}, el("a", { class: "btn-secondary", href: "#/map", text: "Return to the map" }))
    );
    return wrap;
  }

  function notFound() {
    const wrap = el("div", { class: "wrap" });
    wrap.append(
      el("h1", { text: "This path is not on the map" }),
      el("p", { text: "That link does not match a realm or encounter." }),
      el("a", { class: "btn-primary", href: "#/map", text: "Back to the map" })
    );
    return wrap;
  }

  function announce(msg) {
    const live = $("#live");
    if (live) live.textContent = msg;
  }

  function markLessonRead(rid, id) {
    if (!save.lessons) save.lessons = {};
    const key = lessonKey(rid, id);
    if (!save.lessons[key] || !save.lessons[key].read) {
      save.lessons[key] = { read: true, at: new Date().toISOString() };
      persist();
    }
  }

  function lessonDiagram(kind) {
    const fig = el("figure", { class: "lesson-diagram" });
    const svg = svgNs("svg", { viewBox: "0 0 640 220", role: "img" });
    function box(x, y, w, h, label, fill) {
      svg.append(svgNs("rect", { x, y, width: w, height: h, rx: "10", fill: fill || "#f4e7c3", stroke: "#7a5610", "stroke-width": "1.5" }));
      svg.append(svgNs("text", { x: x + w / 2, y: y + h / 2 + 5, "text-anchor": "middle", fill: "#1c1710", "font-size": "13", "font-family": "Atkinson Hyperlegible, sans-serif" }, document.createTextNode(label)));
    }
    function arrow(x1, y1, x2, y2) {
      svg.append(svgNs("line", { x1, y1, x2, y2, stroke: "#7a5610", "stroke-width": "2" }));
    }
    if (kind === "shared-responsibility") {
      svg.setAttribute("aria-label", "Shared responsibility: provider owns the physical plant; customer always owns data, devices, and accounts.");
      box(20, 30, 180, 50, "Physical plant", "#d7e6ef");
      box(230, 30, 180, 50, "OS / platform", "#f0dfb8");
      box(440, 30, 180, 50, "Data and access", "#dce8d4");
      svg.append(svgNs("text", { x: "20", y: "120", fill: "currentColor", "font-size": "14" }, document.createTextNode("Provider always: datacenter, physical network, hosts")));
      svg.append(svgNs("text", { x: "20", y: "148", fill: "currentColor", "font-size": "14" }, document.createTextNode("You always: data, devices, accounts and identities")));
      svg.append(svgNs("text", { x: "20", y: "176", fill: "currentColor", "font-size": "14" }, document.createTextNode("The middle moves from you to the provider: IaaS → PaaS → SaaS")));
    } else if (kind === "azure-hierarchy") {
      svg.setAttribute("aria-label", "Azure hierarchy: management group, subscription, resource group, resource.");
      box(220, 16, 200, 36, "Management group");
      box(220, 68, 200, 36, "Subscription");
      box(220, 120, 200, 36, "Resource group");
      box(220, 172, 200, 36, "Resource");
      arrow(320, 52, 320, 68); arrow(320, 104, 320, 120); arrow(320, 156, 320, 172);
    } else if (kind === "rag-pipeline") {
      svg.setAttribute("aria-label", "RAG pipeline: prepare, retrieve, generate.");
      box(16, 80, 130, 50, "Documents");
      box(176, 80, 130, 50, "Index / vectors");
      box(336, 80, 130, 50, "Retrieve chunks");
      box(496, 80, 128, 50, "Generate + cite");
      arrow(146, 105, 176, 105); arrow(306, 105, 336, 105); arrow(466, 105, 496, 105);
    } else if (kind === "agent-loop") {
      svg.setAttribute("aria-label", "Agent tool-calling loop: model, tool, result, answer or stop.");
      box(40, 80, 120, 50, "Model");
      box(200, 80, 120, 50, "Call tool?");
      box(360, 80, 120, 50, "Tool result");
      box(520, 80, 100, 50, "Answer");
      arrow(160, 105, 200, 105); arrow(320, 105, 360, 105); arrow(480, 105, 520, 105);
      svg.append(svgNs("text", { x: "200", y: "160", fill: "currentColor", "font-size": "13" }, document.createTextNode("Loop until the goal is met or a stop condition fires")));
    } else {
      return null;
    }
    fig.append(svg);
    return fig;
  }

  function learnSearchForm(query) {
    const form = el("form", { class: "learn-search", role: "search" });
    const input = el("input", { type: "search", name: "q", value: query || "", placeholder: "Search lessons", "aria-label": "Search lessons" });
    const btn = el("button", { class: "btn-secondary", type: "submit", text: "Search" });
    form.append(input, btn);
    form.addEventListener("submit", (ev) => {
      ev.preventDefault();
      const q = (input.value || "").trim();
      go(q ? "#/learn/search/" + encodeURIComponent(q) : "#/learn");
    });
    return form;
  }

  function renderLearn(rid, lessonId) {
    if (!rid) return renderLearnHome();
    const pack = lessonPack(rid);
    const r = realmById(rid);
    if (!pack || !r) return notFound();
    if (lessonId) return renderLesson(r, pack, lessonId);
    return renderLearnToc(r, pack);
  }

  function renderLearnHome() {
    const wrap = el("div", { class: "wrap learn" });
    wrap.append(
      el("p", { class: "kicker", text: "Learn" }),
      el("h1", { text: "Lessons for every realm" }),
      el("p", { class: "lede", text: "Detailed, original explanations organised by the official outline. Read a lesson, then practise the matching encounters. Progress stays in this browser." }),
      learnSearchForm("")
    );
    const grid = el("div", { class: "codex-grid" });
    realms().forEach((r) => {
      const pack = lessonPack(r.id);
      if (!pack) return;
      const read = lessonsOf(r.id).filter((l) => lessonRead(r.id, l.id)).length;
      grid.append(el("a", { class: "codex-card accent-" + r.accent, href: "#/learn/" + r.id },
        el("p", { class: "kicker", text: r.exam || "Open theory" }),
        el("h2", { text: r.name }),
        el("p", { class: "muted", text: pack.outline.skillsAsOf }),
        el("p", { class: "tiny", text: pack.outline.objectives.length + " objectives · " + read + " lessons read" })
      ));
    });
    wrap.append(grid);
    return wrap;
  }

  function renderLearnToc(r, pack) {
    const wrap = el("div", { class: "wrap learn" });
    wrap.append(
      el("nav", { class: "crumb", "aria-label": "Breadcrumb" },
        el("a", { href: "#/learn", text: "Learn" }), document.createTextNode(" / "), el("span", { text: r.short })),
      el("p", { class: "kicker", text: (r.exam ? r.exam + " · " : "") + pack.outline.skillsAsOf }),
      el("h1", { text: pack.outline.name }),
      el("p", { class: "lede", text: pack.outline.note || "" }),
      el("p", { class: "tiny" }, "Official outline: ", el("a", { href: pack.outline.guide, target: "_blank", rel: "noopener noreferrer", text: pack.outline.guideLabel || "Study guide" })),
      learnSearchForm("")
    );
    pack.outline.domains.forEach((d) => {
      const lessons = lessonsOf(r.id).filter((l) => l.domainId === d.id && !l.background);
      const block = el("section", { class: "learn-domain" });
      block.append(el("h2", { text: d.name + (d.weight ? " · " + d.weight : "") }));
      const ol = el("ol", { class: "learn-toc" });
      lessons.forEach((les) => {
        const st = objectiveProgress(r.id, les);
        const flags = (st.read ? "Read" : "Unread") + " · " + (st.practised ? "Practised" : "Not practised") + (st.total ? " · " + st.correct + "/" + st.total + " correct" : "");
        ol.append(el("li", {},
          el("a", { href: "#/learn/" + r.id + "/" + les.id, text: les.title }),
          el("span", { class: "muted tiny", text: " — " + les.objective }),
          el("div", { class: "tiny muted", text: flags })
        ));
      });
      block.append(ol);
      wrap.append(block);
    });
    const extra = lessonsOf(r.id).filter((l) => l.background);
    if (extra.length) {
      const block = el("section", { class: "learn-domain" });
      block.append(el("h2", { text: "Background topics from the learning path" }));
      const ol = el("ol", { class: "learn-toc" });
      extra.forEach((les) => {
        ol.append(el("li", {}, el("a", { href: "#/learn/" + r.id + "/" + les.id, text: les.title })));
      });
      block.append(ol);
      wrap.append(block);
    }
    wrap.append(el("div", { class: "actions" },
      el("a", { class: "btn-primary", href: "#/realm/" + r.id, text: "Practise " + r.short }),
      el("a", { class: "btn-secondary", href: "#/learn", text: "All realms" })
    ));
    return wrap;
  }

  function renderLesson(r, pack, lessonId) {
    const les = lessonById(r.id, lessonId);
    if (!les) return notFound();
    markLessonRead(r.id, les.id);
    const st = objectiveProgress(r.id, les);
    const wrap = el("article", { class: "wrap learn lesson-page" });
    wrap.append(
      el("nav", { class: "crumb", "aria-label": "Breadcrumb" },
        el("a", { href: "#/learn", text: "Learn" }), document.createTextNode(" / "),
        el("a", { href: "#/learn/" + r.id, text: r.short }), document.createTextNode(" / "),
        el("span", { text: les.title })),
      el("p", { class: "kicker", text: (r.exam ? r.exam + " · " : "") + (les.background ? "Background topic" : les.objective) }),
      el("h1", { text: les.title }),
      el("p", { class: "muted tiny", text: (st.read ? "Read" : "Unread") + " · " + (st.practised ? "Practised" : "Not practised") + (st.total ? " · score " + st.correct + "/" + st.total : "") })
    );
    const toc = el("nav", { class: "lesson-side", "aria-label": "On this page" });
    toc.append(el("p", { class: "kicker", text: "On this page" }));
    [["explain", "Explanation"], ["why", "Why it matters"], ["terms", "Key terms"], ["relate", "How the pieces relate"], ["example", "Scenario"], ["compare", "Comparison"], ["traps", "Learning points"], ["remember", "Remember this"], ["sources", "Official sources"]].forEach(([id, label]) => {
      if (id === "compare" && !les.compare) return;
      toc.append(el("a", { href: "#/learn/" + r.id + "/" + les.id, text: label, onclick: null }));
      const a = toc.lastChild;
      a.addEventListener("click", (ev) => { ev.preventDefault(); const n = document.getElementById(id); if (n) n.scrollIntoView({ behavior: "smooth" }); });
    });
    const body = el("div", { class: "lesson-body" });
    const explain = el("section", { id: "explain" });
    explain.append(el("h2", { text: "Explanation" }));
    (les.explain || []).forEach((p) => explain.append(el("p", { text: p })));
    if (les.diagram) {
      const d = lessonDiagram(les.diagram);
      if (d) explain.append(d);
    }
    body.append(explain);
    body.append(el("section", { id: "why" }, el("h2", { text: "Why it matters" }), el("p", { text: les.why })));
    const terms = el("section", { id: "terms" });
    terms.append(el("h2", { text: "Key terms" }));
    const dl = el("dl", { class: "lesson-terms" });
    (les.terms || []).forEach((t) => { dl.append(el("dt", { text: t.term }), el("dd", { text: t.meaning })); });
    terms.append(dl);
    body.append(terms);
    const relate = el("section", { id: "relate" });
    relate.append(el("h2", { text: "How the pieces relate" }));
    const rul = el("ul");
    (les.relate || []).forEach((p) => rul.append(el("li", { text: p })));
    relate.append(rul);
    body.append(relate);
    body.append(el("section", { id: "example" }, el("h2", { text: les.example.title || "Scenario" }), el("p", { text: les.example.body })));
    if (les.compare) {
      const sec = el("section", { id: "compare" });
      sec.append(el("h2", { text: les.compare.caption || "Comparison" }));
      const table = el("table", { class: "lesson-table" });
      const thead = el("thead");
      const hr = el("tr");
      (les.compare.headers || []).forEach((h) => hr.append(el("th", { text: h })));
      thead.append(hr);
      const tb = el("tbody");
      (les.compare.rows || []).forEach((row) => {
        const tr = el("tr");
        row.forEach((c) => tr.append(el("td", { text: c })));
        tb.append(tr);
      });
      table.append(thead, tb);
      sec.append(table);
      body.append(sec);
    }
    const traps = el("section", { id: "traps" });
    traps.append(el("h2", { text: "Learning points and exam traps" }));
    const tul = el("ul");
    (les.traps || []).forEach((p) => tul.append(el("li", { text: p })));
    traps.append(tul);
    body.append(traps);
    const rem = el("section", { id: "remember", class: "notice" });
    rem.append(el("h2", { text: "Remember this" }));
    const remul = el("ul");
    (les.remember || []).forEach((p) => remul.append(el("li", { text: p })));
    rem.append(remul);
    body.append(rem);
    const src = el("section", { id: "sources" });
    src.append(el("h2", { text: "Official sources" }));
    const sul = el("ul");
    (les.sources || []).forEach((s) => sul.append(el("li", {}, el("a", { href: s.url, target: "_blank", rel: "noopener noreferrer", text: s.title }))));
    src.append(sul);
    body.append(src);
    const layout = el("div", { class: "lesson-layout" });
    layout.append(toc, body);
    wrap.append(layout);
    const actions = el("div", { class: "actions" });
    const firstQ = (les.encounterIds || [])[0];
    if (firstQ) actions.append(el("a", { class: "btn-primary", href: "#/quest/" + r.id + "/" + firstQ, text: "Practise this objective" }));
    else actions.append(el("a", { class: "btn-primary", href: "#/realm/" + r.id, text: "Practise this realm" }));
    const ids = lessonsOf(r.id).map((l) => l.id);
    const k = ids.indexOf(les.id);
    if (k > 0) actions.append(el("a", { class: "btn-secondary", href: "#/learn/" + r.id + "/" + ids[k - 1], text: "Previous lesson" }));
    if (k < ids.length - 1) actions.append(el("a", { class: "btn-secondary", href: "#/learn/" + r.id + "/" + ids[k + 1], text: "Next lesson" }));
    actions.append(el("button", { class: "btn-ghost", type: "button", text: "Print this lesson", onclick: () => window.print() }));
    wrap.append(actions);
    return wrap;
  }

  function renderLearnSearch(query) {
    const wrap = el("div", { class: "wrap learn" });
    wrap.append(
      el("p", { class: "kicker", text: "Learn" }),
      el("h1", { text: "Search lessons" }),
      learnSearchForm(query || "")
    );
    const q = (query || "").trim().toLowerCase();
    if (!q) {
      wrap.append(el("p", { class: "muted", text: "Type a term such as shared responsibility, RAG, or Entra ID." }));
      return wrap;
    }
    const hits = [];
    realms().forEach((r) => {
      lessonsOf(r.id).forEach((les) => {
        const blob = [les.title, les.objective, les.why, (les.explain || []).join(" "), (les.terms || []).map((t) => t.term + " " + t.meaning).join(" "), (les.remember || []).join(" ")].join(" ").toLowerCase();
        if (blob.indexOf(q) >= 0) hits.push({ r, les });
      });
    });
    wrap.append(el("p", { class: "muted", text: hits.length + " lesson" + (hits.length === 1 ? "" : "s") + " match “" + query + "”." }));
    const ol = el("ol", { class: "learn-toc" });
    hits.forEach(({ r, les }) => {
      ol.append(el("li", {},
        el("a", { href: "#/learn/" + r.id + "/" + les.id, text: les.title }),
        el("span", { class: "muted tiny", text: " · " + r.short + " · " + les.objective })
      ));
    });
    wrap.append(ol);
    return wrap;
  }

  function render() {
    applyTheme();
    updateChrome();
    const app = $("#app");
    if (!app) return;
    const next = parseHash();
    const pathChanged = JSON.stringify(next) !== JSON.stringify(route);
    if (pathChanged) {
      route = next;
      ui = { submitted: false, result: null, rankOrder: null, matchMap: null, picked: null, draft: null, encounterId: null };
      window.scrollTo(0, 0);
    }
    // Leaving a quest mid-answer should not keep a stale result for a different item.
    if (route.name === "quest" && ui.encounterId && ui.encounterId !== route.encounterId) {
      ui = { submitted: false, result: null, rankOrder: null, matchMap: null, picked: null, draft: null, encounterId: null };
    }
    let view;
    if (route.name === "map") view = renderMap();
    else if (route.name === "journal") view = renderJournal();
    else if (route.name === "about") view = renderAbout();
    else if (route.name === "realm") view = renderRealm(route.realmId);
    else if (route.name === "quest") view = renderQuest(route.realmId, route.encounterId);
    else if (route.name === "codex") view = renderCodex(route.realmId, route.sectionId);
    else if (route.name === "learn") view = renderLearn(route.realmId, route.lessonId);
    else if (route.name === "learn-search") view = renderLearnSearch(route.query);
    else view = renderHome();
    app.innerHTML = "";
    app.append(view);

    const path = location.hash || "#/";
    if (path !== lastFocusedPath) {
      lastFocusedPath = path;
      const heading = $("h1", app);
      if (heading) {
        heading.setAttribute("tabindex", "-1");
        heading.focus({ preventScroll: true });
      }
    }
  }

  function onTheme() {
    save.theme = save.theme === "dark" ? "light" : "dark";
    persist();
    applyTheme();
  }

  function init() {
    applyTheme();
    $("#theme-toggle") && $("#theme-toggle").addEventListener("click", onTheme);
    window.addEventListener("hashchange", render);
    render();
    if ("serviceWorker" in navigator) {
      const ok = location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1";
      if (ok) {
        navigator.serviceWorker.register("./sw.js");
      }
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
