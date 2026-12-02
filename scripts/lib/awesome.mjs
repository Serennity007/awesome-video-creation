/**
 * Shared helpers for the repository maintenance CLI.
 *
 * No dependencies on purpose: GitHub Actions runs this on a bare Node image.
 */

import { readFile, writeFile, readdir, access } from "node:fs/promises";
import path from "node:path";

export const LINK_RE = /\[[^\]]*\]\((https?:\/\/[^)\s]+)\)/g;
export const RELATIVE_LINK_RE = /\]\(([^)\s]+)\)/g;
const GITHUB_REPO_RE = /^https:\/\/github\.com\/([^/]+)\/([^/?#]+?)\/?$/;

/** 1234 -> "1.2k", 1948 -> "1.9k", 19107 -> "19k", 42 -> "42". */
export function formatStars(stars) {
  if (!Number.isFinite(stars) || stars < 0) throw new TypeError(`invalid star count: ${stars}`);
  if (stars < 1000) return String(stars);
  if (stars < 10000) return `${(stars / 1000).toFixed(1)}k`;
  return `${Math.round(stars / 1000)}k`;
}

/** Compact form for aggregate totals: 880123 -> "880k", 1234567 -> "1.2M". */
export function formatTotal(value) {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 10_000) return `${Math.round(value / 1000)}k`;
  if (value >= 1000) return `${(value / 1000).toFixed(1)}k`;
  return String(value);
}

/** Pull the GitHub repo slug out of a URL, or null when it is not a repo root. */
export function githubRepo(url) {
  const match = GITHUB_REPO_RE.exec(url);
  return match ? `${match[1]}/${match[2]}` : null;
}

/** Return every link in a markdown document, with its line number. */
export function extractLinks(markdown) {
  const links = [];
  markdown.split(/\r?\n/).forEach((line, index) => {
    for (const match of line.matchAll(LINK_RE)) {
      links.push({ url: match[1], line: index + 1 });
    }
  });
  return links;
}

const METRICS_RE = /^\s*[\d.]+k?\s*·\s*[\d.]+k?\s*$/;
const UPDATED_RE = /^\s*\d{4}-\d{2}\s*$/;

/**
 * Rewrite the "stars · forks" cell and the "updated" cell of a table row.
 * Anything that does not look like those cells is left alone, so prose tables
 * and the curated lists stay untouched.
 */
export function applyMetrics(line, { stars, forks, pushed }) {
  if (!line.trim().startsWith("|")) return line;
  const cells = line.split("|");
  let metricsDone = stars === undefined;
  let updatedDone = !pushed;
  for (let i = 1; i < cells.length - 1; i += 1) {
    if (!metricsDone && METRICS_RE.test(cells[i])) {
      cells[i] = ` ${formatStars(stars)} · ${formatStars(forks)} `;
      metricsDone = true;
      continue;
    }
    if (!updatedDone && UPDATED_RE.test(cells[i])) {
      cells[i] = ` ${pushed} `;
      updatedDone = true;
    }
  }
  return cells.join("|");
}

/** Build the row lookup used by the refresh command. */
export function starRows(markdown) {
  const rows = [];
  markdown.split(/\r?\n/).forEach((line, index) => {
    if (!line.trim().startsWith("|")) return;
    for (const match of line.matchAll(LINK_RE)) {
      const repo = githubRepo(match[1]);
      if (repo) rows.push({ repo, index });
      break;
    }
  });
  return rows;
}

/** Apply a repo -> {stars, forks, pushed} map to a document. */
export function rewriteMetrics(markdown, statsByRepo) {
  const lines = markdown.split(/\r?\n/);
  const rows = starRows(markdown);
  let changed = 0;
  const missing = [];
  for (const row of rows) {
    const stats = statsByRepo.get(row.repo);
    if (!stats) {
      missing.push(row.repo);
      continue;
    }
    const before = lines[row.index];
    const after = applyMetrics(before, stats);
    if (after !== before) {
      lines[row.index] = after;
      changed += 1;
    }
  }
  return { markdown: lines.join("\n"), changed, missing };
}

/** Recompute the "N projects · X stars · Y forks · Z% active" summary block. */
export function rewriteSummary(markdown, statsByRepo) {
  const start = markdown.indexOf("<!-- metrics:start -->");
  const end = markdown.indexOf("<!-- metrics:end -->");
  if (start === -1 || end === -1) return { markdown, changed: false };

  const repos = [...new Set(starRows(markdown).map((row) => row.repo))];
  const stats = repos.map((repo) => statsByRepo.get(repo)).filter(Boolean);
  if (stats.length === 0) return { markdown, changed: false };

  const stars = stats.reduce((sum, item) => sum + item.stars, 0);
  const forks = stats.reduce((sum, item) => sum + item.forks, 0);
  const recent = stats.filter((item) => item.pushed >= "2025-12").length;
  const percent = Math.round((100 * recent) / stats.length);
  const summary =
    `**${repos.length} GitHub projects** · ${formatTotal(stars)} stars combined · ` +
    `${formatTotal(forks)} forks · ${percent}% pushed in the last 12 months.`;

  const block = markdown.slice(start, end);
  if (block.includes(summary)) return { markdown, changed: false };
  const replaced = block.replace(/\*\*\d+ GitHub projects\*\*[^\n]*/, summary);
  const next = markdown.slice(0, start) + replaced + markdown.slice(end);
  return { markdown: next, changed: next !== markdown };
}

const RETRYABLE = new Set([429, 500, 502, 503, 504]);

/**
 * Hosts that routinely reset connections or serve challenges to automated checks.
 * A network-level failure there is reported as "unverified" instead of "dead",
 * because the page is usually fine in a browser.
 */
export const FLAKY_HOSTS = [
  "youtube.com",
  "youtu.be",
  "instagram.com",
  "tiktok.com",
  "x.com",
  "twitter.com",
  "facebook.com",
  "linkedin.com",
];

function isFlakyHost(url) {
  try {
    const { hostname } = new URL(url);
    return FLAKY_HOSTS.some((host) => hostname === host || hostname.endsWith(`.${host}`));
  } catch {
    return false;
  }
}

/**
 * Check a single URL. GitHub repository URLs go through the API when a token is
 * available, which keeps the nightly job inside the rate limit.
 */
export async function checkUrl(url, options = {}) {
  const {
    token = process.env.GITHUB_TOKEN,
    apiBase = process.env.GITHUB_API_BASE ?? "https://api.github.com",
    fetchImpl = globalThis.fetch,
    timeout = 20000,
    retries = 2,
  } = options;

  const repo = githubRepo(url);
  const headers = {
    // A browser-ish UA with a contact URL: many CDNs return 403 or a challenge to
    // obvious bots, which would otherwise show up as false dead links.
    "user-agent":
      "Mozilla/5.0 (compatible; awesome-video-creation-link-check/1.0; " +
      "+https://github.com/Serennity007/awesome-video-creation)",
    accept: "text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8",
  };
  let target = url;
  if (repo && token) {
    target = `${apiBase}/repos/${repo}`;
    headers.authorization = `Bearer ${token}`;
    headers.accept = "application/vnd.github+json";
  }

  let lastError;
  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      const response = await fetchImpl(target, {
        method: "GET",
        headers,
        redirect: "follow",
        signal: AbortSignal.timeout(timeout),
      });
      if (RETRYABLE.has(response.status) && attempt < retries) {
        await new Promise((resolve) => setTimeout(resolve, 400 * (attempt + 1)));
        continue;
      }
      // 403 (bot protection) and 429 (rate limit) mean the page exists but refuses us.
      const throttled = response.status === 403 || response.status === 429;
      return { ok: response.status < 400 || throttled, status: response.status, url, throttled };
    } catch (error) {
      lastError = error;
      if (attempt < retries) {
        await new Promise((resolve) => setTimeout(resolve, 400 * (attempt + 1)));
      }
    }
  }
  return { ok: isFlakyHost(url), status: 0, url, unverified: true, error: String(lastError?.message ?? lastError) };
}

/** Run checkUrl over a list with bounded concurrency, preserving input order. */
export async function checkUrls(urls, { concurrency = 8, ...options } = {}) {
  const results = new Array(urls.length);
  let cursor = 0;
  const workers = Array.from({ length: Math.min(concurrency, urls.length || 1) }, async () => {
    for (;;) {
      const index = cursor;
      cursor += 1;
      if (index >= urls.length) return;
      results[index] = await checkUrl(urls[index], options);
    }
  });
  await Promise.all(workers);
  return results;
}

/** List every markdown file that the maintenance commands care about. */
export async function markdownFiles(root) {
  const top = (await readdir(root, { withFileTypes: true }))
    .filter((entry) => entry.isFile() && /^README(\.[a-z]{2})?\.md$/.test(entry.name))
    .map((entry) => entry.name);

  const nested = [];
  for (const dir of ["collections", "skills"]) {
    const walk = async (current) => {
      const entries = await readdir(path.join(root, current), { withFileTypes: true });
      for (const entry of entries) {
        const relative = path.posix.join(current, entry.name);
        if (entry.isDirectory()) await walk(relative);
        else if (entry.name.endsWith(".md")) nested.push(relative);
      }
    };
    await walk(dir);
  }
  return [...new Set([...top, ...nested])].sort();
}

/** Read a markdown file relative to the repository root. */
export async function readMarkdown(root, relative) {
  return readFile(path.join(root, relative), "utf8");
}

/** Write only when the content actually changed; returns true when written. */
export async function writeIfChanged(absolute, before, after) {
  if (before === after) return false;
  await writeFile(absolute, after, "utf8");
  return true;
}

/**
 * Structural checks that need no network:
 * - every collection page is linked from the collections index
 * - every collection and skill page linked from the README exists
 * - markdown tables have a consistent number of columns
 * - no duplicated link inside a single page
 */
export async function validateStructure(root) {
  const errors = [];
  const collectionsDir = path.join(root, "collections");
  const collectionFiles = (await readdir(collectionsDir, { withFileTypes: true }))
    .filter((entry) => entry.isFile() && entry.name.endsWith(".md") && entry.name !== "README.md")
    .map((entry) => entry.name);
  const index = await readFile(path.join(collectionsDir, "README.md"), "utf8");

  for (const file of collectionFiles) {
    if (!index.includes(`(${file})`)) {
      errors.push(`collections/README.md does not link to ${file}`);
    }
  }

  const readme = await readFile(path.join(root, "README.md"), "utf8");
  for (const file of collectionFiles) {
    if (!readme.includes(`collections/${file}`)) {
      errors.push(`README.md does not link to collections/${file}`);
    }
  }

  const skillFiles = [];
  const walkSkills = async (current) => {
    const entries = await readdir(path.join(root, "skills", current), { withFileTypes: true });
    for (const entry of entries) {
      const relative = path.posix.join(current, entry.name);
      if (entry.isDirectory()) await walkSkills(relative);
      else if (entry.name.endsWith(".md")) skillFiles.push(relative);
    }
  };
  await walkSkills("");

  for (const file of skillFiles) {
    if (!readme.includes(`skills/${file}`)) {
      errors.push(`README.md does not link to skills/${file}`);
    }
  }

  const exists = new Set();
  const walkAll = async (dir) => {
    const entries = await readdir(dir ? path.join(root, dir) : root, { withFileTypes: true });
    for (const entry of entries) {
      const relative = dir ? path.posix.join(dir, entry.name) : entry.name;
      if (entry.isDirectory()) {
        if (entry.name === ".git" || entry.name === "node_modules") continue;
        await walkAll(relative);
      } else {
        exists.add(relative);
      }
    }
  };
  await walkAll("");

  for (const relative of await markdownFiles(root)) {
    const markdown = await readMarkdown(root, relative);
    const lines = markdown.split(/\r?\n/);

    // Every relative link must point at a file that exists in the repository.
    let inFence = false;
    lines.forEach((line, index) => {
      if (/^(```|~~~)/.test(line.trim())) {
        inFence = !inFence;
        return;
      }
      if (inFence) return;
      for (const match of line.matchAll(RELATIVE_LINK_RE)) {
        const target = match[1];
        if (/^(https?:|mailto:|#|\/)/.test(target)) continue;
        const clean = target.split("#")[0].split("?")[0];
        if (!clean) continue;
        const resolved = path.posix.normalize(path.posix.join(path.posix.dirname(relative), clean));
        if (!exists.has(resolved)) {
          errors.push(`${relative}:${index + 1} links to a missing file: ${target}`);
        }
      }
    });

    let table = [];
    let fenced = false;
    const flush = () => {
      if (table.length >= 2) {
        const widths = new Set(table.map((row) => row.cells));
        if (widths.size > 1) {
          errors.push(`${relative}:${table[0].line} table has mixed column counts (${[...widths].join(", ")})`);
        }
        const seen = new Map();
        for (const row of table) {
          for (const url of row.urls) {
            if (seen.has(url)) {
              errors.push(`${relative}:${row.line} repeats a link from line ${seen.get(url)} in the same table`);
            } else {
              seen.set(url, row.line);
            }
          }
        }
      }
      table = [];
    };
    lines.forEach((line, index) => {
      const trimmed = line.trim();
      if (/^(```|~~~)/.test(trimmed)) {
        flush();
        fenced = !fenced;
        return;
      }
      if (fenced) return;
      if (!trimmed.startsWith("|")) return flush();
      if (/^\|[\s:|-]+\|$/.test(trimmed)) return;
      table.push({
        line: index + 1,
        cells: trimmed.split("|").length - 2,
        urls: [...trimmed.matchAll(LINK_RE)].map((match) => match[1]),
      });
    });
    flush();
  }

  return { errors, collections: collectionFiles.length, skills: skillFiles.length };
}
