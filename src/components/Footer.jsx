import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="waves" aria-hidden="true"><i/><i/><i/></div>
      <div className="section-wrap footer-row">
      <a className="footer-mark" href="#top">MM<span>.</span></a>
      <span>Mohammed Masood · Bengaluru, India</span>
      <span>Made with care and a healthy respect for edge cases.</span>
      <a className="back-to-top" href="#top">Back to top <ArrowUp size={14} aria-hidden="true" /></a>
      </div>
    </footer>
  );
}
