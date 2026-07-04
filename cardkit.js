/* ============================================================
   E-Draw — card kit
   A tiny runtime loader for the Design System component cards.
   It fetches real component source from /components, strips the
   ESM import/export lines, transpiles with Babel, and returns the
   live components — so cards always render the source of truth
   without depending on the generated bundle.

   Usage (inside a card, after React + Babel CDN scripts):
     EDrawKit.load(['icon/Icon','buttons/Button'])
       .then(({ Icon, Button }) => { ...render... });
   Paths are relative to the project's /components dir, no extension.
   ============================================================ */
(function () {
  // Resolve the project's /components dir relative to THIS script's URL
  // (cardkit.js lives at the project root), so cards at any depth work.
  const self = document.currentScript && document.currentScript.src;
  const BASE = self
    ? self.replace(/cardkit\.js(?:\?.*)?$/, "") + "components/"
    : "../components/";
  async function fetchSource(path) {
    for (const rel of [BASE + path + ".jsx", BASE + path + ".tsx"]) {
      try {
        const res = await fetch(rel);
        if (res.ok) return await res.text();
      } catch (e) { /* try next */ }
    }
    throw new Error("Could not load component: " + path);
  }

  function exportNames(src) {
    const names = [];
    const re = /export\s+(?:function|const|class)\s+([A-Za-z0-9_]+)/g;
    let m;
    while ((m = re.exec(src))) names.push(m[1]);
    return names;
  }

  function strip(src) {
    return src
      .replace(/^\s*import[^\n;]*;?\s*$/gm, "") // drop all import lines
      .replace(/export\s+default\s+/g, "")
      .replace(/export\s+(function|const|class)/g, "$1");
  }

  async function load(paths) {
    const sources = await Promise.all(paths.map(fetchSource));
    const allNames = [];
    let code = "";
    sources.forEach((src, i) => {
      const names = exportNames(src);
      // Each module gets its own IIFE scope so private helpers
      // (e.g. useCSS) declared in several files don't collide.
      code += "\nconst __m" + i + " = (function(){\n" + strip(src) +
              "\nreturn { " + names.join(", ") + " };\n})();\n";
      names.forEach((n) => {
        if (!allNames.includes(n)) {
          code += "var " + n + " = __m" + i + "." + n + ";\n";
          allNames.push(n);
        }
      });
    });
    const transpiled = Babel.transform(code, {
      presets: [["react", { runtime: "classic" }]],
    }).code;
    const body = transpiled + "\nreturn { " + allNames.join(", ") + " };";
    const factory = new Function("React", body);
    return factory(window.React);
  }

  function mount(node, element) {
    const root = ReactDOM.createRoot(node);
    root.render(element);
    return root;
  }

  window.EDrawKit = { load, mount };
})();
