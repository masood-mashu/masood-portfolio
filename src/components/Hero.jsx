import { ArrowDown, ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="hero-section section-wrap" id="top" aria-labelledby="hero-title">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-mark" aria-hidden="true" /> Software engineering · Applied AI · Data</p>
          <h1 className="hero-title" id="hero-title">
            Mohammed<br />
            <span>Masood<span className="hero-period">.</span></span>
          </h1>
          <div className="hero-statement">
            <span className="rule" aria-hidden="true" />
            <p>I build thoughtful interfaces around systems that need to <em>work in the real world.</em></p>
          </div>
          <div className="hero-actions">
            <a className="button button-dark" href="#work">Explore selected work <ArrowDown size={15} aria-hidden="true" /></a>
            <a className="text-action" href="/Mohammed-Masood-Resume.pdf" target="_blank" rel="noopener noreferrer">
              Resume <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        <aside className="hero-aside" aria-label="A map of my work">
          <div className="aside-topline"><span>Field notes / 01</span><span>Bengaluru, IN</span></div>
          <div className="hero-map">
            <svg className="hero-map-lines" viewBox="0 0 440 340" fill="none" aria-hidden="true">
              <path d="M67 87H188C212 87 217 104 217 126V162C217 184 231 198 255 198H371" />
              <path d="M67 167H146C169 167 178 180 178 200V236C178 259 194 274 217 274H371" />
              <path d="M67 247H117C140 247 145 239 145 221V203C145 181 159 167 181 167H371" />
              <path className="map-route" d="M67 87H188C212 87 217 104 217 126V162C217 184 231 198 255 198H371" />
            </svg>
            <div className="map-origin"><span className="origin-pulse" aria-hidden="true" /><span>QUESTION<br />OR SIGNAL</span></div>
            <div className="map-node node-one"><i aria-hidden="true">01</i><span>Understand</span></div>
            <div className="map-node node-two"><i aria-hidden="true">02</i><span>Build</span></div>
            <div className="map-node node-three"><i aria-hidden="true">03</i><span>Verify</span></div>
            <div className="map-output"><span className="output-glyph" aria-hidden="true">↗</span><span>USEFUL<br />OUTCOME</span></div>
            <span className="map-coordinate coordinate-a">12°58' N</span>
              <span className="map-coordinate coordinate-b">77°35' E</span>
          </div>
          <div className="aside-caption"><span>How I like to work</span><p>Make the logic visible. Keep the human in the loop.</p></div>
        </aside>
      </div>
      <div className="hero-bottomline">
        <span>Final-year CSE (Data Science) student<br />Bangalore Institute of Technology</span>
        <a href="#work" aria-label="Scroll to selected work">Scroll to the work <ArrowDown size={14} aria-hidden="true" /></a>
        <span className="hero-edition">Portfolio / 2026</span>
      </div>
    </section>
  );
}
