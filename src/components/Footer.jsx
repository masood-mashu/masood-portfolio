import { ArrowUp, MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import { Mark } from "./Sky";

const time = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});
function City() {
  const [now, setNow] = useState(() => time.format(new Date()));
  useEffect(() => {
    const id = setInterval(() => setNow(time.format(new Date())), 10000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="city">
      <MapPin size={16} aria-hidden="true" /> Bengaluru, India · <span>{now} IST</span>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="waves" aria-hidden="true"><i/><i/><i/></div>
      <div className="bubbles" aria-hidden="true">
        {Array.from({length: 18}, (_, i) => (
          <i key={i} style={{
            left: (i * 37 % 100) + "%",
            width: (3 + (i * 7 % 11)) + "px",
            animationDelay: -i * 1.7 + "s",
            animationDuration: (8 + i % 6) + "s",
          }} />
        ))}
      </div>
      <div className="section-wrap">
        <a className="footer-mark" href="#top">
          <Mark /><span><i className="sr-only">M</i>asood<i className="sr-only">, back to top</i></span>
        </a>
        <div className="footer-row">
          <div>
            <strong>© {new Date().getFullYear()} Mohammed Masood</strong>
            <City />
          </div>
          <nav aria-label="Footer">
            <a href="#work">Work</a>
            <a href="/Mohammed-Masood-Resume.pdf" target="_blank" rel="noreferrer">Résumé</a>
            <a href="https://github.com/masood-mashu" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/mohammed-masood-blr03" target="_blank" rel="noreferrer">LinkedIn</a>
          </nav>
          <a className="back-to-top" href="#top">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}
