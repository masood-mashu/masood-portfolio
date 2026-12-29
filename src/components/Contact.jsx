import { useState } from "react";
import { ArrowUpRight, Copy, Check, Mail } from "lucide-react";
const email = "masoodmashu03@gmail.com";
export default function Contact() {
  const [result, set] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      set("Email copied");
    } catch {
      set("Select the address to copy it manually.");
    }
  }
  return (
    <section className="block contact-section" id="contact" aria-labelledby="contact-title">
      <div className="wrap contact-inner">
        <div className="available"><i /> Open to internships &amp; full-time roles</div>
        <h2 id="contact-title">Have an idea?<br /><em>Let’s make it real.</em></h2>
        <div className="contact-bottom">
          <p>I’m interested in software engineering, applied AI and data roles. If you’re hiring, I’d love to hear about your team.</p>
          <div className="reach">
            <a className="pill" href={"mailto:" + email}><Mail size={19} /> Send me an email <ArrowUpRight size={18} /></a>
            <button className="round" onClick={copy} aria-label="Copy email address">{result === "Email copied" ? <Check /> : <Copy />}</button>
          </div>
        </div>
        <span className="contact-email">{email}</span>
        <div role="status">{result}</div>
      </div>
    </section>
  );
}
