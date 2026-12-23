(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h) e.innerHTML = h; return e; };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  $("#yr").textContent = new Date().getFullYear();

  /* Mobile nav */
  const tg = $(".nav-toggle"), menu = $("#menu");
  tg.addEventListener("click", () => {
    const o = menu.classList.toggle("open"); tg.setAttribute("aria-expanded", o);
  });
  menu.addEventListener("click", e => { if (e.target.tagName === "A") { menu.classList.remove("open"); tg.setAttribute("aria-expanded", false); } });

  /* Hero 3D */
  Nexora3D($("#heroCanvas"), { shape: "shuriken", scale: 0.2, spin: 0.011, interactive: true });

  /* Games */
  const grid = $("#gameGrid");
  GAMES.forEach(g => {
    const card = el("article", "card");
    card.innerHTML = `<div class="card-art"><canvas></canvas></div>
      <div class="card-body"><span class="chip">${esc(g.status)}</span>
      <h3>${esc(g.title)}</h3><p class="genre">${esc(g.genre)}</p><p>${esc(g.blurb)}</p>
      <p class="plats">${g.platforms.map(esc).join(" / ")}</p>
      <a class="btn btn-ghost sm" href="#downloads">Get the build</a></div>`;
    grid.appendChild(card);
    Nexora3D($("canvas", card), { shape: g.shape, scale: 0.2, spin: 0.01 });
    // pointer tilt
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      card.addEventListener("pointermove", e => {
        const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        card.style.transform = `perspective(700px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg)`;
      });
      card.addEventListener("pointerleave", () => card.style.transform = "");
    }
  });

  /* Downloads */
  const list = $("#dlList"), note = $("#dlNote"), tabs = [...document.querySelectorAll(".tabs button")];
  function showTab(p) {
    tabs.forEach(t => t.setAttribute("aria-selected", t.dataset.tab === p));
    list.innerHTML = "";
    const items = DOWNLOADS.filter(d => d.platform === p);
    if (!items.length) list.appendChild(el("p", "empty", "No files here yet. Check back soon."));
    items.forEach(d => {
      const row = el("div", "dl-row");
      const info = `<div><h3>${esc(d.name)}</h3><p>${esc(d.version)}${d.size && d.size !== "—" ? " &middot; " + esc(d.size) : ""}</p></div>`;
      row.innerHTML = info + (d.url
        ? `<a class="btn btn-red sm" href="${esc(d.url)}" download>Download</a>`
        : `<span class="btn btn-off sm" aria-disabled="true">Coming soon</span>`);
      list.appendChild(row);
    });
    note.textContent = PLATFORM_NOTES[p] || "";
  }
  tabs.forEach(t => t.addEventListener("click", () => showTab(t.dataset.tab)));
  showTab("android");

  /* Socials */
  const soc = $("#socials"), live = SOCIALS.filter(s => s.url);
  if (live.length) live.forEach(s => { const a = el("a", "soc", esc(s.name)); a.href = s.url; a.target = "_blank"; a.rel = "noopener"; soc.appendChild(a); });
  else soc.appendChild(el("p", "empty", "Social links are coming soon. Email is the fastest way to reach us."));

  /* Partner form: opens the visitor's email app with the application filled in. */
  $("#partnerForm").addEventListener("submit", e => {
    e.preventDefault();
    const f = new FormData(e.target), g = k => (f.get(k) || "").toString().trim();
    const body = ["Creator partnership application", "",
      "Name: " + g("name"), "Email: " + g("email"), "Platform: " + g("platform"),
      "Profile: " + g("link"), "Followers: " + g("followers"), "", "Message:", g("msg")].join("\n");
    location.href = "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent("Partnership application: " + g("name")) + "&body=" + encodeURIComponent(body);
    $(".form-status").textContent = "Your email app should open with the application ready to send. If it didn't, write to " + CONTACT_EMAIL + ".";
  });
})();
