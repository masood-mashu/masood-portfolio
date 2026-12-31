import { useLayoutEffect, useRef, useState } from "react";
import { trackFlight } from "./flight.js";

const preference = matchMedia("(prefers-reduced-motion: reduce)");

export function useMotion(shell) {
  const [manual, setManual] = useState(false);
  const [reduced, setReduced] = useState(preference.matches);
  const paused = reduced || manual;
  const anchor = useRef(null);

  function rememberPosition() {
    const el = document.elementFromPoint(innerWidth / 2, innerHeight / 2)
      ?.closest("[data-scene], section, footer");
    anchor.current = el && { el, before: el.getBoundingClientRect().top };
  }
  useLayoutEffect(() => {
    function sync() {
      rememberPosition();
      setReduced(preference.matches);
    }
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);
  useLayoutEffect(() => {
    const teardown = trackFlight(shell.current, paused);
    if (anchor.current) {
      const { el, before } = anchor.current;
      const offset = el.matches("[data-scene]") ? Math.max(0, before) : before;
      window.scrollBy({ top: el.getBoundingClientRect().top - offset, behavior: "instant" });
      anchor.current = null;
    }
    return teardown;
  }, [shell, paused]);

  function toggleMotion() {
    rememberPosition();
    setManual(value => !value);
  }
  return { paused, toggleMotion };
}
