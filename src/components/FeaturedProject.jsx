import { m } from "framer-motion"
import { ArrowUpRight, AudioLines, BrainCircuit, CalendarCheck, ShieldCheck } from "lucide-react"

const capabilities = [
  { icon: <AudioLines size={17} />, label: "Capture", detail: "Omi + browser transcripts" },
  { icon: <BrainCircuit size={17} />, label: "Recall", detail: "Searchable meeting memory" },
  { icon: <CalendarCheck size={17} />, label: "Follow through", detail: "Decisions and action items" },
  { icon: <ShieldCheck size={17} />, label: "Privacy", detail: "Account-scoped workspaces" },
]

function FeaturedProject() {
  return (
    <section className="featured-section" aria-labelledby="featured-title">
      <div className="content-width">
        <div className="section-label">// Featured work · 01</div>
        <m.article
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          viewport={{ once: true, amount: 0.15 }}
          className="card project-card featured-project"
        >
          <div className="featured-copy">
            <div className="eyebrow"><span className="status-dot" /> HiDevs hackathon entry · live demo</div>
            <h2 id="featured-title" className="font-display featured-title">OMI<span>MIND</span></h2>
            <p className="featured-lede">A private memory for conversations.</p>
            <p className="featured-description">
              OMIMIND turns Omi and browser transcripts into searchable meeting context, grounded answers,
              decisions, and follow-ups. Built with a React dashboard, FastAPI, Supabase Auth, Qdrant,
              and Lyzr orchestration.
            </p>
            <div className="tag-list" aria-label="OMIMIND technologies">
              {["React", "FastAPI", "Supabase", "Qdrant", "Lyzr"].map((item) => <span className="tag" key={item}>{item}</span>)}
            </div>
            <div className="featured-links">
              <a className="btn-primary" href="https://omimind.vercel.app/" target="_blank" rel="noreferrer">Explore OMIMIND <ArrowUpRight size={15} /></a>
              <a className="text-link" href="https://github.com/masood-mashu/omimind-2.0" target="_blank" rel="noreferrer">Source code <ArrowUpRight size={14} /></a>
            </div>
            <a className="hackathon-link" href="https://app.hidevs.xyz/hackathons/stop-prompting-solo-agents-hackathon-2026" target="_blank" rel="noreferrer">HiDevs · Stop Prompting, Solo Agents <ArrowUpRight size={13} /></a>
          </div>
          <div className="featured-visual" aria-label="OMIMIND project capabilities">
            <div className="signal-orbit orbit-a" aria-hidden="true" />
            <div className="signal-orbit orbit-b" aria-hidden="true" />
            <div className="memory-core"><AudioLines size={27} /><span>OMI<br />MEMORY</span></div>
            <div className="capability-list">
              {capabilities.map(({ icon, label, detail }) => (
                <div className="capability-row" key={label}>
                  <span className="capability-icon">{icon}</span>
                  <span><strong>{label}</strong><small>{detail}</small></span>
                  <span className="capability-check" aria-hidden="true">↗</span>
                </div>
              ))}
            </div>
          </div>
        </m.article>
      </div>
    </section>
  )
}

export default FeaturedProject
