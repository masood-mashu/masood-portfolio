import { m, useReducedMotion } from "framer-motion"

/**
 * Hero — Portfolio 2.0
 *
 * Visual direction: quiet field notes with one clear accent
 * Motion: restrained entrance transitions with reduced-motion support
 *
 * The first screen identifies Mohammed, his focus, and his current study stage.
 */

// stagger container
const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
}

const HERO_TAG = "Software engineering · Applied AI · Data"
const HERO_NAME = {
  first: "Mohammed",
  last: "Masood",
}
const HERO_SUBTITLE = "Final-year B.E. Computer Science & Data Science · BIT Bangalore"
const HERO_CTA_LINKS = [
  {
    href: "#projects",
    className: "btn-primary",
    label: "Explore my work",
  },
  {
    href: "/Mohammed-Masood-Resume.pdf",
    className: "btn-outline-dim font-display",
    label: "Resume ↗",
    style: { borderRadius: "3px" },
    target: "_blank",
    rel: "noopener noreferrer",
  },
]
function Hero() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="hero"
      className="hero-section min-h-screen flex flex-col justify-center relative overflow-hidden"
    >

      {/* ── Content ──────────────────────────────────────── */}
      <m.div
        variants={shouldReduceMotion ? undefined : containerVariants}
        initial={shouldReduceMotion ? false : "hidden"}
        animate="show"
        style={{ position: "relative", zIndex: 2, maxWidth: "900px" }}
      >

        {/* Focus areas */}
        <m.div variants={shouldReduceMotion ? undefined : itemVariants}>
          <span
            className="font-mono text-xs tracking-widest uppercase"
            style={{ color: "var(--accent)" }}
          >
            {HERO_TAG}
          </span>
        </m.div>

        {/* Name */}
        <m.h1
          variants={shouldReduceMotion ? undefined : itemVariants}
          className="font-display font-extrabold leading-none"
          style={{
            fontSize:    "clamp(40px, 8vw, 108px)",
            marginTop:   "20px",
            marginBottom: "8px",
            color:       "var(--text)",
          }}
        >
          {HERO_NAME.first}<br />
          <span className="hero-gradient">{HERO_NAME.last}</span>
        </m.h1>

        {/* Subtitle */}
        <m.p
          variants={shouldReduceMotion ? undefined : itemVariants}
          className="font-mono"
          style={{
            fontSize:     "14px",
            color:        "var(--text-muted)",
            letterSpacing: "3px",
            textTransform: "uppercase",
            marginBottom:  "36px",
          }}
        >
          {HERO_SUBTITLE}
        </m.p>

        {/* Clear, static summary */}
        <m.div
          variants={shouldReduceMotion ? undefined : itemVariants}
          style={{
            maxWidth: "620px",
            fontSize: "clamp(18px, 2.4vw, 24px)",
            color: "var(--text-muted)",
            marginBottom: "40px",
            lineHeight: 1.65,
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          I build AI systems and data products with clear rules, useful interfaces, and tests.
        </m.div>

        {/* CTA buttons */}
        <m.div
          variants={shouldReduceMotion ? undefined : itemVariants}
          style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}
        >
          {HERO_CTA_LINKS.map(({ href, className, label, rel, style, target }) => (
            <a
              key={label}
              href={href}
              className={className}
              style={style}
              target={target}
              rel={rel}
            >
              {label}
            </a>
          ))}
        </m.div>

      </m.div>

    </section>
  )
}

export default Hero
