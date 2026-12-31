import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { catalog, projects, toolkit, projectAt, projectPath } from "../src/data/projects.js";

import { validProject, validStudy } from "../src/data/validate.js";
import { studies } from "../src/data/studies.js";
import { pageMeta } from "../src/data/metadata.js";

test("stable identifiers, routes and featured order", () => {
  assert.equal(new Set(catalog.map(p => p.id)).size, catalog.length);
  assert.deepEqual(projects.filter(p => p.featured).map(p => p.id), ["omimind", "vgam-net", "a11yfix"]);
  assert.deepEqual(catalog, projects);
  for (const p of projects) {
    assert.equal(projectAt(projectPath(p.id)), p);
    assert.equal(projectAt(projectPath(p.id) + "/"), p);
    assert.ok(validStudy(studies[p.id]));
    assert.ok(pageMeta(p).url.endsWith(projectPath(p.id)));
  }
  assert.equal(projectAt("/work/missing"), undefined);
});

test("bad links, empty stages and malformed examples cannot break the deck", () => {
  for (const field of [{ stack: null }, { source: "http://example.com" }, { architecture: [null] },
    { architecture: [] }, { id: "../work" }, { live: "javascript:alert(1)" }, { eventUrl: "broken" }]) {
    assert.equal(validProject({ ...projects[0], ...field }), false);
  }
  for (const choices of [null, [], {}, [null], [1], [["a","b"]], [["a", "b", " "]],
    [["a","b","c"], ["a","c","d"]]]) {
    assert.equal(validStudy({ ...studies.omimind, choices }), false);
  }
  assert.equal(validProject(null), false);
  assert.equal(validStudy(undefined), false);
});

test("each project has a description, technology list, and secure source URL", () => {
  for (const project of projects) {
    assert.ok(project.name.length > 2, `${project.name} should have a name`);
    assert.ok(
      project.description?.length > 80,
      `${project.name} should explain the work`,
    );
    assert.ok(
      project.stack.length > 0,
      `${project.name} should list its stack`,
    );
    if (!project.academic) assert.equal(new URL(project.source).protocol, "https:");
    if (project.live) assert.equal(new URL(project.live).protocol, "https:");
  }
});

test("the resume included in the site is reachable from the public asset root", () => {
  assert.equal(
    existsSync(
      new URL("../public/Mohammed-Masood-Resume.pdf", import.meta.url),
    ),
    true,
  );
});

test("each project lists unique technologies and the featured workflow has four steps", () => {
  for (const { stack } of projects) {
    assert.equal(stack.length, new Set(stack).size);
    assert.ok(stack.every((name) => name.trim().length > 0));
  }
  const featuredProject = projects.find(p => p.id === "omimind");
  assert.deepEqual(
    featuredProject.architecture.map(({ name }) => name),
    ["Capture", "Scope", "Retrieve", "Ground"],
  );
  assert.ok(
    featuredProject.architecture.every(({ detail }) => detail.length > 0),
  );
});

test("toolkit groups have unique labels and non-empty entries", () => {
  assert.equal(new Set(toolkit.map((group) => group.label)).size, toolkit.length);
  for (const group of toolkit) assert.ok(group.items.length > 0, `${group.label} should list tools`);
});
