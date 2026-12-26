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
