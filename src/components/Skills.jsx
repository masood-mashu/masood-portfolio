import { toolkit } from "../data/projects";
export default function Skills() {
  return (
    <section className="block wrap split" id="toolkit">
      <h2>
        Toolkit<span>.</span>
      </h2>
      <div className="skills">
        {toolkit.map((g) => (
          <div key={g.label}>
            <h3>{g.label}</h3>
            <p>{g.items.join("  ·  ")}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
