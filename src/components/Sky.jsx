const height = { a: 372, b: 350, c: 162, d: 510, e: 246, f: 376 };

export function Cloud({ id }) {
  return <img src={"/sky/" + id + ".webp"} width="600" height={height[id]} alt="" draggable="false" />;
}

export function Clouds({ className = "" }) {
  return (
    <div className={"clouds " + className} aria-hidden="true">
      {["c","e","a","f","b","d","e"].map((id, i) => (
        <div key={i}><Cloud id={id}/></div>
      ))}
    </div>
  );
}

export function Plane() {
  return (
    <svg className="plane" viewBox="0 0 62 50" fill="none" stroke="#134477" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 4 60 20 32 26 28 46Z" fill="#fff"/>
      <path d="M2 4 32 26 28 46Z" fill="#a3d4fb"/>
      <path d="M2 4 24 29 28 46 31 27Z" fill="#70ace4"/>
    </svg>
  );
}

export function Mark() {
  return (
    <svg viewBox="0 0 340 300" className="mascot" aria-hidden="true">
      <path d="M50 240V58L156 191 262 58V240" stroke="white" fill="none" strokeWidth="75" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="300" cy="247" r="32" fill="#f69874"/>
      <g fill="var(--hero-mid)" className="eyes">
        <ellipse cx="144" cy="181" rx="8" ry="13"/><ellipse cx="168" cy="181" rx="8" ry="13"/>
      </g>
    </svg>
  );
}
