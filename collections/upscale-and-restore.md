# Upscaling and restoration

<p align="right"><sub><a href="../README.md">Awesome Video Creation</a> · <a href="README.md">Collections</a></sub></p>

Making old, small or noisy footage usable. The honest framing: upscaling makes video look sharper, not more detailed. If the information was never captured, these tools invent something plausible — which is fine for texture and disastrous for faces in a documentary.

## Upscale

| Tool | Best for | Licence | ⭐ |
|------|----------|---------|----|
| [Upscayl](https://github.com/upscayl/upscayl) | Desktop app with sensible models and batch mode. The least fiddly way to start | AGPL-3.0 | 54k |
| [Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN) | The general-purpose upscaler everything else is compared to, with video support | BSD-3-Clause | 38k |
| [Video2X](https://github.com/k4yt3x/video2x) | Pipeline that combines upscaling and frame interpolation for whole videos | AGPL-3.0 | 23k |
| [SeedVR2 for ComfyUI](https://github.com/numz/ComfyUI-SeedVR2_VideoUpscaler) | One-step diffusion upscaling inside a ComfyUI graph, with temporal consistency | Apache-2.0 | 3.0k |

## Restore faces and stills

| Tool | Best for | Licence | ⭐ |
|------|----------|---------|----|
| [GFPGAN](https://github.com/TencentARC/GFPGAN) | Fast face restoration for old footage. Can smooth away character | Custom | 38k |
| [CodeFormer](https://github.com/sczhou/CodeFormer) | Better identity preservation on degraded faces, with an adjustable fidelity weight | Custom | 18k |
| [IOPaint](https://github.com/Sanster/IOPaint) | Remove objects, logos and subtitles from footage frames. Archived, but the models still work | Apache-2.0 | 23k |

## Frame interpolation

| Tool | Best for | Licence | ⭐ |
|------|----------|---------|----|
| [Practical-RIFE](https://github.com/hzwer/Practical-RIFE) | The maintained RIFE implementation, with usable defaults | MIT | 1.1k |
| [rife-ncnn-vulkan](https://github.com/nihui/rife-ncnn-vulkan) | No-Python interpolation that runs on almost any GPU, including integrated ones | MIT | 1.1k |
| [FILM](https://github.com/google-research/frame-interpolation) | Google's frame interpolation, strong on large motion. Archived | Apache-2.0 | 3.2k |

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
