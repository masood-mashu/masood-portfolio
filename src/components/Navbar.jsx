import { useEffect, useRef } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const links = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Toolkit", href: "#toolkit" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ menuOpen, setMenuOpen }) {
  const { isDark, setIsDark } = useTheme();
  const menuButtonRef = useRef(null);

  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen, setMenuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="nav-wrap">
        <a className="wordmark" href="#top" onClick={closeMenu} aria-label="Mohammed Masood, home">
          <span className="wordmark-mark" aria-hidden="true">M.</span>
          <span>Mohammed Masood</span>
        </a>

        <nav className={`primary-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation" id="site-navigation">
          {links.map((link, index) => (
            <a className="nav-link" href={link.href} key={link.href} onClick={closeMenu}>
              <span className="nav-index">0{index + 1}</span>{link.label}
            </a>
          ))}
          <a className="nav-resume" href="/Mohammed-Masood-Resume.pdf" target="_blank" rel="noopener noreferrer">
            Resume <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </nav>

        <div className="nav-tools">
          <button
            type="button"
            className="theme-toggle"
            onClick={() => setIsDark(!isDark)}
            aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
            title={`Switch to ${isDark ? "light" : "dark"} theme`}
            aria-pressed={isDark}
          >
            {isDark ? <Sun size={17} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
          </button>
          <button
            type="button"
            ref={menuButtonRef}
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="site-navigation"
          >
            {menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
