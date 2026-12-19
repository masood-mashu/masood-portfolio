import { useEffect, useState } from "react";
import { Github, Linkedin, Mail, MapPin, Layers } from "lucide-react";
import Sculpture from "./Sculpture";

const time = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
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
    <section id="top" className="wrap hero" aria-labelledby="name">
      <div className="intro">
        <div className="available">
          <i />
          Open to internships & full-time roles
        </div>
        <h1 id="name">
          Mohammed
          <br />
          Masood<span>.</span>
        </h1>
        <p>
          I’m a <strong>full-stack developer</strong> in Bengaluru. I build AI
          tools that help people search meetings, fix accessibility issues and
          recover failed payments.
        </p>
        <div className="actions">
          <a className="pill primary" href="#work">
            <Layers size={18} />
            View work
          </a>
          <a
            className="round"
            aria-label="GitHub"
            href="https://github.com/masood-mashu"
            target="_blank"
            rel="noreferrer"
          >
            <Github />
          </a>
          <a
            className="round"
            aria-label="LinkedIn"
            href="https://www.linkedin.com/in/mohammed-masood-blr03"
            target="_blank"
            rel="noreferrer"
          >
            <Linkedin />
          </a>
          <a
            className="round"
            aria-label="Email Mohammed"
            href="mailto:masoodmashu03@gmail.com"
          >
            <Mail />
          </a>
        </div>
      </div>
      <Sculpture />
      <City />
    </section>
  );
}
