import { useState } from "react";
import { AudioLines, LockKeyhole, Database } from "lucide-react";
import { featuredProject } from "../data/projects";

export default function FeaturedProject() {
  const [activeStep, setActiveStep] = useState(2);
  const active = featuredProject.architecture[activeStep];
  return (
    <div className="memory">
      <div className="memory-flow">
        <span><AudioLines/>Omi + browser</span><i/>
        <span><Database/>Qdrant</span><i/>
        <span><LockKeyhole/>Grounded answer</span>
      </div>
      <p className="eyebrow">Trace the flow</p>
      <div className="flow-buttons" role="group" aria-label="OMIMIND architecture stages">
        {featuredProject.architecture.map((step, i) => (
          <button key={step.name} onClick={() => setActiveStep(i)} aria-pressed={activeStep === i} aria-controls="flow-description">
            {step.name}
          </button>
        ))}
      </div>
      <p id="flow-description" aria-live="polite"><b>{active.name}.</b> {active.detail}</p>
    </div>
  );
}
