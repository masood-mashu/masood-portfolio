import { useEffect, useRef, useState } from "react";
import { projectAt, projectPath, projects } from "../data/projects.js";
import { pageMeta } from "../data/metadata.js";

function reflectPage(project) {
  const { title, url, description, schema } = pageMeta(project);
  document.title = title;
  document.querySelector('link[rel="canonical"]').href = url;
  for (const name of ["description", "og:title", "og:description", "og:url", "twitter:title", "twitter:description"]) {
    const value = name === "og:url" ? url : name.endsWith("title") ? title : description;
    document.querySelector('meta[name="' + name + '"], meta[property="' + name + '"]')?.setAttribute("content", value);
  }
  document.querySelector('meta[property="og:type"]')?.setAttribute("content", project ? "article" : "website");
  const block = document.getElementById("portfolio-schema");
  if (block) block.textContent = JSON.stringify(schema);
}

export function useCaseStudy() {
  const [open, select] = useState(() => projectAt(location.pathname));
  const [index, setIndex] = useState(() => Math.max(0, projects.indexOf(open)));
  const trigger = useRef(null);
  const wasOpen = useRef(false);
  useEffect(() => {
    function sync() {
      const item = projectAt(location.pathname);
      if (item) setIndex(projects.indexOf(item));
      select(item);
    }
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
  useEffect(() => {
    reflectPage(open);
    const restore = !open && wasOpen.current;
    wasOpen.current = Boolean(open);
    if (!restore) return;
    // Allow the browser to restore the previous fragment before moving focus.
    const frame = requestAnimationFrame(() => trigger.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, [open]);
  function show(e) {
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const item = projects[index];
    window.history.pushState({ fromDeck: true }, "", projectPath(item.id));
    select(item);
  }
  function close() {
    if (window.history.state?.fromDeck) {
      window.history.back();
    } else {
      window.history.replaceState(null, "", "/#work");
      select(undefined);
      trigger.current?.closest("section")?.scrollIntoView({ behavior: "instant" });
    }
  }
  return { open, index, setIndex, trigger, show, close };
}
