/* Light extras. Edit the text in config.js -> extras. */
(function () {
  const extras = (window.SITE_CONFIG || {}).extras || {};
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const bio = document.querySelector("#home .bio");

  if (bio && (extras.tech || []).length) {
    const chips = document.createElement("div");
    chips.className = "x-chips";
    extras.tech.forEach((t) => chips.appendChild(Object.assign(document.createElement("span"), { textContent: t })));
    (document.querySelector("#home .home-commission") || bio).after(chips);
  }

  const roles = extras.roles || [];
  if (bio && roles.length) {
    const el = Object.assign(document.createElement("p"), { className: "x-role" });
    bio.before(el);
    let r = 0, n = 0, step = 1;
    if (still) el.textContent = roles[0];
    else (function type() {
      let wait = 70;
      if (!document.hidden && el.offsetParent) {
        n += step;
        el.textContent = roles[r].slice(0, n);
        if (n >= roles[r].length) { step = -1; wait = 1600; }
        else if (n <= 0) { step = 1; r = (r + 1) % roles.length; }
      } else wait = 500;
      setTimeout(type, wait);
    })();
  }

  if (still) return;
  const c = Object.assign(document.createElement("canvas"), { id: "dots" });
  c.setAttribute("aria-hidden", "true");
  document.querySelector(".ambient").after(c);
  const x = c.getContext("2d");
  let w, h, last = 0;
  const size = () => { w = c.width = innerWidth; h = c.height = innerHeight; };
  size();
  addEventListener("resize", size);
  const dots = Array.from({ length: innerWidth < 700 ? 24 : 45 }, () => ({
    x: Math.random() * w, y: Math.random() * h,
    vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4
  }));
  /* capped at 30fps; the browser pauses it in background tabs */
  (function draw(t) {
    requestAnimationFrame(draw);
    if (t - last < 33) return;
    last = t || 0;
    x.clearRect(0, 0, w, h);
    x.fillStyle = "#8fdcf0";
    for (const d of dots) {
      d.x = (d.x + d.vx + w) % w;
      d.y = (d.y + d.vy + h) % h;
      x.fillRect(d.x, d.y, 2, 2);
    }
  })(0);
})();

/* Projects as a scrollable list instead of a one-at-a-time carousel. */
(function () {
  const panel = document.querySelector("#projects");
  const projects = (window.SITE_CONFIG || {}).projects || [];
  if (!panel || !projects.length) return;

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  };
  const list = el("div", "x-list");
  list.appendChild(el("h2", "x-head", "projects"));

  projects.forEach((p) => {
    const card = el("article", "x-card");
    const img = Object.assign(el("img"), { src: p.image, alt: p.title, loading: "lazy" });
    const body = el("div", "x-body");
    body.append(
      el("h3", "", p.title),
      el("p", "x-meta", [p.category, p.metric && p.metric + " " + p.metricLabel].filter(Boolean).join(" · ")),
      el("p", "", p.description)
    );
    if (p.details) body.appendChild(el("p", "", p.details));
    [["implemented", p.implemented], ["in progress", p.inProgress], ["planned", p.planned]].forEach(([name, items]) => {
      if (items && items.length) body.appendChild(el("p", "x-meta", name + ": " + items.join(", ")));
    });
    const tags = el("div", "x-chips");
    (p.tags || []).forEach((t) => tags.appendChild(el("span", "", t)));
    body.appendChild(tags);
    if (/^https:\/\//.test(p.url)) {
      body.appendChild(Object.assign(el("a", "x-link", "visit website ↗"), { href: p.url, target: "_blank", rel: "noopener noreferrer" }));
    }
    card.append(img, body);
    list.appendChild(card);
  });

  Array.from(panel.children).forEach((c) => (c.style.display = "none"));
  panel.appendChild(list);
})();
