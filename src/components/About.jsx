import { Trophy, GraduationCap, BriefcaseBusiness } from "lucide-react";
export default function About() {
  return (
    <section className="block wrap split" id="about">
      <div>
        <h2>
          About me<span>.</span>
        </h2>
        <p className="lead">
          I’m Mohammed, a final-year computer science student in Bengaluru.
          Friends call me Mashu.
        </p>
        <p>
          I like building software around small, practical questions. Can I
          trace an answer back to a meeting? Can an agent find a missing button
          label? What happens if a payment event arrives twice?
        </p>
        <p>
          That curiosity takes me from the database to the interface, with tests
          for the cases I’m most likely to miss.
        </p>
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
    </section>
  );
}
