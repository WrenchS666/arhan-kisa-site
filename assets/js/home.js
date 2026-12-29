/* Home: simple project rows that open a detail panel, study years, contact list. */
(function () {
  const S = window.SITE, P = window.PROJECTS, U = window.UI, e = U.esc;
  const $ = (id) => document.getElementById(id);
  const pad = (n) => String(n).padStart(2, "0");

  /* ---- project rows: number, title, one line ---- */
  $("rows").innerHTML = P.map((p, i) => `
    <button type="button" class="row wrow rv" data-i="${i}" aria-haspopup="dialog">
      <span class="n">(${pad(i + 1)})</span>
      <span class="t"><strong>${e(p.title)}</strong><span class="s">${e(p.short || "")}</span></span>
      <span class="m"><span class="k">${e(p.kind)}</span><span class="go">Details +</span></span>
    </button>`).join("");

  /* ---- detail panel ---- */
  const pm = $("pm"), body = $("pm-body");
  let last = null;
  const dd = (v, l) => (v ? `<dd>${e(v)}</dd>` : `<dd class="ph">[${l}]</dd>`);
  function open(i, from) {
    const p = P[i]; last = from;
    body.innerHTML = `
      <p class="k"><i>(${pad(i + 1)})</i> ${e(p.kind)}${p.year ? " · " + e(p.year) : ""}</p>
      <h3 class="big" id="pm-t">${e(p.title)}</h3>
      ${p.noImage ? "" : `<div class="frame r169${p.image ? " has" : ""}">${U.frameInner(p.image, p.title)}</div>`}
      <p class="txt">${e(p.desc)}</p>
      <div class="chips">${(p.tags || []).map((t) => `<span class="chip">${e(t)}</span>`).join("")}</div>
      <dl class="meta3"><div><dt>Tech</dt>${dd(p.tech, "engine")}</div><div><dt>Role</dt>${dd(p.role, "role")}</div><div><dt>Status</dt>${dd(p.status, "status")}</div></dl>
      <div class="pills">
        ${p.caseStudy ? `<a class="pill w" href="${e(p.caseStudy)}">Read the case study →</a>` : ""}
        ${p.play ? `<a class="pill v" href="${e(p.play)}">Download the game ↓</a>` : ""}
        ${p.repo ? `<a class="pill" href="${e(p.repo)}" target="_blank" rel="noopener">${U.gh}${e(p.repoLabel || "Repository")} ↗</a>` : ""}
        ${p.build ? `<a class="pill" href="${e(p.build)}" target="_blank" rel="noopener">Build ↗</a>` : ""}
      </div>`;
    pm.hidden = false;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => pm.classList.add("on"));
    pm.querySelector(".modal-x").focus();
  }
  function close() {
    pm.classList.remove("on");
    document.body.style.overflow = "";
    setTimeout(() => (pm.hidden = true), 200);
    if (last) last.focus();
  }
  $("rows").addEventListener("click", (ev) => { const b = ev.target.closest(".wrow"); if (b) open(+b.dataset.i, b); });
  pm.addEventListener("click", (ev) => { if (ev.target.closest("[data-close]")) close(); });
  document.addEventListener("keydown", (ev) => { if (ev.key === "Escape" && !pm.hidden) close(); });

  /* ---- background + contact ---- */
  $("study-years").innerHTML = S.studyYears ? e(S.studyYears) : "In progress";
  if (S.photo) { $("portrait").parentElement.hidden = false; $("portrait").classList.add("has"); $("portrait").innerHTML = U.frameInner(S.photo, "Portrait of " + S.name); }
  const item = (lbl, val, href) => href
    ? `<a href="${e(href)}"${/^https?:/.test(href) ? ' target="_blank" rel="noopener"' : ""}${/\.pdf$/i.test(href) ? " download" : ""}><span class="k">${lbl}</span><strong>${e(val)}</strong></a>`
    : `<div class="is-ph"><span class="k">${lbl}</span><strong>${e(val)}</strong></div>`;
  $("clist").innerHTML =
    item("Email", S.email || "—", S.email ? "mailto:" + S.email : "") +
    item("GitHub", "github.com/" + S.githubHandle, S.github) +
    (S.linkedin ? item("LinkedIn", S.linkedin.replace(/^https?:\/\/(www\.)?/, ""), S.linkedin) : "") +
    item("CV", S.cv ? "Download PDF" : "Coming soon", S.cv);
  $("mail-big").href = S.email ? "mailto:" + S.email : S.github;

  U.slots(); U.reveal();
})();
