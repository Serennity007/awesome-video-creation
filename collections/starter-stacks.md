# Starter stacks

<p align="right"><sub><a href="../README.md">Awesome Video Creation</a> · <a href="README.md">Collections</a></sub></p>

Opinionated toolchains for six common situations. Pick the stack closest to your actual constraints, not the one with the best tools. Every tool here appears elsewhere in the collections with a licence note.

## 1. First video, zero budget

| Stage | Tool | Why this one |
|-------|------|--------------|
| Capture | [OBS Studio](https://github.com/obsproject/obs-studio) or the phone in your pocket | A phone camera beats a rented camera you don't know how to use |
| Edit | [OpenCut](https://github.com/OpenCut-app/OpenCut) or [CapCut](https://www.capcut.com) | Both do captions and cuts without a tutorial |
| Audio | [Audacity](https://www.audacityteam.org) | Noise reduction and levelling are enough at this stage |
| Music | [YouTube Audio Library](https://www.youtube.com/audiolibrary), [Pixabay Music](https://pixabay.com/music/) | Cleared for the platform you are publishing on |
| Footage | [Pexels](https://www.pexels.com), [Coverr](https://coverr.co) | No attribution, no legal homework |
| Captions | [SubtitleEdit](https://github.com/SubtitleEdit/subtitleedit) | Manual timing beats broken auto-captions |

## 2. Solo creator, one upload a week

| Stage | Tool | Why this one |
|-------|------|--------------|
| Script | Any editor plus the [script writing skill](../skills/creative-planning/script-writing.md) | The outline is the production plan |
| Edit | [DaVinci Resolve](https://www.blackmagicdesign.com/products/davinciresolve) | Free, colour grading included, no watermark |
| Rough cut | [auto-editor](https://github.com/WyattBlue/auto-editor) | Removes silence before you touch the timeline |
| Transcript editing | [Descript](https://www.descript.com) | Editing video by deleting words is the fastest way to cut talking heads |
| Voice | [Kokoro](https://github.com/hexgrad/kokoro) or [ElevenLabs](https://elevenlabs.io) | Cheap local scratch voice, or hosted for final quality |
| Captions | [WhisperX](https://github.com/m-bain/whisperX) then [SubtitleEdit](https://github.com/SubtitleEdit/subtitleedit) | Word-level timing, then human fixes |
| Thumbnails | Resolve or Affinity/Photoshop with [Google Fonts](https://fonts.google.com) | Two fonts and a face beat a template |
| Analytics | [vidIQ](https://vidiq.com) | Only for titles and keywords, not for creative decisions |

## 3. AI-first channel without a presenter

| Stage | Tool | Why this one |
|-------|------|--------------|
| Script | LLM plus the [script writing skill](../skills/creative-planning/script-writing.md) | Structure still comes from you |
| Voice | [VibeVoice](https://github.com/microsoft/VibeVoice) or [F5-TTS](https://github.com/SWivid/F5-TTS) | Long-form and cloning respectively |
| Visuals | [Wan 2.2](https://github.com/Wan-Video/Wan2.2) for quality, [LTX-Video](https://github.com/Lightricks/LTX-Video) for speed | Mix generated B-roll with stock so the AI look does not dominate |
| Pipeline | [ComfyUI](https://github.com/Comfy-Org/ComfyUI) plus [WanVideoWrapper](https://github.com/kijai/ComfyUI-WanVideoWrapper) | Reproducible graphs instead of one-off scripts |
| Assembly | [Remotion](https://github.com/remotion-dev/remotion) or Resolve | Code wins once you output more than a few videos a week |
| Captions | [whisper.cpp](https://github.com/ggml-org/whisper.cpp) | Local, fast, no per-minute cost |

Budget note: a rented GPU hour now costs less than the coffee you drink while waiting for a local render. Rent for experiments, own for volume.

## 4. Five-person team or small agency

| Stage | Tool | Why this one |
|-------|------|--------------|
| Editing | [DaVinci Resolve Studio](https://www.blackmagicdesign.com/products/davinciresolve) | One licence, shared project database, no subscription creep |
| Review | [Frame.io](https://www.frame.io) | Time-coded comments are the difference between one revision and five |
| Storage | Any NAS plus [OpenTimelineIO](https://github.com/AcademySoftwareFoundation/OpenTimelineIO) | Interchange formats survive tool changes |
| Stock | [Storyblocks](https://www.storyblocks.com) or [Artlist](https://artlist.io) | Subscription beats per-clip licensing at volume |
| Avatars | [HeyGen](https://www.heygen.com) or [Synthesia](https://www.synthesia.io) | Consent records and audit trails matter more than price here |
| Delivery | [HandBrake](https://github.com/HandBrake/HandBrake) | One preset, no arguments about bitrate |

## 5. Educator or course creator

| Stage | Tool | Why this one |
|-------|------|--------------|
| Capture | [OBS Studio](https://github.com/obsproject/obs-studio) or [Cap](https://github.com/CapSoftware/Cap) | Scenes for slides and screen, one file per lesson |
| Diagrams | [Manim](https://github.com/ManimCommunity/manim) or [Motion Canvas](https://github.com/motion-canvas/motion-canvas) | Code-driven diagrams you can correct later |
| Edit | Resolve | Chapters and consistent loudness across lessons |
| Captions | [VideoCaptioner](https://github.com/WEIFENG2333/VideoCaptioner) or WhisperX | Accessibility and search |
| Delivery | Your LMS, plus a captioned copy on YouTube | Two distribution surfaces, one edit |

## 6. Localisation and dubbing

| Stage | Tool | Why this one |
|-------|------|--------------|
| Transcribe | [WhisperX](https://github.com/m-bain/whisperX) | Word timings make re-timing possible |
| Translate | Your LLM of choice, then human review | Idioms and names need a human |
| Voice | [CosyVoice](https://github.com/QwenAudio/CosyVoice) or [ElevenLabs](https://elevenlabs.io) | Multilingual output with the original timbre |
| Lip sync | [LatentSync](https://github.com/bytedance/LatentSync) | Only if the face is on screen for long |
| Assemble | [pyVideoTrans](https://github.com/jianchang512/pyvideotrans) | One pipeline for subtitles, dubbing and mixing |

## What not to buy on day one

- **A cinema camera.** Your first ten videos will be limited by lighting, sound and story.
- **A plugin bundle.** Learn the built-in tools first; you will discover which plugins you actually miss.
- **A stock subscription.** Free libraries cover the first year unless you are in a niche.
- **An AI avatar suite.** Record yourself. It is faster and audiences can tell.
- **A second monitor before a decent microphone.** Audio drives retention more than screen space.

## Related

- [Editing and code](editing-and-code.md) — the tools in depth
- [Voice and audio](voice-and-audio.md) — the part of every stack that decides quality
- [Free assets](free-assets.md) — what to license and how
