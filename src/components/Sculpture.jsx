import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, Rotate3D } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { renderer, sample } from "./field";
const names = ["Trefoil", "Infinity", "Ripple"];
export default function Sculpture({ frozen }) {
  const canvas = useRef(null),
    drag = useRef(null),
    control = useRef({ x: 0, y: 0, paused: false });
  const { isDark } = useTheme();
  const [index, select] = useState(0);
  const [paused, pause] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    control.current.paused = paused || frozen;
    control.current.refresh?.();
  }, [paused, frozen]);
  useEffect(() => {
    const el = canvas.current,
      model = control.current;
    const phone = el.clientWidth < 440;
    el.width = el.height = phone ? 572 : 850;
    const paint = renderer(el, isDark);
    const cloud = sample(index, phone ? 388 : 540, phone ? 72 : 90);
    let frame = 0,
      last = 0,
      phase = 0,
      visible = true;
    model.x = model.y = 0;
    function draw() {
      const spin = phase * 0.39;
      paint(
        cloud,
        model.x + 0.24 + 0.25 * Math.sin(spin),
        model.y - 0.24 + 0.32 * Math.sin(spin * 0.73),
        -0.35 + 0.22 * Math.sin(spin * 0.66),
      );
    }
    function tick(now) {
      frame = 0;
      if (!visible || model.paused || document.hidden) return;
      if (now - last >= 32) {
        phase += Math.min(0.06, (now - last) / 1000);
        last = now;
        draw();
      }
      frame = requestAnimationFrame(tick);
    }
    function refresh() {
      draw();
      if (!frame && visible && !model.paused)
        frame = requestAnimationFrame(tick);
    }
    model.refresh = refresh;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) refresh();
    });
    observer.observe(el);
    document.addEventListener("visibilitychange", refresh);
    refresh();
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", refresh);
      cancelAnimationFrame(frame);
      model.refresh = null;
    };
  }, [index, isDark]);
  function turn(dx, dy) {
    const o = control.current;
    o.y += dx;
    o.x += dy;
    o.refresh?.();
  }
  function rotate(e) {
    if (!drag.current || !e.currentTarget.hasPointerCapture(e.pointerId))
      return;
    const { x, y } = drag.current;
    turn((e.clientX - x) * 0.009, (e.clientY - y) * 0.009);
    drag.current = { x: e.clientX, y: e.clientY };
  }
  return (
    <>
      <div className="art">
        <canvas
          ref={canvas}
          tabIndex={0}
          aria-label={
            names[index] + " point cloud. Drag or use arrow keys to rotate."
          }
          role="img"
          onKeyDown={(e) => {
            const dir = {
              ArrowLeft: [-0.15, 0],
              ArrowRight: [0.15, 0],
              ArrowUp: [0, -0.15],
              ArrowDown: [0, 0.15],
            }[e.key];
            if (dir) {
              e.preventDefault();
              turn(...dir);
            }
          }}
          onPointerDown={(e) => {
            drag.current = { x: e.clientX, y: e.clientY };
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={rotate}
          onLostPointerCapture={() => {
            drag.current = null;
          }}
        />
      </div>
      <div className="controls">
        <span className="drag">
          <Rotate3D size={16} />
          Drag to rotate
        </span>
        <button
          aria-label="Previous sculpture"
          onClick={() => select((index + 2) % 3)}
        >
          <ChevronLeft />
        </button>
        <span aria-live="polite" className="shape">
          {names[index]}
        </span>
        <button
          aria-label="Next sculpture"
          onClick={() => select((index + 1) % 3)}
        >
          <ChevronRight />
        </button>
        <button
          disabled={frozen}
          aria-label={paused || frozen ? "Play sculpture" : "Pause sculpture"}
          onClick={() => pause(!paused)}
        >
          {paused || frozen ? <Play /> : <Pause />}
        </button>
      </div>
    </>
  );
}
