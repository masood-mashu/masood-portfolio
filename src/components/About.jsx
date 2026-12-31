import Sculpture from "./Sculpture";
import { ArrowUpRight, GraduationCap, MapPin, BriefcaseBusiness } from "lucide-react";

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
            <p>When a meeting assistant assigns a task to someone, I want to see the line where they agreed to it. That’s why OMIMIND retrieves the conversation before it asks a model for an answer.</p>
            <p>In RazP, the risk is a duplicate payment reminder. I wrote rules that can reject a suggestion even when the model is confident. I like building the parts of a system that let people check its work.</p>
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
      </div>
      <section className="honours" aria-labelledby="honours-title">
        <h3 id="honours-title">Beyond <em>the code.</em></h3>
        <ul>
          <li><span>Grand finalist</span>Meta × PyTorch OpenEnv Hackathon</li>
          <li><span>Top 100 builders</span>AI Agent Builder Series Grand Finale</li>
        </ul>
      </section>
      <div className="principles-row" role="group" aria-label="Engineering principles">
        <span>01 <strong>Evidence before confidence</strong></span>
        <span>02 <strong>Rules where they matter</strong></span>
        <span>03 <strong>Useful over impressive</strong></span>
      </div>
    </section>
  );
}
