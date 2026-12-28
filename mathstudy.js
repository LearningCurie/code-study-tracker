(function () {
  "use strict";
  window.MATH_LESSONS = {};

  const esc = text => String(text).replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
  const tex = (source, displayMode = false) => window.katex.renderToString(source, {
    output: "mathml", displayMode, trust: false, strict: "error"
  });
  const inline = value => value.split("$").map((part, i) => i % 2 ? tex(part) : esc(part)).join("");
  // "$$...$$" is display math; single "$...$" is inline math.
  const text = value => value.split("$$").map((part, i) => i % 2 ? `<span class="math-display">${tex(part, true)}</span>` : inline(part)).join("");
  const steps = items => `<ol class="math-steps">${items.map(step => `<li>${text(step)}</li>`).join("")}</ol>`;
  const answer = value => Array.isArray(value) ? steps(value) : `<p>${text(value)}</p>`;
  const colors = ["math-series-one", "math-series-two", "math-series-three", "math-series-four"];
  const number = value => Number(value.toPrecision(3)).toString();

  function plot({ x, y, series }) {
    const points = series.flatMap(s => s.points);
    const bounds = index => {
      const values = points.map(p => p[index]);
      const low = Math.min(...values), high = Math.max(...values);
      return low === high ? [low - 1, high + 1] : [low, high];
    };
    const [xmin, xmax] = bounds(0), [ymin, ymax] = bounds(1);
    const px = v => 65 + (v - xmin) / (xmax - xmin) * 350;
    const py = v => 144 - (v - ymin) / (ymax - ymin) * 112;
    const grid = [0, 0.25, 0.5, 0.75, 1].map(t => {
      const vx = xmin + t * (xmax - xmin), vy = ymin + t * (ymax - ymin);
      return `<path d="M${px(vx)} 32V144 M65 ${py(vy)}H415"/><text x="${px(vx)}" y="164" text-anchor="middle">${number(vx)}</text><text x="58" y="${py(vy) + 4}" text-anchor="end">${number(vy)}</text>`;
    }).join("");
    const axes = `<path d="M65 32V144H415${xmin < 0 && xmax > 0 ? ` M${px(0)} 32V144` : ""}${ymin < 0 && ymax > 0 ? ` M65 ${py(0)}H415` : ""}"/>`;
    const curves = series.map((s, i) => {
      const positions = s.points.map(([a, b]) => [px(a), py(b)]);
      const line = s.mode !== "points" && positions.length > 1 ? `<polyline points="${positions.map(p => p.join(",")).join(" ")}"/>` : "";
      const marks = s.mode === "points" || positions.length <= 16 ? positions.map(([a, b]) => `<circle cx="${a}" cy="${b}" r="2.8"/>`).join("") : "";
      return `<g class="${colors[i % colors.length]}">${line}${marks}</g>`;
    }).join("");
    return `<svg class="math-plot" viewBox="0 0 440 190" role="img" aria-label="${esc(`${y} versus ${x}`)}"><g class="math-grid">${grid}</g><g class="math-axes">${axes}</g>${curves}<text x="240" y="185" text-anchor="middle">${esc(x)}</text><text x="14" y="88" text-anchor="middle" transform="rotate(-90 14 88)">${esc(y)}</text></svg><ul class="math-legend" aria-label="Graph series">${series.map((s, i) => `<li class="${colors[i % colors.length]}"><span class="math-key" aria-hidden="true"></span><span>${text(s.label)}</span></li>`).join("")}</ul>`;
  }

  function visual(item) {
    const content = item.kind === "plot" ? plot(item)
      : `<ol class="math-flow">${item.steps.map(step => `<li><span>${text(step)}</span></li>`).join("")}</ol>`;
    return `<figure class="math-figure">${content}<figcaption>${text(item.caption)}</figcaption></figure>`;
  }

  function practice(items) {
    return `<section class="math-practice"><h4>Practice: interview and real-world questions</h4><p>Work each question on paper before opening a hint or the worked answer.</p>${items.map((item, i) =>
      `<article><h5><span class="math-level">${String(i + 1).padStart(2, "0")} · ${esc(item.tag || "Practice")}</span>${text(item.title)}</h5><p>${text(item.question)}</p><details><summary>Hint</summary><p>${text(item.hint)}</p></details><details><summary>Worked answer</summary>${answer(item.answer)}</details></article>`
    ).join("")}</section>`;
  }

  function examples(item) {
    return `<h4>Worked examples</h4>${item.examples.map((ex, i) =>
      `<article class="math-example"><h5><span class="math-level">Example ${i + 1} · ${esc(ex.tag)}</span>${text(ex.title)}</h5><p class="math-problem"><strong>Problem.</strong> ${text(ex.problem)}</p>${steps(ex.steps)}<p class="math-result"><strong>Result.</strong> ${text(ex.result)}</p></article>`
    ).join("")}`;
  }

  function interview(item) {
    const hints = item.hints.map((hint, i) => `<details><summary>Hint ${i + 1}</summary><p>${text(hint)}</p></details>`).join("");
    const followups = item.followups.map((f, i) =>
      `<article><h5><span class="math-level">Follow-up ${i + 1}</span>${text(f.question)}</h5><details><summary>Answer</summary>${answer(f.answer)}</details></article>`
    ).join("");
    return `<div class="math-lesson math-interview"><p class="math-meta"><span class="math-badge${item.difficulty === "Hardest" ? " math-badge-top" : ""}">${esc(item.difficulty)}</span><span>${esc(item.topic)}</span><span>${esc(item.where)}</span></p><section class="math-question"><h4>Question</h4><p>${text(item.question)}</p></section><section class="math-practice"><h4>Progressive hints</h4>${hints}<details class="math-solution"><summary>Full solution</summary>${steps(item.solution)}<p class="math-result"><strong>Answer.</strong> ${text(item.answer)}</p><p><strong>Sanity check.</strong> ${text(item.check)}</p></details></section><section class="math-practice"><h4>Follow-ups the interviewer may ask</h4>${followups}</section><aside class="math-takeaway"><strong>What the interviewer is testing:</strong> ${text(item.pitfalls)}</aside></div>`;
  }

  function render(item) {
    if (item.kind === "interview") return interview(item);
    return `<div class="math-lesson"><p class="math-intro">${text(item.intro)}</p><div class="math-equation">${tex(item.formula, true)}</div>${item.visual ? visual(item.visual) : ""}${examples(item)}<aside class="math-takeaway"><strong>Watch for:</strong> ${text(item.takeaway)}</aside>${practice(item.practice)}</div>`;
  }

  window.StudyMath = { render };
})();
