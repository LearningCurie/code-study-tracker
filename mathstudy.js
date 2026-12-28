(function () {
  "use strict";
  window.MATH_LESSONS = {};

  const esc = text => String(text).replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
  const tex = (source, displayMode = false) => window.katex.renderToString(source, {
    output: "mathml", displayMode, trust: false, strict: "error"
  });
  const text = value => value.split("$").map((part, i) => i % 2 ? tex(part) : esc(part)).join("");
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
    return `<section class="math-practice"><h4>Practice</h4><p>Try each question before opening a hint or the worked answer.</p>${items.map((item, i) =>
      `<article><h5><span class="math-level">${i === 0 ? "01 · Check the idea" : i === 1 ? "02 · Apply it" : `${String(i + 1).padStart(2, "0")} · Stretch`}</span>${text(item.title)}</h5><p>${text(item.question)}</p><details><summary>Hint</summary><p>${text(item.hint)}</p></details><details><summary>Worked answer</summary><p>${text(item.answer)}</p></details></article>`
    ).join("")}</section>`;
  }

  function render(item) {
    return `<div class="math-lesson"><p class="math-intro">${text(item.intro)}</p><div class="math-equation">${tex(item.formula, true)}</div>${item.visual ? visual(item.visual) : ""}<h4>Worked example</h4><p>${text(item.example)}</p><aside class="math-takeaway"><strong>Watch for:</strong> ${text(item.takeaway)}</aside>${practice(item.practice)}</div>`;
  }

  window.StudyMath = { render };
})();
