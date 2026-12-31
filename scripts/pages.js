import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { projects, catalog, projectPath } from "../src/data/projects.js";
import { studies } from "../src/data/studies.js";
import { origin, pageMeta } from "../src/data/metadata.js";
import { validStudy } from "../src/data/validate.js";

const escape = value => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");

export function renderPage(html, project) {
  const { title, description, url, schema } = pageMeta(project);
  const metadata = [
    '<title>' + escape(title) + '</title>',
    '<link rel="canonical" href="' + url + '" />',
    '<meta name="description" content="' + escape(description) + '" />',
    '<meta property="og:type" content="' + (project ? "article" : "website") + '" />',
    '<meta property="og:url" content="' + url + '" />',
    ...["og", "twitter"].flatMap(network => {
      const attr = network === "og" ? "property" : "name";
      return Object.entries({ title, description, image: origin + "/portfolio-preview.png" })
        .map(([key, value]) => '<meta ' + attr + '="' + network + ':' + key + '" content="' + escape(value) + '" />');
    }),
    '<script id="portfolio-schema" type="application/ld+json">' +
      JSON.stringify(schema).replaceAll("<", "\\u003c") + '</script>',
  ];
  const study = studies[project?.id];
  const copy = project
    ? '<main class="fallback"><h1>' + escape(project.name) + '</h1>' +
      [description, study.problem, study.choice, project.evidence].filter(Boolean).map(p => '<p>' + escape(p) + '</p>').join("") +
      '<a href="/#work">All projects</a></main>'
    : '<noscript><main class="fallback"><h1>Mohammed Masood</h1><p>' + escape(description) + '</p>' +
      projects.map(p => '<a href="' + projectPath(p.id) + '">' + escape(p.name) + '</a>').join(" ") +
      '<a href="/Mohammed-Masood-Resume.pdf">Résumé</a> <a href="mailto:masoodmashu03@gmail.com">Email</a></main></noscript>';
  return html.replace("<!-- page-meta -->", () => metadata.join("\n    "))
    .replace("<!-- page-copy -->", () => copy);
}

// Keep Vite's asset hashes. Only these paths get HTML, so unknown work URLs 404.
export function writePages() {
  if (catalog.length !== projects.length || new Set(projects.map(p => p.id)).size !== projects.length ||
      projects.some(p => !validStudy(studies[p.id]))) throw new Error("Invalid project content");
  const template = readFileSync("dist/index.html", "utf8");
  if (!template.includes("<!-- page-meta -->")) throw new Error("Missing metadata slot");
  mkdirSync("dist/work", { recursive: true });
  const entries = [undefined, ...projects].map(item => {
    const file = item ? projectPath(item.id) : "/index";
    writeFileSync("dist" + file + ".html", renderPage(template, item));
    return "  <url><loc>" + pageMeta(item).url + "</loc></url>";
  });
  writeFileSync("dist/sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    entries.join("\n") + "\n</urlset>\n");
}
