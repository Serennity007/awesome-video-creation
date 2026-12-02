# ComfyUI and video pipelines

<p align="right"><sub><a href="../README.md">Awesome Video Creation</a> · <a href="README.md">Collections</a></sub></p>

Where AI video actually gets assembled: node graphs, wrapper nodes, and the Python layers underneath them. If you only install one thing from this repository, install ComfyUI and learn the graph model — most open video models ship a ComfyUI workflow before they ship a usable CLI.

<!-- metrics:start -->
**35 GitHub projects** · 364k stars combined · 46k forks · 80% pushed in the last 12 months.

<sub>**Updated** = last push · `Custom` = the repo ships its own licence. Tables are ordered by stars, not by preference. Metrics refresh weekly via [scripts/awesome.mjs](../scripts/awesome.mjs).</sub>
<!-- metrics:end -->

## Engines

| Project | What it gives you | Stars | Forks | Updated | Licence |
|---|---|---|---|---|---|
| [ComfyUI](https://github.com/Comfy-Org/ComfyUI) | Node-graph execution for diffusion models, with video model support, API mode and a huge custom-node ecosystem. | 150k | 18k | 2026-12 | GPL-3.0 |
| [diffusers](https://github.com/huggingface/diffusers) | The reference Python library. If a model has no ComfyUI node yet, this is how you run it. | 35k | 7.5k | 2026-12 | Apache-2.0 |
| [DiffSynth-Studio](https://github.com/modelscope/DiffSynth-Studio) | Scriptable pipelines for video, image and audio models, including LoRA training and long-video tricks. | 13k | 1.3k | 2026-12 | Apache-2.0 |
| [VideoSys](https://github.com/NUS-HPC-AI-Lab/VideoSys) | Inference system with memory and attention optimisations for video diffusion. | 2.0k | 128 | 2025-08 | Apache-2.0 |

## ComfyUI layers

| Project | What it adds | Stars | Forks | Updated | Licence |
|---|---|---|---|---|---|
| [ComfyUI-Manager](https://github.com/Comfy-Org/ComfyUI-Manager) | Install, update and snapshot custom nodes and models. The first thing to add after ComfyUI itself. | 17k | 2.6k | 2026-12 | GPL-3.0 |
| [ComfyUI Workflows (ZHO)](https://github.com/ZHO-ZHO-ZHO/ComfyUI-Workflows-ZHO) | A large Chinese-language collection of ready graphs across many models. | 8.0k | 739 | 2024-12 | GPL-3.0 |
| [ComfyUI-WanVideoWrapper](https://github.com/kijai/ComfyUI-WanVideoWrapper) | Wan 2.1/2.2 nodes with the options the core repo doesn't expose. | 6.8k | 724 | 2026-11 | Apache-2.0 |
| [ComfyUI_examples](https://github.com/comfyanonymous/ComfyUI_examples) | Official example graphs, including video models. Good reference when a downloaded workflow fails. | 4.7k | 1.5k | 2025-11 | Custom |
| [comfyui_controlnet_aux](https://github.com/Fannovel16/comfyui_controlnet_aux) | Preprocessors for ControlNet: depth, pose, lineart and friends. | 4.3k | 406 | 2026-11 | Apache-2.0 |
| [ComfyUI-GGUF](https://github.com/city96/ComfyUI-GGUF) | Run quantised models on cards that would otherwise be too small. | 4.3k | 468 | 2026-01 | Apache-2.0 |
| [ComfyUI-LTXVideo](https://github.com/Lightricks/ComfyUI-LTXVideo) | Official LTX-Video nodes, with the options the generic loader misses. | 4.3k | 528 | 2026-11 | Custom |
| [rgthree-comfy](https://github.com/rgthree/rgthree-comfy) | Workflow ergonomics: reroutes, groups, seed control. | 3.7k | 284 | 2026-10 | MIT |
| [ComfyUI-AnimateDiff-Evolved](https://github.com/Kosinkadink/ComfyUI-AnimateDiff-Evolved) | The maintained AnimateDiff implementation for ComfyUI. | 3.6k | 287 | 2026-07 | Apache-2.0 |
| [ComfyUI-KJNodes](https://github.com/kijai/ComfyUI-KJNodes) | The utility node pack most advanced video graphs end up depending on. | 3.5k | 378 | 2026-12 | GPL-3.0 |
| [ComfyUI-Impact-Pack](https://github.com/ltdrdata/ComfyUI-Impact-Pack) | Detectors and detailers for faces and regions. | 3.4k | 411 | 2026-12 | GPL-3.0 |
| [ComfyUI-Custom-Scripts](https://github.com/pythongosssss/ComfyUI-Custom-Scripts) | Small UI quality-of-life fixes that add up. | 3.2k | 282 | 2026-02 | MIT |
| [ComfyUI-SeedVR2 VideoUpscaler](https://github.com/numz/ComfyUI-SeedVR2_VideoUpscaler) | One-step video upscaling inside a graph, instead of a separate ffmpeg round-trip. | 3.0k | 260 | 2026-11 | Apache-2.0 |
| [ComfyUI-Easy-Use](https://github.com/yolain/ComfyUI-Easy-Use) | Simplified loaders and presets for people who do not want to wire everything. | 2.9k | 241 | 2026-11 | GPL-3.0 |
| [ComfyUI-to-Python-Extension](https://github.com/pydn/ComfyUI-to-Python-Extension) | Converts a graph into a standalone Python script. The bridge from prototyping to a repeatable pipeline. | 2.4k | 215 | 2026-05 | MIT |
| [desktop](https://github.com/Comfy-Org/desktop) | The official desktop build, which removes the browser and Python setup from the first run. | 2.4k | 239 | 2026-06 | GPL-3.0 |
| [ComfyUI-LivePortraitKJ](https://github.com/kijai/ComfyUI-LivePortraitKJ) | LivePortrait inside a graph, without a separate Python environment. | 2.2k | 176 | 2024-08 | MIT |
| [ComfyUI_frontend](https://github.com/Comfy-Org/ComfyUI_frontend) | The front-end implementation, if you need to embed or extend the graph editor. | 2.1k | 786 | 2026-12 | GPL-3.0 |
| [ComfyUI-VideoHelperSuite](https://github.com/Kosinkadink/ComfyUI-VideoHelperSuite) | Load, preview and combine video inside a graph. Almost mandatory. | 1.9k | 407 | 2026-11 | GPL-3.0 |
| [was-node-suite-comfyui](https://github.com/WASasquatch/was-node-suite-comfyui) | A grab bag of image, text and logic nodes. | 1.9k | 310 | 2026-11 | MIT |
| [ComfyUI-Docker](https://github.com/YanWenKun/ComfyUI-Docker) | Docker images with the CUDA and model plumbing already done. | 1.7k | 236 | 2026-12 | Custom |
| [workflow_templates](https://github.com/Comfy-Org/workflow_templates) | The stock workflow templates shipped with the app. | 1.6k | 292 | 2026-12 | MIT |
| [ComfyUI-CogVideoXWrapper](https://github.com/kijai/ComfyUI-CogVideoXWrapper) | CogVideoX nodes with memory-saving modes. | 1.5k | 102 | 2025-08 | Apache-2.0 |
| [comfy-cli](https://github.com/Comfy-Org/comfy-cli) | Install, update and manage environments from the terminal. | 1.1k | 185 | 2026-12 | GPL-3.0 |

## Programmatic and hosted runtimes

| Project | What it gives you | Stars | Forks | Updated | Licence |
|---|---|---|---|---|---|
| [Gradio](https://github.com/gradio-app/gradio) | Quick web UI for a model you are testing. Most demo spaces are built with it. | 44k | 3.7k | 2026-12 | Apache-2.0 |
| [ModelScope](https://github.com/modelscope/modelscope) | Model hub and inference wrappers, strongest for Chinese model releases. | 9.2k | 987 | 2026-11 | Apache-2.0 |
| [Replicate Python client](https://github.com/replicate/replicate-python) | Run hosted models without owning a GPU. Useful for batch jobs you don't want to babysit. | 920 | 283 | 2025-08 | Apache-2.0 |

## Agent-driven editing

Pipelines where a model plans the edit and a renderer executes it. Read the licence and the cost before pointing one at a client project.

| Project | What it gives you | Stars | Forks | Updated | Licence |
|---|---|---|---|---|---|
| [ffmpeg-skill](https://github.com/kajisho5/ffmpeg-skill) | 41 FFmpeg tools exposed to coding agents through a machine-readable contract and an MCP server. | 14k | 1.1k | 2026-12 | MIT |
| [VideoAgent](https://github.com/HKUDS/VideoAgent) | An agentic framework that understands, edits and remakes video. | 2.2k | 269 | 2026-11 | MIT |
| [BaoCut](https://github.com/JimLiu/baocut) | Transcribes, subtitles, translates and cuts on an editable timeline, with an agent driving the edit. | 1.9k | 194 | 2026-12 | Custom |
| [agent](https://github.com/diffusionstudio/agent) | Agent layer for the diffusion studio editor. | 304 | 36 | 2025-02 | MIT |

Our own take on the same idea is the [OrkasVideoStudio workflow](../skills/post-production/orkas-videostudio-workflow.md) — plan, draft, review, then verify before delivery.

## Gotchas

- **Custom nodes execute arbitrary code.** Install from the Manager's registry, not from a random zip in a tutorial.
- **Workflow JSON is not portable.** Missing nodes, model paths and renamed widgets are the three reasons a shared graph won't open.
- **Pin versions for anything you ship.** A working graph in March is a broken graph in June if you auto-update.
- **ComfyUI is GPL-3.0.** If you wrap it in a product, read the licence before distributing.

## Related

- [Open-weight video models](ai-video-models.md) — what runs inside these graphs
- [Editing and code](editing-and-code.md) — what to do with the clips afterwards
