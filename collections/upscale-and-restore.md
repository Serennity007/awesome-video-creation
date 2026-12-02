# Upscaling and restoration

<p align="right"><sub><a href="../README.md">Awesome Video Creation</a> · <a href="README.md">Collections</a></sub></p>

Making old, small or noisy footage usable. The honest framing: upscaling makes video look sharper, not more detailed. If the information was never captured, these tools invent something plausible — which is fine for texture and disastrous for faces in a documentary.

<!-- metrics:start -->
**22 GitHub projects** · 238k stars combined · 26k forks · 32% pushed in the last 12 months.

<sub>**Updated** = last push · `Custom` = the repo ships its own licence. Tables are ordered by stars, not by preference. Metrics refresh weekly via [scripts/awesome.mjs](../scripts/awesome.mjs).</sub>
<!-- metrics:end -->

## Upscale

| Tool | Best for | Stars | Forks | Updated | Licence |
|---|---|---|---|---|---|
| [Upscayl](https://github.com/upscayl/upscayl) | Desktop app with sensible models and batch mode. The least fiddly way to start. | 54k | 2.9k | 2026-12 | AGPL-3.0 |
| [Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN) | The general-purpose upscaler everything else is compared to, with video support. | 38k | 4.6k | 2024-08 | BSD-3-Clause |
| [Video2X](https://github.com/k4yt3x/video2x) | Pipeline that combines upscaling and frame interpolation for whole videos. | 23k | 2.0k | 2026-03 | AGPL-3.0 |
| [Waifu2x-Extension-GUI](https://github.com/AaronFeng753/Waifu2x-Extension-GUI) | Batch upscale and interpolate images and video with a Windows GUI. | 17k | 1.1k | 2026-12 | Custom |
| [SeedVR2 for ComfyUI](https://github.com/numz/ComfyUI-SeedVR2_VideoUpscaler) | One-step diffusion upscaling inside a ComfyUI graph, with temporal consistency. | 3.0k | 260 | 2026-11 | Apache-2.0 |
| [dandere2x](https://github.com/akai-katto/dandere2x) | Upscale anime efficiently by only processing changed regions. | 1.5k | 72 | 2026-12 | GPL-3.0 |
| [Upscale-Hub](https://github.com/Sirosky/Upscale-Hub) | A hub for comparing and running different upscalers. | 370 | 11 | 2025-06 | Custom |

## Restore faces and stills

| Tool | Best for | Stars | Forks | Updated | Licence |
|---|---|---|---|---|---|
| [GFPGAN](https://github.com/TencentARC/GFPGAN) | Fast face restoration for old footage. Can smooth away character. | 38k | 6.3k | 2024-07 | Custom |
| [IOPaint](https://github.com/Sanster/IOPaint) | Remove objects, logos and subtitles from footage frames. Archived, but the models still work. | 23k | 2.6k | 2025-04 | Apache-2.0 |
| [CodeFormer](https://github.com/sczhou/CodeFormer) | Better identity preservation on degraded faces, with an adjustable fidelity weight. | 18k | 3.7k | 2025-11 | Custom |
| [color-matcher](https://github.com/hahnec/color-matcher) | Match colour between shots, useful when splicing restored footage. | 717 | 50 | 2026-02 | GPL-3.0 |
| [RestoreFormer](https://github.com/wzhouxiff/RestoreFormer) | Restoration that keeps identity and facial detail. | 367 | 39 | 2024-06 | Apache-2.0 |
| [VQFR](https://github.com/TencentARC/VQFR) | Vector-quantised face restoration with configurable fidelity. | 355 | 43 | 2022-12 | Custom |

## Frame interpolation

| Tool | Best for | Stars | Forks | Updated | Licence |
|---|---|---|---|---|---|
| [DAIN](https://github.com/baowenbo/DAIN) | Depth-aware interpolation. Slow, but handles occlusion better than most. | 8.3k | 828 | 2023-02 | MIT |
| [ECCV2022-RIFE](https://github.com/hzwer/ECCV2022-RIFE) | The original RIFE release behind most interpolation GUIs. | 5.8k | 581 | 2025-09 | MIT |
| [FILM](https://github.com/google-research/frame-interpolation) | Google's frame interpolation, strong on large motion. Archived. | 3.2k | 333 | 2024-08 | Apache-2.0 |
| [rife-ncnn-vulkan](https://github.com/nihui/rife-ncnn-vulkan) | No-Python interpolation that runs on almost any GPU, including integrated ones. | 1.1k | 97 | 2024-01 | MIT |
| [Practical-RIFE](https://github.com/hzwer/Practical-RIFE) | The maintained RIFE implementation, with usable defaults. | 1.1k | 139 | 2026-08 | MIT |
| [FLAVR](https://github.com/tarun005/FLAVR) | Fast interpolation with a small footprint. | 517 | 76 | 2024-05 | Apache-2.0 |
| [GIMM-VFI](https://github.com/GSeanCDAT/GIMM-VFI) | Generalised interpolation for large and complex motion. | 408 | 22 | 2025-06 | Custom |
| [CAIN](https://github.com/myungsub/CAIN) | Channel attention interpolation, a solid research baseline. | 353 | 43 | 2023-05 | MIT |
| [IFRNet](https://github.com/ltkong218/IFRNet) | Efficient interpolation with a light model. | 349 | 33 | 2024-02 | MIT |

## Hosted option

[Topaz Video AI](https://www.topazlabs.com/topaz-video-ai) is the paid benchmark: batch upscaling, deinterlacing, stabilisation and interpolation in one UI. If you bill for time rather than compute, it is often the cheaper choice.

## Reality check

- **Test on a 5-second clip first.** A full-length upscale is hours of GPU time and the settings rarely survive the first attempt.
- **Interpolation changes the feel.** 24 fps to 60 fps makes film look like a soap opera. Use it for screen recordings and archival motion, not for drama.
- **Do restoration before the edit, not after.** Re-upscaling a graded, compressed export compounds artefacts.
- **Faces need a different model from backgrounds.** Run face restoration on a separate pass, with a lower strength.

## Gotchas

- **Blind upscaling invents detail.** On documentary or legal material, disclose that the footage was enhanced.
- **Temporal flicker is the giveaway.** If the result shimmers frame to frame, lower the strength or skip the pass.
- **Audio is untouched by all of this.** Fix the sound separately; viewers notice bad audio before soft video.
- **AGPL matters if you ship a service.** Upscayl and Video2X are AGPL-3.0.

## Related

- [Editing and code](editing-and-code.md) — where these passes fit in a timeline
- [ComfyUI and pipelines](comfyui-and-workflows.md) — running upscaling as part of a graph
