/* docs-only: turns each .d-stage[data-code] into a live demo + its markup, and fills token tables from the live css.
   loaded before g8row.js so the snippets are captured before g8row.js fills ascii / glyph containers. */
(() => {
  const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const dedent = s => {
    const lines = s.replace(/^\n+|\s+$/g, "").split("\n");
    const pad = Math.min(...lines.filter(l => l.trim()).map(l => l.match(/^ */)[0].length));
    return lines.map(l => l.slice(pad)).join("\n");
  };
  // one pass, so inserted spans are never re-matched
  const tint = h => esc(h).replace(/(&lt;\/?)([a-z][a-z0-9-]*)|(\s)([a-z][a-z0-9-:]*)="([^"]*)"/g, (m, lt, tag, sp, attr, val) =>
    lt ? `${lt}<span class="t">${tag}</span>` : `${sp}<span class="a">${attr}</span>=<span class="s">"${val}"</span>`);
  for (const st of document.querySelectorAll(".d-stage[data-code]")) {
    const d = document.createElement("details");
    d.className = "d-code";
    d.innerHTML = `<summary>${st.dataset.code || "markup"}</summary><pre class="g-console">${tint(dedent(st.innerHTML))}</pre>`;
    st.after(d);
  }

  // live token tables: read the computed values so they follow theme + accent
  const css = getComputedStyle(document.documentElement);
  const fill = () => {
    const cs = getComputedStyle(document.documentElement);
    for (const el of document.querySelectorAll("[data-token]")) el.textContent = cs.getPropertyValue(el.dataset.token).trim();
  };
  new MutationObserver(fill).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "data-accent"] });
  matchMedia("(prefers-color-scheme: light)").addEventListener("change", fill);
  document.addEventListener("DOMContentLoaded", () => {
    fill();
    // icon gallery from the inlined sprite
    const box = document.querySelector("[data-icon-gallery]");
    const ids = [...document.querySelectorAll("#g8row-icons symbol")].map(s => s.id);
    if (box) box.innerHTML = ids.map(id => `<div><svg><use href="#${id}"/></svg>${id.slice(2)}</div>`).join("");
  });
  void css;
})();
