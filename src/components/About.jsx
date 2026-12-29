import { ArrowUpRight, Trophy, GraduationCap, BriefcaseBusiness } from "lucide-react";

const milestones = [
  { title: "Innovant I.T. Solutions", time: "Jan – May 2024", detail: "Intern · analyzed system and URL data, documenting potential security issues for technical review.", Icon: BriefcaseBusiness },
  { title: "Bangalore Institute of Technology", time: "2024 – Present", detail: "B.E. in Computer Science and Engineering (Data Science).", Icon: GraduationCap },
  { title: "Hackathons & competitions", time: "Selected achievements", detail: "Meta × PyTorch OpenEnv grand finalist with A11yFix, Top 100 at the AI Agent Builder Series grand finale, and 4th of 83 BIT teams in Cisco Forecast League.", Icon: Trophy },
];
export default function About() {
  return (
    <section className="block wrap about-section" id="about" aria-labelledby="about-title">
      <div className="about-top">
        <div>
          <p className="eyebrow">A little about me</p>
          <h2 id="about-title">Curiosity.<br /><em>Then code.</em></h2>
        </div>
        <div className="about-story">
          <p className="lead">I’m a final-year computer science student specializing in data science at Bangalore Institute of Technology.</p>
          <p>I build web applications with React, Python and FastAPI. I’m especially interested in what happens when an AI system has too little information to give a reliable answer.</p>
          <p>In OMIMIND, that meant showing which part of a meeting supported an answer. In RazP, it meant writing rules that can reject a model’s recommendation before it reaches a customer.</p>
          <a className="pill" href="/Mohammed-Masood-Resume.pdf" target="_blank" rel="noopener noreferrer">My résumé <ArrowUpRight size={18} /></a>
        </div>
      </div>
      <div className="journey">
        <h3>My journey so far</h3>
        <div className="timeline">
          {milestones.map(milestone => {
            const { title, time, detail, Icon } = milestone;
            return (
            <article key={title}>
              <div className="timeline-dot"><Icon size={23} /></div>
              <p className="eyebrow">{time}</p>
              <h4>{title}</h4>
              <p>{detail}</p>
            </article>
            );
          })}
        </div>
      </div>
      <div className="proof">
        <h3>Proof in the work</h3>
        <div className="proof-grid">
          <div><strong>4/83</strong><p>BIT team rank · Cisco Forecast League</p></div>
          <div><strong>28</strong><p>A11yFix automated tests</p></div>
          <div><strong>99</strong><p>RazP invariant and security tests</p></div>
        </div>
      </div>
    </section>
  );
}
