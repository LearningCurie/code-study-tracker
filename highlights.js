// Select text on any study page and choose Highlight. Highlights are saved with progress.js, so they sync to every
// device with the same Google sign-in, and show up again inline, in each topic's recap and in the Highlights panel.
(function () {
  "use strict";
  if (window.top !== window.self || !window.StudyProgress || !document.body) return;

  const PAGE = ((location.pathname.split("/").pop() || "index.html").replace(/\.html?$/i, "") || "index").toLowerCase();
  if (!/^[a-z0-9][a-z0-9-]{0,62}$/.test(PAGE)) return;
  const PAGE_TITLE = clip(document.title.split(" | ")[0], 200);
  const MAX_QUOTE = 3000;
  const CONTEXT = 48;
  // Text in these elements is never highlighted, and is left out when highlights are matched to the page text.
  // annotation holds a formula's hidden TeX source; only the visible formula text counts.
  const SKIP = "script,style,noscript,textarea,input,select,button,svg,nav,annotation,annotation-xml,.katex-mathml,.hl-ui,.appbar,.cloud-bar,.ctl,.foot";
  const ITEM = ".it[data-id],.pr[data-id]";
  const MARK = "mark.study-hl";

  function clip(text, max) {
    const t = String(text).replace(/\s+/g, " ").trim();
    return t.length > max ? t.slice(0, max - 1) + "…" : t;
  }
  const markSelector = id => `${MARK}[data-hl="${CSS.escape(id)}"]`;
  // randomUUID needs a secure context; pages opened from disk still get a random ID.
  const newId = () => crypto.randomUUID ? crypto.randomUUID()
    : [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, "0")).join("");
  const pageHref = (page, id) => "./" + page + ".html" + (id ? "#hl=" + encodeURIComponent(id) : "");
  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  // ---------- anchoring: a highlight is its exact text plus a little context, inside a stable container ----------
  // Lessons are rendered and re-rendered lazily, so highlights are matched by text rather than by DOM position.
  function scopeOf(node) {
    const start = node.nodeType === 1 ? node : node.parentElement;
    const item = start && start.closest(ITEM);
    if (item && item.dataset.id.length <= 120) return { key: (item.classList.contains("pr") ? "pr:" : "it:") + item.dataset.id, el: item };
    const mod = start && start.closest(".mod[data-k]");
    if (mod && mod.dataset.k.length <= 120) return { key: "mod:" + mod.dataset.k, el: mod };
    const withId = start && start.closest("[id]");
    if (withId && withId !== document.body && withId.id.length <= 120) return { key: "id:" + withId.id, el: withId };
    return { key: "body", el: document.body };
  }
  function findScope(key) {
    const at = key.indexOf(":"), kind = at < 0 ? key : key.slice(0, at), value = key.slice(at + 1);
    if (kind === "it" || kind === "pr") return document.querySelector(`.${kind}[data-id="${CSS.escape(value)}"]`);
    if (kind === "mod") return document.querySelector(`.mod[data-k="${CSS.escape(value)}"]`);
    if (kind === "id") return document.getElementById(value);
    return kind === "body" ? document.body : null;
  }
  function topicOf(node) {
    const start = node.nodeType === 1 ? node : node.parentElement;
    const mod = start && start.closest(".mod[data-k]");
    if (!mod) return { topic: "", topicTitle: "" };
    const heading = mod.querySelector(":scope > summary h2, :scope > summary h3");
    return { topic: mod.dataset.k.slice(0, 200), topicTitle: clip(heading ? heading.textContent : mod.dataset.k, 200) };
  }
  function flatten(root) {
    const nodes = [], starts = [];
    let text = "";
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: n => n.parentElement && !n.parentElement.closest(SKIP) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT
    });
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      nodes.push(n);
      starts.push(text.length);
      text += n.data;
    }
    return { nodes, starts, text };
  }
  function rangeOffsets(range, flat) {
    let start = -1, end = -1;
    flat.nodes.forEach((n, i) => {
      if (!range.intersectsNode(n)) return;
      const a = flat.starts[i] + (n === range.startContainer ? range.startOffset : 0);
      const b = flat.starts[i] + (n === range.endContainer ? range.endOffset : n.data.length);
      if (start < 0) start = a;
      end = b;
    });
    while (start >= 0 && start < end && /\s/.test(flat.text[start])) start++;
    while (end > start && /\s/.test(flat.text[end - 1])) end--;
    return start >= 0 && start < end ? [start, end] : null;
  }
  function overlap(a, b, fromEnd) {
    let n = 0;
    const max = Math.min(a.length, b.length);
    while (n < max && (fromEnd ? a[a.length - 1 - n] === b[b.length - 1 - n] : a[n] === b[n])) n++;
    return n;
  }
  // Picks the occurrence whose surrounding text best matches what was there when it was highlighted.
  function locate(h, text) {
    let best = -1, bestScore = -1;
    for (let i = text.indexOf(h.exact); i >= 0; i = text.indexOf(h.exact, i + 1)) {
      const end = i + h.exact.length;
      const score = overlap(text.slice(Math.max(0, i - h.prefix.length), i), h.prefix, true) +
        overlap(text.slice(end, end + h.suffix.length), h.suffix, false);
      if (score > bestScore || (score === bestScore && Math.abs(i - h.start) < Math.abs(best - h.start))) {
        best = i;
        bestScore = score;
      }
    }
    return best;
  }
  function wrap(flat, start, end, id) {
    flat.nodes.forEach((n, i) => {
      const a = flat.starts[i], b = a + n.data.length;
      if (b <= start || a >= end) return;
      const from = Math.max(start, a) - a, to = Math.min(end, b) - a;
      if (!n.data.slice(from, to).trim()) return;
      // HTML inside MathML breaks the formula, so a highlighted formula is marked as a whole.
      const formula = n.parentElement.closest(".katex") || n.parentElement.closest("math");
      if (formula) {
        const parent = formula.parentElement;
        if (parent && !(parent.matches(MARK) && parent.dataset.hl === id)) {
          const mark = el("mark", "study-hl");
          mark.dataset.hl = id;
          formula.before(mark);
          mark.append(formula);
        }
        return;
      }
      let node = n;
      if (to < node.data.length) node.splitText(to);
      if (from > 0) node = node.splitText(from);
      const mark = el("mark", "study-hl");
      mark.dataset.hl = id;
      node.parentNode.insertBefore(mark, node);
      mark.append(node);
    });
  }
  function unwrap(mark) {
    const parent = mark.parentNode;
    if (!parent) return;
    while (mark.firstChild) parent.insertBefore(mark.firstChild, mark);
    mark.remove();
    parent.normalize();
  }

  // ---------- state ----------
  let hub = null, all = Object.create(null), here = [], broken = "";
  const missed = new Map();
  function load() {
    try {
      all = hub.highlights.list();
      broken = "";
    } catch (e) {
      all = Object.create(null);
      broken = "Saved highlights could not be read in this browser. " + (e.message || "");
    }
    here = Object.entries(all).filter(([, h]) => !h.deleted && h.page === PAGE).map(([id, h]) => ({ id, ...h }));
  }

  let observer = null, pending = 0;
  function schedule() {
    if (!pending) pending = setTimeout(() => { pending = 0; apply(); }, 60);
  }
  // Adds marks for highlights whose text is on the page and removes marks for removed highlights.
  function apply() {
    const live = new Set(here.map(h => h.id));
    document.querySelectorAll(MARK).forEach(m => { if (!live.has(m.dataset.hl)) unwrap(m); });
    for (const h of here) {
      const scope = findScope(h.scope);
      if (!scope || scope.querySelector(markSelector(h.id))) continue;
      const size = scope.textContent.length;
      if (missed.get(h.id) === size) continue;
      const flat = flatten(scope);
      const at = locate(h, flat.text);
      if (at < 0) { missed.set(h.id, size); continue; }
      missed.delete(h.id);
      wrap(flat, at, at + h.exact.length, h.id);
    }
    recaps();
    paintButton();
    if (!panel.hidden) renderPanel(false);
    // This function's own DOM changes must not schedule another pass.
    if (observer) observer.takeRecords();
  }
  const placed = id => !!document.querySelector(markSelector(id));

  // Highlights in page order: by container position, then by where the text starts.
  function ordered(list) {
    const pos = new Map();
    const scopes = [...new Set(list.map(h => h.scope))].map(key => [key, findScope(key)]).filter(([, s]) => s);
    scopes.sort(([, a], [, b]) => a === b ? 0 : a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
    scopes.forEach(([key], i) => pos.set(key, i));
    return [...list].sort((a, b) => (pos.has(a.scope) ? pos.get(a.scope) : 1e9) - (pos.has(b.scope) ? pos.get(b.scope) : 1e9) ||
      a.start - b.start || a.createdAt - b.createdAt);
  }
  function groupByTopic(list) {
    const groups = new Map();
    for (const h of ordered(list)) {
      if (!groups.has(h.topic)) groups.set(h.topic, { title: h.topicTitle, items: [] });
      groups.get(h.topic).items.push(h);
    }
    const mods = [...document.querySelectorAll(".mod[data-k]")].map(m => m.dataset.k);
    const rank = key => key === "" ? -1 : mods.includes(key) ? mods.indexOf(key) : 1e9;
    return [...groups].sort(([a], [b]) => rank(a) - rank(b));
  }
  function itemLabel(h) {
    const scope = findScope(h.scope);
    if (!scope || !/^(it|pr):/.test(h.scope)) return "";
    const title = scope.querySelector(".tt, .concept-title, .pn");
    return title ? clip(title.textContent, 90) : "";
  }

  // ---------- recap at the top of every topic that has highlights ----------
  function recaps() {
    const byTopic = new Map();
    for (const h of here) {
      if (!byTopic.has(h.topic)) byTopic.set(h.topic, []);
      byTopic.get(h.topic).push(h);
    }
    document.querySelectorAll(".mod[data-k]").forEach(mod => {
      const list = byTopic.get(mod.dataset.k);
      let box = mod.querySelector(":scope > .hl-recap");
      if (!list) { if (box) box.remove(); return; }
      if (!box) {
        box = el("details", "hl-ui hl-recap");
        box.append(el("summary"), el("ol", "hl-list"));
        const summary = mod.querySelector(":scope > summary");
        if (summary) summary.after(box);
        else mod.prepend(box);
      }
      const sorted = ordered(list);
      const signature = sorted.map(h => h.id + (placed(h.id) ? "" : "?")).join();
      if (box.dataset.sig === signature) return;
      box.dataset.sig = signature;
      box.querySelector("summary").textContent = "Quick recap: " + (sorted.length === 1 ? "1 highlight" : sorted.length + " highlights") + " in this topic";
      box.querySelector("ol").replaceChildren(...sorted.map(h => entry(h, false)));
    });
  }
  function entry(h, removable) {
    const li = el("li", "hl-entry");
    const go = el("button", "hl-go", clip(h.exact, 400));
    go.type = "button";
    go.dataset.hl = h.id;
    go.title = "Show this highlight in the lesson";
    li.append(go);
    const meta = [itemLabel(h), placed(h.id) ? "" : "opens the lesson to show it"].filter(Boolean).join(" · ");
    if (meta) li.append(el("span", "hl-meta", meta));
    if (removable) {
      const del = el("button", "hl-del", "Remove");
      del.type = "button";
      del.dataset.del = h.id;
      del.setAttribute("aria-label", "Remove highlight: " + clip(h.exact, 60));
      li.append(del);
    }
    return li;
  }

  // ---------- jumping to a highlight, opening whatever hides it ----------
  function unfold(node) {
    for (let p = node.parentElement; p && p !== document.body; p = p.parentElement) {
      if (p.tagName === "DETAILS" && !p.open) p.open = true;
      if (p.hidden && p.id) {
        const toggle = document.querySelector(`[aria-controls="${CSS.escape(p.id)}"][aria-expanded="false"]`);
        if (toggle) toggle.click();
      }
    }
  }
  function openScope(scope) {
    unfold(scope);
    if (scope.tagName === "DETAILS") scope.open = true;
    const lesson = scope.querySelector(":scope > details.lz");
    if (lesson && !lesson.open) lesson.open = true;
    scope.querySelectorAll('[aria-controls][aria-expanded="false"]').forEach(toggle => {
      const target = document.getElementById(toggle.getAttribute("aria-controls"));
      if (target && scope.contains(target)) toggle.click();
    });
  }
  let seeking = 0;
  function reveal(id) {
    const h = here.find(x => x.id === id);
    if (!h) return toast("That highlight is not on this page any more.");
    const scope = findScope(h.scope);
    if (!scope) return toast("The part of the page with this highlight could not be found.");
    // Wide screens keep the panel beside the page; narrower ones close it so the highlight is not covered.
    if (!matchMedia("(min-width: 1200px)").matches) closePanel(false);
    if (!placed(id)) openScope(scope);
    clearInterval(seeking);
    let tries = 0;
    const attempt = () => {
      if (!placed(id)) {
        missed.delete(id);
        apply();
      }
      const marks = [...document.querySelectorAll(markSelector(id))];
      if (!marks.length) {
        if (++tries > 60) {
          clearInterval(seeking);
          toast("This highlight's text was not found. The lesson may have changed since you highlighted it.");
        }
        return;
      }
      clearInterval(seeking);
      unfold(marks[0]);
      if (marks[0].closest("[hidden]")) {
        toast("Clear the search and filters to see this highlight.");
        return;
      }
      marks[0].scrollIntoView({ block: "center" });
      marks.forEach(m => {
        m.classList.remove("hl-flash");
        void m.offsetWidth;
        m.classList.add("hl-flash");
      });
    };
    seeking = setInterval(attempt, 100);
    attempt();
  }

  // ---------- selection toolbar and mark popover ----------
  const bar = el("div", "hl-ui hl-bar");
  bar.hidden = true;
  bar.setAttribute("role", "toolbar");
  bar.setAttribute("aria-label", "Highlight");
  const addBtn = el("button", "hl-act", "Highlight");
  addBtn.type = "button";
  const removeBtn = el("button", "hl-act", "Remove highlight");
  removeBtn.type = "button";
  bar.append(addBtn, removeBtn);
  let selected = null, target = "";

  function place(rect) {
    bar.hidden = false;
    const width = bar.offsetWidth, height = bar.offsetHeight;
    const left = Math.min(Math.max(8, rect.left + rect.width / 2 - width / 2), document.documentElement.clientWidth - width - 8);
    const below = rect.bottom + 8 + height < innerHeight;
    bar.style.left = left + scrollX + "px";
    bar.style.top = (below ? rect.bottom + 8 : rect.top - height - 8) + scrollY + "px";
  }
  function hideBar() {
    bar.hidden = true;
    selected = null;
    target = "";
  }
  function usableSelection() {
    const sel = getSelection();
    if (!sel || sel.isCollapsed || !sel.rangeCount) return null;
    const range = sel.getRangeAt(0);
    const common = range.commonAncestorContainer;
    const host = common.nodeType === 1 ? common : common.parentElement;
    if (!host || !document.body.contains(host) || host.closest(".hl-ui,.appbar,.cloud-bar,.ctl,.foot,input,textarea,select")) return null;
    return range;
  }
  function onSelection() {
    if (broken) return;
    const range = usableSelection();
    if (!range) {
      if (!bar.contains(document.activeElement) && !target) hideBar();
      return;
    }
    const scope = scopeOf(range.commonAncestorContainer);
    if (!rangeOffsets(range, flatten(scope.el))) return hideBar();
    selected = range.cloneRange();
    target = "";
    addBtn.hidden = false;
    removeBtn.hidden = true;
    place(range.getBoundingClientRect());
  }
  let selectionTimer = 0;
  document.addEventListener("selectionchange", () => {
    clearTimeout(selectionTimer);
    selectionTimer = setTimeout(onSelection, 180);
  });
  // Keep the text selected while the toolbar is pressed.
  bar.addEventListener("mousedown", e => e.preventDefault());

  function create(range) {
    const scope = scopeOf(range.commonAncestorContainer);
    const flat = flatten(scope.el);
    const span = rangeOffsets(range, flat);
    if (!span) return;
    const [start, end] = span;
    if (end - start > MAX_QUOTE) return toast("That selection is too long. Highlight up to 3,000 characters at a time.");
    const first = flat.nodes.find((n, i) => flat.starts[i] + n.data.length > start) || range.startContainer;
    const id = newId();
    try {
      hub.highlights.add(id, {
        page: PAGE, pageTitle: PAGE_TITLE, ...topicOf(first), scope: scope.key,
        exact: flat.text.slice(start, end), prefix: flat.text.slice(Math.max(0, start - CONTEXT), start),
        suffix: flat.text.slice(end, end + CONTEXT), start
      });
    } catch (e) {
      return toast("Could not save the highlight: " + (e.message || e));
    }
    const sel = getSelection();
    if (sel) sel.removeAllRanges();
  }
  addBtn.addEventListener("click", () => {
    const range = selected;
    hideBar();
    if (range) create(range);
  });
  removeBtn.addEventListener("click", () => {
    const id = target;
    hideBar();
    remove(id);
  });
  function remove(id) {
    if (!id) return;
    try { hub.highlights.remove(id); }
    catch (e) { toast("Could not remove the highlight: " + (e.message || e)); }
  }
  document.addEventListener("click", e => {
    if (bar.contains(e.target)) return;
    const mark = e.target.closest && e.target.closest(MARK);
    const sel = getSelection();
    if (mark && (!sel || sel.isCollapsed) && !e.target.closest("a,summary,button,label")) {
      target = mark.dataset.hl;
      selected = null;
      addBtn.hidden = true;
      removeBtn.hidden = false;
      place(mark.getBoundingClientRect());
      removeBtn.focus({ preventScroll: true });
    } else if (target) {
      hideBar();
    }
  });
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    if (!bar.hidden) hideBar();
    else if (!panel.hidden) closePanel(true);
  });

  // ---------- the Highlights panel ----------
  const openBtn = el("button", "btn quiet hl-open");
  openBtn.type = "button";
  openBtn.setAttribute("aria-expanded", "false");
  openBtn.setAttribute("aria-controls", "hl-panel");
  openBtn.title = "Your highlights, for a quick recap";
  const openCount = el("span", "hl-count");
  openBtn.append(el("span", "", "Highlights"), openCount);
  const panel = el("aside", "hl-ui hl-panel");
  panel.id = "hl-panel";
  panel.hidden = true;
  panel.setAttribute("aria-labelledby", "hl-title");
  const head = el("div", "hl-head");
  const title = el("h2", "", "Highlights");
  title.id = "hl-title";
  title.tabIndex = -1;
  const close = el("button", "btn quiet", "Close");
  close.type = "button";
  head.append(title, close);
  const tools = el("div", "hl-tools");
  const copy = el("button", "btn", "Copy this page as notes");
  copy.type = "button";
  tools.append(copy);
  const body = el("div", "hl-body");
  panel.append(head, tools, body);

  function paintButton() {
    const text = here.length ? String(here.length) : "";
    if (openCount.textContent !== text) openCount.textContent = text;
    openCount.hidden = !here.length;
  }
  function renderPanel(force) {
    const signature = [broken, here.map(h => h.id + (placed(h.id) ? "" : "?")).join(),
      Object.keys(all).filter(id => !all[id].deleted && all[id].page !== PAGE).join()].join("|");
    if (!force && panel.dataset.sig === signature) return;
    panel.dataset.sig = signature;
    const parts = [];
    if (broken) parts.push(el("p", "hl-note hl-error", broken));
    const intro = el("p", "hl-note", here.length
      ? "Your highlights on this page, by topic. Select a highlight to jump to it."
      : "Select any text on this page and choose Highlight to keep the key points here for a quick recap.");
    parts.push(intro);
    for (const [, group] of groupByTopic(here)) {
      const section = el("section", "hl-group");
      section.append(el("h3", "", group.title || "This page"));
      const ol = el("ol", "hl-list");
      ol.append(...group.items.map(h => entry(h, true)));
      section.append(ol);
      parts.push(section);
    }
    const others = new Map();
    for (const [id, h] of Object.entries(all)) {
      if (h.deleted || h.page === PAGE) continue;
      if (!others.has(h.page)) others.set(h.page, { title: h.pageTitle || h.page, items: [] });
      others.get(h.page).items.push({ id, ...h });
    }
    if (others.size) {
      const wrapper = el("details", "hl-others");
      const total = [...others.values()].reduce((n, g) => n + g.items.length, 0);
      wrapper.append(el("summary", "", "Other pages (" + total + ")"));
      for (const [page, group] of [...others].sort((a, b) => a[1].title.localeCompare(b[1].title))) {
        const section = el("section", "hl-group");
        const h3 = el("h3");
        const link = el("a", "", group.title);
        link.href = pageHref(page);
        h3.append(link);
        section.append(h3);
        const ol = el("ol", "hl-list");
        group.items.sort((a, b) => a.topicTitle.localeCompare(b.topicTitle) || a.createdAt - b.createdAt).forEach(h => {
          const li = el("li", "hl-entry");
          const a = el("a", "hl-go", clip(h.exact, 400));
          a.href = pageHref(page, h.id);
          li.append(a);
          if (h.topicTitle) li.append(el("span", "hl-meta", h.topicTitle));
          ol.append(li);
        });
        section.append(ol);
        wrapper.append(section);
      }
      parts.push(wrapper);
    }
    body.replaceChildren(...parts);
    copy.disabled = !here.length;
  }
  function openPanel() {
    renderPanel(true);
    panel.hidden = false;
    openBtn.setAttribute("aria-expanded", "true");
    document.documentElement.classList.add("hl-panel-open");
    title.focus({ preventScroll: true });
  }
  function closePanel(focus) {
    panel.hidden = true;
    openBtn.setAttribute("aria-expanded", "false");
    document.documentElement.classList.remove("hl-panel-open");
    if (focus) openBtn.focus({ preventScroll: true });
  }
  openBtn.addEventListener("click", () => panel.hidden ? openPanel() : closePanel(true));
  close.addEventListener("click", () => closePanel(true));
  copy.addEventListener("click", () => {
    const lines = ["# " + PAGE_TITLE + " highlights", ""];
    for (const [, group] of groupByTopic(here)) {
      lines.push("## " + (group.title || "This page"), "");
      group.items.forEach(h => lines.push("- " + h.exact.replace(/\s+/g, " ")));
      lines.push("");
    }
    if (!navigator.clipboard) return toast("Copying is not available in this browser.");
    navigator.clipboard.writeText(lines.join("\n")).then(
      () => toast("Copied " + (here.length === 1 ? "1 highlight" : here.length + " highlights") + " as notes."),
      () => toast("Copying failed. Allow clipboard access and try again."));
  });
  // Jump and remove buttons live in the panel and in every topic recap.
  document.addEventListener("click", e => {
    const go = e.target.closest && e.target.closest("button.hl-go");
    if (go) { reveal(go.dataset.hl); return; }
    const del = e.target.closest && e.target.closest("button.hl-del");
    if (del) remove(del.dataset.del);
  });

  const note = el("p", "hl-ui hl-toast");
  note.setAttribute("role", "status");
  note.hidden = true;
  let noteTimer = 0;
  function toast(text) {
    note.textContent = text;
    note.hidden = false;
    clearTimeout(noteTimer);
    noteTimer = setTimeout(() => { note.hidden = true; }, 4000);
  }

  function fromHash() {
    const match = /^#hl=([A-Za-z0-9-]{8,64})$/.exec(location.hash);
    if (match) reveal(match[1]);
  }

  function init() {
    hub = window.StudyProgress.start();
    if (!hub || !hub.highlights) return;
    const account = document.querySelector(".appbar .account");
    if (account) account.prepend(openBtn);
    else document.body.append(openBtn);
    document.body.append(bar, panel, note);
    load();
    observer = new MutationObserver(schedule);
    observer.observe(document.body, { childList: true, subtree: true });
    apply();
    document.addEventListener("study:highlights", () => { load(); apply(); });
    window.addEventListener("hashchange", fromHash);
    fromHash();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
