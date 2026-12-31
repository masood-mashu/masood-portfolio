import { useEffect, useRef, useState } from "react";
import { X, Github, Globe, RotateCcw } from "lucide-react";
import ProjectArt from "./ProjectArt";
import { validProject, validStudy } from "../data/validate";
import { studies } from "../data/studies";
export default function CaseStudy({ project, close, trigger }) {
  const ref = useRef(null);
  const detail = studies[project?.id];
  const [step, set] = useState(0);
  const valid = validProject(project) && validStudy(detail);
  const current = valid && (detail.choices[step] ?? detail.choices[0]);
  useEffect(() => {
    const el = ref.current;
    const opener = trigger?.current || document.activeElement;
    if (!window.history.state?.fromDeck) opener?.closest("section")?.scrollIntoView({ behavior: "instant" });
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    el.showModal();
    return () => {
      el.close();
      document.body.style.overflow = overflow;
      opener?.focus({ preventScroll: true });
    };
  }, [trigger]);
  return (
    <dialog
      ref={ref}
      aria-labelledby="case-title"
      onCancel={event => { event.preventDefault(); close(); }}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="sheet">
        <div className="caseHead">
          <span className="label">{valid ? project.name : "Project"}</span>
          <button aria-label="Close project" className="round" onClick={close}>
            <X />
          </button>
        </div>
        <div className="caseBody">
          {!valid ? <h2 id="case-title">This case study is unavailable.</h2> : <>
          <ProjectArt id={project.id} />
          <h2 id="case-title">{detail.title}</h2>
          <p>{detail.summary}</p>
          <p>{detail.problem}</p>
          <h3>{project.academic ? "My part in the project" : "How I built it"}</h3>
          <p>{detail.choice}</p>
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
          {!project.academic && <p className="meta">{project.architecture.map(stage => stage.name ?? stage).join(" → ")}</p>}
          <p className="meta">{project.stack.join(" · ")}</p>
          {project.evidence && <p className="meta">{project.evidence}</p>}
          {project.results && <a className="text-action" href={project.results} rel="noreferrer" target="_blank">See evaluation data ↗</a>}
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
            {project.source ? <a
              className="pill"
              href={project.source}
              target="_blank"
              rel="noreferrer"
            >
              <Github size={17} />
              Source code
            </a> : <a className="pill" href="mailto:masoodmashu03@gmail.com?subject=VGAM-Net">Ask about the project</a>}
          </div>
          </>}
        </div>
      </div>
    </dialog>
  );
}
