import { createElement } from "react";
import { ArrowUpRight, Moon, Sun, Pause, Play, BriefcaseBusiness, UserRound, Blocks, Mail, Route } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const links = [
  ["Work", "work", BriefcaseBusiness], ["About", "about", UserRound],
  ["Process", "process", Route], ["Toolkit", "toolkit", Blocks], ["Contact", "contact", Mail],
];

export default function Navbar({ paused, onMotion }) {
  const { isDark, setIsDark } = useTheme();
  const themeLabel = isDark ? "Switch to light theme" : "Switch to dark theme";
  const motionLabel = paused ? "Enable motion" : "Pause motion";
  return (
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label="Mohammed Masood, home">M<span>.</span></a>
      <nav className="primary-nav" aria-label="Main navigation">
        {links.map(([label, id, Icon]) => (
          <a className="nav-link" href={"#" + id} key={id}>{createElement(Icon, {size:18, "aria-hidden":true})}{label}</a>
        ))}
        <a className="nav-cta" href="mailto:masoodmashu03@gmail.com">Let’s talk <ArrowUpRight size={15} /></a>
      </nav>
      <div className="nav-tools">
        <a href="/Mohammed-Masood-Resume.pdf" target="_blank" rel="noreferrer">Resume <ArrowUpRight size={14}/></a>
        <button className="motion" onClick={onMotion} aria-label={motionLabel} title={motionLabel} aria-pressed={paused}>
          {paused ? <Play size={15}/> : <Pause size={15}/>}
        </button>
        <button onClick={() => setIsDark(!isDark)} aria-label={themeLabel} title={themeLabel} aria-pressed={isDark}>
          {isDark ? <Moon size={18}/> : <Sun size={19} color="#ab5900" />}
        </button>
      </div>
    </header>
  );
}
