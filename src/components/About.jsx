import { m } from "framer-motion"
import {
  GraduationCap,
  School,
  MapPin,
  Target,
  Languages,
} from "lucide-react"

/**
 * About — Portfolio 2.0
 *
 * Content     : React portfolio (full info — CGPA, internship, goals)
 * Visual DNA  : HTML portfolio (section label style, stat boxes, borders)
 *
 * New additions:
 * - "// 01. About" section label from HTML portfolio
 * - Upgraded stats (2+ Live Projects, 8+ Tools, etc.)
 * - Internship at Innovant I.T. Solutions added (was missing from HTML portfolio)
 * - Stat boxes use HTML portfolio's sharp-border style
 * - Staggered scroll-triggered animations on every block
 */

const QUICK_FACTS = [
  { icon: <GraduationCap size={18} />, label: "Degree",     value: "B.E. CSE (Data Science)"             },
  { icon: <School        size={18} />, label: "College",    value: "BIT Bangalore"                       },
  { icon: <MapPin        size={18} />, label: "Location",   value: "Bangalore, India"                    },
  { icon: <Target        size={18} />, label: "Seeking",    value: "Software engineering, AI, and data internships" },
  { icon: <Languages     size={18} />, label: "Languages",  value: "English, Kannada, Hindi, Urdu"       },
]

function About() {
  return (
    <section
      id="about"
      className="about-section"
      style={{ position: "relative", zIndex: 2 }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>

        {/* ── Section label ──────────────────────────────── */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="section-label"
        >
          // 01. About
        </m.div>

        {/* ── Section title ───────────────────────────────── */}
        <m.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05 }}
          viewport={{ once: true }}
          className="font-display font-extrabold section-heading"
          style={{
            fontSize:     "clamp(32px, 5vw, 56px)",
            marginBottom: "60px",
            textAlign:    "left",
          }}
        >
          Who I Am
        </m.h2>

        {/* ── Two column grid ─────────────────────────────── */}
        <div
          style={{
            marginBottom:        "60px",
          }}
          className="about-grid"
        >

          {/* Left — bio text */}
          <m.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <p
              className="font-sans"
              style={{
                color:        "var(--text-muted)",
                fontSize:     "17px",
                lineHeight:   "1.9",
                marginBottom: "20px",
              }}
            >
              I'm Mohammed, a <span style={{ color: "var(--accent)" }}>CSE (Data Science) student</span> at
              BIT Bangalore. I like building complete data products — from cleaning and analysis
              to an app someone can actually use.
            </p>
            <p
              className="font-sans"
              style={{
                color:        "var(--text-muted)",
                fontSize:     "17px",
                lineHeight:   "1.9",
                marginBottom: "20px",
              }}
            >
              Recent work includes <span style={{ color: "var(--accent)" }}>OMIMIND</span>, a private meeting-memory app,
              and <span style={{ color: "var(--accent)" }}>Project Rainfall</span>, an investigation assistant prototype
              built for the KSP Datathon. Both make it easier to find useful context and inspect how an answer was formed.
            </p>
            <p
              className="font-sans"
              style={{
                color:      "var(--text-muted)",
                fontSize:   "17px",
                lineHeight: "1.9",
              }}
            >
              I'm especially interested in <span style={{ color: "var(--accent)" }}>reliable AI systems</span>,
              retrieval grounded in source material, and clear interfaces. I'm currently looking for
              software engineering, applied AI, and data internships.
            </p>
          </m.div>

          {/* Right — quick facts card */}
          <m.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            viewport={{ once: true }}
            className="card"
            style={{ borderRadius: "4px", padding: "36px" }}
          >
            {QUICK_FACTS.map(({ icon, label, value }) => (
              <div
                key={label}
                style={{
                  display:      "flex",
                  alignItems:   "flex-start",
                  gap:          "14px",
                  marginBottom: "20px",
                }}
              >
                <span style={{ color: "var(--accent)", marginTop: "2px", flexShrink: 0 }}>
                  {icon}
                </span>
                <div>
                  <span
                    className="font-mono"
                    style={{
                      fontSize:      "10px",
                      letterSpacing: "2px",
                      textTransform: "uppercase",
                      color:         "var(--text-muted)",
                    }}
                  >
                    {label}
                  </span>
                  <p
                    className="font-display font-medium"
                    style={{ color: "var(--text)", marginTop: "3px", fontSize: "14px" }}
                  >
                    {value}
                  </p>
                </div>
              </div>
            ))}
          </m.div>

        </div>

        <div className="experience-brief">
          <div>
            <span className="experience-label">Internship · Jan–May 2024</span>
            <h3 className="font-display">Innovant I.T. Solutions</h3>
          </div>
          <p>Reviewed system and URL data for potential security vulnerabilities, documenting findings and preparing structured reports for technical review.</p>
        </div>

        <div className="about-focus" aria-label="Areas of focus">
          <span>Meeting memory</span><span>Data products</span><span>Evidence-led AI</span>
        </div>

      </div>

    </section>
  )
}

export default About
