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

/* Long cozy home page. Everything shown here is read from config.js. */
(function () {
  const cfg = window.SITE_CONFIG || {};
  const home = document.querySelector("#home");
  if (!home) return;
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  };
  const hero = el("div", "x-hero");
  while (home.firstChild) hero.appendChild(home.firstChild);
  const more = el("div", "x-home");
  home.append(hero, more);
  const section = (title) => {
    const s = el("section", "x-sec");
    if (title) s.appendChild(el("h2", "", title));
    more.appendChild(s);
    return s;
  };
  const go = (tab, label) => Object.assign(el("a", "x-link", label), {
    href: "?tab=" + tab,
    onclick: (e) => { e.preventDefault(); document.querySelector('a.nav-link[data-tab="' + tab + '"]').click(); }
  });

  section().appendChild(Object.assign(el("img", "x-wide"), { src: "cozy.jpg", alt: "A cabin at sunset in Minecraft", loading: "lazy" }));

  section("about me").append(...(cfg.more.about.paragraphs || []).map((t) => el("p", "", t)), go("more", "more about me"));

  const work = section("things i work on");
  const grid = el("div", "x-grid");
  (cfg.projects || []).forEach((p) => {
    const card = el("div", "x-tile");
    card.append(Object.assign(el("img"), { src: p.image, alt: p.title, loading: "lazy" }), el("h3", "", p.title), el("p", "", p.date));
    grid.appendChild(card);
  });
  work.append(grid, go("projects", "see all projects"));

  const kit = section("what i use and explore");
  (cfg.more.stack.sections || []).forEach((g) => {
    const chips = el("div", "x-chips");
    g.items.forEach((i) => chips.appendChild(el("span", "", i.brand || !/^(Community|Discord|Projects|Technical|UI\/UX)$/.test(i.name) ? i.name : i.name + " " + i.label)));
    kit.append(el("h3", "", g.title), chips);
  });

  const m = cfg.music || {};
  if (m.embedId) {
    const s = section("a song for you");
    s.appendChild(Object.assign(el("iframe", "x-song"), {
      src: "https://open.spotify.com/embed/" + m.embedType + "/" + m.embedId + "?theme=0",
      title: m.embedName, loading: "lazy", allow: "encrypted-media; clipboard-write"
    }));
  }

  const c = cfg.more.contact;
  const hi = section("say hi");
  hi.appendChild(el("p", "", c.subtitle));
  if (c.email) hi.appendChild(Object.assign(el("a", "x-link", c.email), { href: "mailto:" + c.email }));
  (c.socials || []).forEach((s) => s.handle && hi.appendChild(el("p", "", s.label + ": " + s.handle)));

  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: 0.08 });
    more.querySelectorAll(".x-sec").forEach((s) => { s.classList.add("x-fade"); io.observe(s); });
  }
})();

/* Personal sections on home, projects and music. */
(function () {
  const me = (window.SITE_CONFIG || {}).personal;
  if (!me) return;
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  };
  const block = (s) => {
    const n = el("section", "x-sec x-note");
    n.appendChild(el("h2", "", s.title));
    s.text.forEach((t) => n.appendChild(el("p", "", t)));
    return n;
  };
  const songs = () => {
    const n = el("section", "x-sec x-note");
    n.appendChild(el("h2", "", me.songsTitle));
    const ol = el("ol", "x-songs");
    me.songs.forEach((s) => {
      const li = el("li");
      li.appendChild(Object.assign(el("a", "", s), {
        href: (me.songLinks || {})[s] ? "https://open.spotify.com/track/" + me.songLinks[s] : "https://open.spotify.com/search/" + encodeURIComponent(s),
        target: "_blank", rel: "noopener noreferrer"
      }));
      ol.appendChild(li);
    });
    n.append(ol, el("p", "", me.songsNote));
    return n;
  };

  const home = document.querySelector("#home .x-home");
  if (home) {
    const before = home.children[2];
    me.sections.forEach((s) => home.insertBefore(block(s), before));
    home.insertBefore(songs(), home.lastElementChild);
  }

  const list = document.querySelector("#projects .x-list");
  if (list) {
    list.querySelector(".x-head").after(el("p", "x-intro", "Things I've built, things I help run, and things I'm still figuring out."));
    const now = block(me.sections[0]);
    list.querySelector(".x-intro").after(now);
    list.appendChild(block(me.sections[1]));
  }

  const music = document.querySelector("#music .tab-inner");
  if (music) music.appendChild(songs());
})();

/* Polish pass: warm banners on every tab, a tidier home, a journal with real words. */
(function () {
  const banner = (parent, src) => {
    if (!parent) return;
    const img = Object.assign(document.createElement("img"), { src, alt: "", className: "x-banner", loading: "lazy" });
    parent.prepend(img);
  };
  banner(document.querySelector("#projects .x-list"), "experiments.jpg");
  banner(document.querySelector("#music .tab-inner"), "cozy.jpg");
  banner(document.querySelector("#journal .tab-inner"), "cozy.jpg");
  banner(document.querySelector("#more .tab-inner"), "experiments.jpg");

  /* skills already live under More, so home no longer repeats them */
  document.querySelectorAll("#home .x-sec").forEach((s) => {
    const h = s.querySelector("h2");
    if (h && h.textContent === "what i use and explore") s.remove();
  });
})();
