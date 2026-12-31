import { useState } from "react";
import { AudioLines, LockKeyhole, Database } from "lucide-react";

export default function FeaturedProject({ project }) {
  const [activeStep, setActiveStep] = useState(Math.min(2, project.architecture.length - 1));
  const active = project.architecture[activeStep];
  return (
    <div className="memory">
      <div className="memory-flow">
        <span><AudioLines/>Omi + browser</span><i/>
        <span><Database/>Qdrant</span><i/>
        <span><LockKeyhole/>Grounded answer</span>
      </div>
      <p className="eyebrow">Trace the flow</p>
      <div className="flow-buttons" role="group" aria-label="OMIMIND architecture stages">
        {project.architecture.map((step, i) => (
          <button key={step.name} onClick={() => setActiveStep(i)} aria-pressed={activeStep === i} aria-controls="flow-description">
            {step.name}
          </button>
        ))}
      </div>
      <p id="flow-description" aria-live="polite"><b>{active.name}.</b> {active.detail}</p>
    </div>
  );
}
