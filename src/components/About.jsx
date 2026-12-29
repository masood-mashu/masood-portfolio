import Sculpture from "./Sculpture";
import { ArrowUpRight, GraduationCap, MapPin, BriefcaseBusiness, Trophy } from "lucide-react";

export default function About({ paused }) {
  return (
    <section className="about-section section-wrap" id="bio" aria-labelledby="about-title">
      <div className="about-grid">
        <div className="about-heading-block">
          <p className="eyebrow section-kicker"><span className="eyebrow-mark" aria-hidden="true" /> A little context</p>
          <h2 className="section-heading" id="about-title" aria-label="Curious about how things hold up.">Curious about<br />how things <em>hold up.</em></h2>
        </div>
        <div className="profile-columns">
        <div className="sculpture"><Sculpture frozen={paused} /></div>
        <div className="about-body">
          <p className="about-lede">I’m a final-year Computer Science and Engineering student in Bengaluru, working across software, data, and applied AI.</p>
          <p>I’m drawn to problems where the answer needs more than a clever model: useful context, clear boundaries, reliable behavior, and an interface that helps someone make sense of the result.</p>
          <p>That usually means following an idea past the prototype—into the data flow, the failure cases, and the small details a person has to trust.</p>
          <p>I build web applications with React, Python and FastAPI. In OMIMIND, I show which part of a meeting supports an answer. In RazP, I wrote rules that can reject a model’s recommendation before it reaches a customer.</p>
          <div className="about-facts">
            <div className="about-fact"><MapPin size={16} aria-hidden="true" /><span><small>Based in</small>Bengaluru, India</span></div>
          </div>
          <a className="text-action about-github" href="https://github.com/masood-mashu" target="_blank" rel="noopener noreferrer">A closer look at the code <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </div>
      </div>
      <div className="history">
        <div>
          <GraduationCap />
          <div>
            <h3>Bangalore Institute of Technology</h3>
            <p>
              B.E. in Computer Science and Engineering (Data Science) ·
              2024–present
            </p>
          </div>
        </div>
        <div>
          <BriefcaseBusiness />
          <div>
            <h3>Innovant I.T. Solutions</h3>
            <p>Intern · January–May 2024</p>
            <p>
              I analyzed system and URL data and documented potential security
              issues for technical review.
            </p>
          </div>
        </div>
        <div>
          <Trophy />
          <div>
            <h3>Hackathons and competitions</h3>
            <ul>
              <li>Meta × PyTorch OpenEnv grand finalist with A11yFix</li>
              <li>Top 100, AI Agent Builder Series grand finale</li>
              <li>4th of 83 BIT teams, Cisco Forecast League</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="principles-row" aria-label="Engineering principles">
        <span>01 <strong>Evidence before confidence</strong></span>
        <span>02 <strong>Rules where they matter</strong></span>
        <span>03 <strong>Useful over impressive</strong></span>
      </div>
    </section>
  );
}
