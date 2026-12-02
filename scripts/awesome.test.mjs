import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { mkdtemp, mkdir, writeFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

import {
  applyStars,
  checkUrl,
  extractLinks,
  formatStars,
  githubRepo,
  rewriteStars,
  validateStructure,
} from "./lib/awesome.mjs";

test("formatStars keeps the columns stable", () => {
  assert.equal(formatStars(0), "0");
  assert.equal(formatStars(42), "42");
  assert.equal(formatStars(999), "999");
  assert.equal(formatStars(1000), "1.0k");
  assert.equal(formatStars(1948), "1.9k");
  assert.equal(formatStars(19107), "19k");
  assert.equal(formatStars(996), "996");
  assert.equal(formatStars(149602), "150k");
  assert.throws(() => formatStars(-1), TypeError);
});

test("applyStars rewrites the numeric cell and nothing else", () => {
  const row = "| [Wan 2.2](https://github.com/Wan-Video/Wan2.2) | MoE | Apache-2.0 | 19k |";
  assert.equal(
    applyStars(row, 19234),
    "| [Wan 2.2](https://github.com/Wan-Video/Wan2.2) | MoE | Apache-2.0 | 19k |",
  );
  assert.equal(
    applyStars(row, 20000),
    "| [Wan 2.2](https://github.com/Wan-Video/Wan2.2) | MoE | Apache-2.0 | 20k |",
  );
});

test("applyStars leaves dated rows and prose rows alone", () => {
  const dated = "| [List](https://github.com/x/y) | Papers | 5.9k | 2026-12 |";
  assert.equal(applyStars(dated, 6000), "| [List](https://github.com/x/y) | Papers | 6.0k | 2026-12 |");
  assert.equal(applyStars("not a table row", 100), "not a table row");
  assert.equal(applyStars("| plain | text |", 100), "| plain | text |");
});

test("rewriteStars reports changed rows and unknown repositories", () => {
  const doc = [
    "| Tool | Stars |",
    "|------|-------|",
    "| [a](https://github.com/a/a) | 1.0k |",
    "| [b](https://github.com/b/b) | 22 |",
  ].join("\n");
  const { markdown, changed, missing } = rewriteStars(
    doc,
    new Map([
      ["a/a", 1500],
      ["c/c", 10],
    ]),
  );
  assert.equal(changed, 1);
  assert.deepEqual(missing, ["b/b"]);
  assert.match(markdown, /\| \[a\]\(https:\/\/github\.com\/a\/a\) \| 1\.5k \|/);
});

test("extractLinks ignores relative paths and keeps line numbers", () => {
  const md = "see [a](https://example.com/a) and [b](../README.md)\n\n[c](https://example.com/b)";
  assert.deepEqual(extractLinks(md), [
    { url: "https://example.com/a", line: 1 },
    { url: "https://example.com/b", line: 3 },
  ]);
});

test("githubRepo only matches repository roots", () => {
  assert.equal(githubRepo("https://github.com/Wan-Video/Wan2.2"), "Wan-Video/Wan2.2");
  assert.equal(githubRepo("https://github.com/Wan-Video/Wan2.2/"), "Wan-Video/Wan2.2");
  assert.equal(githubRepo("https://github.com/Wan-Video/Wan2.2/issues"), null);
  assert.equal(githubRepo("https://example.com/a/b"), null);
});

test("checkUrl treats 404 as broken and 403 as reachable", async () => {
  const server = http.createServer((req, res) => {
    if (req.url === "/repos/good/repo") {
      res.writeHead(200, { "content-type": "application/json" });
      res.end('{"stargazers_count":1}');
    } else if (req.url === "/repos/gone/repo") {
      res.writeHead(404);
      res.end();
    } else if (req.url === "/blocked") {
      res.writeHead(403);
      res.end();
    } else {
      res.writeHead(200);
      res.end("ok");
    }
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  const base = `http://127.0.0.1:${port}`;

  try {
    const good = await checkUrl("https://github.com/good/repo", { apiBase: base, token: "t" });
    assert.equal(good.ok, true);
    assert.equal(good.status, 200);

    const gone = await checkUrl("https://github.com/gone/repo", { apiBase: base, token: "t" });
    assert.equal(gone.ok, false);
    assert.equal(gone.status, 404);

    const blocked = await checkUrl(`${base}/blocked`, { retries: 0 });
    assert.equal(blocked.ok, true);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

test("validateStructure reports relative links to missing files", async () => {
  const root = await mkdtemp(path.join(os.tmpdir(), "awesome-"));
  await mkdir(path.join(root, "collections"));
  await mkdir(path.join(root, "skills"), { recursive: true });
  await writeFile(path.join(root, "collections", "one.md"), "# One\n");
  await writeFile(path.join(root, "collections", "README.md"), "# Collections\n\n- [One](one.md)\n");
  await writeFile(
    path.join(root, "README.md"),
    "# Root\n\n[one](collections/one.md)\n[gone](collections/nope.md)\n",
  );

  const result = await validateStructure(root);
  assert.ok(result.errors.some((error) => error.includes("links to a missing file: collections/nope.md")));
  await rm(root, { recursive: true, force: true });
});

test("validateStructure catches broken cross-links and ragged tables", async () => {
  const root = await mkdtemp(path.join(os.tmpdir(), "awesome-"));
  await mkdir(path.join(root, "collections"));
  await mkdir(path.join(root, "skills", "audio"), { recursive: true });
  await writeFile(path.join(root, "collections", "one.md"), "# One\n\n| A | B |\n|---|---|\n| 1 | 2 |\n");
  await writeFile(path.join(root, "collections", "README.md"), "# Collections\n\n- [One](one.md)\n");
  await writeFile(path.join(root, "skills", "audio", "voice.md"), "# Voice\n");
  await writeFile(
    path.join(root, "README.md"),
    "# Root\n\n[one](collections/one.md) [voice](skills/audio/voice.md)\n",
  );

  const ok = await validateStructure(root);
  assert.deepEqual(ok.errors, []);
  assert.equal(ok.collections, 1);

  await writeFile(
    path.join(root, "collections", "one.md"),
    [
      "# One",
      "",
      "| A | B |",
      "|---|---|",
      "| [x](https://example.com) | 1 |",
      "| [x](https://example.com) | 2 | 3 |",
      "",
    ].join("\n"),
  );
  const broken = await validateStructure(root);
  assert.ok(broken.errors.some((error) => error.includes("mixed column counts")));
  assert.ok(broken.errors.some((error) => error.includes("repeats a link")));

  await rm(root, { recursive: true, force: true });
});
