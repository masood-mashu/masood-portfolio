import { ThemeProvider } from "./context/ThemeContext"
import { LazyMotion, MotionConfig, domMax } from "framer-motion"

// ── Fixed / background layer ──────────────────────────────
import ScrollProgress  from "./components/ScrollProgress"

// ── Layout ────────────────────────────────────────────────
import Navbar          from "./components/Navbar"
import Footer          from "./components/Footer"

// ── Sections ──────────────────────────────────────────────
import Hero            from "./components/Hero"
import Marquee         from "./components/Marquee"
import About           from "./components/About"
import FeaturedProject from "./components/FeaturedProject"
import Projects        from "./components/Projects"
import Skills          from "./components/Skills"
import Contact         from "./components/Contact"

/**
 * App — Portfolio 2.0
 *
 * Layer order (z-index):
 *  1  — All section content (position relative, z-index 2)
 *  50 — Navbar (position fixed)
 *  9999 — ScrollProgress bar
 *
 * Decorative particle and glow layers are omitted so the project work stays in focus.
 */

function AppContent() {
  return (
    <div className="portfolio-root min-h-screen relative transition-colors duration-500">

      {/* ── Fixed UI layer ─────────────────────────────── */}
      <ScrollProgress />
      {/* ── Navigation ────────────────────────────────── */}
      <Navbar />

      {/* ── Page content ──────────────────────────────── */}
      <main style={{ position: "relative", zIndex: 2 }}>
        <Hero />
        <Marquee />
        <About />
        <FeaturedProject />
        <Projects />
        <Skills />
        <Contact />
      </main>

      {/* ── Footer ────────────────────────────────────── */}
      <Footer />

    </div>
  )
}

function App() {
  return (
    <ThemeProvider>
      <LazyMotion features={domMax}>
        <MotionConfig reducedMotion="user">
          <AppContent />
        </MotionConfig>
      </LazyMotion>
    </ThemeProvider>
  )
}

export default App
