import { clamp, smooth, createRoute } from "./route.js";

// Only the navigation and four documented scene pins participate in motion.
// Missing hooks must leave the base layout usable, including contact and work.
export function flightElements(shell) {
  if (!shell) return null;
  const find = selector => shell.querySelector(selector);
  const header = find(".site-header");
  const links = [...shell.querySelectorAll(".primary-nav .nav-link")];
  const sections = links.map(link => link.hash?.length > 1 ? find("#" + CSS.escape(link.hash.slice(1))) : null);
  const scenes = ["flight", "portrait", "paint", "journey"].map(name => {
    const node = find('[data-scene="' + name + '"]');
    return { node, pin: node?.firstElementChild, name };
  });
  const journey = scenes.find(scene => scene.name === "journey");
  const elements = {
    header, contact: find(".contact-details"), plane: find(".flight-trail .plane"),
    mark: find(".footer-mark"), mascot: find(".hero-mark"), logo: find(".wordmark"),
    arc: journey.node?.querySelector(".route"),
  };
  const stops = [...shell.querySelectorAll(".stops button")];
  const trail = [...shell.querySelectorAll(".flight-trail i")];
  if (!Object.values(elements).every(Boolean) || !scenes.every(s => s.pin) ||
      !sections.every(Boolean) || stops.length < 2 ||
      !["top","about","work","process","toolkit","contact"].every(id => sections.some(s => s.id === id))) return null;
  return { ...elements, links, sections, scenes, journey, stops, trail };
}

export function trackFlight(shell, paused) {
  if (typeof ResizeObserver === "undefined") return;
  const parts = flightElements(shell);
  if (!parts) return;
  const { header, contact, plane, mark, mascot, logo, arc, links, sections, scenes, journey, stops, trail } = parts;
  const media = matchMedia("(min-height: 560px)");
  const remove = (el, ...properties) => properties.forEach(name => el.style.removeProperty(name));
  function resetMotion() {
    shell.classList.remove("motion-ready", "flight-started");
    header.classList.remove("docked");
    currentStop?.removeAttribute("aria-current");
    currentStop = null;
    for (const scene of scenes) remove(scene.node, "--p", "--travel");
    remove(mascot, "--dock-x", "--dock-y", "--dock-scale", "--dock");
    remove(plane, "transform");
    trail.forEach(dot => remove(dot, "opacity", "transform"));
    started = false;
    lastTime = angle = route = null;
    position = null;
  }
  let frame, lastTime, route, offsets, contactTop, active, currentStop, angle;
  let failed = false, dirty = true, phone, started = false;
  let position = null;

  function measure() {
    const enabled = media.matches && !paused && !failed;
    shell.classList.toggle("motion-ready", enabled);
    phone = matchMedia("(max-width: 760px)").matches;
    const top = node => node.getBoundingClientRect().top + window.scrollY;
    offsets = sections.map(top);
    contactTop = top(contact);
    for (const scene of scenes) {
      scene.start = top(scene.node);
      scene.travel = Math.max(1, scene.node.offsetHeight - scene.pin.offsetHeight);
      scene.progress = null;
    }
    if (enabled) {
      const end = document.documentElement.scrollHeight - innerHeight;
      route = createRoute({
        sections: Object.fromEntries(sections.map((node, i) => [node.id, offsets[i]])),
        width: document.documentElement.clientWidth, height: journey.pin.offsetHeight,
        arcTop: arc.offsetTop, arcHeight: arc.offsetHeight, travel: journey.travel,
        end, footerY: top(mark.parentElement) - end,
      });
      const grid = mascot.offsetParent;
      if (!route || !grid || !mascot.offsetWidth) {
        failed = true;
        resetMotion();
        dirty = false;
        return;
      }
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
    // Visual section order is independent of keyboard/navigation order.
    let index = -1;
    offsets.forEach((top, i) => {
      if (top <= y + innerHeight * .38 && (index < 0 || offsets[index] < top)) index = i;
    });
    if (active !== links[index]) {
      active?.removeAttribute("aria-current");
      active = links[index];
      active?.setAttribute("aria-current", "location");
    }
    header.classList.toggle("scrolled", y > 56);
    header.classList.toggle("at-footer", contactTop - y < 92);
    if (!route) return;
    if (!started && y > 0) {
      started = true;
      shell.classList.add("flight-started");
    }


    // Time-based damping gives the same settling time on 60 and 120 Hz screens.
    const dt = Math.min(34, now - (lastTime ?? now - 16));
    lastTime = now;
    position ??= y;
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
    if (document.hidden) {
      cancelAnimationFrame(frame);
      frame = 0;
    } else invalidate();
  }
  function resize() { failed = false; invalidate(); }
  function breakpoint() {
    resetMotion();
    invalidate();
  }
  // Keep background animations from compositing outside the viewport.
  const ambient = window.IntersectionObserver && new IntersectionObserver(entries => {
    entries.forEach(({ target, isIntersecting }) => target.classList.toggle("offscreen", !isIntersecting));
  });
  const layers = shell.querySelectorAll(".hero, .portrait, .belt, .journey-pin, .site-footer");
  layers.forEach(layer => ambient?.observe(layer));
  const observer = new ResizeObserver(invalidate);
  [shell, ...sections, ...scenes.map(s => s.node), contact].forEach(el => observer.observe(el));
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", resize);
  media.addEventListener("change", breakpoint);
  document.addEventListener("visibilitychange", visibility);
  // Let the browser lay out the initial scene before reading its geometry.
  // ResizeObserver schedules the first measured frame and later font reflows.
  shell.classList.toggle("motion-ready", media.matches && !paused);
  visibility();
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    ambient?.disconnect();
    layers.forEach(layer => layer.classList.remove("offscreen"));
    resetMotion();
    header.classList.remove("scrolled", "at-footer");
    shell.classList.remove("hidden-tab");
    active?.removeAttribute("aria-current");
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", resize);
    media.removeEventListener("change", breakpoint);
    document.removeEventListener("visibilitychange", visibility);
  };
}
