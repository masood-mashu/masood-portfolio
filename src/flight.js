// All stops are measured in page pixels. Native scrolling stays in charge of the page.
const clamp = x => Math.max(0, Math.min(1, x));
const smooth = x => x * x * (3 - 2 * x);

function measureRoute(sections, journey, mark) {
  const width = document.documentElement.clientWidth;
  const height = journey.pin.offsetHeight;
  const phone = width <= 760;
  const [home, about, work, process, toolkit, contact] = sections;
  const end = document.documentElement.scrollHeight - window.innerHeight;
  const arc = journey.node.querySelector(".route");
  const arcTop = arc.offsetTop;
  const arcHeight = arc.offsetHeight;
  const arcEnd = process + journey.travel;
  const footerY = mark.parentElement.getBoundingClientRect().top + scrollY - end;
  const stop = (scroll, x, y) => [scroll, x * width, y * height];
  const entry = [
    stop(home, phone ? .70 : .94, phone ? .14 : .44),
    ...(phone ? [stop(about * .095, .95, .155), stop(about * .165, .95, .345)] : []),
    stop(about * .21, .75, phone ? .38 : .7),
    stop(about * .48, phone ? .22 : .37, .52),
    stop(about * .8, phone ? .87 : .13, .29),
    stop(about, .93, .3),
    stop(about + height * .7, .92, .62),
    stop(about + height * 1.4, phone ? .89 : .45, .31),
    stop(about + height * 2.15, .09, .4),
    stop((about + height * 2.15 + work) / 2, .06, .68),
    stop(work - height * .65, .92, .48),
    stop(work, phone ? .94 : .7, .31),
    stop(work + (process - work) * .48, phone ? .93 : .46, .68),
    [process, .05 * width, arcTop + arcHeight * .7885],
  ];
  const exit = [
    [arcEnd, .95 * width, arcTop + arcHeight * .7885],
    stop(toolkit, .86, .26),
    stop((toolkit + contact) / 2, .94, .57),
    stop(contact, .08, .35),
    stop((contact + end) / 2, .12, .63),
    [end, width * .56, footerY - (phone ? 20 : 34)],
  ];

  // A cubic spline keeps the tangent continuous across the free-flight stops.
  function spline(points, y) {
    let i = 1;
    while (i < points.length - 1 && points[i][0] < y) i++;
    const a = points[i - 2] || points[0], b = points[i - 1], c = points[i], d = points[i + 1] || c;
    const t = clamp((y - b[0]) / Math.max(1, c[0] - b[0]));
    return [1, 2].map(k => b[k] + .5 * t * (c[k] - a[k] + t * (
      2*a[k] - 5*b[k] + 4*c[k] - d[k] + t * (3*b[k] - a[k] - 3*c[k] + d[k])
    )));
  }

  return y => {
    let xy;
    if (y < process) xy = spline(entry, y);
    else if (y > arcEnd) xy = spline(exit, y);
    else {
      // Same quadratic as the SVG. Include the unpinned approach and departure.
      const x = .05 + .9 * (y - process) / journey.travel;
      xy = [x * width, arcTop + arcHeight * (.95 - 3.4 * x * (1 - x))];
    }
    return [Math.min(width - 22, Math.max(22, xy[0])), xy[1]];
  };
}

export function trackFlight(shell, paused) {
  const header = shell.querySelector("header");
  const links = [...header.querySelectorAll(".nav-link")];
  const sections = links.map(link => document.querySelector(link.hash));
  const contact = shell.querySelector(".contact-details");
  const plane = shell.querySelector(".plane");
  const mark = shell.querySelector(".footer-mark");
  const mascot = shell.querySelector(".hero-mark");
  const logo = header.querySelector(".wordmark");
  const trail = [...shell.querySelectorAll(".flight-trail i")];
  const stops = [...shell.querySelectorAll(".stops button")];
  const scenes = [...shell.querySelectorAll("[data-scene]")].map(node => ({
    node, pin: node.firstElementChild, name: node.dataset.scene,
  }));
  const journey = scenes.find(scene => scene.name === "journey");
  const media = matchMedia("(prefers-reduced-motion: no-preference) and (min-height: 560px)");
  let frame, lastTime, route, offsets, contactTop, active, currentStop, angle;
  let dirty = true, phone, started = false;
  let position = window.scrollY;

  function measure() {
    phone = matchMedia("(max-width: 760px)").matches;
    const top = node => node.getBoundingClientRect().top + window.scrollY;
    offsets = sections.map(top);
    contactTop = top(contact);
    for (const scene of scenes) {
      scene.start = top(scene.node);
      scene.travel = Math.max(1, scene.node.offsetHeight - scene.pin.offsetHeight);
      scene.progress = null;
    }
    if (media.matches && !paused) {
      route = measureRoute(offsets, journey, mark);
      const grid = mascot.offsetParent;
      const corner = logo.getBoundingClientRect();
      const x = grid.offsetLeft + mascot.offsetLeft + mascot.offsetWidth / 2;
      const y = grid.offsetTop + mascot.offsetTop + mascot.offsetHeight / 2;
      mascot.style.setProperty("--dock-x", corner.left + corner.width / 2 - x + "px");
      mascot.style.setProperty("--dock-y", corner.top + corner.height / 2 - y + "px");
      mascot.style.setProperty("--dock-scale", 42 / mascot.offsetWidth);
    }
    dirty = false;
  }

  function renderPlane(y, distance, dt) {
    const [x, top] = route(y);
    const [x1, y1] = route(y - 3), [x2, y2] = route(y + 3);
    const bearing = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI - 216;
    // Rotate across the shortest arc, including at the ±180° boundary.
    if (angle == null) angle = bearing;
    const turn = ((bearing - angle) % 360 + 540) % 360 - 180;
    if (Math.abs(turn) > .25) {
      angle += turn * (1 - Math.exp(-dt / 52));
      schedule();
    }
    plane.style.transform = `translate3d(${x}px,${top}px,0) translate(-50%,-50%) rotate(${angle}deg)`;
    const strength = Math.min(1, Math.abs(distance) / 35);
    trail.forEach((dot, i) => {
      const [dx, dy] = route(y - (i + 1) * Math.sign(distance) * 9);
      dot.style.transform = `translate3d(${dx}px,${dy}px,0)`;
      dot.style.opacity = strength * (1 - i / trail.length);
    });
  }

  function draw(now) {
    frame = 0;
    if (dirty) measure();
    const y = Math.max(0, window.scrollY);
    const index = offsets.findLastIndex(top => top <= y + innerHeight * .38);
    if (active !== links[index]) {
      active?.removeAttribute("aria-current");
      active = links[index];
      active?.setAttribute("aria-current", "location");
    }
    header.classList.toggle("scrolled", y > 56);
    header.classList.toggle("at-footer", contactTop - y < 92);
    if (!started && y > 0) {
      started = true;
      shell.classList.add("flight-started");
    }
    if (paused || !media.matches) return;

    // Time-based damping gives the same settling time on 60 and 120 Hz screens.
    const dt = Math.min(34, now - (lastTime ?? now - 16));
    lastTime = now;
    const distance = y - position;
    if (Math.abs(distance) < .25 || Math.abs(distance) > innerHeight) position = y;
    else {
      position += distance * (1 - Math.exp(-dt / 78));
      schedule();
    }
    for (const scene of scenes) {
      const p = clamp((position - scene.start) / scene.travel);
      if (p === scene.progress) continue;
      scene.progress = p;
      scene.node.style.setProperty("--p", p.toFixed(5));
      if (scene.name === "flight") {
        const dock = smooth(clamp(p / (phone ? .19 : .42)));
        mascot.style.setProperty("--dock", dock);
        header.classList.toggle("docked", dock >= .999);
      }
      if (scene === journey) {
        const q = p * (stops.length - 1);
        const step = Math.floor(q) + smooth(clamp((q % 1 - .14) / .72));
        scene.node.style.setProperty("--travel", -100 * step + "%");
        const button = stops[Math.round(step)];
        if (button !== currentStop) {
          currentStop?.removeAttribute("aria-current");
          currentStop = button;
          currentStop.setAttribute("aria-current", "step");
        }
      }
    }
    renderPlane(position, y - position, dt);
  }
  function schedule() {
    if (!frame && !document.hidden) frame = requestAnimationFrame(draw);
  }
  function invalidate() { dirty = true; schedule(); }
  function visibility() {
    shell.classList.toggle("hidden-tab", document.hidden);
    if (!document.hidden) invalidate();
  }
  const observer = new ResizeObserver(invalidate);
  [shell, ...sections, ...scenes.map(s => s.node), contact].forEach(el => observer.observe(el));
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", invalidate);
  media.addEventListener("change", invalidate);
  document.addEventListener("visibilitychange", visibility);
  visibility();
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    active?.removeAttribute("aria-current");
    currentStop?.removeAttribute("aria-current");
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", invalidate);
    media.removeEventListener("change", invalidate);
    document.removeEventListener("visibilitychange", visibility);
  };
}
