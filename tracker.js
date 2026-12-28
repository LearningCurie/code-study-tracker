(function () {
  "use strict";
  const DATA = JSON.parse(document.getElementById("tracker-data").textContent);
  const lessons = window.PYTHON_LESSONS;
  const concepts = window.PYTHON_CONCEPTS;
  const math = window.MATH_LESSONS;
  if (math) {
    DATA.subtitle = "Learn the math behind machine learning, from reading a formula to explaining how an optimizer or transformer works. Each concept has detailed worked examples and interview and real-world practice with step-by-step answers, and the route ends with a hard interview problem set.";
    DATA.how = [
      "Start with the <b>Refresher</b> if notation feels unfamiliar. Open a concept, read both worked examples, and try each practice question on paper before opening its hint.",
      "Practice questions are tagged <b>Interview</b> (the kind asked at quant firms, big tech and AI labs) or <b>Real world</b> (a decision you would make in ML, data or finance work).",
      "Compare your reasoning with every step of the worked answer before marking a concept <b>Confident</b>.",
      "Finish with the <b>Interview problem set</b>: time yourself, open hints one at a time, then check the full solution and follow-ups. Reading and videos are optional."
    ];
    DATA.readLabel = "Further reading (optional)";
    DATA.watchLabel = "Videos (optional)";
    DATA.modules.forEach(m => m.groups.forEach(g => {
      if (g.name === "Concepts") g.note = "Open a concept for the lesson and worked practice";
      if (g.name === "Practice") g.note = "Optional external problem sets";
    }));
  }
  if (lessons) {
    DATA.subtitle = "Learn the Python foundations and practical engineering habits used in AI, machine learning and data science. Read the lessons here; external links are optional references.";
    DATA.how = [
      "Open a module and study its <b>on-page lesson</b> before using its concept checklist. Python features are versioned; check your interpreter and the <a href=\"https://docs.python.org/3/\" target=\"_blank\" rel=\"noopener\">current official Python documentation</a> when behavior differs.",
      "Run the examples, change their inputs and explain the result. Mark a concept <b>Confident</b> when you can use it and recognize its pitfalls.",
      "Use concept links, reading and videos for optional further detail. Exercises and builds are practice, not prerequisites for reading.",
      "Prioritize fundamentals, functions, iteration, testing, data handling and performance for AI and data work. Advanced architecture and metaprogramming can wait until you need them.",
      "Revisit items marked <b>Needs practice</b> or <b>Revisit</b> regularly."
    ];
    DATA.readLabel = "Further reading (optional)";
    DATA.watchLabel = "Videos (optional)";
    DATA.modules.forEach(m => m.groups.forEach(g => {
      if (g.name === "Concepts") g.note = "Open a topic to study it here; references are optional";
    }));
  }
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const safeUrl = h => /^https:\/\//.test(h) || /^\.\//.test(h) ? h : "#";
  const A = (h, t, c) => `<a${c ? ` class="${c}"` : ""} href="${esc(safeUrl(h))}" target="_blank" rel="noopener">${esc(t)}</a>`;
  const LAB = ["", ...DATA.statuses];
  const M = new Map();
  let fv = "all";

  $("ttl").textContent = DATA.title;
  $("sub").textContent = DATA.subtitle;
  $("howh").textContent = DATA.howTitle;
  $("q").placeholder = DATA.searchHint;
  // DATA.how is trusted build output that may contain <b> emphasis.
  $("how").innerHTML = DATA.how.map(h => `<li>${h}</li>`).join("");
  $("kit").innerHTML = `<h2>${esc(DATA.kit.title)}</h2>` + DATA.kit.groups.map(g => `<h3>${esc(g.h)}</h3><ul>${g.links.map(l => `<li>${A(l.h, l.t)}</li>`).join("")}</ul>`).join("");
  $("seg").setAttribute("aria-label", DATA.filter.label);
  $("seg").innerHTML = ["all", ...DATA.filter.values].map(v => `<button type="button" data-v="${esc(v)}" aria-pressed="${v === "all"}">${v === "all" ? "All" : esc(v)}</button>`).join("");
  $("flt").innerHTML = `<option value="all">Any status</option><option value="0">Not started</option>` + DATA.statuses.map((s, i) => `<option value="${i + 1}">${esc(s)}</option>`).join("");

  const sec = s => `<div${s.wide ? ' class="py"' : ""}><h3>${esc(s.h)}</h3>${s.items ? `<ul>${s.items.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : `<p>${esc(s.text)}</p>`}</div>`;
  const lessonText = text => esc(text).replace(/`([^`]+)`/g, "<code>$1</code>");
  const codeBlock = part => {
    const python = part.language !== "shell";
    return `<div class="python-code"><div class="python-code-label">${python ? "Python" : "Shell"}</div><pre><code>${window.StudyCode.highlight(part.code, python ? "python" : "shell")}</code></pre></div>`;
  };
  const statusButtons = it => `<span class="bs" role="group" aria-label="${esc("Progress for " + it.t)}">${[1, 2, 3].map(c => `<button type="button" class="b b${c}" data-c="${c}" aria-pressed="false">${esc(LAB[c])}</button>`).join("")}</span>`;
  const row = it => {
    const mathContent = math && math[it.id];
    const content = concepts && concepts[it.id];
    const attrs = `data-id="${esc(it.id)}" data-f="${esc(it.f || "")}" data-s="${esc((it.n ? it.n + " " : "") + it.t).toLowerCase()}"`;
    const links = it.links && it.links.length ? `<span class="lk">${it.links.map(l => A(l.h, l.t)).join("")}</span>` : "";
    if (content || mathContent) {
      const panelId = "concept-" + it.id;
      const body = content ? content.paragraphs.map(p => `<p>${lessonText(p)}</p>`).join("") + (content.code ? codeBlock(content) : "") : "";
      return `<li class="it concept-row" ${attrs}><div class="concept-head"><button type="button" class="pn concept-toggle" aria-expanded="false" aria-controls="${esc(panelId)}"><span class="concept-arrow" aria-hidden="true"></span><span><span class="concept-title">${esc(it.t)}</span>${it.d ? `<span class="concept-description">${esc(it.d)}</span>` : ""}</span></button>${statusButtons(it)}</div><div class="concept-body${mathContent ? " math-body" : ""}" id="${esc(panelId)}" hidden>${body}<p>${A(it.h, "Further reading (optional)")}${links}</p></div></li>`;
    }
    return `<li class="it" ${attrs}><div class="pt">${it.n ? `<span class="nb">${esc(it.n)}</span>` : ""}${A(it.h, it.t, "pn")}${links}${it.d ? `<p class="d">${esc(it.d)}</p>` : ""}</div>${statusButtons(it)}</li>`;
  };
  const lesson = key => lessons && lessons[key] ? `<section class="python-lesson" aria-label="On-page lesson"><h3>On-page lesson</h3>${lessons[key].map(part => `<section><h4>${esc(part.heading)}</h4>${part.paragraphs.map(p => `<p>${lessonText(p)}</p>`).join("")}${part.code ? codeBlock(part) : ""}</section>`).join("")}</section>` : "";
  const resl = (h, ls) => ls && ls.length ? `<div><h3>${esc(h)}</h3><ul>${ls.map(l => `<li>${A(l.h, l.t)}</li>`).join("")}</ul></div>` : "";
  $("mods").innerHTML = DATA.modules.map((m, i) => `<details class="mod" id="m-${esc(m.key)}" data-k="${esc(m.key)}"><summary><span class="mn">${i + 1}</span><h2>${esc(m.name)}</h2><span class="mc"></span>${m.why ? `<p class="why">${esc(m.why)}</p>` : ""}<span class="mb"><b></b></span></summary><div class="learn">${lesson(m.key)}<div class="lg">${m.learn.map(sec).join("")}</div><div class="res">${resl(DATA.readLabel, m.read)}${resl(DATA.watchLabel, m.watch)}</div></div><div class="apply">${m.groups.map(g => `<section class="grp"><h3 class="gh">${esc(g.name)} <span class="n"></span>${g.note ? `<span class="gd">${esc(g.note)}</span>` : ""}</h3><ul class="items">${g.items.map(row).join("")}</ul></section>`).join("")}<p class="empty" hidden>Nothing here matches the current filters.</p></div></details>`).join("");
  $("rail").innerHTML = DATA.modules.map((m, i) => `<li><a href="#m-${esc(m.key)}" data-k="${esc(m.key)}"><span class="rn">${i + 1}</span><span class="rt">${esc(m.name)}</span><span class="rc"></span><span class="rb"><b></b></span></a></li>`).join("");
  $("jump").innerHTML = `<option value="">Jump to topic</option>` + DATA.modules.map((m, i) => `<option value="${esc(m.key)}">${i + 1}. ${esc(m.name)}</option>`).join("");

  const items = [...document.querySelectorAll(".it")];
  const total = items.length;
  const rail = [...document.querySelectorAll("#rail li")];
  const mods = [...document.querySelectorAll(".mod")];

  function paint() {
    const f = $("flt").value, q = $("q").value.trim().toLowerCase();
    items.forEach(li => {
      const s = M.get(li.dataset.id) || 0;
      li.querySelectorAll(".b").forEach(x => x.setAttribute("aria-pressed", +x.dataset.c === s));
      li.hidden = !((fv === "all" || li.dataset.f === fv) && (f === "all" || +f === s) && (!q || li.dataset.s.includes(q)));
    });
    mods.forEach((d, i) => {
      const li = [...d.querySelectorAll(".it")], vis = li.filter(x => !x.hidden).length;
      const done = li.filter(x => M.get(x.dataset.id) === 1).length, pct = li.length ? done / li.length * 100 : 0;
      d.querySelectorAll(".grp").forEach(g => {
        const gl = [...g.querySelectorAll(".it")];
        g.hidden = gl.every(x => x.hidden);
        g.querySelector(".n").textContent = gl.filter(x => M.get(x.dataset.id) === 1).length + "/" + gl.length;
      });
      d.querySelector(".mc").textContent = done + "/" + li.length;
      d.querySelector(".mb b").style.width = pct + "%";
      d.querySelector(".empty").hidden = vis > 0;
      const filtered = fv !== "all" || f !== "all" || q;
      d.hidden = !!filtered && vis === 0;
      if (q && vis) d.open = true;
      const r = rail[i];
      r.querySelector(".rc").textContent = done + "/" + li.length;
      r.querySelector(".rb b").style.width = pct + "%";
      r.classList.toggle("dim", d.hidden);
      r.classList.toggle("done", li.length > 0 && done === li.length);
    });
    const c = [0, 0, 0, 0];
    items.forEach(li => c[M.get(li.dataset.id) || 0]++);
    $("fill").style.width = c[1] / total * 100 + "%";
    const other = items.filter(x => !DATA.filter.values.includes(x.dataset.f));
    $("stats").innerHTML = `<span><b>${c[1]}</b> of ${total} ${esc(DATA.statuses[0].toLowerCase())}</span>` +
      DATA.filter.values.map(v => {
        const l = items.filter(x => x.dataset.f === v);
        return `<span>${esc(v)} <b>${l.filter(x => M.get(x.dataset.id) === 1).length}</b>/${l.length}</span>`;
      }).join("") +
      (DATA.otherLabel ? `<span>${esc(DATA.otherLabel)} <b>${other.filter(x => M.get(x.dataset.id) === 1).length}</b>/${other.length}</span>` : "") +
      `<span>${esc(DATA.statuses[1])} <b>${c[2]}</b></span><span>${esc(DATA.statuses[2])} <b>${c[3]}</b></span>`;
  }

  function rememberTopic(d) {
    try { localStorage.setItem("study-last:" + DATA.storageKey, d.querySelector("h2").textContent.slice(0, 120)); } catch (e) { /* optional */ }
  }
  function openMod(k) {
    const d = $("m-" + k);
    if (d) { d.open = true; d.scrollIntoView({ block: "start" }); }
  }

  $("mods").addEventListener("click", e => {
    const toggle = e.target.closest(".concept-toggle");
    if (toggle) {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      const panel = $(toggle.getAttribute("aria-controls"));
      if (math && !expanded && !panel.querySelector(".math-lesson")) {
        const id = toggle.closest(".it").dataset.id;
        panel.insertAdjacentHTML("afterbegin", window.StudyMath.render(math[id]));
      }
      toggle.setAttribute("aria-expanded", String(!expanded));
      panel.hidden = expanded;
      return;
    }
    const b = e.target.closest(".b");
    if (!b) return;
    const id = b.closest(".it").dataset.id, c = +b.dataset.c;
    progress.set(id, M.get(id) === c ? 0 : c);
  });
  mods.forEach(d => d.addEventListener("toggle", () => { if (d.open) rememberTopic(d); }));
  $("seg").addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    fv = b.dataset.v;
    $("seg").querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
    paint();
  });
  $("flt").addEventListener("change", paint);
  $("q").addEventListener("input", paint);
  $("rail").addEventListener("click", e => {
    const a = e.target.closest("a");
    if (!a) return;
    e.preventDefault();
    openMod(a.dataset.k);
  });
  $("jump").addEventListener("change", e => { if (e.target.value) openMod(e.target.value); e.target.value = ""; });
  $("tog").addEventListener("click", () => {
    const open = !mods.every(d => d.open);
    mods.forEach(d => { d.open = open; });
    $("tog").textContent = open ? "Collapse all" : "Expand all";
  });
  $("next").addEventListener("click", () => {
    const it = items.find(li => !M.has(li.dataset.id) && (fv === "all" || li.dataset.f === fv));
    if (!it) return;
    it.closest(".mod").open = true;
    if (it.hidden) { $("flt").value = "all"; $("q").value = ""; paint(); }
    it.scrollIntoView({ block: "center" });
    it.classList.remove("flash");
    void it.offsetWidth;
    it.classList.add("flash");
    it.querySelector(".pn").focus({ preventScroll: true });
  });

  const progress = StudyProgress.mount({
    storageKey: DATA.storageKey,
    ids: items.map(li => li.dataset.id),
    onChange(entries) {
      M.clear();
      Object.entries(entries).forEach(([id, e]) => { if (e.status) M.set(id, e.status); });
      paint();
    }
  });
  const first = items.find(li => !M.has(li.dataset.id));
  (first ? first.closest(".mod") : mods[0]).open = true;
})();
