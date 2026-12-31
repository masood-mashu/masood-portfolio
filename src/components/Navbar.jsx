import { createElement } from "react";
import { ArrowUpRight, Moon, Sun, Pause, Play, BriefcaseBusiness, UserRound, Blocks, Mail, Route, House, MessageCircle } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { Mark } from "./Sky";

const links = [
  ["Home", "top", House], ["About", "about", UserRound], ["Work", "work", BriefcaseBusiness],
  ["Process", "process", Route], ["Toolkit", "toolkit", Blocks], ["Contact", "contact", MessageCircle],
];

export default function Navbar({ paused, onMotion }) {
  const { isDark, setIsDark } = useTheme();
  const themeLabel = isDark ? "Switch to light theme" : "Switch to dark theme";
  const motionLabel = paused ? "Enable motion" : "Pause motion";
  return (
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label="Mohammed Masood, home"><Mark /></a>
      <nav className="nav-dock" aria-label="Main navigation">
        <div className="primary-nav">
          {links.map(([label, id, Icon]) => (
            <a className={"nav-link nav-" + id} href={"#" + id} key={id} aria-label={label}>
              {createElement(Icon, {size:17, "aria-hidden":true})}<span>{label}</span>
            </a>
          ))}
          <a className="nav-cta" href="mailto:masoodmashu03@gmail.com">Let’s talk <ArrowUpRight size={15} /></a>
        </div>
        <a className="quick-email" href="mailto:masoodmashu03@gmail.com" aria-label="Email Mohammed"><Mail size={18}/></a>
      </nav>
      <div className="nav-tools">
        <a href="/Mohammed-Masood-Resume.pdf" target="_blank" rel="noreferrer">Résumé <ArrowUpRight size={14}/></a>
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
