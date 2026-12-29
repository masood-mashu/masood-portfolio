import { createElement } from "react";
import { Clouds, Plane } from "./Sky";
import { projects, featuredProject, toolkit } from "../data/projects";
import { ScanSearch, Blocks, ListChecks } from "lucide-react";

export function Identity() {
  return (
    <section id="about" className="identity" data-scene="portrait" aria-label="About Mohammed">
      <div className="portrait-pin">
        <div className="portrait sky">
          <h2>Mohammed <em>Masood</em></h2>
          <svg className="subject" viewBox="0 0 680 880" role="img" aria-label="Mohammed Masood">
            {/* This outline follows the current photo. Remove clipPath on the image for a transparent replacement. */}
            <defs><clipPath id="portrait-outline">
              <path d="M0 880V666Q15 604 36 596L81 565C162 546 240 511 265 478L270 398Q256 382 252 350C224 352 212 282 222 265Q226 256 234 262L232 208 219 153Q225 130 240 108L270 76Q292 56 343 52L380 47Q430 48 459 81Q507 109 512 169L483 241 466 286C504 235 489 357 457 361L439 405 439 488C451 537 527 555 590 583Q618 597 650 629Q671 669 680 728V880Z"/>
            </clipPath></defs>
            <image href="/portrait.jpg" width="680" height="880" clipPath="url(#portrait-outline)"/>
          </svg>
          <p>I build thoughtful interfaces around systems that need to <em>work in the real world.</em></p>
          <Clouds />
        </div>
      </div>
    </section>
  );
}

const tools = toolkit.flatMap(group => group.items.slice(0, 2));

export function Paint() {
  return (
    <>
      <div className="belt" aria-hidden="true">
        {[0,1].map(i => <div key={i}>{tools.map(tool => <span key={tool}>{tool}</span>)}</div>)}
      </div>
      <div className="paint" data-scene="paint" aria-hidden="true">
        <div>
          <svg viewBox="0 0 1000 500" preserveAspectRatio="none">
            <path d="M-130 88L1110 -64 -120 302 1120 107 -100 532 1120 289 -100 715 1100 418" pathLength="1" />
          </svg>
        </div>
      </div>
    </>
  );
}

const steps = [
  [ScanSearch, "Understand", "Question or signal", "Evidence before confidence"],
  [Blocks, "Build", "Make the logic visible", "Rules where they matter"],
  [ListChecks, "Verify", "Keep the human in the loop", "Useful over impressive"],
];

export function Journey() {
  return (
    <section id="process" className="journey sky" data-scene="journey" aria-labelledby="process-title">
      <div className="journey-pin">
        <h2 id="process-title">How I like <em>to work.</em></h2>
        <div className="route">
          <svg viewBox="0 0 1000 200" preserveAspectRatio="none" fill="none" aria-hidden="true">
            <path d="M0 180Q260 -70 550 130T1000 20" stroke="white" strokeWidth="2" strokeDasharray="7 8"/>
          </svg>
          <Plane />
        </div>
        <ol>
          {steps.map(([Icon,title,caption,principle],i) => (
            <li key={title}>
              <div><span className="eyebrow">Step 0{i+1} / 03</span><h3>{title}</h3><p>{caption}</p></div>
              <div className="paper-note">{createElement(Icon, {size:56, strokeWidth:1.5, "aria-hidden":true})}{principle}</div>
            </li>
          ))}
        </ol>
        <Clouds />
      </div>
    </section>
  );
}

const results = [
  [featuredProject.number, featuredProject.architecture.length, featuredProject.name, "Stages from capture to a grounded answer"],
  ...projects.filter(p => p.evidence).map(p => {
    const [count, ...description] = p.evidence.split(" ");
    return [p.number, count, p.name, description.join(" ")];
  }),
];

export function Results() {
  return (
    <section className="results" data-scene="results" aria-labelledby="result-title" style={{ "--cards": results.length }}>
      <div className="results-pin section-wrap">
        <div><p className="eyebrow">Field notes / 2026</p><h2 id="result-title">The details are <em>the point.</em></h2></div>
        <ol>
          {results.map(([number,count,name,detail]) => <li key={name}>
            <span className="eyebrow">{number} / {name}</span><strong>{count}</strong><p>{detail}</p>
          </li>)}
        </ol>
      </div>
    </section>
  );
}
