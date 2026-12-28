const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");
const katex = require("../vendor/katex/katex.min.js");

const root = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(root, "math.html"), "utf8");
const data = JSON.parse(html.match(/id="tracker-data">(.*?)<\/script>/s)[1]);
const load = (file, context) => vm.runInNewContext(fs.readFileSync(path.join(root, file), "utf8"), context);
const setup = () => {
  const context = { window: { katex } };
  load("mathstudy.js", context);
  return context;
};

test("every math concept has a working lesson, formula and two complete practice questions", () => {
  const context = setup();
  for (const [, file] of html.matchAll(/<script src="\.\/(math-lessons\/[a-z]+\.js)"><\/script>/g)) {
    load(file, context);
  }
  const { MATH_LESSONS: lessons, StudyMath } = context.window;
  const modules = data.modules.flatMap(m => m.groups.filter(g => g.name === "Concepts").map(g => g.items));
  assert.deepEqual(Object.keys(lessons).sort(), modules.flat().map(i => i.id).sort());
  for (const items of modules) {
    assert.ok(items.filter(i => lessons[i.id].visual).length >= 2, items[0].id);
    for (const { id } of items) {
      const lesson = lessons[id];
      assert.ok([lesson.intro, lesson.example, lesson.takeaway].every(s => s.length > 60), id);
      assert.ok(lesson.practice.length >= 2, id);
      const prose = [lesson.intro, lesson.example, lesson.takeaway, ...lesson.practice.flatMap(q => {
        assert.ok([q.title, q.question, q.hint, q.answer].every(s => s.trim().length > 0), id);
        return [q.title, q.question, q.hint, q.answer];
      })];
      const visual = lesson.visual;
      if (visual?.kind === "plot") {
        assert.ok(visual.x && visual.y && visual.caption && visual.series.length > 0, id);
        assert.ok(visual.series.every(s => s.label && s.points.length && s.points.every(p => p.length === 2 && p.every(Number.isFinite))), id);
        prose.push(visual.caption, ...visual.series.map(s => s.label));
      } else if (visual) {
        assert.equal(visual.kind, "flow", id);
        assert.ok(visual.caption && visual.steps.length >= 2, id);
        prose.push(visual.caption, ...visual.steps);
      }
      assert.ok(prose.every(s => s.split("$").length % 2 === 1), `Unpaired math delimiter: ${id}`);
      let rendered;
      assert.doesNotThrow(() => { rendered = StudyMath.render(lesson); }, id);
      assert.match(rendered, /<math[^>]* display="block"/, id);
      assert.equal([...rendered.matchAll(/<summary>Hint<\/summary>/g)].length, lesson.practice.length, id);
      assert.equal([...rendered.matchAll(/<summary>Worked answer<\/summary>/g)].length, lesson.practice.length, id);
      assert.doesNotMatch(rendered, /<details open|<script|<iframe|<img|<a href=/i, id);
    }
  }
});

test("math renderer keeps formulas, prose and visual captions safe and legible", () => {
  const { StudyMath } = setup().window;
  const markup = StudyMath.render({
    intro: "Compare $x < y$ and <img src=x>.",
    formula: String.raw`\frac{a}{b}`,
    example: "An inline formula: $x^2$.",
    takeaway: "Read the axes first.",
    visual: { kind: "plot", x: "input", y: "output", caption: "<example>", series: [
      { label: "First", mode: "points", points: [[-1, 2], [1, 2]] },
      { label: "Second", points: [[0, 1], [0, 2]] }
    ] },
    practice: []
  });
  assert.match(markup, /<mfrac>/);
  assert.match(markup, /<msup>/);
  assert.match(markup, /<mo>&lt;<\/mo>/);
  assert.match(markup, /&lt;img src=x&gt;/);
  assert.match(markup, /<svg.*role="img".*aria-label="output versus input"/);
  assert.match(markup, /<figcaption>&lt;example&gt;<\/figcaption>/);
  assert.equal([...markup.matchAll(/<polyline /g)].length, 1);
  assert.doesNotMatch(markup, /NaN|Infinity|<img/);
});
