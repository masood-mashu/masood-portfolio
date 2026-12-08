import { m } from "framer-motion"
import { ArrowUpRight, Accessibility, Database, ShieldCheck } from "lucide-react"

const PROJECTS = [
  {
    number: "02", title: "Project Rainfall", kind: "KSP Datathon 2026 · synthetic data",
    description: "An investigation assistant that connects natural-language questions to SQL, relationship graphs, timelines, and evidence-linked summaries. Built as a prototype for the Karnataka State Police Datathon.",
    tech: ["React", "Zoho Catalyst", "ZCQL", "RAG"],
    live: "https://project-rainfall-60079554686.development.catalystserverless.in/app/index.html",
    github: "https://github.com/masood-mashu/datathon-2026", icon: <Database size={20} />,
  },
  {
    number: "03", title: "A11yFix", kind: "Meta × PyTorch OpenEnv Hackathon 2026 · Grand Finale",
    description: "An OpenEnv-style reinforcement-learning environment where agents inspect a simplified page structure and repair accessibility issues such as missing labels and image descriptions. Verified with 28 automated tests.",
    tech: ["Python", "FastAPI", "OpenEnv", "Docker"],
    github: "https://github.com/masood-mashu/a11yfix", icon: <Accessibility size={20} />,
  },
  {
    number: "04", title: "RazP", kind: "Razorpay AI Buildathon 2026 · 99 tests",
    description: "A payment-recovery engine that lets Gemini interpret failure context while deterministic policy checks control money movement, retries, idempotency, and the audit trail.",
    tech: ["Python", "FastAPI", "Gemini", "PostgreSQL", "Pytest"],
    github: "https://github.com/masood-mashu/RazP", icon: <ShieldCheck size={20} />,
  },
]

function Projects() {
  return (
    <section id="projects" className="projects-section" aria-labelledby="projects-title">
      <div className="content-width">
        <div className="section-label">Selected work · 02—04</div>
        <div className="section-heading-row">
          <h2 id="projects-title" className="font-display section-title">Built, tested, and explained.</h2>
          <a className="text-link" href="https://github.com/masood-mashu" target="_blank" rel="noreferrer">All repositories <ArrowUpRight size={14} /></a>
        </div>
        <div className="projects-grid">
          {PROJECTS.map((project, index) => (
            <m.article
              key={project.number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              viewport={{ once: true, amount: 0.1 }}
              className="card project-card project-card-clean"
            >
              <div className="project-meta"><span>Project {project.number}</span><span>{project.kind}</span></div>
              <div className="project-title-row"><span className="project-icon" aria-hidden="true">{project.icon}</span><h3 className="font-display">{project.title}</h3></div>
              <p className="project-description">{project.description}</p>
              <div className="tag-list" aria-label={`${project.title} technologies`}>
                {project.tech.map((item) => <span className="tag" key={item}>{item}</span>)}
              </div>
              <div className="project-actions">
                {project.live && <a href={project.live} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={14} /></a>}
                <a href={project.github} target="_blank" rel="noreferrer">Source code <ArrowUpRight size={14} /></a>
              </div>
            </m.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
