(function () {
  "use strict";
  // Refuse to render inside another site's frame (clickjacking); GitHub Pages cannot send frame-ancestors.
  if (window.top !== window.self) {
    document.documentElement.classList.add("framed");
    return;
  }

  const escapeCode = text => String(text).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const keywords = {
    python: new Set("False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield".split(" ")),
    javascript: new Set("async await break case catch class const continue default delete do else export false finally for from function if import in let new null of return switch throw true try typeof var while yield".split(" ")),
    cpp: new Set("auto bool break case catch class const constexpr continue default delete do double else enum explicit false float for if int long namespace new nullptr private protected public return short signed static struct switch template this throw true try typedef typename unsigned using virtual void while".split(" ")),
    sql: new Set("select from where join left right inner outer on as group by order having limit insert into values update set delete create table primary key null not and or distinct case when then else end".split(" ")),
    shell: new Set("if then else fi for in do done case esac export function".split(" ")),
    json: new Set(["true", "false", "null"]),
    yaml: new Set(["true", "false", "null"])
  };
  const builtins = new Set("bool dict enumerate float int len list max min open print range set str sum tuple type zip".split(" "));
  const commands = new Set(["uv", "cd", "python", "pip", "git", "curl"]);
  const patterns = {
    python: /#[^\n]*|(?:[rRuUbBfF]{0,2})(?:"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b/g,
    shell: /#[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b/g,
    javascript: /\/\/[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b/g,
    cpp: /\/\/[^\n]*|\/\*[\s\S]*?\*\/|#[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b/g,
    sql: /--[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b/g,
    json: /"(?:\\.|[^"\\])*"|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b/g,
    yaml: /#[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b/g,
    html: /<!--[\s\S]*?-->|<\/?[A-Za-z][^>]*>/g
  };
  function highlight(code, language) {
    const lang = language === "bash" || language === "sh" ? "shell" : language === "c++" ? "cpp" : language === "js" ? "javascript" : language;
    if (!patterns[lang]) return escapeCode(code);
    let output = "", end = 0;
    for (const match of code.matchAll(patterns[lang])) {
      const token = match[0];
      let kind = "";
      if ((token.startsWith("#") && ["python", "shell", "yaml"].includes(lang)) ||
          ((token.startsWith("//") || token.startsWith("/*")) && ["javascript", "cpp"].includes(lang)) ||
          (token.startsWith("--") && lang === "sql") || (token.startsWith("<!--") && lang === "html")) kind = "comment";
      else if ((lang === "html" && token.startsWith("<")) || (lang === "cpp" && token.startsWith("#"))) kind = "keyword";
      else if (/^(?:[rRuUbBfF]{0,2})["']/.test(token)) kind = "string";
      else if (/^\d/.test(token)) kind = "number";
      else if (keywords[lang] && keywords[lang].has(lang === "sql" ? token.toLowerCase() : token)) kind = "keyword";
      else if ((lang === "python" && builtins.has(token)) || (lang === "shell" && commands.has(token))) kind = "builtin";
      output += escapeCode(code.slice(end, match.index));
      output += kind ? `<span class="tok-${kind}">${escapeCode(token)}</span>` : escapeCode(token);
      end = match.index + token.length;
    }
    return output + escapeCode(code.slice(end));
  }
  window.StudyCode = {
    highlight,
    enhance(scope) {
      scope.querySelectorAll(".code pre code").forEach(code => {
        const label = code.closest(".code").querySelector(".cl");
        const language = label ? label.textContent.trim().toLowerCase() : "";
        if (language && !code.dataset.highlighted) {
          code.innerHTML = highlight(code.textContent, language);
          code.dataset.highlighted = "true";
        }
      });
    }
  };

  function closeMenus(except) {
    document.querySelectorAll("details.menu[open]").forEach(d => { if (d !== except) d.open = false; });
  }
  document.addEventListener("click", e => {
    const menu = e.target.closest("details.menu");
    closeMenus(menu);
    if (menu && e.target.closest(".mi")) menu.open = false;
  });
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    const open = document.querySelector("details.menu[open]");
    if (open) { open.open = false; open.querySelector("summary").focus(); }
  });

  function count(key) {
    try {
      const stored = JSON.parse(localStorage.getItem(key + ":v1") || "null");
      if (stored && stored.entries && typeof stored.entries === "object") {
        return Object.values(stored.entries).filter(e => e && e.status === 1).length;
      }
      const old = JSON.parse(localStorage.getItem(key) || "null");
      return old && Array.isArray(old.a) ? old.a.length : 0;
    } catch (e) {
      return 0;
    }
  }

  function paintTracks() {
    const tracks = window.STUDY_TRACKS || {};
    document.querySelectorAll("[data-track]").forEach(card => {
      const t = tracks[card.dataset.track];
      if (!t) return;
      const done = Math.min(count(card.dataset.track), t.total);
      const set = (sel, text) => { const el = card.querySelector(sel); if (el) el.textContent = text; };
      set("[data-f=topics]", String(t.topics));
      set("[data-f=total]", String(t.total));
      set("[data-f=done]", done + " of " + t.total + " " + t.unit);
      const bar = card.querySelector(".meter i");
      if (bar) bar.style.width = (t.total ? done / t.total * 100 : 0) + "%";
      let last = "";
      try { last = localStorage.getItem("study-last:" + card.dataset.track) || ""; } catch (e) { /* optional */ }
      const next = card.querySelector("[data-f=next]");
      if (next) {
        next.textContent = last && done ? "Continue with " + last : "Start with " + t.first;
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const here = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".appnav a").forEach(a => {
      if (a.getAttribute("href").replace("./", "") === here) a.setAttribute("aria-current", "page");
    });
    paintTracks();
  });
  // Progress synced on this page, or saved in another tab, updates the home page counts straight away.
  document.addEventListener("study:progress", paintTracks);
  window.addEventListener("storage", e => {
    if (!e.key || e.key.endsWith(":v1") || e.key.startsWith("study-last:")) paintTracks();
  });
})();
