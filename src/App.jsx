import { useEffect, useState } from "react";
import { ThemeProvider } from "./context/ThemeContext";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import About from "./components/About";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { Identity, Journey, Results, Paint } from "./components/Scenes";
import "./App.css";
import "./components/work.css";

function AppContent() {
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (!target) return;
    const frame = requestAnimationFrame(() => target.scrollIntoView({ behavior: "instant" }));
    return () => cancelAnimationFrame(frame);
  }, []);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const scenes = [...document.querySelectorAll("[data-scene]")];
    const header = document.querySelector(".site-header");
    const themeColor = document.querySelector('meta[name="theme-color"]');
    let frame;
    function draw() {
      frame = 0;
      header.classList.toggle("scrolled", window.scrollY > 56);
      if (motion.matches || paused) return;
      for (const el of scenes) {
        const { top, height } = el.getBoundingClientRect();
        const travel = Math.max(1, height - el.firstElementChild.offsetHeight);
        const p = Math.min(1, Math.max(0, -top / travel));
        const value = p.toFixed(5);
        if (el.style.getPropertyValue("--p") === value && el.dataset.scene !== "journey") continue;
        el.style.setProperty("--p", value);
        if (el.dataset.scene === "journey") {
          el.style.setProperty("--travel", (el.querySelector("ol").scrollWidth - el.clientWidth) * -p + "px");
        }
        if (el.dataset.scene === "results") {
          const cards = el.querySelectorAll("li");
          const q = p * (cards.length - 1);
          const t = Math.max(0, (q % 1 - .35) / .65);
          const offset = Math.floor(q) + t * t * (3 - 2 * t);
          cards.forEach((card, i) => {
            card.style.setProperty("--delta", i - offset);
            card.style.setProperty("--distance", Math.abs(i - offset));
          });
        }
      }
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(draw); }
    const observer = new ResizeObserver(schedule);
    scenes.forEach(el => observer.observe(el));
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    const updateColor = () => themeColor?.setAttribute("content", getComputedStyle(document.documentElement).getPropertyValue("--hero-from").trim());
    const themeObserver = new MutationObserver(updateColor);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    updateColor();
    draw();
    return () => {
      observer.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
      cancelAnimationFrame(frame);
    };
  }, [paused]);

  function toggleMotion() {
    const anchor = document.elementFromPoint(innerWidth / 2, innerHeight / 2)?.closest("[data-scene], section, footer");
    const before = anchor?.getBoundingClientRect().top;
    setPaused(!paused);
    requestAnimationFrame(() => {
      if (anchor) window.scrollBy({ top: anchor.getBoundingClientRect().top - (anchor.matches('[data-scene]') ? Math.max(0, before) : before), behavior: "instant" });
    });
  }

  return (
    <div className={paused ? "site-shell paused" : "site-shell"}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar paused={paused} onMotion={toggleMotion} />
      <main id="main-content">
        <Hero />
        <Identity />
        <About paused={paused} />
        <Paint />
        <Projects />
        <Journey />
        <Results />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return <ThemeProvider><AppContent /></ThemeProvider>;
}
