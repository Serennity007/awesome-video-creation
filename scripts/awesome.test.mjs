import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { mkdtemp, mkdir, writeFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

import {
  applyMetrics,
  checkUrl,
  extractLinks,
  formatStars,
  formatTotal,
  githubRepo,
  rewriteMetrics,
  rewriteSummary,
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

test("formatTotal handles the aggregate strip", () => {
  assert.equal(formatTotal(950), "950");
  assert.equal(formatTotal(1500), "1.5k");
  assert.equal(formatTotal(880123), "880k");
  assert.equal(formatTotal(1234567), "1.2M");
});

test("applyMetrics rewrites the metrics and updated cells only", () => {
  const row =
    "| [Wan 2.2](https://github.com/Wan-Video/Wan2.2) | MoE | 19k | 2.6k | 2026-09 | Apache-2.0 |";
  assert.equal(
    applyMetrics(row, { stars: 19234, forks: 2600, pushed: "2026-09" }),
    "| [Wan 2.2](https://github.com/Wan-Video/Wan2.2) | MoE | 19k | 2.6k | 2026-09 | Apache-2.0 |",
  );
  assert.equal(
    applyMetrics(row, { stars: 20000, forks: 2700, pushed: "2026-10" }),
    "| [Wan 2.2](https://github.com/Wan-Video/Wan2.2) | MoE | 20k | 2.7k | 2026-10 | Apache-2.0 |",
  );
});

test("applyMetrics leaves prose rows alone", () => {
  const stats = { stars: 1, forks: 1, pushed: "2026-01" };
  assert.equal(applyMetrics("not a table row", stats), "not a table row");
  assert.equal(applyMetrics("| plain | text |", stats), "| plain | text |");
});

test("rewriteMetrics reports changed rows and unknown repositories", () => {
  const doc = [
    "| Tool | What | Stars | Forks | Updated | Licence |",
    "|---|---|---|---|---|---|",
    "| [a](https://github.com/a/a) | x | 1.0k | 10 | 2026-01 | MIT |",
    "| [b](https://github.com/b/b) | x | 22 | 3 | 2024-01 | MIT |",
  ].join("\n");
  const { markdown, changed, missing } = rewriteMetrics(
    doc,
    new Map([
      ["a/a", { stars: 1500, forks: 20, pushed: "2026-05" }],
      ["c/c", { stars: 10, forks: 1, pushed: "2026-01" }],
    ]),
  );
  assert.equal(changed, 1);
  assert.deepEqual(missing, ["b/b"]);
  assert.match(markdown, /1\.5k \| 20 \| 2026-05/);
});

test("rewriteSummary recomputes the aggregate block", () => {
  const doc = [
    "# Page",
    "",
    "<!-- metrics:start -->",
    "**2 GitHub projects** · 1k stars combined · 10 forks · 50% pushed in the last 12 months.",
    "",
    "<sub>legend</sub>",
    "<!-- metrics:end -->",
    "",
    "| Tool | What | Stars | Forks | Updated | Licence |",
    "|---|---|---|---|---|---|",
    "| [a](https://github.com/a/a) | x | 1.0k | 10 | 2026-01 | MIT |",
    "| [b](https://github.com/b/b) | x | 22 | 3 | 2024-01 | MIT |",
  ].join("\n");
  const { markdown, changed } = rewriteSummary(
    doc,
    new Map([
      ["a/a", { stars: 1500, forks: 20, pushed: "2026-05" }],
      ["b/b", { stars: 22, forks: 3, pushed: "2024-01" }],
    ]),
  );
  assert.equal(changed, true);
  assert.match(markdown, /\*\*2 GitHub projects\*\* · 1\.5k stars combined · 23 forks · 50% pushed/);
  assert.match(markdown, /<sub>legend<\/sub>/);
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
