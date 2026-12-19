import { ChevronsUp } from "lucide-react";
export default function Footer() {
  return (
    <footer className="wrap">
      <span>© {new Date().getFullYear()} Mohammed Masood</span>
      <a
        href="https://github.com/masood-mashu"
        target="_blank"
        rel="noreferrer"
      >
        GitHub
      </a>
      <a
        href="https://www.linkedin.com/in/mohammed-masood-blr03"
        target="_blank"
        rel="noreferrer"
      >
        LinkedIn
      </a>
      <a href="#top" className="round" aria-label="Back to top">
        <ChevronsUp />
      </a>
    </footer>
  );
}
