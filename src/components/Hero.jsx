import { useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Cloud, Clouds, Mark } from "./Sky";

export default function Hero({ paused }) {
  const [signed, setSigned] = useState(() => paused || location.pathname !== "/" || Boolean(location.hash));
  return (
    <section className="flight" id="top" data-scene="flight" aria-labelledby="hero-title">
      <div className="hero sky">
        <div className="signature" aria-hidden="true" hidden={signed}
          onAnimationEnd={event => { if (event.animationName === "unveil") setSigned(true); }}>
          <svg viewBox="0 0 300 130" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
            <path pathLength="1" d="M14 93Q53 70 89 23C105 3 40 126 65 99Q113 45 135 29C144 23 91 111 122 94C157 73 208 5 199 27L157 103Q226 26 241 24C246 24 170 126 228 86L269 61M31 111Q121 81 287 86"/>
            <circle cx="263" cy="99" r="5" stroke="none" fill="var(--coral)" />
          </svg>
        </div>
        <div className="section-wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">
              <i className="beacon"/><span>Hi, I’m Masood — a</span>
              <span className="flight-greeting">Hi, I’m Masood. Follow the paper plane to explore my work.</span>
            </p>
            <h1 id="hero-title"><span>Developer</span> <em>building AI</em> <span>systems.</span></h1>
            <div className="measure" aria-hidden="true" />
            <div className="hero-actions">
              <a className="pill" href="#work">See the work <ArrowDown size={15}/></a>
              <a className="pill glass" href="/Mohammed-Masood-Resume.pdf" target="_blank" rel="noreferrer">View résumé <ArrowUpRight size={15}/></a>
            </div>
          </div>
          <a className="hero-mark" href="#about" aria-label="About Mohammed Masood">
            <Mark />
            <span className="mascot-note" aria-hidden="true">Follow the plane to see how I build.</span>
          </a>
          <p className="hero-side">Full-stack &nbsp; / &nbsp; AI &nbsp; / &nbsp; Data</p>
        </div>
        <div className="high-clouds" aria-hidden="true">
          {["f","a","d"].map(id => <Cloud key={id} id={id}/>)}
        </div>
        <Clouds />
        <a className="go-down" href="#about" aria-label="Scroll to about"><ArrowDown size={18}/></a>
      </div>
    </section>
  );
}
