# Contributing to Awesome Video Creation

Thank you for your interest in contributing! This project aims to be the best resource for AI-powered video creation workflows.

## How to Contribute

### Types of Contributions

1. **New Skills** - Propose or add new video creation skills
2. **Collection Entries** - Add a tool, model or dataset to a page under `collections/`
3. **Skill Improvements** - Enhance existing skills with better workflows, tools, or tips
4. **Bug Fixes** - Fix typos, broken links, or formatting issues
5. **Translations** - Add or improve Chinese/other language sections
6. **Tool Updates** - Update tool recommendations with new options or pricing

### Getting Started

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-skill`)
3. **Make** your changes
4. **Test** your changes (check formatting, links work, etc.)
5. **Commit** with clear messages (`git commit -m 'Add amazing skill'`)
6. **Push** to your branch (`git push origin feature/amazing-skill`)
7. **Open** a Pull Request

### Skill File Structure

Each skill should follow this structure:

```markdown
# Skill Name

> One-line description of what this skill does.

## When to Use

- Trigger condition 1
- Trigger condition 2
- ...

## Workflow

### Step 1: [Action]
[Detailed instructions]

### Step 2: [Action]
[Detailed instructions]

[Continue for 3-5 steps]

## Tools

| Tool | Purpose | Price | Best For |
|------|---------|-------|----------|
| Tool 1 | ... | ... | ... |

## Templates

[Ready-to-use templates]

## Pitfalls

### Common Mistakes
1. Mistake 1
2. Mistake 2

### Quality Checks
- [ ] Check 1
- [ ] Check 2

## Pro Tips

1. Tip 1
2. Tip 2

## 中文版本

[Chinese summary of all sections]
```

### Collection Entries

The `collections/` pages are the resource layer: one row per tool, model, dataset or library.

| Column | Rule |
|--------|------|
| Name | Link text is the project name, URL is the canonical repository or site — no tracking parameters |
| What it does | One sentence. Say what it is *for*, not how popular it is |
| Watch out for / Best for | One honest limitation. "Not maintained since 2024" is a valid entry |
| Stars | Do not edit by hand — `node scripts/awesome.mjs refresh` writes this column and the fork totals in the page summary |
| Updated | Last push as `YYYY-MM`, also written by the refresh command |
| Licence | SPDX identifier (`MIT`, `Apache-2.0`, `GPL-3.0`); `Custom` when the repo ships its own terms |

Rules that reviewers will apply:

- **The link must resolve.** Run `node scripts/awesome.mjs check` before opening the PR.
- **The project must be alive.** No push in two years and no successor means it does not belong on the page.
- **No affiliate, referral or utm links.** Ever.
- **No duplicate rows in the same table.** Cross-listing in a different collection is fine.
- **Put it on the right page.** If a tool spans two categories, add it once and cross-link.

### Maintenance Scripts

Everything that can be checked mechanically is checked by `scripts/awesome.mjs`. It has no dependencies, so a plain Node 20 install is enough. The refresh command rewrites the metrics cells, the `Updated` dates and the summary block at the top of each page.

```bash
node scripts/awesome.mjs structure   # tables, cross-links, duplicate rows
node scripts/awesome.mjs check       # every external link
node scripts/awesome.mjs refresh     # stars, forks and last-push dates
node scripts/awesome.test.mjs        # unit tests for the scripts themselves
```

CI runs `structure` and the tests on every pull request. The nightly workflow runs `check`, and a weekly workflow runs `stars` and commits the result. If you touch a table, run `structure` locally first — it catches ragged rows before markdownlint does.

### Style Guidelines

- **Language**: Write in clear, concise English
- **Tone**: Professional but approachable
- **Formatting**: Use Markdown consistently
- **Lists**: Use numbered lists for ordered items, bullets for unordered
- **Code blocks**: Use fenced code blocks for examples
- **Tables**: Use Markdown tables for structured data
- **Checkboxes**: Use `- [ ]` for actionable checklists
- **Length**: Each skill should be 150+ lines

### Content Guidelines

- **Actionable**: Every tip should be something the reader can do
- **Specific**: Prefer specific tools and techniques over general advice
- **Current**: Keep tool recommendations and pricing up to date
- **Balanced**: Include both free and paid options
- **Inclusive**: Consider creators of all skill levels

### Commit Messages

Use clear, descriptive commit messages:

```text
Add: New skill for [topic]
Fix: Broken link in [skill name]
Update: Tool pricing for [tool name]
Improve: Workflow in [skill name]
Docs: Update README with new category
```

### Pull Request Process

1. **Describe** your changes in the PR description
2. **Link** to any related issues
3. **Check** that all links work
4. **Verify** formatting renders correctly
5. **Wait** for review (typically 2-3 days)

### Reporting Issues

When reporting issues, please include:

- **Description**: Clear description of the issue
- **Location**: Which skill file and section
- **Expected**: What you expected to see
- **Actual**: What actually happened
- **Screenshots**: If applicable

## Code of Conduct

Please read our [Code of Conduct](CODE_OF_CONDUCT.md) before contributing.

## Questions?

Open an issue with the "question" label or start a discussion.

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
