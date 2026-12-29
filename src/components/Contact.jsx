import { Clouds } from "./Sky";
import { createElement } from "react";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";

const contactLinks = [
  { label: "Email", value: "masoodmashu03@gmail.com", href: "mailto:masoodmashu03@gmail.com", icon: Mail },
  { label: "GitHub", value: "github.com/masood-mashu", href: "https://github.com/masood-mashu", icon: Github },
  { label: "LinkedIn", value: "linkedin.com/in/mohammed-masood-blr03", href: "https://www.linkedin.com/in/mohammed-masood-blr03", icon: Linkedin },
];

export default function Contact() {
  return (
    <section className="contact-section sky" id="contact" aria-labelledby="contact-title">
      <div className="contact-inner section-wrap">
        <div className="contact-copy">
          <p className="eyebrow section-kicker"><span className="eyebrow-mark" aria-hidden="true" /> Get in touch</p>
          <h2 className="contact-title" id="contact-title">Have a good<br />problem in <em>mind?</em></h2>
          <p>I’m looking for software engineering, applied AI, and data internship opportunities—and thoughtful problems to build around.</p>
          <a className="contact-email" href="mailto:masoodmashu03@gmail.com">Start a conversation <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
        <div className="contact-details" aria-label="Contact and profile links">
          {contactLinks.map(({ label, value, href, icon: Icon }) => {
            const external = href.startsWith("https:");
            return (
              <a className="contact-link" href={href} key={label} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
                <span className="contact-icon">{createElement(Icon, { size: 17, "aria-hidden": true })}</span>
                <span><small>{label}</small><strong>{value}</strong></span>
                <ArrowUpRight className="contact-link-arrow" size={16} aria-hidden="true" />
              </a>
            );
          })}
          <a className="resume-card" href="/Mohammed-Masood-Resume.pdf" target="_blank" rel="noopener noreferrer">
            <span><small>One-page overview</small><strong>Open my resume</strong></span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
      <Clouds />
    </section>
  );
}
