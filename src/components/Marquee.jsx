import { m } from "framer-motion"

const RECOGNITION = [
  { result: "Grand Finale", context: "Meta × PyTorch OpenEnv Hackathon · A11yFix" },
  { result: "Top 100", context: "AI Agent Builder Series · 2026" },
  { result: "4th of 83", context: "Cisco Forecast League · BIT Bangalore" },
]

function Marquee() {
  return (
    <m.section
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      viewport={{ once: true }}
      className="marquee-section proof-strip"
      style={{ position: "relative", zIndex: 2 }}
      aria-label="Selected recognition"
    >
      <div className="proof-grid">
        {RECOGNITION.map(({ result, context }) => (
          <div className="proof-item" key={result}>
            <strong>{result}</strong>
            <span>{context}</span>
          </div>
        ))}
      </div>
    </m.section>
  )
}

export default Marquee
