import { useState } from "react";
import { ArrowUpRight, AudioLines, LockKeyhole } from "lucide-react";
import { featuredProject } from "../data/projects";

export default function FeaturedProject() {
  const [activeStep, setActiveStep] = useState(2);
  const active = featuredProject.architecture[activeStep];

  return (
    <section className="featured-section section-wrap" id="work" aria-labelledby="featured-title">
      <div className="section-intro-row">
        <div>
          <p className="eyebrow section-kicker"><span className="eyebrow-mark" aria-hidden="true" /> Selected work / 01—04</p>
          <h2 className="section-heading" id="featured-title">Ideas with an <em>implementation.</em></h2>
        </div>
        <p className="section-aside-copy">A few systems I’ve been building, from the first question through the working parts.</p>
      </div>

      <article className="featured-project project-paper">
        <div className="feature-copy">
          <div className="project-overline"><span className="project-number">{featuredProject.number}</span><span>{featuredProject.type}</span></div>
          <h3 className="feature-name">OMI<span>MIND</span></h3>
          <p className="feature-descriptor">{featuredProject.descriptor}</p>
          <p className="feature-description">{featuredProject.description}</p>
          <ul className="stack-list" aria-label="OMIMIND technologies">
            {featuredProject.stack.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <div className="project-links feature-links">
            <a className="button button-dark" href={featuredProject.live} target="_blank" rel="noopener noreferrer">Open live app <ArrowUpRight size={15} aria-hidden="true" /></a>
            <a className="text-action" href={featuredProject.source} target="_blank" rel="noopener noreferrer">Source code <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
          <p className="project-evidence feature-status">A read-only sample is available in the live app.</p>
          <a className="event-reference" href={featuredProject.eventUrl} target="_blank" rel="noopener noreferrer">Built for {featuredProject.event} <ArrowUpRight size={13} aria-hidden="true" /></a>
        </div>

        <div className="feature-diagram-wrap">
          <div className="diagram-heading"><span>System map</span><span>Private by account</span></div>
          <div className="memory-flow" aria-label="OMIMIND conversation memory system map">
            <div className="flow-source"><span className="flow-icon"><AudioLines size={19} aria-hidden="true" /></span><span>Omi +<br />browser</span></div>
            <span className="flow-connector" aria-hidden="true"><i /></span>
            <div className="flow-store"><span className="store-lines" aria-hidden="true"><i /><i /><i /></span><span>Qdrant<br /><small>scoped recall</small></span></div>
            <span className="flow-connector flow-return" aria-hidden="true"><i /></span>
            <div className="flow-answer"><span className="flow-icon"><LockKeyhole size={17} aria-hidden="true" /></span><span>Grounded<br />answer</span></div>
          </div>
          <div className="architecture-control">
            <p className="control-label">Trace the flow <span>Choose a step</span></p>
            <div className="flow-step-list" role="group" aria-label="OMIMIND architecture stages">
              {featuredProject.architecture.map((step, index) => (
                <button
                  className={`flow-step${activeStep === index ? " is-active" : ""}`}
                  type="button"
                  key={step.name}
                  onClick={() => setActiveStep(index)}
                  aria-pressed={activeStep === index}
                  aria-controls="flow-description"
                >
                  <span>0{index + 1}</span>{step.name}
                </button>
              ))}
            </div>
            <p className="flow-description" id="flow-description" aria-live="polite"><strong>{active.name}.</strong> {active.detail}</p>
          </div>
          <div className="diagram-footnote"><span>01 / Context</span><span>Answer stays tied to its source</span></div>
        </div>
      </article>
    </section>
  );
}
