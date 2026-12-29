import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Clouds, Mark, Plane } from "./Sky";

export default function Hero() {
  return (
    <section className="flight" id="top" data-scene="flight" aria-labelledby="hero-title">
      <div className="hero sky">
        <div className="section-wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><i className="beacon"/>Hi, I’m Mohammed Masood</p>
            <h1 id="hero-title">Software,<br/><em>applied AI</em><br/>&amp; data.</h1>
            <div className="hero-actions">
              <a className="pill" href="#work">See the work <ArrowDown size={15}/></a>
              <a className="pill glass" href="/Mohammed-Masood-Resume.pdf" target="_blank" rel="noreferrer">Resume <ArrowUpRight size={15}/></a>
            </div>
          </div>
          <a className="hero-mark" href="#about" aria-label="About Mohammed Masood">
            <Mark />
            <svg className="flight-path" viewBox="0 0 460 160" fill="none" aria-hidden="true">
              <path d="M458 24C397 130 227 143 240 76S365 129 184 128Q94 126 10 53" stroke="white" strokeWidth="1.8" strokeDasharray="6 8" strokeLinecap="round"/>
            </svg>
            <Plane />
          </a>
          <p className="hero-side">Bengaluru, IN &nbsp; / &nbsp; Portfolio 2026</p>
        </div>
        <Clouds />
        <a className="go-down" href="#about" aria-label="Scroll to about"><ArrowDown size={18}/></a>
      </div>
    </section>
  );
}
