#!/usr/bin/env node
/**
 * Repository maintenance CLI.
 *
 *   node scripts/awesome.mjs check       verify every external link
 *   node scripts/awesome.mjs stars       refresh the star columns
 *   node scripts/awesome.mjs structure   validate tables and cross-links
 *
 * Optional flags: --dry-run, --verbose.
 */

import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  checkUrls,
  extractLinks,
  markdownFiles,
  readMarkdown,
  rewriteMetrics,
  rewriteSummary,
  starRows,
  validateStructure,
  writeIfChanged,
} from "./lib/awesome.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const API_BASE = process.env.GITHUB_API_BASE ?? "https://api.github.com";
const TOKEN = process.env.GITHUB_TOKEN ?? process.env.GH_TOKEN ?? "";

const [command, ...flags] = process.argv.slice(2);
const dryRun = flags.includes("--dry-run");
const verbose = flags.includes("--verbose");

const log = (...args) => console.log(...args);
const fail = (message) => {
  console.error(`\n✗ ${message}`);
  process.exitCode = 1;
};

async function collectExternalLinks() {
  const files = await markdownFiles(ROOT);
  const byUrl = new Map();
  for (const file of files) {
    const markdown = await readMarkdown(ROOT, file);
    for (const { url, line } of extractLinks(markdown)) {
      if (!byUrl.has(url)) byUrl.set(url, []);
      byUrl.get(url).push(`${file}:${line}`);
    }
  }
  return byUrl;
}

async function commandCheck() {
  const byUrl = await collectExternalLinks();
  const urls = [...byUrl.keys()].sort();
  log(`Checking ${urls.length} unique links across the repository…`);

  const results = await checkUrls(urls, { concurrency: 8, token: TOKEN });
  const failures = results.filter((result) => !result.ok);
  const unverified = results.filter((result) => result.unverified);

  for (const result of failures) {
    const where = byUrl.get(result.url).slice(0, 3).join(", ");
    log(`  ✗ ${result.status || "ERR"} ${result.url}`);
    if (result.error) log(`      ${result.error}`);
    log(`      used at ${where}`);
  }

  if (unverified.length > 0) {
    log(`! ${unverified.length} link(s) could not be verified from this network (bot protection or resets):`);
    for (const result of unverified) log(`    ? ${result.url}`);
  }

  if (failures.length > 0) {
    return fail(`${failures.length} of ${urls.length} links failed`);
  }
  const throttled = results.filter((result) => result.throttled).length;
  if (throttled > 0) log(`! ${throttled} link(s) answered 403/429; they exist but refused automated checks`);
  log(`✓ all ${urls.length} links resolved`);
}

async function fetchRepoStats(repo) {
  const headers = { "user-agent": "awesome-video-creation-refresh" };
  if (TOKEN) headers.authorization = `Bearer ${TOKEN}`;
  let lastError;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      const response = await fetch(`${API_BASE}/repos/${repo}`, {
        headers,
        signal: AbortSignal.timeout(20000),
      });
      if (response.status === 429 || response.status >= 500) {
        lastError = new Error(`${repo}: HTTP ${response.status}`);
        await new Promise((resolve) => setTimeout(resolve, 600 * (attempt + 1)));
        continue;
      }
      if (!response.ok) throw new Error(`${repo}: HTTP ${response.status}`);
      const data = await response.json();
      if (typeof data.stargazers_count !== "number") throw new Error(`${repo}: no stargazers_count`);
      return {
        stars: data.stargazers_count,
        forks: data.forks_count ?? 0,
        pushed: String(data.pushed_at ?? "").slice(0, 7),
      };
    } catch (error) {
      lastError = error;
      await new Promise((resolve) => setTimeout(resolve, 600 * (attempt + 1)));
    }
  }
  throw lastError;
}

async function commandRefresh() {
  const files = (await markdownFiles(ROOT)).filter((file) => file.startsWith("collections/"));
  const wanted = new Set();
  for (const file of files) {
    for (const row of starRows(await readMarkdown(ROOT, file))) wanted.add(row.repo);
  }

  if (!TOKEN) {
    log("! GITHUB_TOKEN is not set; the unauthenticated API allows 60 requests per hour.");
  }
  log(`Fetching metadata for ${wanted.size} repositories…`);

  const stats = new Map();
  const errors = [];
  for (const repo of wanted) {
    try {
      stats.set(repo, await fetchRepoStats(repo));
    } catch (error) {
      errors.push(String(error.message ?? error));
    }
  }

  let totalChanged = 0;
  for (const file of files) {
    const before = await readMarkdown(ROOT, file);
    const rows = rewriteMetrics(before, stats);
    const summary = rewriteSummary(rows.markdown, stats);
    if (rows.missing.length > 0) log(`  ! ${file}: no metadata for ${rows.missing.join(", ")}`);
    if (verbose && (rows.changed || summary.changed)) {
      log(`  ${file}: ${rows.changed} row(s), summary ${summary.changed ? "updated" : "unchanged"}`);
    }
    totalChanged += rows.changed;
    if (!dryRun) {
      await writeIfChanged(path.join(ROOT, file), before, summary.markdown);
    }
  }

  log(`${dryRun ? "Would update" : "Updated"} ${totalChanged} row(s).`);
  for (const error of errors) log(`  ✗ ${error}`);
  if (errors.length > 0) fail(`${errors.length} repository lookup(s) failed`);
  else if (dryRun) log("✓ metrics are current");
}

async function commandStructure() {
  const { errors, collections, skills } = await validateStructure(ROOT);
  if (errors.length > 0) {
    for (const error of errors) log(`  ✗ ${error}`);
    return fail(`${errors.length} structural problem(s) found`);
  }
  log(`✓ structure is consistent (${collections} collections, ${skills} skills)`);
}

async function commandStats() {
  const files = await markdownFiles(ROOT);
  let entries = 0;
  const rows = [];
  for (const file of files.filter((name) => name.startsWith("collections/"))) {
    const markdown = await readMarkdown(ROOT, file);
    const count = markdown
      .split(/\r?\n/)
      .filter((line) => line.trim().startsWith("|") && !/^\|[\s:|-]+\|$/.test(line.trim()) && line.includes("](")).length;
    entries += count;
    rows.push(`${file.padEnd(38)} ${String(count).padStart(3)}`);
  }
  log(rows.join("\n"));
  log(`\n${entries} linked entries across ${rows.length} collection pages`);
}

const commands = {
  check: commandCheck,
  refresh: commandRefresh,
  stars: commandRefresh,
  structure: commandStructure,
  stats: commandStats,
  help: async () => {
    log(
      [
        "awesome-video-creation maintenance",
        "",
        "  node scripts/awesome.mjs check       verify every external link",
        "  node scripts/awesome.mjs refresh     refresh stars, forks and last-push dates",
        "  node scripts/awesome.mjs structure   validate tables and cross-links",
        "  node scripts/awesome.mjs stats       print per-page entry counts",
        "",
        "Flags: --dry-run  --verbose",
        "",
        "Environment: GITHUB_TOKEN (recommended), GITHUB_API_BASE (for testing)",
      ].join("\n"),
    );
  },
};

const run = commands[command ?? "help"] ?? commands.help;
await run();
