import { memo, useState } from "react";
import { Plus, Github } from "lucide-react";
import { featuredProject, projects } from "../data/projects";
import { studies } from "../data/studies";
import CaseStudy from "./CaseStudy";
import ProjectArt from "./ProjectArt";

const Artwork = memo(ProjectArt);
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
      <div className="projects">
        {[featuredProject, ...projects].map((project) => (
          <article key={project.number}>
            <button
              aria-haspopup="dialog"
              aria-label={"Explore " + project.name}
              onClick={() => select(project)}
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
            <div className="tags">
              {project.stack.slice(0, 4).map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
      {open && <CaseStudy project={open} close={() => select(null)} />}
    </section>
  );
}
