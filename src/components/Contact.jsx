import { useState } from "react";
import { Copy, Check, ArrowUpRight, Github, Linkedin, FileText, Mail } from "lucide-react";

const email = "masoodmashu03@gmail.com";
const contactLinks = [
  { label: "Résumé", href: "/Mohammed-Masood-Resume.pdf", icon: FileText },
  { label: "GitHub", href: "https://github.com/masood-mashu", icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mohammed-masood-blr03", icon: Linkedin },
];

export default function Contact() {
  const [result, set] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      set("Email copied");
    } catch {
      set("Copy failed. Use the Email button to open your mail app.");
    }
  }
  return (
    <section className="contact-section sky" id="contact" aria-labelledby="contact-title">
      <div className="contact-inner section-wrap">
        <div className="contact-copy">
          <p className="eyebrow section-kicker"><span className="eyebrow-mark" aria-hidden="true" /> Get in touch</p>
          <h2 className="contact-title" id="contact-title">Have a good<br />problem in <em>mind?</em></h2>
          <p>Get in touch about internships and full-time roles in software engineering, applied AI and data.</p>
        </div>
        <div className="contact-details">
          <a className="contact-email" href={"mailto:" + email}><Mail size={17} aria-hidden="true" /> Email</a>
          {contactLinks.map(link => (
            <a className="contact-link" href={link.href} key={link.label} target="_blank" rel="noopener noreferrer">
              <link.icon size={17} aria-hidden="true" />{link.label}<ArrowUpRight size={14} aria-hidden="true" />
            </a>
          ))}
        </div>
        <button className="copy-email" onClick={copy}>
          {result === "Email copied" ? <Check size={16}/> : <Copy size={16}/>} Copy email
        </button>
        <div role="status" className="copy-status">{result}</div>
      </div>
    </section>
  );
}
