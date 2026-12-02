# Avatars and lip sync

<p align="right"><sub><a href="../README.md">Awesome Video Creation</a> · <a href="README.md">Collections</a></sub></p>

Turning a photo or a clip into a talking person. This is the highest-risk category in the repository: the tools are easy, the legal and ethical line is not. Read the [ethics and law](#ethics-and-law) section before you render anything with someone else's face.

## Talking head from a still

| Tool | Input → output | Licence | ⭐ |
|------|----------------|---------|----|
| [LivePortrait](https://github.com/KlingAIResearch/LivePortrait) | One portrait plus a driving video or audio → expressive animation with good eye and lip detail | Custom | 20k |
| [SadTalker](https://github.com/OpenTalker/SadTalker) | Photo plus audio → stylised 3D-motion talking head | Custom | 14k |
| [Hallo](https://github.com/fudan-generative-vision/hallo) | Portrait plus audio → hierarchical audio-driven animation | MIT | 8.7k |
| [EchoMimic](https://github.com/antgroup/echomimic) | Portrait plus audio → editable landmark-controlled animation | Apache-2.0 | 4.3k |
| [Sonic](https://github.com/jixiaozhong/Sonic) | Portrait plus audio → portrait animation with global audio perception | Custom | 3.3k |
| [LAM](https://github.com/aigc3d/LAM) | One photo → animatable 3D Gaussian head you can drive in real time | Apache-2.0 | 1.1k |
| [HunyuanPortrait](https://github.com/Tencent-Hunyuan/HunyuanPortrait) | Portrait plus driving signal → implicit condition-controlled animation | Custom | 367 |

## Lip sync onto existing footage

| Tool | Best for | Licence | ⭐ |
|------|----------|---------|----|
| [LatentSync](https://github.com/bytedance/LatentSync) | Diffusion-based lip sync that handles difficult angles and lighting better than the older GANs | Apache-2.0 | 6.4k |
| [MuseTalk](https://github.com/TMElyralab/MuseTalk) | Real-time lip sync with latent inpainting; good for long takes | MIT | 7.1k |
| [Wav2Lip](https://github.com/Rudrabha/Wav2Lip) | The 2020 baseline. Fast, well understood, visibly dated | Custom | 13k |
| [VideoReTalking](https://github.com/OpenTalker/video-retalking) | Lip sync plus expression and face enhancement for wild footage | Apache-2.0 | 7.3k |
| [InfiniteTalk](https://github.com/MeiGen-AI/InfiniteTalk) | Unlimited-length talking video from a still or an existing clip | Apache-2.0 | 8.5k |

## Face swap and reenactment

| Tool | Best for | Licence | ⭐ |
|------|----------|---------|----|
| [FaceFusion](https://github.com/facefusion/facefusion) | The maintained face-swap pipeline with a CLI and a clean UI | Custom | 31k |
| [DeepFaceLab](https://github.com/iperov/DeepFaceLab) | The historical standard for deepfake training. Archived, but its documentation is still the best explanation of the workflow | GPL-3.0 | 19k |

## Hosted avatar platforms

| Platform | Why people use it | Cost |
|----------|-------------------|------|
| [HeyGen](https://www.heygen.com) | Fast avatar video with decent lip sync and a large stock-avatar library | Paid tiers |
| [Synthesia](https://www.synthesia.io) | Corporate presenters, templates and enterprise compliance | Paid tiers |
| [D-ID](https://www.d-id.com) | Photo-to-talking-head API for product integrations | Paid tiers |

Hosted platforms are the pragmatic choice when you need consent records, audit trails and a support contract. Self-hosting is cheaper and worse at all three.

## Ethics and law

- **Get explicit, written consent** for anyone whose face or voice you synthesise. This includes employees, clients and "just a test".
- **Disclose synthetic people.** Several jurisdictions require labelling AI-generated media, and most platforms now require it in the upload flow.
- **Do not build a celebrity or politician pipeline.** The licences above do not grant likeness rights, and the platforms will remove the output.
- **Keep the source files.** If a video is questioned, the ability to show your consent and inputs is the difference between an incident and a disaster.
- **Check local law.** Likeness, personality and digital-replica rights vary widely; the EU AI Act adds transparency duties on top.

## Gotchas

- Teeth and tongue are still where lip sync breaks. Keep faces small in frame and cut around hard consonants.
- Most pipelines expect a clean, frontal, well-lit source. Profile shots fail quietly rather than loudly.
- Frame rates must match the driving audio; a 25 fps clip driven at 30 fps drifts.
- These tools produce artefacts that survive compression. Watch the output at 100% before you export.

## Related

- [Voice and audio](voice-and-audio.md) — where the driving audio comes from
- [Awesome Video Creation skills: talking head](../skills/filming/talking-head.md) — filming a real one properly
- [Subtitles and dubbing](subtitles-and-dubbing.md) — localising the result
