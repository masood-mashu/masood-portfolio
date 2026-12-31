import { projectPath } from "./projects.js";

export const origin = "https://mohdmasood.vercel.app";
export function pageMeta(project) {
  const title = project ? project.name + " — Mohammed Masood" : "Mohammed Masood — Software, AI & Data";
  const description = project?.description ?? "Explore Mohammed Masood’s work in full-stack development, applied AI and data, from meeting memory to incident response.";
  const url = origin + (project ? projectPath(project.id) : "/");
  const person = {
    "@type": "Person", name: "Mohammed Masood", url: origin + "/",
    sameAs: ["https://github.com/masood-mashu", "https://www.linkedin.com/in/mohammed-masood-blr03"],
  };
  const schema = {
    "@context": "https://schema.org",
    "@type": project ? "CreativeWork" : "ProfilePage",
    name: title, description, url,
    ...(project ? { author: person, sameAs: project.source } : { mainEntity: person }),
  };
  return { title, description, url, schema };
}
