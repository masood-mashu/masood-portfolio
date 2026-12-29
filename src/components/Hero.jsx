import { useEffect, useState } from "react";
import { ArrowDownRight, Download, Github, Linkedin, MapPin } from "lucide-react";
import Sculpture from "./Sculpture";

const time = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});
function City() {
  const [now, setNow] = useState(() => time.format(new Date()));
  useEffect(() => {
    const id = setInterval(() => setNow(time.format(new Date())), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="city">
      <MapPin size={16} /> Bengaluru, India <i /> <span>{now} IST</span>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="name">
      <div className="intro">
        <p className="hero-identity">Mohammed Masood <span>·</span> Software &amp; AI</p>
        <h1 id="name">Making AI<br /> actually <em>useful.</em></h1>
        <p className="hero-summary">
          I’m a full-stack developer and data science student building thoughtful software,
          grounded AI systems, and tools that solve real problems.
        </p>
        <div className="actions">
          <a className="pill primary" href="#work">
            Explore my work <ArrowDownRight size={20} />
          </a>
          <a className="pill hero-resume" href="/Mohammed-Masood-Resume.pdf" target="_blank" rel="noopener noreferrer">
            Résumé <Download size={17} />
          </a>
        </div>
        <div className="hero-socials">
          <a href="https://github.com/masood-mashu" target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>
          <a href="https://www.linkedin.com/in/mohammed-masood-blr03" target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a>
        </div>
      </div>
      <Sculpture />
      <div className="hero-meta">
        <div className="available"><i /> Open to internships &amp; full-time roles</div>
        <City />
      </div>
    </section>
  );
}
