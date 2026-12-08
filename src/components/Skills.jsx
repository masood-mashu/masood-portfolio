import { m } from "framer-motion"
import { BarChart3, Braces, Database, Sparkles } from "lucide-react"

const GROUPS = [
  { title: "Data & machine learning", icon: <BarChart3 size={18} />, items: ["Python", "Pandas", "NumPy", "Scikit-learn", "EDA", "Plotly", "Streamlit"] },
  { title: "AI product work", icon: <Sparkles size={18} />, items: ["RAG", "Vector search", "Agent workflows", "Grounded answers", "LLM integrations"] },
  { title: "Web & APIs", icon: <Braces size={18} />, items: ["React", "JavaScript", "FastAPI", "REST APIs", "HTML & CSS"] },
  { title: "Platforms & tools", icon: <Database size={18} />, items: ["Supabase", "Qdrant", "Zoho Catalyst", "Git & GitHub", "SQL"] },
]

function Skills() {
  return (
    <section id="skills" className="skills-section" aria-labelledby="skills-title">
      <div className="content-width">
        <div className="section-label">// Tools I use · 05</div>
        <div className="section-heading-row">
          <h2 id="skills-title" className="font-display section-title">A practical toolkit.</h2>
          <p className="section-intro">The technologies are easiest to understand through the projects above.</p>
        </div>
        <div className="toolkit-grid">
          {GROUPS.map((group, index) => (
            <m.div
              key={group.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.07 }}
              viewport={{ once: true, amount: 0.1 }}
              className="toolkit-group"
            >
              <h3 className="toolkit-heading"><span>{group.icon}</span>{group.title}</h3>
              <div className="tag-list">{group.items.map((item) => <span className="tag" key={item}>{item}</span>)}</div>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
