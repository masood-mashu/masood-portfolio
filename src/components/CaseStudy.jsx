import { useEffect, useRef, useState } from "react";
import { X, Github, Globe, RotateCcw } from "lucide-react";
import { studies } from "../data/studies";
export default function CaseStudy({ project, close }) {
  const ref = useRef(null);
  const detail = studies[project.number];
  const [step, set] = useState(0);
  const current = detail.choices[step];
  useEffect(() => {
    const el = ref.current;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    el.showModal();
    return () => {
      el.close();
      document.body.style.overflow = overflow;
    };
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby="case-title"
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="sheet">
        <div className="caseHead">
          <span className="label">{project.name}</span>
          <button aria-label="Close project" className="round" onClick={close}>
            <X />
          </button>
        </div>
        <div className="caseBody">
          <h2 id="case-title">{detail.title}</h2>
          <p>{detail.problem}</p>
          <h3>How I built it</h3>
          <p>{detail.choice}</p>
          {project.architecture[0]?.detail && (
            <details>
              <summary>Trace the architecture</summary>
              {project.architecture.map((node) => (
                <p key={node.name}>
                  <strong>{node.name}.</strong> {node.detail}
                </p>
              ))}
            </details>
          )}
          <div className="example">
            <div className="label">
              Illustrative example{" "}
              <button aria-label="Reset example" onClick={() => set(0)}>
                <RotateCcw size={16} />
              </button>
            </div>
            <h3>{detail.prompt}</h3>
            <div className="options">
              {detail.choices.map(([label], i) => (
                <button
                  key={label}
                  onClick={() => set(i)}
                  aria-pressed={step === i}
                >
                  {label}
                </button>
              ))}
            </div>
            <div aria-live="polite">
              <strong>{current[1]}</strong>
              <p>{current[2]}</p>
            </div>
          </div>
          <p className="meta">{project.stack.join(" · ")}</p>
          {project.evidence && <p className="meta">{project.evidence}</p>}
          <div className="caseLinks">
            {project.live && (
              <a
                className="primary pill"
                target="_blank"
                rel="noreferrer"
                href={project.live}
              >
                <Globe size={17} />
                Live demo
              </a>
            )}
            <a
              className="pill"
              href={project.source}
              target="_blank"
              rel="noreferrer"
            >
              <Github size={17} />
              Source code
            </a>
          </div>
        </div>
      </div>
    </dialog>
  );
}
