/* Shared components: empty frames / media slots, pixel icons, pill links, header, reveal. */
(function () {
  document.documentElement.classList.remove("no-js");
  const S = window.SITE, M = window.MEDIA || {};
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const gh = '<svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38v-1.33c-2.23.48-2.7-1.07-2.7-1.07-.36-.92-.89-1.17-.89-1.17-.73-.5.05-.49.05-.49.81.06 1.23.83 1.23.83.72 1.23 1.88.87 2.34.67.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 014 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>';

  /** Image if given, otherwise an intentionally empty frame with a tiny label. */
  const frameInner = (src, alt, label = "Image") =>
    src ? `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async">` : `<span class="lbl">[ ${esc(label)} ]</span>`;

  function slots(root = document) {
    root.querySelectorAll("[data-slot]").forEach((el) => {
      const src = M[el.dataset.slot], kind = el.dataset.kind || "Image", alt = el.dataset.alt || el.dataset.label || "";
      el.classList.add("frame");
      if (src) el.classList.add("has");
      el.innerHTML = src && /\.mp4$/i.test(src)
        ? `<video src="${esc(src)}"${el.dataset.poster ? ` poster="${esc(el.dataset.poster)}"` : ""} aria-label="${esc(alt)}" controls muted loop playsinline preload="metadata"></video>`
        : src && kind === "Video"
        ? `<iframe src="${esc(src)}" title="${esc(alt)}" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`
        : frameInner(src, alt, el.dataset.label || kind);
    });
  }

  /* ---------- pixel icons (12×12, drawn from strings) ---------- */
  const PIX = {
    pad: ["............","............","..########..",".##########.","##.##########","#...#####.#.#","##.#####.#.##","###########.","####....####","###......###","##........##","............"],
    code:["............","...#....#...","..#.....#...",".#.....#....","#......#..#.","#.....#....#","#.....#....#",".#...#....#.","..#..#...#..","...##...#...","............","............"],
    net: ["##........##","##........##","..#......#..","...#....#...","....####....","....####....","....####....","...#....#...","..#......#..","##........##","##........##","............"],
    run: [".....##.....",".....##.....","....###.....","...#####....","..#.###.#...","....###..#..","....#.##....","...#...#....","..#.....#...",".#.......#..","............","............"],
    gear:["....####....","..#.####.#..",".##########.","..###..###..","####....####","####....####","..###..###..",".##########.","..#.####.#..","....####....","............","............"],
    tool:[".........##.","........##..","........#..#","......###.##",".....###....","....###.....","...###......","..###.......",".###........","###.........",".#..........","............"],
    cube:[".....##.....","...##..##...",".##......##.","#..##..##..#","#....##....#","#.....#....#","#.....#....#","#.....#....#",".##...#..##.","...##.###...",".....##.....","............"],
    star:[".....#......","....###.....","....###.....","###########.",".#########..","..#######...","..###.###...",".###...###..",".##.....##..","............","............","............"],
  };
  function icon(name, color = "currentColor") {
    const m = PIX[name] || PIX.cube; let r = "";
    m.forEach((row, y) => [...row].forEach((c, x) => { if (c === "#") r += `<rect x="${x}" y="${y}" width="1" height="1"/>`; }));
    return `<svg class="ico" viewBox="0 0 12 12" fill="${color}" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`;
  }

  /** Pill links. */
  function links(which) {
    return which.map((w) => {
      if (w === "github") return `<a class="pill" href="${esc(S.github)}" target="_blank" rel="noopener">${gh}GitHub ↗</a>`;
      if (w === "cv") return S.cv ? `<a class="pill" href="${esc(S.cv)}" download>Download CV ↓</a>`
                                  : `<span class="pill" aria-disabled="true" title="Set SITE.cv in assets/js/content.js">Download CV <em>soon</em></span>`;
      if (w === "contact") return `<a class="pill" href="index.html#contact">Contact →</a>`;
      if (w === "work") return `<a class="pill w lg" href="index.html#work">View projects →</a>`;
      if (w === "repo") return `<a class="pill w" href="/play">Download the game ↓</a><a class="pill" href="https://github.com/WrenchS666/LastExit-Game" target="_blank" rel="noopener">${gh}GitHub ↗</a>`;
      if (w === "case") return `<a class="pill w" href="last-exit.html">Read the case study →</a>`;
      return "";
    }).join("");
  }
  document.querySelectorAll("[data-links]").forEach((el) => (el.innerHTML = links(el.dataset.links.split(","))));
  document.querySelectorAll("[data-icon]").forEach((el) => (el.outerHTML = icon(el.dataset.icon, el.dataset.color)));

  /* header */
  const nav = document.querySelector(".nav"), btn = document.querySelector(".menu-btn");
  if (nav && btn) {
    btn.addEventListener("click", () => btn.setAttribute("aria-expanded", nav.classList.toggle("open")));
    nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => { nav.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); }));
    const ls = [...nav.querySelectorAll("a")].filter((a) => a.hash && a.pathname === location.pathname);
    const secs = ls.map((a) => document.getElementById(a.hash.slice(1))).filter(Boolean);
    if (secs.length && "IntersectionObserver" in window) {
      const io = new IntersectionObserver((es) => es.forEach((e) => {
        if (e.isIntersecting) ls.forEach((a) => a.setAttribute("aria-current", a.hash === "#" + e.target.id));
      }), { rootMargin: "-35% 0px -60% 0px" });
      secs.forEach((s) => io.observe(s));
    }
  }

  function reveal() {
    const els = document.querySelectorAll(".rv:not(.in)");
    if (!("IntersectionObserver" in window)) return els.forEach((e) => e.classList.add("in"));
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.06 });
    els.forEach((e) => io.observe(e));
  }

  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
  window.UI = { esc, frameInner, slots, links, icon, reveal, gh };
})();
