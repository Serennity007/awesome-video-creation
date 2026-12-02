# Editing and code

<p align="right"><sub><a href="../README.md">Awesome Video Creation</a> · <a href="README.md">Collections</a></sub></p>

Editors, command-line tools, and the code-driven route. The short version: use a real NLE for anything you have to feel your way through, and use code for anything you have to do a hundred times.

## Editors

| Tool | What it does | Licence | ⭐ |
|------|--------------|---------|----|
| [OpenCut](https://github.com/OpenCut-app/OpenCut) | Open-source CapCut alternative: timeline editing in the browser or as a desktop app. Young project, fast-moving. | MIT | 100k |
| [Kdenlive](https://github.com/KDE/kdenlive) | Full timeline editor on MLT. The most complete open-source NLE for long-form work. | GPL-3.0 | 6.2k |
| [Shotcut](https://github.com/mltframework/shotcut) | Cross-platform editor from the MLT author. Fewer features than Kdenlive, fewer surprises. | GPL-3.0 | 16k |
| [OpenShot](https://github.com/OpenShot/openshot-qt) | Simple editor with a friendly learning curve. Good for first cuts, not for dense timelines. | GPL | 6.9k |
| [Blender](https://github.com/blender/blender) | Video Sequencer plus full 3D, compositing and motion tracking. The one tool that covers everything if you learn it. | GPL | 23k |
| [Natron](https://github.com/NatronGitHub/Natron) | Node-based compositor, the open answer to After Effects and Nuke. | GPL-2.0 | 5.8k |

## Commercial tools

| Tool | Why people pay | Notes |
|------|----------------|-------|
| [DaVinci Resolve](https://www.blackmagicdesign.com/products/davinciresolve) | Colour grading, Fairlight audio and a capable NLE in one free download | The free version is genuinely usable; Studio unlocks noise reduction and some GPU features |
| [Adobe Premiere Pro](https://www.adobe.com/products/premiere.html) | Team workflows, dynamic link to After Effects, broad plugin support | Subscription only |
| [Final Cut Pro](https://www.apple.com/final-cut-pro/) | Magnetic timeline, excellent performance on Apple silicon | Mac only |
| [CapCut](https://www.capcut.com) | Auto-captions, templates and fast social edits | Check the terms for commercial content and music licensing |
| [After Effects](https://www.adobe.com/products/aftereffects.html) | Motion graphics and compositing | The standard, for better and for worse |

## Utilities that save the day

| Tool | What it does | Licence | ⭐ |
|------|--------------|---------|----|
| [FFmpeg](https://github.com/FFmpeg/FFmpeg) | Encode, decode, cut, concat, filter, extract frames. Everything else is a wrapper around this. | LGPL/GPL | 69k |
| [LosslessCut](https://github.com/mifi/lossless-cut) | Cut without re-encoding. The fastest way to trim a 20 GB screen recording. | GPL-2.0 | 47k |
| [HandBrake](https://github.com/HandBrake/HandBrake) | Reliable transcoding presets for delivery. | GPL-2.0 | 25k |
| [auto-editor](https://github.com/WyattBlue/auto-editor) | Removes silence and dead air automatically. Great for talking-head first passes. | Unlicense | 6.3k |
| [yt-dlp](https://github.com/yt-dlp/yt-dlp) | Download and archive video from hundreds of sites. For research and your own uploads. | Unlicense | 212k |
| [OpenTimelineIO](https://github.com/AcademySoftwareFoundation/OpenTimelineIO) | Interchange format and API for timelines, so tools stop losing your cuts. | Apache-2.0 | 2.1k |
| [MLT](https://github.com/mltframework/mlt) | The multimedia framework behind Kdenlive and Shotcut. | LGPL-2.1 | 1.9k |

## Capture

| Tool | What it does | Licence | ⭐ |
|------|--------------|---------|----|
| [OBS Studio](https://github.com/obsproject/obs-studio) | Screen recording and streaming, with scenes, filters and a solid encoder. | GPL-2.0 | 80k |
| [Cap](https://github.com/CapSoftware/Cap) | Lightweight, shareable screen recordings with a clean UI. Open-source Loom alternative. | Custom | 26k |

## Code-driven video

| Library | What it does | Licence | ⭐ |
|---------|--------------|---------|----|
| [Remotion](https://github.com/remotion-dev/remotion) | React components rendered to video. The best option for data-driven or templated video at scale. | Custom | 77k |
| [Motion Canvas](https://github.com/motion-canvas/motion-canvas) | Code-first animation with a live preview editor. Excellent for explainers and diagrams. | MIT | 21k |
| [Manim](https://github.com/ManimCommunity/manim) | Mathematical animation. The community fork is the one to install. | MIT | 43k |
| [Manim (3b1b)](https://github.com/3b1b/manim) | The original by Grant Sanderson. Use it if you want the exact behaviour of his videos. | MIT | 97k |
| [MoviePy](https://github.com/Zulko/moviepy) | Python scripting for cuts, overlays and simple effects. | MIT | 15k |
| [editly](https://github.com/mifi/editly) | Declarative JSON video editing from the command line. | MIT | 5.7k |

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
