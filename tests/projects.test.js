import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { featuredProject, projects, toolkit } from "../src/data/projects.js";

test("the featured project and selected projects have unique, stable numbers", () => {
  const numbers = [featuredProject, ...projects].map(
    (project) => project.number,
  );
  assert.deepEqual(numbers, ["01", "02", "03", "04"]);
  assert.equal(new Set(numbers).size, numbers.length);
});

test("each project has a description, technology list, and secure source URL", () => {
  for (const project of [featuredProject, ...projects]) {
    assert.ok(project.name.length > 2, `${project.name} should have a name`);
    assert.ok(
      project.description?.length > 80,
      `${project.name} should explain the work`,
    );
    assert.ok(
      project.stack.length > 0,
      `${project.name} should list its stack`,
    );
    assert.equal(new URL(project.source).protocol, "https:");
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
  for (const { stack } of [featuredProject, ...projects]) {
    assert.equal(stack.length, new Set(stack).size);
    assert.ok(stack.every((name) => name.trim().length > 0));
  }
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
