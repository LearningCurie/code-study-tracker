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

const words = s => s.trim().split(/\s+/).length;
const pairedMath = s => {
  const blocks = s.split("$$");
  return blocks.length % 2 === 1 && blocks.every((b, i) => i % 2 === 1 || b.split("$").length % 2 === 1);
};
const loadLessons = () => {
  const context = setup();
  for (const [, file] of html.matchAll(/<script src="\.\/(math-lessons\/[a-z]+\.js)"><\/script>/g)) {
    load(file, context);
  }
  return context.window;
};
const SAFE = /<details open|<script|<iframe|<img|<a href=/i;

test("every math concept has a lesson with detailed interview and real-world worked examples and practice", () => {
  const { MATH_LESSONS: lessons, StudyMath } = loadLessons();
  const modules = data.modules.flatMap(m => m.groups.filter(g => g.name === "Concepts").map(g => g.items));
  const interviewIds = data.modules.filter(m => m.key === "interview").flatMap(m => m.groups.flatMap(g => g.items.map(i => i.id)));
  assert.deepEqual(Object.keys(lessons).sort(), [...modules.flat().map(i => i.id), ...interviewIds].sort());
  const tagged = (list, kind) => list.some(x => x.tag.startsWith(kind));
  for (const items of modules) {
    assert.ok(items.filter(i => lessons[i.id].visual).length >= 2, items[0].id);
    for (const { id } of items) {
      const lesson = lessons[id];
      assert.ok([lesson.intro, lesson.takeaway].every(s => s.length > 60), id);
      assert.ok(lesson.examples.length >= 2 && lesson.practice.length >= 3, id);
      for (const list of [lesson.examples, lesson.practice]) {
        assert.ok(list.every(x => /^(Interview|Real world) · /.test(x.tag)), id);
        assert.ok(tagged(list, "Interview") && tagged(list, "Real world"), id);
      }
      const prose = [lesson.intro, lesson.takeaway];
      for (const ex of lesson.examples) {
        assert.ok(ex.steps.length >= 4 && words(ex.problem) >= 25 && words(ex.steps.join(" ")) >= 110, id);
        prose.push(ex.tag, ex.title, ex.problem, ex.result, ...ex.steps);
      }
      for (const q of lesson.practice) {
        assert.ok([q.title, q.question, q.hint].every(s => s.trim().length > 0), id);
        assert.ok(Array.isArray(q.answer) && q.answer.length >= 3 && words(q.answer.join(" ")) >= 70, id);
        prose.push(q.tag, q.title, q.question, q.hint, ...q.answer);
      }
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
      assert.ok(prose.every(pairedMath), `Unpaired math delimiter: ${id}`);
      let rendered;
      assert.doesNotThrow(() => { rendered = StudyMath.render(lesson); }, id);
      assert.match(rendered, /<math[^>]* display="block"/, id);
      assert.equal([...rendered.matchAll(/class="math-example"/g)].length, lesson.examples.length, id);
      assert.equal([...rendered.matchAll(/<summary>Hint<\/summary>/g)].length, lesson.practice.length, id);
      assert.equal([...rendered.matchAll(/<summary>Worked answer<\/summary>/g)].length, lesson.practice.length, id);
      assert.doesNotMatch(rendered, SAFE, id);
    }
  }
});

test("the interview problem set has 30 to 60 hard questions with full solutions and follow-ups", () => {
  const { MATH_LESSONS: lessons, StudyMath } = loadLessons();
  const module = data.modules.at(-1);
  assert.equal(module.key, "interview");
  assert.ok(data.filter.values.includes("Interview"));
  const items = module.groups.flatMap(g => g.items);
  assert.ok(items.length >= 30 && items.length <= 60, String(items.length));
  assert.ok(items.filter(i => i.n === "Hardest").length >= 10);
  for (const item of items) {
    const q = lessons[item.id];
    assert.equal(q.kind, "interview", item.id);
    assert.ok(item.f === "Interview" && ["Hard", "Hardest"].includes(item.n) && q.difficulty === item.n, item.id);
    assert.ok(item.h.startsWith("https://") && item.t && item.d, item.id);
    assert.ok(q.hints.length >= 2 && q.solution.length >= 6 && q.followups.length >= 2, item.id);
    assert.ok(words(q.solution.join(" ")) >= 250 && words(q.question) >= 30, item.id);
    const prose = [q.question, q.answer, q.check, q.pitfalls, ...q.hints, ...q.solution,
      ...q.followups.flatMap(f => [f.question, ...[].concat(f.answer)])];
    assert.ok(prose.every(pairedMath), `Unpaired math delimiter: ${item.id}`);
    const rendered = StudyMath.render(q);
    assert.match(rendered, /<summary>Full solution<\/summary>/, item.id);
    assert.equal([...rendered.matchAll(/<summary>Hint \d<\/summary>/g)].length, q.hints.length, item.id);
    assert.doesNotMatch(rendered, SAFE, item.id);
  }
});

test("math renderer keeps formulas, prose and visual captions safe and legible", () => {
  const { StudyMath } = setup().window;
  const markup = StudyMath.render({
    intro: "Compare $x < y$ and <img src=x>.",
    formula: String.raw`\frac{a}{b}`,
    examples: [{ tag: "Interview · <b>", title: "T", problem: "An inline formula: $x^2$.", steps: ["Display: $$\\sum_i x_i$$ then <i>"], result: "Done" }],
    takeaway: "Read the axes first.",
    visual: { kind: "plot", x: "input", y: "output", caption: "<example>", series: [
      { label: "First", mode: "points", points: [[-1, 2], [1, 2]] },
      { label: "Second", points: [[0, 1], [0, 2]] }
    ] },
    practice: [{ tag: "Real world · x", title: "Q", question: "Why?", hint: "Think.", answer: ["One <script>", "Two"] }]
  });
  assert.match(markup, /<mfrac>/);
  assert.match(markup, /<msup>/);
  assert.match(markup, /<mo>&lt;<\/mo>/);
  assert.match(markup, /&lt;img src=x&gt;/);
  assert.match(markup, /Interview · &lt;b&gt;/);
  assert.match(markup, /<li>Display: <span class="math-display"><span class="katex"><math[^>]* display="block"/);
  assert.match(markup, /then &lt;i&gt;/);
  assert.match(markup, /<ol class="math-steps"><li>One &lt;script&gt;<\/li><li>Two<\/li><\/ol>/);
  assert.match(markup, /<svg.*role="img".*aria-label="output versus input"/);
  assert.match(markup, /<figcaption>&lt;example&gt;<\/figcaption>/);
  assert.equal([...markup.matchAll(/<polyline /g)].length, 1);
  assert.doesNotMatch(markup, /NaN|Infinity|<img|<script|<i>|<b>/);

  const question = StudyMath.render({
    kind: "interview", difficulty: "Hardest", topic: "<t>", where: "w", question: "Find $E[X]$.",
    hints: ["h1", "h2"], solution: ["s"], answer: "a", check: "c", pitfalls: "p",
    followups: [{ question: "f", answer: "plain <img>" }]
  });
  assert.match(question, /math-badge-top/);
  assert.match(question, /&lt;t&gt;/);
  assert.match(question, /<p>plain &lt;img&gt;<\/p>/);
  assert.doesNotMatch(question, /<img|<t>/);
});
