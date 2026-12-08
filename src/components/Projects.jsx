import { m } from "framer-motion"
import { ArrowUpRight, Database, Home, Ship } from "lucide-react"

const PROJECTS = [
  {
    number: "02", title: "Project Rainfall", kind: "KSP Datathon 2026 · prototype",
    description: "A conversational FIR data assistant with SQL, relationship graphs, investigation timelines, and evidence-linked summaries. The repository records live checks for its deployed Catalyst demo; its dataset is synthetic.",
    tech: ["React", "Zoho Catalyst", "ZCQL", "RAG"],
    live: "https://project-rainfall-60079554686.development.catalystserverless.in/app/index.html",
    github: "https://github.com/masood-mashu/datathon-2026", icon: <Database size={20} />,
  },
  {
    number: "03", title: "House Price Predictor", kind: "Machine learning · live app",
    description: "A California housing price app with exploratory analysis, model comparison, and an interactive prediction flow. The project reports an 80.5% R² for its Random Forest model.",
    tech: ["Python", "Scikit-learn", "Streamlit", "Plotly"],
    live: "https://house-price-predictor-live.streamlit.app/",
    github: "https://github.com/masood-mashu/house-price-predictor", icon: <Home size={20} />,
  },
  {
    number: "04", title: "Titanic Survival Dashboard", kind: "Data science · live app",
    description: "An end-to-end survival analysis project that takes the Titanic dataset through cleaning, exploratory analysis, visual storytelling, and a Random Forest prediction demo.",
    tech: ["Python", "Pandas", "Scikit-learn", "Streamlit", "Plotly"],
    live: "https://titanic-dashboard-analysiss.streamlit.app/",
    github: "https://github.com/masood-mashu/titanic-dashboard", icon: <Ship size={20} />,
  },
]

function Projects() {
  return (
    <section id="projects" className="projects-section" aria-labelledby="projects-title">
      <div className="content-width">
        <div className="section-label">// Selected projects · 02—04</div>
        <div className="section-heading-row">
          <h2 id="projects-title" className="font-display section-title">More work, in context.</h2>
          <a className="text-link" href="https://github.com/masood-mashu" target="_blank" rel="noreferrer">All repositories <ArrowUpRight size={14} /></a>
        </div>
        <div className="projects-grid">
          {PROJECTS.map((project, index) => (
            <m.article
              key={project.number}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              viewport={{ once: true, amount: 0.1 }}
              className="card project-card project-card-clean"
            >
              <div className="project-meta"><span>{project.number} / 04</span><span>{project.kind}</span></div>
              <div className="project-title-row"><span className="project-icon">{project.icon}</span><h3 className="font-display">{project.title}</h3></div>
              <p className="project-description">{project.description}</p>
              <div className="tag-list" aria-label={`${project.title} technologies`}>
                {project.tech.map((item) => <span className="tag" key={item}>{item}</span>)}
              </div>
              <div className="project-actions">
                <a href={project.live} target="_blank" rel="noreferrer">Live project <ArrowUpRight size={14} /></a>
                <a href={project.github} target="_blank" rel="noreferrer">Code <ArrowUpRight size={14} /></a>
              </div>
            </m.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
