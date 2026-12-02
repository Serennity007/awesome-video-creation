# Open-weight video models

<p align="right"><sub><a href="../README.md">Awesome Video Creation</a> · <a href="README.md">Collections</a></sub></p>

Text-to-video and image-to-video models you can download, run and fine-tune. This page is about weights, not API products — for hosted tools see [starter stacks](starter-stacks.md).

Star counts refresh weekly. Licences come from each repository; `Custom` means the repo ships its own terms, which you need to read before shipping anything commercial.

<!-- metrics:start -->
**29 GitHub projects** · 241k stars combined · 29k forks · 69% pushed in the last 12 months.

<sub>⭐ stars · ⑂ forks · **Updated** = last push · `Custom` = the repo ships its own licence. Tables are ordered by stars, not by preference. Metrics refresh weekly via [scripts/awesome.mjs](../scripts/awesome.mjs).</sub>
<!-- metrics:end -->

## Start here

| If you want | Try | Why |
|-------------|-----|-----|
| The best quality you can run at home | **Wan 2.2** | Current default for a lot of local workflows; MoE variant trades speed for detail |
| Fast iteration on a laptop | **LTX-Video** | Designed for near-real-time generation, quality is a step below the big models |
| Long clips without a 24 GB card | **FramePack** | Streams frame context so memory stays flat as the clip gets longer |
| To understand the field | **Open-Sora** and **Open-Sora-Plan** | Fully documented training pipelines, not just inference scripts |

## The models

| Model | Good at | Watch out for | ⭐ / ⑂ | Updated | Licence |
|---|---|---|---|---|---|
| [Open-Sora](https://github.com/hpcaitech/Open-Sora) | A complete, readable training stack: data pipeline, captioning, training and inference. | Quality trails the top Chinese labs; treat it as an education and research base. | 30k · 3.1k | 2026-04 | Apache-2.0 |
| [Stable Video Diffusion](https://github.com/Stability-AI/generative-models) | Image-to-video with a permissive licence and wide tooling support. | Dated quality; the repository is no longer actively developed. | 27k · 3.1k | 2025-12 | MIT |
| [Wan 2.2](https://github.com/Wan-Video/Wan2.2) | The strongest open family right now: text-to-video, image-to-video, MoE checkpoints for different budgets. | README benchmarks are self-reported; 720p clips still take minutes on consumer cards. | 19k · 2.6k | 2026-09 | Apache-2.0 |
| [Wan 2.1](https://github.com/Wan-Video/Wan2.1) | The earlier release, still the base for most ComfyUI workflows and LoRAs. | Superseded by 2.2 for new work. | 18k · 4.1k | 2026-03 | Apache-2.0 |
| [FramePack](https://github.com/lllyasviel/FramePack) | Long video generation on small GPUs by keeping a fixed-size context. | Very slow on CPU; the trade-off is memory, not time. | 17k · 1.8k | 2025-10 | Apache-2.0 |
| [CogVideoX](https://github.com/zai-org/CogVideo) | Reliable 5-second generations and a large body of fine-tunes and ComfyUI support. | Short clips, limited camera control. | 13k · 1.4k | 2025-11 | Apache-2.0 |
| [ViMax](https://github.com/HKUDS/ViMax) | Agentic video generation: director, screenwriter and generator in one pipeline. | 13k · 2.0k | 13k · 2.0k | 2026-11 | MIT |
| [HunyuanVideo](https://github.com/Tencent-Hunyuan/HunyuanVideo) | Cinematic motion and prompt adherence from a 13B model, with an active ecosystem. | Heavy. The community licence has territorial and scale conditions. | 13k · 1.4k | 2026-10 | Custom |
| [AnimateDiff](https://github.com/guoyww/AnimateDiff) | The original motion-module trick: animate any Stable Diffusion 1.5 checkpoint. | Legacy stack. Use it for stylistic animation, not realism. | 12k · 1.1k | 2024-07 | Apache-2.0 |
| [Open-Sora-Plan](https://github.com/PKU-YuanGroup/Open-Sora-Plan) | Aggressive reproduction of the Sora recipe with frequent checkpoints and good docs. | Checkpoint-to-checkpoint quality varies a lot. | 12k · 1.1k | 2026-11 | MIT |
| [LTX-Video](https://github.com/Lightricks/LTX-Video) | Speed. Short clips render in seconds, which changes how you iterate. | Motion and text rendering are weaker than Wan or Hunyuan. | 12k · 1.3k | 2026-11 | Apache-2.0 |
| [SkyReels-V2](https://github.com/SkyworkAI/SkyReels-V2) | Long-form and "infinite" clip generation aimed at film-style sequences. | Custom licence; quality depends heavily on the checkpoint you pick. | 7.9k · 1.7k | 2026-01 | Custom |
| [FastVideo](https://github.com/hao-ai-lab/FastVideo) | Inference and post-training framework for speeding up video diffusion. | 4.9k · 532 | 4.9k · 532 | 2026-12 | Apache-2.0 |
| [stable-diffusion-videos](https://github.com/nateraw/stable-diffusion-videos) | Latent-space morphing between prompts. Old, but still the easiest way to make a loop. | 4.7k · 445 | 4.7k · 445 | 2025-12 | Apache-2.0 |
| [HunyuanVideo-1.5](https://github.com/Tencent-Hunyuan/HunyuanVideo-1.5) | A lightweight Hunyuan release: the same cinematic bias with lower hardware requirements. | 4.6k · 247 | 4.6k · 247 | 2026-04 | Custom |
| [MAGI-1](https://github.com/SandAI-org/MAGI-1) | Autoregressive generation at scale, with chunked long-clip support. | 3.8k · 245 | 3.8k · 245 | 2026-06 | Apache-2.0 |
| [Mochi 1](https://github.com/genmoai/mochi) | High-fidelity motion from a 10B DiT, Apache licensed end to end. | Hardware-hungry and the project moves slowly. | 3.8k · 500 | 2026-10 | Apache-2.0 |
| [Step-Video-T2V](https://github.com/stepfun-ai/Step-Video-T2V) | A 30B parameter model with bilingual prompts and strong motion. | Serving it is a cluster problem, not a desktop one. | 3.2k · 336 | 2025-03 | MIT |
| [VGen](https://github.com/ali-vilab/VGen) | One codebase for text, image and video-conditioned generation with a unified API. | Research project; expect pinned dependencies. | 3.1k · 273 | 2025-01 | Custom |
| [goku](https://github.com/Saiyan-World/goku) | Video generation foundation models with a clean training pipeline. | 2.9k · 307 | 2.9k · 307 | 2025-02 | Custom |
| [VideoX-Fun](https://github.com/aigc-apps/VideoX-Fun) | Flexible resolutions and aspect ratios, plus image-to-video variants. | Documentation assumes familiarity with the Alibaba stack. | 2.3k · 204 | 2026-12 | Apache-2.0 |
| [Helios](https://github.com/PKU-YuanGroup/Helios) | Real-time long video generation, the direction the field is moving. | 2.3k · 207 | 2.3k · 207 | 2026-11 | Apache-2.0 |
| [EasyAnimate](https://github.com/aigc-apps/EasyAnimate) | Long, high-resolution output from a transformer diffusion pipeline. | Development slowed in 2025; check issue activity before adopting. | 2.3k · 187 | 2025-03 | Apache-2.0 |
| [Latte](https://github.com/Vchitect/Latte) | Latent diffusion transformer; a readable research baseline rather than a product. | 1.9k · 190 | 1.9k · 190 | 2026-08 | Apache-2.0 |
| [HunyuanVideo-I2V](https://github.com/Tencent-Hunyuan/HunyuanVideo-I2V) | Image-to-video with conditioning controls; good for animating a still you already like. | Same licence constraints as the base model. | 1.9k · 204 | 2026-04 | Custom |
| [dreamtalk](https://github.com/ali-vilab/dreamtalk) | Audio-driven talking head generation from Alibaba. | 1.8k · 216 | 1.8k · 216 | 2024-01 | MIT |
| [Show-1](https://github.com/showlab/Show-1) | Hybrid pixel and latent diffusion for text-to-video. | 1.1k · 58 | 1.1k · 58 | 2025-09 | Custom |
| [ConsisID](https://github.com/PKU-YuanGroup/ConsisID) | Identity-preserving text-to-video: keeps the same face across shots. | 866 · 48 | 866 · 48 | 2026-04 | Apache-2.0 |
| [StreamDiffusionV2](https://github.com/chenfengxu714/StreamDiffusionV2) | Streaming diffusion for interactive, frame-by-frame generation. | 600 · 68 | 600 · 68 | 2026-09 | Apache-2.0 |

## Choosing one

- **Quality first, hardware second:** Wan 2.2 and HunyuanVideo. Both want a 24 GB card or a rented A100 for anything beyond short clips.
- **Iteration speed:** LTX-Video. Being able to render in seconds is worth more than a small quality gap while you are still writing prompts.
- **Learning how this works:** Open-Sora. You get the data pipeline, which is where most of the difficulty actually lives.
- **Stylised animation rather than realism:** AnimateDiff with a community checkpoint is still the cheapest route.

## Gotchas

- Prompt and resolution conventions differ per model. A prompt tuned for Wan often produces mush in CogVideoX; keep a per-model prompt file.
- "4K" and "60 seconds" in a README usually mean a demo cherry-picked at a lower resolution or stitched from clips.
- Weights and code often carry different licences. The Licence column reflects the repository: HunyuanVideo, SkyReels and VGen ship custom terms, Stable Video Diffusion's code is MIT while its weights use the Stability AI Community License, and LTX-Video's code is Apache-2.0 while the checkpoints have their own terms.
- VRAM numbers in blog posts are optimistic. Measure with your own resolution and frame count.

## Related

- [ComfyUI and pipelines](comfyui-and-workflows.md) — how most people actually run these
- [Datasets and benchmarks](datasets-and-benchmarks.md) — how to judge the quality claims
- [Awesome Video Creation skills: AI-generated video](../skills/filming/ai-generated-video.md) — the production workflow around the models
