import { useEffect, useRef } from "react";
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
import { useMotion } from "./useMotion";
import "./App.css";
import "./components/profile.css";
import "./components/work.css";
import "./components/sea.css";

function AppContent() {
  const shell = useRef(null);
  const { paused, toggleMotion } = useMotion(shell);
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (!target) return;
    const frame = requestAnimationFrame(() => target.scrollIntoView({ behavior: "instant" }));
    return () => cancelAnimationFrame(frame);
  }, []);
  useEffect(() => {
    const meta = document.querySelector('meta[name="theme-color"]');
    const update = () => meta?.setAttribute("content", getComputedStyle(document.documentElement).getPropertyValue("--hero-from").trim());
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    update();
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={shell} className={paused ? "site-shell paused" : "site-shell"}>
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
