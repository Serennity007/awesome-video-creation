# Open-weight video models

<p align="right"><sub><a href="../README.md">Awesome Video Creation</a> · <a href="README.md">Collections</a></sub></p>

Text-to-video and image-to-video models you can download, run and fine-tune. This page is about weights, not API products — for hosted tools see [starter stacks](starter-stacks.md).

Star counts refresh weekly. Licences come from each repository; `Custom` means the repo ships its own terms, which you need to read before shipping anything commercial.

## Start here

| If you want | Try | Why |
|-------------|-----|-----|
| The best quality you can run at home | **Wan 2.2** | Current default for a lot of local workflows; MoE variant trades speed for detail |
| Fast iteration on a laptop | **LTX-Video** | Designed for near-real-time generation, quality is a step below the big models |
| Long clips without a 24 GB card | **FramePack** | Streams frame context so memory stays flat as the clip gets longer |
| To understand the field | **Open-Sora** and **Open-Sora-Plan** | Fully documented training pipelines, not just inference scripts |

## The models

| Model | Good at | Watch out for | Licence | ⭐ |
|-------|---------|---------------|---------|----|
| [Wan 2.2](https://github.com/Wan-Video/Wan2.2) | The strongest open family right now: text-to-video, image-to-video, MoE checkpoints for different budgets. | README benchmarks are self-reported; 720p clips still take minutes on consumer cards. | Apache-2.0 | 19k |
| [Wan 2.1](https://github.com/Wan-Video/Wan2.1) | The earlier release, still the base for most ComfyUI workflows and LoRAs. | Superseded by 2.2 for new work. | Apache-2.0 | 18k |
| [Open-Sora](https://github.com/hpcaitech/Open-Sora) | A complete, readable training stack: data pipeline, captioning, training and inference. | Quality trails the top Chinese labs; treat it as an education and research base. | Apache-2.0 | 30k |
| [Open-Sora-Plan](https://github.com/PKU-YuanGroup/Open-Sora-Plan) | Aggressive reproduction of the Sora recipe with frequent checkpoints and good docs. | Checkpoint-to-checkpoint quality varies a lot. | MIT | 12k |
| [FramePack](https://github.com/lllyasviel/FramePack) | Long video generation on small GPUs by keeping a fixed-size context. | Very slow on CPU; the trade-off is memory, not time. | Apache-2.0 | 17k |
| [LTX-Video](https://github.com/Lightricks/LTX-Video) | Speed. Short clips render in seconds, which changes how you iterate. | Motion and text rendering are weaker than Wan or Hunyuan. | Apache-2.0 | 12k |
| [HunyuanVideo](https://github.com/Tencent-Hunyuan/HunyuanVideo) | Cinematic motion and prompt adherence from a 13B model, with an active ecosystem. | Heavy. The community licence has territorial and scale conditions. | Custom | 13k |
| [HunyuanVideo-I2V](https://github.com/Tencent-Hunyuan/HunyuanVideo-I2V) | Image-to-video with conditioning controls; good for animating a still you already like. | Same licence constraints as the base model. | Custom | 1.9k |
| [CogVideoX](https://github.com/zai-org/CogVideo) | Reliable 5-second generations and a large body of fine-tunes and ComfyUI support. | Short clips, limited camera control. | Apache-2.0 | 13k |
| [Mochi 1](https://github.com/genmoai/mochi) | High-fidelity motion from a 10B DiT, Apache licensed end to end. | Hardware-hungry and the project moves slowly. | Apache-2.0 | 3.8k |
| [SkyReels-V2](https://github.com/SkyworkAI/SkyReels-V2) | Long-form and "infinite" clip generation aimed at film-style sequences. | Custom licence; quality depends heavily on the checkpoint you pick. | Custom | 7.9k |
| [Step-Video-T2V](https://github.com/stepfun-ai/Step-Video-T2V) | A 30B parameter model with bilingual prompts and strong motion. | Serving it is a cluster problem, not a desktop one. | MIT | 3.2k |
| [AnimateDiff](https://github.com/guoyww/AnimateDiff) | The original motion-module trick: animate any Stable Diffusion 1.5 checkpoint. | Legacy stack. Use it for stylistic animation, not realism. | Apache-2.0 | 12k |
| [Stable Video Diffusion](https://github.com/Stability-AI/generative-models) | Image-to-video with a permissive licence and wide tooling support. | Dated quality; the repository is no longer actively developed. | MIT | 27k |
| [VGen](https://github.com/ali-vilab/VGen) | One codebase for text, image and video-conditioned generation with a unified API. | Research project; expect pinned dependencies. | Custom | 3.1k |
| [VideoX-Fun](https://github.com/aigc-apps/VideoX-Fun) | Flexible resolutions and aspect ratios, plus image-to-video variants. | Documentation assumes familiarity with the Alibaba stack. | Apache-2.0 | 2.3k |
| [EasyAnimate](https://github.com/aigc-apps/EasyAnimate) | Long, high-resolution output from a transformer diffusion pipeline. | Development slowed in 2025; check issue activity before adopting. | Apache-2.0 | 2.3k |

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
