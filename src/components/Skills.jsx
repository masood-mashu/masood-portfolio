import { ArrowUpRight } from "lucide-react";
import { toolkit } from "../data/projects";

export default function Skills() {
  return (
    <section className="toolkit-section section-wrap" id="toolkit" aria-labelledby="toolkit-title">
      <div className="toolkit-heading-row">
        <div>
          <p className="eyebrow section-kicker"><span className="eyebrow-mark" aria-hidden="true" /> The tools behind the work</p>
          <h2 className="section-heading" id="toolkit-title">A toolkit, shaped<br />by <em>the problem.</em></h2>
        </div>
        <p className="toolkit-aside">Grouped by the kinds of work they help me do. Each one has a place in a project above.</p>
      </div>
      <div className="toolkit-table">
        {toolkit.map((group, index) => (
          <div className="toolkit-row" key={group.label}>
            <span className="toolkit-index">0{index + 1}</span>
            <h3>{group.label}</h3>
            <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        ))}
      </div>
      <a className="text-action toolkit-repos" href="https://github.com/masood-mashu" target="_blank" rel="noopener noreferrer">See the implementations <ArrowUpRight size={15} aria-hidden="true" /></a>
    </section>
  );
}
