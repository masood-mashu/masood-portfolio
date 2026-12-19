import { memo, useState } from "react";
import {
  Plus,
  Github,
  Globe,
  AudioLines,
  LockKeyhole,
  Search,
  MessageSquareText,
} from "lucide-react";
import { featuredProject, projects } from "../data/projects";
import { studies } from "../data/studies";
import CaseStudy from "./CaseStudy";
import ProjectArt from "./ProjectArt";

const Artwork = memo(ProjectArt);
const icons = [AudioLines, LockKeyhole, Search, MessageSquareText];

function Flow() {
  const [stage, choose] = useState(0);
  const { architecture } = featuredProject;
  return (
    <div className="flow">
      <h3>How a meeting becomes an answer</h3>
      <div role="group" aria-label="OMIMIND architecture" className="stages">
        {architecture.map(({ name }, i) => {
          const Icon = icons[i];
          return (
            <button
              key={name}
              aria-pressed={stage === i}
              onClick={() => choose(i)}
            >
              <Icon size={20} />
              {name}
            </button>
          );
        })}
      </div>
      <p aria-live="polite">{architecture[stage].detail}</p>
    </div>
  );
}

function Project({ project, open, featured = false }) {
  return (
    <article className={featured ? "featured" : "compact"}>
      <div className="projectInfo">
        <button
          className="explore"
          aria-haspopup="dialog"
          aria-label={"Explore " + project.name}
          onClick={() => open(project)}
        >
          <span className="poster">
            <Artwork number={project.number} />
          </span>
          <span className="titleRow">
            {project.name}
            <span className="round">
              <Plus />
            </span>
          </span>
        </button>
        <p>{studies[project.number].summary}</p>
        <div className="tags" aria-label={project.name + " technologies"}>
          {project.stack.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <div className="links">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              aria-label={project.name + " live demo"}
            >
              <Globe size={16} />
              Live demo
            </a>
          )}
          <a
            href={project.source}
            target="_blank"
            rel="noreferrer"
            aria-label={project.name + " source code"}
          >
            <Github size={16} />
            Source code
          </a>
        </div>
      </div>
      {featured && (
        <div className="featureDetail">
          <span className="label">{project.type}</span>
          <Flow />
          <button
            className="pill primary"
            onClick={() => open(project)}
            aria-haspopup="dialog"
          >
            Explore a sample meeting
          </button>
        </div>
      )}
    </article>
  );
}
export default function Projects() {
  const [open, select] = useState(null);
  return (
    <section id="work" className="wrap block">
      <div className="sectionHead">
        <h2>
          Selected work<span>.</span>
        </h2>
        <a
          href="https://github.com/masood-mashu"
          target="_blank"
          rel="noreferrer"
        >
          <Github size={18} /> All repositories
        </a>
      </div>
      <div id="toolkit">
        <Project project={featuredProject} featured open={select} />
        <div className="projects">
          {projects.map((project) => (
            <Project key={project.number} project={project} open={select} />
          ))}
        </div>
      </div>
      {open && <CaseStudy project={open} close={() => select(null)} />}
    </section>
  );
}
