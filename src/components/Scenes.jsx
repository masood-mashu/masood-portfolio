import { createElement } from "react";
import { Clouds } from "./Sky";
import { toolkit } from "../data/projects";
import { ScanSearch, Blocks, ListChecks } from "lucide-react";

export function Identity() {
  return (
    <section id="about" className="identity" data-scene="portrait" aria-label="About Mohammed">
      <div className="portrait-pin">
        <div className="portrait sky">
          <h2><span>Mohammed</span> <em>Masood</em></h2>
          <svg className="subject" viewBox="0 34 1066 1380" role="img" aria-label="Mohammed Masood">
            {/* Keep the outline in the original JPEG's coordinates and crop only the viewport. */}
            <defs><clipPath id="portrait-outline">
              <path d="M0 1600V1420 Q15 1132 101 1060 L207 1000 L311 939 L366 856
                Q376 843 400 825 L396 767 Q368 732 354 674
                C332 684 314 633 299 586 Q293 513 327 527 L309 479
                Q281 457 278 434 Q246 410 265 369 Q266 314 286 302
                Q292 247 316 264 Q317 226 354 208 Q361 184 380 182
                Q402 152 451 157 Q475 134 514 141 Q540 125 572 136
                Q600 119 635 151 Q664 159 679 181 Q730 212 734 241
                Q740 262 763 285 Q783 318 781 369 Q791 415 757 433
                L723 523 Q760 493 758 562 C752 617 728 680 707 666
                Q699 720 683 754 L687 824 Q713 848 730 876 L764 920
                L890 981 Q972 1007 993 1022 Q1057 1058 1066 1410 V1600Z"/>
            </clipPath></defs>
            <image href="/portrait.jpg" width="1066" height="1600" clipPath="url(#portrait-outline)"/>
          </svg>
          <p>I build interfaces for <em>complex systems.</em></p>
          <div className="portrait-depth" aria-hidden="true">
            <img src="/sky/c.webp" alt="" />
            <img src="/sky/a.webp" alt="" />
          </div>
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
  [ScanSearch, "Understand", "Find the transcript behind an OMIMIND answer.", "Evidence before confidence"],
  [Blocks, "Build", "Let RazP block a duplicate reminder.", "Rules where they matter"],
  [ListChecks, "Verify", "Recheck the repaired page in A11yFix.", "Useful over impressive"],
];

export function Journey() {
  return (
    <section id="process" className="journey sky" data-scene="journey" aria-labelledby="process-title">
      <div className="journey-pin">
        <h2 id="process-title">How I like <em>to work.</em></h2>
        <div className="route">
          <svg viewBox="0 0 1000 200" preserveAspectRatio="none" fill="none" aria-hidden="true">
            <path d="M0 190Q500 -150 1000 190" stroke="white" strokeWidth="2" strokeDasharray="1 9" strokeLinecap="round"/>
          </svg>
        </div>
        <ol>
          {steps.map(([Icon,title,caption,principle],i) => (
            <li key={title}>
              <div><span className="eyebrow">Step 0{i+1} / 03</span><h3>{title}</h3><p>{caption}</p></div>
              <div className="paper-note">{createElement(Icon, {size:56, strokeWidth:1.5, "aria-hidden":true})}{principle}</div>
            </li>
          ))}
        </ol>
        <div className="stops" role="group" aria-label="Process steps">
          {steps.map(([, title], i) => (
            <button key={title} onClick={e => {
              const section = e.currentTarget.closest("section");
              const distance = section.offsetHeight - section.firstElementChild.offsetHeight;
              window.scrollBy({ top: section.getBoundingClientRect().top + distance * i / (steps.length - 1) });
            }}>{title}</button>
          ))}
        </div>
        <Clouds />
      </div>
    </section>
  );
}
