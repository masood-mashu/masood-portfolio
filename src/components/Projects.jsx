import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/projects";

function ProjectDiagram({ project, variant }) {
  return (
    <div className={`project-diagram project-diagram-${variant}`} aria-label={`${project.name} system map`}>
      <div className="mini-diagram-label"><span>System map</span><span>{project.number} / flow</span></div>
      <div className="mini-flow">
        {project.architecture.map((step, index) => (
          <div className="mini-flow-item" key={step}>
            <span className="mini-flow-node"><i>0{index + 1}</i></span>
            <span className="mini-flow-name">{step}</span>
            {index < project.architecture.length - 1 && <span className="mini-flow-line" aria-hidden="true"><i /></span>}
          </div>
        ))}
      </div>
      <div className="diagram-orbit orbit-first" aria-hidden="true" />
      <div className="diagram-orbit orbit-second" aria-hidden="true" />
      <div className="diagram-stamp" aria-hidden="true">{variant === "rainfall" ? "CASE / TRACE" : variant === "a11y" ? "DOM / REPAIR" : "POLICY / GATE"}</div>
    </div>
  );
}

function ProjectCard({ project, index }) {
  const variant = ["rainfall", "a11y", "razp"][index];
  return (
    <article className={`project-entry project-entry-${variant}`}>
      <ProjectDiagram project={project} variant={variant} />
      <div className="project-entry-copy">
        <div className="project-overline"><span className="project-number">{project.number}</span><span>{project.type}</span></div>
        <h3>{project.name}</h3>
        <p className="project-description">{project.description}</p>
        <ul className="stack-list" aria-label={`${project.name} technologies`}>
          {project.stack.map((item) => <li key={item}>{item}</li>)}
        </ul>
        {project.note && <p className="project-evidence">{project.note}</p>}
        {project.evidence && <p className="project-evidence">{project.evidence}</p>}
        <div className="project-links">
          {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer">Live demo <ArrowUpRight size={14} aria-hidden="true" /></a>}
          <a href={project.source} target="_blank" rel="noopener noreferrer">Repository <ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section className="projects-section section-wrap" aria-labelledby="projects-title">
      <div className="section-intro-row projects-intro">
        <div>
          <p className="eyebrow section-kicker"><span className="eyebrow-mark" aria-hidden="true" /> More work / 02—04</p>
          <h2 className="section-heading" id="projects-title">The details are<br /><em>the point.</em></h2>
        </div>
        <a className="text-action all-work-link" href="https://github.com/masood-mashu" target="_blank" rel="noopener noreferrer">Browse all repositories <ArrowUpRight size={15} aria-hidden="true" /></a>
      </div>
      <div className="project-list">
        {projects.map((project, index) => <ProjectCard project={project} index={index} key={project.number} />)}
      </div>
    </section>
  );
}
