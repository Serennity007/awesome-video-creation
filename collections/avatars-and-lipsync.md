# Avatars and lip sync

<p align="right"><sub><a href="../README.md">Awesome Video Creation</a> · <a href="README.md">Collections</a></sub></p>

Turning a photo or a clip into a talking person. This is the highest-risk category in the repository: the tools are easy, the legal and ethical line is not. Read the [ethics and law](#ethics-and-law) section before you render anything with someone else's face.

<!-- metrics:start -->
**35 GitHub projects** · 232k stars combined · 31k forks · 60% pushed in the last 12 months.

<sub>**Updated** = last push · `Custom` = the repo ships its own licence. Tables are ordered by stars, not by preference. Metrics refresh weekly via [scripts/awesome.mjs](../scripts/awesome.mjs).</sub>
<!-- metrics:end -->

## Talking head from a still

| Tool | Input → output | Stars | Forks | Updated | Licence |
|---|---|---|---|---|---|
| [LivePortrait](https://github.com/KlingAIResearch/LivePortrait) | One portrait plus a driving video or audio → expressive animation with good eye and lip detail. | 20k | 2.1k | 2026-06 | Custom |
| [Duix-Avatar](https://github.com/duixcom/Duix-Avatar) | An open toolkit for offline digital-human video and cloning, with a usable UI. | 17k | 2.8k | 2026-04 | Custom |
| [AnimateAnyone](https://github.com/HumanAIGC/AnimateAnyone) | Character animation from a reference image. The paper that set the template. | 15k | 1.0k | 2025-09 | Apache-2.0 |
| [SadTalker](https://github.com/OpenTalker/SadTalker) | Photo plus audio → stylised 3D-motion talking head. | 14k | 2.7k | 2024-06 | Custom |
| [Hallo](https://github.com/fudan-generative-vision/hallo) | Portrait plus audio → hierarchical audio-driven animation. | 8.7k | 1.1k | 2024-09 | MIT |
| [EchoMimic](https://github.com/antgroup/echomimic) | Portrait plus audio → editable landmark-controlled animation. | 4.3k | 473 | 2026-11 | Apache-2.0 |
| [PersonaLive](https://github.com/GVCLab/PersonaLive) | Expressive portrait animation for live streaming. | 4.3k | 641 | 2026-08 | Apache-2.0 |
| [Sonic](https://github.com/jixiaozhong/Sonic) | Portrait plus audio → portrait animation with global audio perception. | 3.3k | 295 | 2026-01 | Custom |
| [EasyVtuber](https://github.com/yuyuyzl/EasyVtuber) | A VTuber setup built on talking-head-anime 3. | 3.1k | 271 | 2026-02 | MIT |
| [V-Express](https://github.com/tencent-ailab/V-Express) | Talking head controlled by a reference image, audio and sequence of poses. | 2.4k | 296 | 2025-01 | Custom |
| [digital-human-koubo](https://github.com/andyhuo520/digital-human-koubo) | One photo to a talking presenter, with editing presets for social formats. | 2.3k | 521 | 2026-10 | MIT |
| [TalkingHead](https://github.com/met4citizen/TalkingHead) | JavaScript 3D avatars with real-time lip sync in the browser. | 1.7k | 376 | 2026-11 | MIT |
| [player](https://github.com/livliv-dev/player) | A 2.5D character player with lip sync and webcam tracking. | 1.7k | 172 | 2026-12 | Apache-2.0 |
| [LAM](https://github.com/aigc3d/LAM) | One photo → animatable 3D Gaussian head you can drive in real time. | 1.1k | 113 | 2026-06 | Apache-2.0 |
| [HunyuanPortrait](https://github.com/Tencent-Hunyuan/HunyuanPortrait) | Portrait plus driving signal → implicit condition-controlled animation. | 367 | 37 | 2025-12 | Custom |
| [talking-head-anime-4-demo](https://github.com/pkhungurn/talking-head-anime-4-demo) | Anime-style portrait animation, the fourth iteration of a long-running demo. | 361 | 40 | 2024-03 | MIT |

## Lip sync onto existing footage

| Tool | Best for | Stars | Forks | Updated | Licence |
|---|---|---|---|---|---|
| [Wav2Lip](https://github.com/Rudrabha/Wav2Lip) | The 2020 baseline. Fast, well understood, visibly dated. | 13k | 2.8k | 2025-06 | Custom |
| [InfiniteTalk](https://github.com/MeiGen-AI/InfiniteTalk) | Unlimited-length talking video from a still or an existing clip. | 8.5k | 1.5k | 2026-05 | Apache-2.0 |
| [VideoReTalking](https://github.com/OpenTalker/video-retalking) | Lip sync plus expression and face enhancement for wild footage. | 7.3k | 1.0k | 2024-08 | Apache-2.0 |
| [MuseTalk](https://github.com/TMElyralab/MuseTalk) | Real-time lip sync with latent inpainting; good for long takes. | 7.1k | 1.0k | 2026-11 | MIT |
| [LatentSync](https://github.com/bytedance/LatentSync) | Diffusion-based lip sync that handles difficult angles and lighting better than the older GANs. | 6.4k | 1.0k | 2025-06 | Apache-2.0 |
| [MultiTalk](https://github.com/MeiGen-AI/MultiTalk) | Multi-person conversational video from audio, not just a single face. | 3.0k | 501 | 2026-05 | Apache-2.0 |
| [rhubarb-lip-sync](https://github.com/DanielSWolf/rhubarb-lip-sync) | 2D mouth shapes from audio for animation. Boring, and the tool animators actually use. | 2.8k | 343 | 2026-06 | Custom |
| [uLipSync](https://github.com/hecomi/uLipSync) | Unity lip sync from microphone or audio clips. | 1.7k | 200 | 2026-01 | MIT |
| [SyncTalk](https://github.com/ZiqiaoPeng/SyncTalk) | Synchronised 3D-consistent talking head with head and shoulder motion. | 1.6k | 193 | 2025-09 | Custom |
| [ditto-talkinghead](https://github.com/antgroup/ditto-talkinghead) | Real-time streaming talking head from Ant Group. | 943 | 168 | 2025-11 | Apache-2.0 |

## Face swap and reenactment

| Tool | Best for | Stars | Forks | Updated | Licence |
|---|---|---|---|---|---|
| [FaceFusion](https://github.com/facefusion/facefusion) | The maintained face-swap pipeline with a CLI and a clean UI. | 31k | 5.1k | 2026-12 | Custom |
| [DeepFaceLab](https://github.com/iperov/DeepFaceLab) | The historical standard for deepfake training. Archived, but its documentation is still the best explanation of the workflow. | 19k | 983 | 2024-11 | GPL-3.0 |
| [freemocap](https://github.com/freemocap/freemocap) | Free full-body motion capture from webcams. | 11k | 1.1k | 2026-12 | AGPL-3.0 |
| [EasyMocap](https://github.com/zju3dv/EasyMocap) | Markerless multi-view motion capture. | 5.0k | 576 | 2026-09 | Custom |
| [toyxyz_RGBMocap](https://github.com/toyxyz/toyxyz_RGBMocap) | Windows-native RGB mocap with retargeting and FBX export. | 4.5k | 586 | 2026-12 | Custom |
| [SysMocap](https://github.com/xianfei/SysMocap) | Real-time motion capture driving a 3D character, no suit. | 3.3k | 492 | 2026-12 | MPL-2.0 |
| [MusePose](https://github.com/TMElyralab/MusePose) | Pose-driven image-to-video for virtual humans. | 2.7k | 206 | 2025-03 | Custom |
| [MimicMotion](https://github.com/Tencent/MimicMotion) | Motion transfer with confidence-aware pose guidance. | 2.7k | 254 | 2025-11 | Custom |
| [LiveSpeechPortraits](https://github.com/YuanxunLu/LiveSpeechPortraits) | One-shot talking portraits with editable expressions. | 1.3k | 216 | 2023-06 | MIT |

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
