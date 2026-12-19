import { useState } from "react";
import { Copy, Check, Mail } from "lucide-react";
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
    <section className="block wrap" id="contact">
      <div className="available">
        <i />
        Open to internships
      </div>
      <h2>
        Let’s talk<span>.</span>
      </h2>
      <p>
        I’m looking for software engineering, applied AI and data internships.
      </p>
      <div className="reach">
        <a href={"mailto:" + email}>
          <Mail />
          {email}
        </a>
        <button
          className="round"
          onClick={copy}
          aria-label="Copy email address"
        >
          {result === "Email copied" ? <Check /> : <Copy />}
        </button>
      </div>
      <div role="status">{result}</div>
    </section>
  );
}
