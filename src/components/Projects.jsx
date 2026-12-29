import { memo, useState } from "react";
import {
  ArrowUpRight, ChevronLeft, ChevronRight, Github, Globe,
  AudioLines, LockKeyhole, Search, MessageSquareText,
} from "lucide-react";
import { featuredProject, projects } from "../data/projects";
import { studies } from "../data/studies";
import CaseStudy from "./CaseStudy";
import ProjectArt from "./ProjectArt";

const Artwork = memo(ProjectArt);
const icons = [AudioLines, LockKeyhole, Search, MessageSquareText];
const allProjects = [featuredProject, ...projects];

function Flow() {
  const [stage, choose] = useState(0);
  const { architecture } = featuredProject;
  return (
    <div className="flow">
      <h3>How a meeting becomes an answer</h3>
      <div role="group" aria-label="OMIMIND architecture" className="stages">
        {architecture.map(({ name }, i) => {
          const Icon = icons[i];
          return <button key={name} aria-pressed={stage === i} onClick={() => choose(i)}><Icon size={20} />{name}</button>;
        })}
      </div>
      <p aria-live="polite">{architecture[stage].detail}</p>
    </div>
  );
}

export default function Projects() {
  const [open, select] = useState(null);
  const [active, setActive] = useState(0);
  const project = allProjects[active];
  const move = (diff) => setActive((current) => (current + diff + allProjects.length) % allProjects.length);
  return (
    <section id="work" className="wrap block work-section" aria-labelledby="work-title">
      <div className="sectionHead">
        <div>
          <p className="eyebrow">Selected work</p>
          <h2 id="work-title">Built to<br /> <em>make a difference.</em></h2>
        </div>
        <a href="https://github.com/masood-mashu" target="_blank" rel="noreferrer" className="pill">
          <Github size={18} /> All repositories <ArrowUpRight size={17} />
        </a>
      </div>
      <div id="toolkit" className="project-shelf">
        <div className="project-picker" role="group" aria-label="Choose a project">
          {allProjects.map((item, i) => (
            <button key={item.number} className="project-choice" aria-pressed={i === active} onClick={() => setActive(i)}>
              <span className="choice-number">{item.number}</span><span>{item.name}</span><ArrowUpRight size={15} />
            </button>
          ))}
        </div>
        <div className="project-stage" role="group" aria-label="Project gallery" onKeyDown={e => {
          if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
            e.preventDefault(); move(e.key === "ArrowLeft" ? -1 : 1);
          }
        }}>
          <button className="poster explore stage-poster" aria-haspopup="dialog" aria-label={"Explore " + project.name} onClick={() => select(project)}>
            <Artwork number={project.number} />
            <span className="poster-action"><ArrowUpRight size={21} /> Explore case study</span>
          </button>
          <article className="stage-info" key={project.number}>
            <div className="stage-top">
              <span className="label">{String(active + 1).padStart(2, "0")} / {String(allProjects.length).padStart(2, "0")}</span>
              <div className="slide-control">
                <button className="round" aria-label="Previous project" onClick={() => move(-1)}><ChevronLeft /></button>
                <button className="round" aria-label="Next project" onClick={() => move(1)}><ChevronRight /></button>
              </div>
            </div>
            <p className="project-type">{project.type}</p>
            <h3 aria-live="polite">{project.name}</h3>
            <p>{studies[project.number].summary}</p>
            <div className="tags" aria-label={project.name + " technologies"}>
              {project.stack.map(tag => <span key={tag}>{tag}</span>)}
            </div>
            {project.evidence && <p className="project-evidence">{project.evidence}</p>}
            <div className="links">
              {project.live && <a href={project.live} target="_blank" rel="noreferrer" aria-label={project.name + " live demo"}><Globe size={16} /> Live demo</a>}
              <a href={project.source} target="_blank" rel="noreferrer" aria-label={project.name + " source code"}><Github size={16} /> Source code</a>
            </div>
            <button className="pill primary stage-cta" aria-haspopup="dialog" onClick={() => select(project)}>Read case study <ArrowUpRight size={18} /></button>
          </article>
        </div>
        {active === 0 && <div className="featureDetail stage-flow"><Flow /><button className="pill" onClick={() => select(project)} aria-haspopup="dialog">Try an illustrative example <ArrowUpRight size={17} /></button></div>}
      </div>
      {open && <CaseStudy project={open} close={() => select(null)} />}
    </section>
  );
}
