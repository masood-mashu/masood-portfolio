import { useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Network, Accessibility, ShieldCheck, AudioLines } from "lucide-react";
import { featuredProject, projects } from "../data/projects";
import CaseStudy from "./CaseStudy";
import FeaturedProject from "./FeaturedProject";

const deck = [featuredProject, ...projects];
const icons = [AudioLines, Network, Accessibility, ShieldCheck];

function SystemMap({ project }) {
  const Icon = icons[deck.indexOf(project)] || Network;
  return (
    <div className={"system-map map-" + project.number}>
      <div className="map-bar"><span className="lights"><i/><i/><i/></span>{project.name} / System map</div>
      {project === featuredProject ? <FeaturedProject /> : (
        <div className="map-flow">
          <Icon size={62} strokeWidth={1.5} />
          <ol>{project.architecture.map((step,i) => <li key={step}><span>0{i+1}</span>{step}</li>)}</ol>
          <p>{project.note || project.evidence}</p>
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  const [open, select] = useState(null);
  const [index, setIndex] = useState(0);
  const start = useRef(null);
  const project = deck[index];
  function shift(direction) {
    setIndex(current => (current + direction + deck.length) % deck.length);
  }
  function begin(e) {
    if (!e.isPrimary || e.button !== 0 || e.target.closest("button")) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    start.current = e.clientX;
  }
  function end(e) {
    if (start.current === null || !e.isPrimary) return;
    const dx = e.clientX - start.current;
    if (Math.abs(dx) > 45) shift(dx > 0 ? -1 : 1);
    start.current = null;
  }

  return (
    <section className="work sky" id="work" aria-labelledby="work-title">
      <div className="section-wrap">
        <div className="work-heading">
          <h2 id="work-title"><em>[</em> Selected work <em>]</em></h2>
          <a href="https://github.com/masood-mashu" target="_blank" rel="noreferrer" className="text-action">All repositories <ArrowUpRight size={15}/></a>
        </div>
        <p className="work-intro">A few systems I’ve been building, from the first question through the working parts.</p>
        <div className="deck" role="group" aria-roledescription="carousel" aria-label="Project system maps"
          onKeyDown={e => { if (e.key === "ArrowRight") shift(1); if (e.key === "ArrowLeft") shift(-1); }}>
          <div className="deck-info">
            <div className="switcher">
              <button aria-label="Previous project" onClick={() => shift(-1)}><ChevronLeft/></button>
              <span aria-live="polite" aria-atomic="true">{project.number} / {String(deck.length).padStart(2,"0")}<span className="sr-only"> {project.name}</span></span>
              <button aria-label="Next project" onClick={() => shift(1)}><ChevronRight/></button>
            </div>
            <article key={project.name} className="project">
              <p className="eyebrow">{project.type}</p>
              <h3>{project.name}</h3>
              {project.descriptor && <p className="descriptor">{project.descriptor}</p>}
              <p>{project.description}</p>
              <ul className="stack">{project.stack.map(item => <li key={item}>{item}</li>)}</ul>
              <button className="text-action case-trigger" aria-haspopup="dialog" onClick={() => select(project)}>
                {project === featuredProject ? "Explore a sample meeting" : "Explore the case study"} <ArrowUpRight size={16}/>
              </button>
              <div className="actions">
                {project.live && <a className="pill" href={project.live} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15}/></a>}
                <a className="pill glass" href={project.source} target="_blank" rel="noreferrer">Source code <ArrowUpRight size={15}/></a>
              </div>
              {project.event && <div className="event">A read-only sample is available in the live app.<br/><a href={project.eventUrl} target="_blank" rel="noreferrer">Built for {project.event} ↗</a></div>}
            </article>
          </div>
          <div className="stage">
            <div className="cards" onPointerDown={begin} onPointerUp={end} onPointerCancel={() => { start.current = null; }}>
              <SystemMap key={project.name} project={project}/>
            </div>
            <span className="hand">Drag to explore ↝</span>
          </div>
          <div className="deck-tabs">{deck.map((p,i) => <button key={p.name} onClick={() => setIndex(i)} aria-pressed={i===index}>{p.name}</button>)}</div>
        </div>
      </div>
      {open && <CaseStudy project={open} close={() => select(null)} />}
    </section>
  );
}
