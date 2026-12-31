import { lazy, Suspense, useRef } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Network, Accessibility, ShieldCheck, AudioLines, ScanEye, Siren } from "lucide-react";
import { projects as deck, ordinal, projectPath } from "../data/projects";
import { useCaseStudy } from "./useCaseStudy";
import FeaturedProject from "./FeaturedProject";

const CaseStudy = lazy(() => import("./CaseStudy"));

const icons = {
  omimind: AudioLines, "vgam-net": ScanEye, a11yfix: Accessibility,
  "incident-commander": Siren, rainfall: Network, razp: ShieldCheck,
};

function SystemMap({ project, preview = false }) {
  const Icon = icons[project.id] || Network;
  return (
    <div className={"system-map map-" + project.id}>
      <div className="map-bar"><span className="lights"><i/><i/><i/></span>{project.name} / System map</div>
      {project.id === "omimind" && !preview ? <FeaturedProject project={project} /> : (
        <div className="map-flow">
          <Icon size={62} strokeWidth={1.5} />
          <ol>{project.architecture.map((step,i) => <li key={i}><span>0{i+1}</span>{step.name || step}</li>)}</ol>
          <p>{project.note || project.evidence}</p>
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  const { open, index, setIndex, trigger, show, close } = useCaseStudy();
  const start = useRef(null);
  const project = deck[index];
  if (!project) return <section id="work" className="work sky"><p className="section-wrap">Projects are temporarily unavailable. <a href="https://github.com/masood-mashu">Browse GitHub</a></p></section>;
  function shift(direction) {
    setIndex(current => (current + direction + deck.length) % deck.length);
  }
  function begin(e) {
    if (!e.isPrimary || e.button !== 0 || e.target.closest("button")) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    start.current = { x: e.clientX, y: e.clientY, time: e.timeStamp };
  }
  function drag(e) {
    if (!start.current || !e.isPrimary) return;
    const dx = e.clientX - start.current.x;
    if (Math.abs(dx) < Math.abs(e.clientY - start.current.y)) return;
    const node = e.currentTarget;
    node.classList.add("dragging");
    node.style.setProperty("--drag", Math.max(-1, Math.min(1, dx / node.clientWidth)));
  }
  function end(e) {
    if (!start.current || !e.isPrimary) return;
    const dx = e.clientX - start.current.x;
    const dy = e.clientY - start.current.y;
    const speed = Math.abs(dx) / Math.max(1, e.timeStamp - start.current.time);
    if (e.type === "pointerup" && Math.abs(dx) > Math.abs(dy) &&
        (Math.abs(dx) > 50 || (Math.abs(dx) > 22 && speed > .45))) {
      shift(dx > 0 ? -1 : 1);
    }
    e.currentTarget.classList.remove("dragging");
    e.currentTarget.style.removeProperty("--drag");
    start.current = null;
  }

  return (
    <section className="work sky" id="work" aria-labelledby="work-title">
      <div className="section-wrap">
        <div className="work-heading">
          <h2 id="work-title"><em>[</em> Work <em>]</em></h2>
        </div>
        <p className="work-intro">{deck.length} projects, from meeting memory to payment recovery.</p>
        <div className="deck" role="group" aria-roledescription="carousel" aria-label="Project system maps"
          onKeyDown={e => {
            if (!["ArrowRight", "ArrowLeft"].includes(e.key) || e.altKey || e.metaKey || e.ctrlKey) return;
            e.preventDefault();
            const direction = e.key === "ArrowRight" ? 1 : -1;
            if (e.target.closest(".deck-tabs")) {
              const buttons = e.currentTarget.querySelectorAll(".deck-tabs button");
              const next = (index + direction + deck.length) % deck.length;
              buttons[next].focus({ preventScroll: true });
            } else if (e.target.closest(".stage, .project")) {
              e.currentTarget.querySelector(".switcher button:last-of-type").focus({ preventScroll: true });
            }
            shift(direction);
          }}>
          <div className="deck-info">
            <div className="switcher">
              <button aria-label="Previous project" onClick={() => shift(-1)}><ChevronLeft/></button>
              <span aria-live="polite" aria-atomic="true"><b>{ordinal(index+1)}</b> / {ordinal(deck.length)}<span className="sr-only"> {project.name}</span></span>
              <button aria-label="Next project" onClick={() => shift(1)}><ChevronRight/></button>
            </div>
            <article key={project.id} className="project">
              <p className="eyebrow">{project.featured && "Featured · "}{project.type}</p>
              <h3>{project.name}</h3>
              {project.descriptor && <p className="descriptor">{project.descriptor}</p>}
              <p>{project.description}</p>
              <ul className="stack">{project.stack.map(item => <li key={item}>{item}</li>)}</ul>
              <a ref={trigger} className="text-action case-trigger" aria-haspopup="dialog" href={projectPath(project.id)} onClick={show}>
                {project.academic ? "Explore the research questions" : "Explore the case study"} <ArrowUpRight size={16}/>
              </a>
              <div className="actions">
                {project.live && <a className="pill" href={project.live} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15}/></a>}
                {project.source && <a className="pill glass" href={project.source} target="_blank" rel="noreferrer">Source code <ArrowUpRight size={15}/></a>}
                {project.academic && <a href="mailto:masoodmashu03@gmail.com?subject=VGAM-Net" className="pill">Ask about the project <ArrowUpRight size={15}/></a>}
              </div>
              {project.event && <div className="event"><a href={project.eventUrl} target="_blank" rel="noreferrer">Built for {project.event} ↗</a></div>}
            </article>
          </div>
          <div className="stage">
            <div className="cards" onPointerDown={begin} onPointerMove={drag} onPointerUp={end} onPointerCancel={end} onLostPointerCapture={end}>
              {deck.map((item, i) => {
                const offset = (i - index + deck.length) % deck.length;
                if (offset > 3) return null;
                return (
                  <div key={item.id} className="map-layer" data-offset={offset} inert={offset !== 0}>
                    <SystemMap project={item} preview={offset !== 0} />
                  </div>
                );
              })}
            </div>
            <span className="hand">Drag to explore ↝</span>
          </div>
          <div className="deck-tabs">
            {deck.map((p,i) => <button key={p.id} onClick={() => setIndex(i)} aria-pressed={i===index}>{p.name}</button>)}
            <a href="https://github.com/masood-mashu" target="_blank" rel="noreferrer" className="text-action">All repositories <ArrowUpRight size={15}/></a>
          </div>
        </div>
      </div>
      {open && (
        <Suspense fallback={<p role="status">Opening {open.name}…</p>}>
          <CaseStudy key={open.id} project={open} close={close} trigger={trigger} />
        </Suspense>
      )}
    </section>
  );
}
