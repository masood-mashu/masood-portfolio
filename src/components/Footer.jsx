import { ArrowUp } from "lucide-react";

import { useEffect, useState } from "react";
import { MapPin } from "lucide-react";
const time = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});
function City() {
  const [now, setNow] = useState(() => time.format(new Date()));
  useEffect(() => {
    const id = setInterval(() => setNow(time.format(new Date())), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="city">
      <MapPin size={16} /> Bengaluru, India <i /> <span>{now} IST</span>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="waves" aria-hidden="true"><i/><i/><i/></div>
      <div className="section-wrap footer-row">
      <a className="footer-mark" href="#top">MM<span>.</span></a>
      <span>© {new Date().getFullYear()} Mohammed Masood</span>
      <City />
      <span>Made with care and a healthy respect for edge cases.</span>
      <a className="back-to-top" href="#top">Back to top <ArrowUp size={14} aria-hidden="true" /></a>
      </div>
    </footer>
  );
}
