import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { projects, coursework, archive, email, profile, skills } from "../src/content/portfolio.ts";

test("featured projects have unique HTTPS source links and existing screenshots", () => {
  assert.ok(projects.length >= 2);
  assert.equal(new Set(projects.map(p => p.url)).size, projects.length);
  for (const project of projects) {
    assert.equal(new URL(project.url).protocol, "https:");
    assert.ok(project.title && project.description && project.alt);
    assert.ok(project.study.length >= 3);
    assert.ok(project.study.every(([label, detail]) => label && detail));
    assert.ok(existsSync(new URL("../public" + project.image, import.meta.url)), project.image);
  }
});

test("contact and academic destinations use expected formats", () => {
  assert.match(email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  assert.equal(new URL(profile.github).hostname, "github.com");
  for (const assignments of Object.values(coursework)) {
    for (const [title, path] of assignments) {
      assert.ok(title && path);
      assert.equal(new URL(archive + encodeURI(path)).hostname, "github.com");
    }
  }
});

test("profile and skill categories are populated", () => {
  assert.ok(profile.name && profile.introduction && profile.about.length);
  assert.ok(skills.every(([category, tools]) => category && tools));
});
