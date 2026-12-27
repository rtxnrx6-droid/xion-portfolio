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
  const glow = document.createElement("canvas");
  glow.width = glow.height = 32;
  const g = glow.getContext("2d"), grad = g.createRadialGradient(16, 16, 0, 16, 16, 16);
  grad.addColorStop(0, "rgba(255,250,230,1)");
  grad.addColorStop(0.3, "rgba(255,214,160,.45)");
  grad.addColorStop(1, "rgba(255,190,200,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 32, 32);
  /* capped at 30fps; the browser pauses it in background tabs */
  (function draw(t) {
    requestAnimationFrame(draw);
    if (t - last < 33) return;
    last = t || 0;
    x.clearRect(0, 0, w, h);
    
    for (const d of dots) {
      d.x = (d.x + d.vx + w) % w;
      d.y = (d.y - Math.abs(d.vy) - 0.15 + h) % h;
      const r = 6 + (d.vx + 0.2) * 30;
      x.globalAlpha = 0.55 + 0.45 * Math.sin(t / 700 + d.x);
      x.drawImage(glow, d.x, d.y, r, r);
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

/* Motion: only transform and opacity, so the phone's GPU does the work. */
(function () {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  /* scroll smear: content stretches and leans with scroll speed, then settles */
  document.querySelectorAll(".tab-panel").forEach((panel) => {
    let last = panel.scrollTop, speed = 0, running = false;
    const step = () => {
      const y = panel.scrollTop;
      speed += (Math.max(-40, Math.min(40, y - last)) - speed) * 0.2;
      last = y;
      const still = Math.abs(speed) < 0.15;
      const t = still ? "" : "skewY(" + (speed * 0.045).toFixed(3) + "deg) scaleY(" + (1 + Math.abs(speed) * 0.0016).toFixed(4) + ")";
      panel.querySelectorAll(".x-sec, .x-card, .x-banner, .journal-card, .more-tile").forEach((n) => (n.style.scale = still ? "" : "1 " + (1 + Math.abs(speed) * 0.0016).toFixed(4)));
      panel.querySelectorAll(".x-card img, .x-tile, .x-wide, .x-banner").forEach((n) => (n.style.translate = still ? "" : "0 " + (speed * 0.22).toFixed(2) + "px"));
      panel.querySelectorAll("h2").forEach((n) => (n.style.transform = t));
      if (still) running = false;
      else requestAnimationFrame(step);
    };
    panel.addEventListener("scroll", () => {
      if (!running) { running = true; requestAnimationFrame(step); }
    }, { passive: true });
  });

  /* cards and chips rise in one after another as they come on screen */
  if (!("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((entries) => {
    let i = 0;
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.animate(
        [{ opacity: 0, translate: "0 34px" }, { opacity: 1, translate: "0 0" }],
        { duration: 650, delay: i++ * 70, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" }
      );
      io.unobserve(e.target);
    });
  }, { threshold: 0.1 });
  document.querySelectorAll(".x-tile, .x-card, .x-chips span, .x-songs li, .journal-card, .more-tile").forEach((n) => io.observe(n));
})();

/* Sky layers behind everything: light rays, aurora and clouds. */
(function () {
  const sky = document.createElement("div");
  sky.id = "sky";
  sky.setAttribute("aria-hidden", "true");
  sky.innerHTML = '<i class="sun"></i><i class="rays"></i><i class="rays r2"></i><i class="aura a1"></i><i class="aura a2"></i><i class="cloud c1"></i><i class="cloud c2"></i>';
  const back = document.querySelector(".ambient");
  if (back) back.after(sky);
})();

/* Living sky: follows the visitor's clock. Preview with ?sky=morning|day|sunset|night */
(function () {
  const sky = document.getElementById("sky");
  if (!sky) return;
  const asked = new URLSearchParams(location.search).get("sky");
  function paint() {
    const h = new Date().getHours();
    const now = h >= 5 && h < 11 ? "morning" : h >= 11 && h < 16 ? "day" : h >= 16 && h < 19 ? "sunset" : "night";
    document.body.dataset.sky = ["morning", "day", "sunset", "night"].includes(asked) ? asked : now;
  }
  paint();
  setInterval(paint, 60000);

  /* night stars: two fields that twinkle in turn, plus a shooting star */
  ["s1", "s2"].forEach((name) => {
    const field = document.createElement("i");
    field.className = "stars " + name;
    for (let n = 0; n < 35; n++) {
      const star = document.createElement("b"), size = Math.random() < 0.15 ? 3 : 2;
      star.style.cssText = "left:" + Math.random() * 100 + "%;top:" + Math.random() * 100 + "%;width:" + size + "px;height:" + size + "px";
      field.appendChild(star);
    }
    sky.appendChild(field);
  });
  const shoot = document.createElement("i");
  shoot.className = "shoot";
  sky.appendChild(shoot);
})();

/* Live song card, shown only while Discord reports Spotify playing. */
(function () {
  const cfg = window.SITE_CONFIG, id = cfg && String(cfg.profile.discordUserId || "");
  const home = document.querySelector("#home .x-home");
  if (!home || !/^\d{17,20}$/.test(id)) return;
  const card = document.createElement("a");
  card.className = "x-live";
  card.target = "_blank";
  card.rel = "noopener noreferrer";
  card.hidden = true;
  card.innerHTML = '<img alt=""><span><small>listening right now</small><strong></strong><em></em><span class="bar"><i></i></span></span>';
  home.prepend(card);
  let last = "";
  async function check() {
    if (document.hidden) return;
    try {
      const json = await (await fetch("https://api.lanyard.rest/v1/users/" + id)).json();
      const s = json.data && json.data.listening_to_spotify && json.data.spotify;
      card.hidden = !s;
      if (!s) return;
      const t = s.timestamps || {}, key = s.track_id + ":" + t.start;
      if (key === last) return;
      last = key;
      card.href = s.track_id ? "https://open.spotify.com/track/" + s.track_id : "https://open.spotify.com";
      card.querySelector("img").src = s.album_art_url || "ambient.jpg";
      card.querySelector("strong").textContent = s.song;
      card.querySelector("em").textContent = s.artist;
      const bar = card.querySelector(".bar i"), length = t.end - t.start, done = Math.max(0, Date.now() - t.start);
      bar.parentNode.hidden = !(length > 0);
      if (length > 0) {
        bar.getAnimations().forEach((a) => a.cancel());
        const a = bar.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: length, fill: "forwards" });
        a.currentTime = Math.min(done, length);
      }
    } catch (e) { card.hidden = true; }
  }
  check();
  setInterval(check, 15000);
})();

/* Tap the avatar 5 times for hearts. */
(function () {
  const face = document.getElementById("profile-avatar");
  if (!face) return;
  let taps = 0, timer;
  face.addEventListener("click", () => {
    clearTimeout(timer);
    timer = setTimeout(() => (taps = 0), 1500);
    if (++taps < 5) return;
    taps = 0;
    const box = face.getBoundingClientRect();
    for (let n = 0; n < 18; n++) {
      const heart = document.createElement("i");
      heart.className = "x-heart";
      heart.style.left = box.left + box.width / 2 - 10 + "px";
      heart.style.top = box.top + box.height / 2 - 9 + "px";
      document.body.appendChild(heart);
      const x = (Math.random() - 0.5) * 260, y = -60 - Math.random() * 200;
      heart.animate(
        [{ transform: "translate(0,0) scale(.5)", opacity: 1 },
         { transform: "translate(" + x + "px," + y + "px) scale(1.2)", opacity: 1, offset: 0.6 },
         { transform: "translate(" + x * 1.2 + "px," + (y + 90) + "px) scale(1)", opacity: 0 }],
        { duration: 1100 + Math.random() * 600, easing: "cubic-bezier(.2,.7,.4,1)" }
      ).onfinish = () => heart.remove();
    }
  });
})();

/* Leave a note: opens the visitor's email app, so no server is needed. */
(function () {
  const cfg = window.SITE_CONFIG, email = cfg && cfg.more.contact.email;
  const home = document.querySelector("#home .x-home");
  if (!home || !email) return;
  const box = document.createElement("form");
  box.className = "x-sec x-guest";
  box.innerHTML = '<h2>leave me a note</h2><p>Say hi, tell me a song, or just how your day went. It opens in your email app.</p>' +
    '<input name="from" placeholder="your name" aria-label="your name" maxlength="40">' +
    '<textarea name="note" placeholder="your note" aria-label="your note" rows="3" maxlength="600" required></textarea>' +
    '<button type="submit">send note</button>';
  box.addEventListener("submit", (e) => {
    e.preventDefault();
    const from = box.elements.from.value.trim();
    location.href = "mailto:" + email + "?subject=" + encodeURIComponent("A note" + (from ? " from " + from : "")) +
      "&body=" + encodeURIComponent(box.elements.note.value.trim());
  });
  home.appendChild(box);
})();
