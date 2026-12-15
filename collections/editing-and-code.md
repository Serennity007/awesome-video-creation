# Editing and code

<p align="right"><sub><a href="../README.md">Awesome Video Creation</a> · <a href="README.md">Collections</a></sub></p>

Editors, command-line tools, and the code-driven route. The short version: use a real NLE for anything you have to feel your way through, and use code for anything you have to do a hundred times.

<!-- metrics:start -->
**38 GitHub projects** · 1000k stars combined · 104k forks · 95% pushed in the last 12 months.

<sub>**Updated** = last push · `Custom` = the repo ships its own licence. Tables are ordered by stars, not by preference. Metrics refresh weekly via [scripts/awesome.mjs](../scripts/awesome.mjs).</sub>
<!-- metrics:end -->

## Editors

| Tool | What it does | Stars | Updated | Licence |
|---|---|---|---|---|
| [OpenCut](https://github.com/OpenCut-app/OpenCut) | Open-source CapCut alternative: timeline editing in the browser or as a desktop app. Young project, fast-moving. | 100k | 2026-09 | MIT |
| [Blender](https://github.com/blender/blender) | Video Sequencer plus full 3D, compositing and motion tracking. The one tool that covers everything if you learn it. | 24k | 2026-12 | Custom |
| [Shotcut](https://github.com/mltframework/shotcut) | Cross-platform editor from the MLT author. Fewer features than Kdenlive, fewer surprises. | 16k | 2026-12 | GPL-3.0 |
| [OpenShot](https://github.com/OpenShot/openshot-qt) | Simple editor with a friendly learning curve. Good for first cuts, not for dense timelines. | 6.9k | 2026-12 | Custom |
| [Kdenlive](https://github.com/KDE/kdenlive) | Full timeline editor on MLT. The most complete open-source NLE for long-form work. | 6.3k | 2026-12 | GPL-3.0 |
| [Natron](https://github.com/NatronGitHub/Natron) | Node-based compositor, the open answer to After Effects and Nuke. | 5.8k | 2026-12 | GPL-2.0 |

## Commercial tools

| Tool | Why people pay | Notes |
|------|----------------|-------|
| [DaVinci Resolve](https://www.blackmagicdesign.com/products/davinciresolve) | Colour grading, Fairlight audio and a capable NLE in one free download | The free version is genuinely usable; Studio unlocks noise reduction and some GPU features |
| [Adobe Premiere Pro](https://www.adobe.com/products/premiere.html) | Team workflows, dynamic link to After Effects, broad plugin support | Subscription only |
| [Final Cut Pro](https://www.apple.com/final-cut-pro/) | Magnetic timeline, excellent performance on Apple silicon | Mac only |
| [CapCut](https://www.capcut.com) | Auto-captions, templates and fast social edits | Check the terms for commercial content and music licensing |
| [After Effects](https://www.adobe.com/products/aftereffects.html) | Motion graphics and compositing | The standard, for better and for worse |

## Utilities that save the day

| Tool | What it does | Stars | Updated | Licence |
|---|---|---|---|---|
| [yt-dlp](https://github.com/yt-dlp/yt-dlp) | Download and archive video from hundreds of sites. For research and your own uploads. | 216k | 2026-12 | Unlicense |
| [FFmpeg](https://github.com/FFmpeg/FFmpeg) | Encode, decode, cut, concat, filter, extract frames. Everything else is a wrapper around this. | 69k | 2026-12 | Custom |
| [LosslessCut](https://github.com/mifi/lossless-cut) | Cut without re-encoding. The fastest way to trim a 20 GB screen recording. | 47k | 2026-12 | GPL-2.0 |
| [HandBrake](https://github.com/HandBrake/HandBrake) | Reliable transcoding presets for delivery. | 25k | 2026-12 | Custom |
| [ffmpeg.wasm](https://github.com/ffmpegwasm/ffmpeg.wasm) | FFmpeg in the browser, no server round-trip. Slower than native, and worth it for uploads. | 18k | 2026-09 | MIT |
| [ffmpeg-libav-tutorial](https://github.com/leandromoreira/ffmpeg-libav-tutorial) | The best explanation of containers, codecs and transmuxing for people who use FFmpeg daily. | 11k | 2026-06 | BSD-3-Clause |
| [ffmpeg-python](https://github.com/kkroening/ffmpeg-python) | Python bindings with filter-graph support. The least painful way to script FFmpeg. | 11k | 2024-08 | Apache-2.0 |
| [gyroflow](https://github.com/gyroflow/gyroflow) | Stabilisation using gyroscope data from the camera or a phone. | 9.9k | 2026-12 | GPL-3.0 |
| [FFmpegFreeUI](https://github.com/Lake1059/FFmpegFreeUI) | A Chinese-language FFmpeg front-end aimed at people who just need to compress something. | 8.6k | 2026-12 | MIT |
| [auto-editor](https://github.com/WyattBlue/auto-editor) | Removes silence and dead air automatically. Great for talking-head first passes. | 6.4k | 2026-12 | Unlicense |
| [vmaf](https://github.com/Netflix/vmaf) | Perceptual quality scoring. Use it to prove an encode did not get worse. | 5.7k | 2026-12 | Custom |
| [shutter-encoder](https://github.com/paulpacifico/shutter-encoder) | FFmpeg with a sensible GUI and hardware presets for Windows. | 3.0k | 2026-12 | GPL-3.0 |
| [OpenTimelineIO](https://github.com/AcademySoftwareFoundation/OpenTimelineIO) | Interchange format and API for timelines, so tools stop losing your cuts. | 2.2k | 2026-12 | Apache-2.0 |
| [MLT](https://github.com/mltframework/mlt) | The multimedia framework behind Kdenlive and Shotcut. | 1.9k | 2026-12 | LGPL-2.1 |
| [vid.stab](https://github.com/georgmartius/vid.stab) | The classic video stabiliser library, still used inside other tools. | 1.0k | 2026-08 | Custom |
| [Hookcut](https://github.com/CancelYourSaas/hookcut-mcp) | MCP server that turns long podcasts, talks and streams into branded captioned vertical shorts: your AI reads the transcript and picks the moments, Hookcut cuts them on your machine. Needs uv and FFmpeg with libass. | 0 | 2026-12 | MIT |

## Capture

| Tool | What it does | Stars | Updated | Licence |
|---|---|---|---|---|
| [OBS Studio](https://github.com/obsproject/obs-studio) | Screen recording and streaming, with scenes, filters and a solid encoder. | 81k | 2026-12 | GPL-2.0 |
| [Cap](https://github.com/CapSoftware/Cap) | Lightweight, shareable screen recordings with a clean UI. Open-source Loom alternative. | 26k | 2026-12 | Custom |
| [owncast](https://github.com/owncast/owncast) | Self-hosted live streaming with chat, no platform account. | 12k | 2026-12 | MIT |
| [obs-websocket](https://github.com/obsproject/obs-websocket) | Remote control for OBS. The bridge between your scripts and the scene. | 4.4k | 2026-12 | GPL-2.0 |
| [OvenMediaEngine](https://github.com/OvenMediaLabs/OvenMediaEngine) | Sub-second latency live streaming server. | 3.3k | 2026-12 | AGPL-3.0 |
| [hls-downloader](https://github.com/puemos/hls-downloader) | Grab an HLS stream for offline review without re-encoding. | 2.8k | 2026-12 | MIT |
| [synctv](https://github.com/synctv-org/synctv) | Synchronised watch parties for review sessions. | 2.5k | 2026-12 | MIT |

## Code-driven video

| Library | What it does | Stars | Updated | Licence |
|---|---|---|---|---|
| [Manim (3b1b)](https://github.com/3b1b/manim) | The original by Grant Sanderson. Use it if you want the exact behaviour of his videos. | 98k | 2026-09 | MIT |
| [Remotion](https://github.com/remotion-dev/remotion) | React components rendered to video. The best option for data-driven or templated video at scale. | 79k | 2026-12 | Custom |
| [Manim](https://github.com/ManimCommunity/manim) | Mathematical animation. The community fork is the one to install. | 44k | 2026-12 | MIT |
| [Motion Canvas](https://github.com/motion-canvas/motion-canvas) | Code-first animation with a live preview editor. Excellent for explainers and diagrams. | 21k | 2026-07 | MIT |
| [MoviePy](https://github.com/Zulko/moviepy) | Python scripting for cuts, overlays and simple effects. | 15k | 2026-08 | MIT |
| [editly](https://github.com/mifi/editly) | Declarative JSON video editing from the command line. | 5.7k | 2025-05 | MIT |
| [editor](https://github.com/diffusionstudio/editor) | A timeline editor built for agents: programmatic clips in a browser UI. | 3.7k | 2026-10 | MPL-2.0 |
| [remocn](https://github.com/Remocn/remocn) | Ready-made transitions, scenes and backgrounds for Remotion. | 2.2k | 2026-12 | MIT |
| [react-video-editor](https://github.com/openvideodev/react-video-editor) | A CapCut-style editor you can embed in a React app. | 1.9k | 2026-06 | Custom |
| [etro](https://github.com/etro-js/etro) | Canvas-based video editing in JavaScript. | 1.2k | 2026-12 | GPL-3.0 |

**When code wins:** templated series, data visualisations, caption burn-in at scale, anything with more than twenty outputs.
**When the NLE wins:** pacing, performance, emotion, and anything a client will ask you to change three times.

## Gotchas

- **Don't re-encode twice.** Cut losslessly, then encode once at the end.
- **Check the audio sample rate early.** Mixed 44.1 kHz and 48 kHz sources cause drift in long timelines.
- **FFmpeg licence depends on the build.** `--enable-gpl` and `--enable-nonfree` change what you can distribute.
- **Remotion is not free for companies.** Read its licence tiers before shipping it in a product.

## Related

- [Voice and audio](voice-and-audio.md) — the half of the edit that decides whether it feels professional
- [Subtitles and dubbing](subtitles-and-dubbing.md) — captions, translation and lip-synced localisation
- [Upscaling and restoration](upscale-and-restore.md) — fixing the footage you already have
