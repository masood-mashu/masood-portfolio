import { useEffect, useRef, useState } from "react";
import { Menu, Moon, Sun, X, Download } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const links = { top: "Home", work: "Work", about: "About", contact: "Contact" };

export default function Navbar({ menuOpen, setMenuOpen }) {
  const { isDark, setIsDark } = useTheme();
  const [active, setActive] = useState("top");
  const toggle = useRef(null);
  const header = useRef(null);
  useEffect(() => {
    function scroll() {
      const current = Object.keys(links)
        .filter(
          (id) =>
            document.getElementById(id)?.getBoundingClientRect().top <=
            innerHeight * 0.36,
        )
        .pop();
      setActive(
        innerHeight + scrollY >= document.documentElement.scrollHeight - 4
          ? "contact"
          : current || "top",
      );
    }
    function escape(e) {
      if (e.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        toggle.current.focus();
      }
    }
    function outside(e) {
      if (!header.current.contains(e.target)) setMenuOpen(false);
    }
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", outside);
    return () => {
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", outside);
    };
  }, [menuOpen, setMenuOpen]);
  return (
    <header
      ref={header}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setMenuOpen(false);
      }}
    >
      <div className="wrap bar">
        <a
          href="#top"
          className="logo"
          aria-label="Mohammed Masood, home"
          onClick={() => setMenuOpen(false)}
        >
          <svg
            viewBox="0 0 76 34"
            width="68"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M0 31 8 3h8l4 14L31 3h8l4 14L54 3h8l-8 28h-8l4-14-10 12-4-14-5 16h-8l4-14-10 12-4-14-5 16z" />
            <circle fill="var(--blue)" cx="63" cy="27" r="4.4" />
          </svg>
        </a>
        <div className="tools">
          <button
            className="round theme"
            title="Change theme"
            aria-label={
              isDark ? "Switch to light theme" : "Switch to dark theme"
            }
            onClick={() => setIsDark(!isDark)}
          >
            {isDark ? <Sun /> : <Moon />}
          </button>
          <a
            href="/Mohammed-Masood-Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="pill resume"
          >
            Résumé <Download size={16} />
          </a>
          <button
            ref={toggle}
            className="round hamburger"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="nav"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        <nav aria-label="Main" id="nav" className={menuOpen ? "open" : ""}>
          {Object.entries(links).map(([id, name]) => (
            <a
              key={id}
              aria-current={active === id ? "location" : undefined}
              onClick={() => setMenuOpen(false)}
              href={"#" + id}
            >
              {name}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
