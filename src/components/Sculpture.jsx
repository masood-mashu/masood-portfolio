import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, Rotate3D } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { canvasQuality, renderer, sample } from "./field";
const names = ["Trefoil", "Infinity", "Ripple"];
export default function Sculpture({ frozen }) {
  const canvas = useRef(null),
    drag = useRef(null),
    control = useRef({ x: 0, y: 0, paused: false });
  const { isDark } = useTheme();
  const [index, select] = useState(0);
  const [paused, pause] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  useEffect(() => {
    control.current.paused = paused || frozen;
    control.current.refresh?.();
  }, [paused, frozen]);

  useEffect(() => {
    const el = canvas.current;
    const model = control.current;
    if (!el?.getContext("2d") || !window.IntersectionObserver || !window.ResizeObserver) {
      const notice = requestAnimationFrame(() => setUnavailable(true));
      return () => cancelAnimationFrame(notice);
    }
    let frame = 0, last = 0, visible = false, dirty = true;
    let size = 0, paint, cloud, slowFrames = 0, constrained = false;
    if (model.index !== index) {
      model.x = model.y = model.phase = 0;
      model.index = index;
    }
    function resize() {
      const quality = canvasQuality(el.clientWidth, window.devicePixelRatio, constrained);
      if (quality.size === size) return;
      size = el.width = el.height = quality.size;
      paint = renderer(el, isDark);
      cloud = sample(index, quality.rows, quality.cols);
      dirty = true;
    }
    function tick(now) {
      frame = 0;
      if (!visible || document.hidden) return;
      if (dirty || (!model.paused && now - last >= 32)) {
        const start = performance.now();
        if (!model.paused && last) model.phase += Math.min(0.06, (now - last) / 1000);
        last = now;
        dirty = false;
        const spin = model.phase * 0.39;
        paint(cloud,
          model.x + 0.24 + 0.25 * Math.sin(spin),
          model.y - 0.24 + 0.32 * Math.sin(spin * 0.73),
          -0.35 + 0.22 * Math.sin(spin * 0.66));
        slowFrames = performance.now() - start > 16 ? slowFrames + 1 : 0;
        if (!constrained && slowFrames >= 6) {
          constrained = true;
          resize();
        }
      }
      if (!model.paused) frame = requestAnimationFrame(tick);
    }
    function refresh() {
      if (!visible || document.hidden) {
        cancelAnimationFrame(frame);
        frame = last = 0;
        return;
      }
      resize();
      dirty = true;
      if (!frame) frame = requestAnimationFrame(tick);
    }
    model.refresh = refresh;
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    const bounds = new ResizeObserver(refresh);
    intersection.observe(el);
    bounds.observe(el);
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener("resize", refresh);
    return () => {
      intersection.disconnect();
      bounds.disconnect();
      document.removeEventListener("visibilitychange", refresh);
      window.removeEventListener("resize", refresh);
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
    drag.current = { x: e.clientX, y: e.clientY, moved: true };
  }
  if (unavailable) return <p>Trefoil, infinity loop and ripple. These interactive shapes need a 2D canvas.</p>;
  return (
    <>
      <div className="art">
        <canvas
          ref={canvas}
          width="420" height="420"
          aria-describedby="rotate-help"
          tabIndex={0}
          aria-label={
            names[index] + " point cloud. Drag or use arrow keys to rotate."
          }
          role="group"
          aria-roledescription="interactive sculpture"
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
          onPointerUp={e => {
            if (drag.current && !drag.current.moved) {
              const box = e.currentTarget.getBoundingClientRect();
              const x = e.clientX - box.left - box.width / 2;
              const y = e.clientY - box.top - box.height / 2;
              if (Math.abs(x) >= Math.abs(y)) turn(x < 0 ? -.3 : .3, 0);
              else turn(0, y < 0 ? -.3 : .3);
            }
          }}
          onLostPointerCapture={() => {
            drag.current = null;
          }}
        />
      </div>
      <div className="controls">
        <span id="rotate-help" className="sr-only">Use the arrow keys or tap the sculpture to rotate it. The buttons change the shape.</span>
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
