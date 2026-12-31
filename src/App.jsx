import { useEffect, useState } from "react";
import { ThemeProvider } from "./context/ThemeContext";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import About from "./components/About";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { Identity, Journey, Paint } from "./components/Scenes";
import { Plane } from "./components/Sky";
import { trackFlight } from "./flight";
import "./App.css";
import "./components/work.css";
import "./components/sea.css";

function AppContent() {
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (!target) return;
    const frame = requestAnimationFrame(() => target.scrollIntoView({ behavior: "instant" }));
    return () => cancelAnimationFrame(frame);
  }, []);
  useEffect(() => trackFlight(document.querySelector(".site-shell"), paused), [paused]);
  useEffect(() => {
    const meta = document.querySelector('meta[name="theme-color"]');
    const update = () => meta?.setAttribute("content", getComputedStyle(document.documentElement).getPropertyValue("--hero-from").trim());
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    update();
    return () => observer.disconnect();
  }, []);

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
        <Skills />
        <Contact />
      </main>
      <Footer />
      <div className="flight-trail" aria-hidden="true">
        {Array.from({length: 10}, (_, i) => <i key={i}/>)}
        <Plane />
      </div>
    </div>
  );
}

export default function App() {
  return <ThemeProvider><AppContent /></ThemeProvider>;
}
