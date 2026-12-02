# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.0] - 2026-12-02

### Added

#### Collections

Twelve curated resource pages under `collections/`, about 200 entries and 205 verified links:

- **Awesome lists** — the other lists worth following, with staleness marked
- **Open-weight video models** — 17 models with licence and limitation notes
- **ComfyUI and pipelines** — graphs, wrappers and the Python layer underneath
- **Editing and code** — editors, FFmpeg utilities, Remotion, Manim
- **Voice and audio** — TTS, cloning, music generation, mixing
- **Avatars and lip sync** — talking heads plus the consent rules
- **Subtitles and dubbing** — Whisper family, caption styling, localisation
- **Upscaling and restoration** — upscalers, interpolation, face repair
- **Datasets and benchmarks** — VBench, Panda-70M, how to read a leaderboard
- **Free assets** — footage, music, SFX, fonts, icons and a licence cheat sheet
- **Learning** — books, channels, courses and communities
- **Starter stacks** — six opinionated toolchains by budget and role

Each page carries a licence column, a "gotchas" section and cross-links back into the skills.

#### Tooling

- `scripts/awesome.mjs` with `check`, `stars`, `structure` and `stats` commands, plus `scripts/lib/awesome.mjs`
- `scripts/awesome.test.mjs` — eight unit tests covering formatting, table rewriting, link checking and structure validation
- `package.json` with npm scripts and no runtime dependencies
- Nightly link-check workflow (`links.yml`) and weekly star-refresh workflow (`stars.yml`)
- CI now runs the script tests and structural validation

#### Documentation

- README rebuilt as a hub: badges, quantified contents, reading paths, pipeline diagram, roadmap
- `README.zh.md` fully rewritten to match
- Collections section added to the other eight translations
- CONTRIBUTING gained collection entry rules and maintenance script docs

### Changed

- Resource links now live in `collections/` instead of being implied inside the skills
- Star counts are machine-maintained; the `⭐` columns are written by the refresh script

## [1.0.0] - 2026-08-18

### Added

#### Creative Planning Skills

- **Script Writing** - Complete guide for AI-assisted video script creation
- **Storyboarding** - Shot-by-shot visual planning with AI tools
- **Content Strategy** - Sustainable video content planning framework

#### Filming & Recording Skills

- **Screen Recording** - Professional tutorial and demo recording guide
- **Talking Head** - On-camera presentation and filming techniques
- **AI-Generated Video** - Using AI tools for video generation and animation

#### Post-Production Skills

- **Video Editing** - Professional editing workflows and techniques
- **Motion Graphics** - Animation and visual effects guide
- **Thumbnail Creation** - CTR-optimized thumbnail design

#### Audio Processing Skills

- **Voiceover Production** - Recording and processing professional narration
- **Music and SFX** - Music selection, sound effects, and audio mixing

#### Publishing & Operations Skills

- **YouTube Optimization** - SEO, analytics, and algorithm optimization
- **Short-Form Strategy** - TikTok, Reels, and Shorts content strategy
- **Multi-Platform Publishing** - Cross-platform distribution workflow

#### Project Infrastructure

- README.md with bilingual documentation (English/Chinese)
- MIT License (liangzhengtao)
- Contributing guidelines
- Security policy
- Code of Conduct
- GitHub issue templates (bug report, feature request)
- Pull request template
- CI/CD workflow

### Documentation

- Each skill includes: When to Use, Workflow, Tools, Templates, Pitfalls, Pro Tips
- Chinese (中文) summaries for all skills
- Consistent structure across all 14 skills

## [Unreleased]

### Added

- **OrkasVideoStudio Workflow** - Source-installable agent production workflow with editable timelines, draft review, and delivery checks

### Planned

- Video examples and case studies
- Tool comparison matrices
- Budget-specific workflow alternatives
- Platform-specific deep dives
- Community-contributed skills
