# Voice and audio

<p align="right"><sub><a href="../README.md">Awesome Video Creation</a> · <a href="README.md">Collections</a></sub></p>

Narration, music and repair. Audio is the cheapest place to gain perceived quality and the most common place to lose it: a viewer forgives soft focus, not a hum, a plosive or a bad room.

<!-- metrics:start -->
**45 GitHub projects** · 880k stars combined · 102k forks · 78% pushed in the last 12 months.

<sub>**Updated** = last push · `Custom` = the repo ships its own licence. Tables are ordered by stars, not by preference. Metrics refresh weekly via [scripts/awesome.mjs](../scripts/awesome.mjs).</sub>
<!-- metrics:end -->

## Text to speech and voice cloning

| Tool | Best for | Stars | Forks | Updated | Licence |
|---|---|---|---|---|---|
| [VoiceStudio](https://github.com/debpalash/VoiceStudio) | A local ElevenLabs alternative: cloning, voice design and dubbing in one desktop app. | 122k | 14k | 2026-12 | AGPL-3.0 |
| [GPT-SoVITS](https://github.com/bilibili/GPT-SoVITS) | Few-shot cloning from about a minute of audio, with a large Chinese-language community and a WebUI. | 64k | 6.8k | 2026-11 | MIT |
| [Real-Time-Voice-Cloning](https://github.com/CorentinJ/Real-Time-Voice-Cloning) | The 2019 demo that made cloning mainstream. Legacy, but the reference for latency. | 60k | 9.4k | 2026-03 | Custom |
| [VibeVoice](https://github.com/microsoft/VibeVoice) | Long-form, multi-speaker speech — the closest open option to a two-host podcast in one pass. | 58k | 6.5k | 2026-10 | MIT |
| [Coqui TTS](https://github.com/coqui-ai/TTS) | The old workhorse: many architectures, good documentation, still widely forked. | 46k | 6.2k | 2024-08 | MPL-2.0 |
| [VoxCPM](https://github.com/OpenBMB/VoxCPM) | Tokenizer-free multilingual TTS with voice design and cloning. Strong on Mandarin and English. | 43k | 5.0k | 2026-11 | Apache-2.0 |
| [OpenVoice](https://github.com/myshell-ai/OpenVoice) | Instant timbre cloning on top of a base voice, with tone and emotion control. | 38k | 4.3k | 2025-04 | MIT |
| [fish-speech](https://github.com/fishaudio/fish-speech) | Multilingual TTS with a clean training path and a hosted playground. | 34k | 3.0k | 2026-11 | Custom |
| [IndexTTS](https://github.com/index-tts/index-tts) | Industrial-grade zero-shot TTS; strong prosody on Chinese and English. | 25k | 3.0k | 2026-09 | Custom |
| [CosyVoice](https://github.com/QwenAudio/CosyVoice) | Alibaba's multilingual voice model with inference, training and deployment code. | 25k | 2.8k | 2026-05 | Apache-2.0 |
| [ebook2audiobook](https://github.com/DrewThomasson/ebook2audiobook) | Long-form narration pipeline: chaptering, cloning, 50+ TTS engines. | 21k | 1.8k | 2026-12 | Apache-2.0 |
| [Dia](https://github.com/nari-labs/dia) | Dialogue generation with non-verbal sounds — laughs, sighs, interruptions — in one pass. | 19k | 1.7k | 2025-11 | Apache-2.0 |
| [OmniVoice](https://github.com/k2-fsa/OmniVoice) | Cloning across 600+ languages, built on the k2/icefall stack. | 18k | 2.6k | 2026-11 | Apache-2.0 |
| [KittenTTS](https://github.com/KittenML/KittenTTS) | Tiny, fast TTS with an unusually clean API. | 17k | 1.1k | 2026-12 | Apache-2.0 |
| [F5-TTS](https://github.com/SWivid/F5-TTS) | Flow-matching TTS with excellent cloning from short references. A solid default for English. | 16k | 2.3k | 2026-11 | MIT |
| [Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS) | Alibaba's TTS family with stable long-form output and multilingual support. | 15k | 1.9k | 2026-03 | Apache-2.0 |
| [voice-pro](https://github.com/abus-aikorea/voice-pro) | WebUI that bundles TTS, cloning and video dubbing for non-developers. | 13k | 1.9k | 2026-07 | GPL-3.0 |
| [piper](https://github.com/rhasspy/piper) | Tiny, fast, offline TTS. Archived repo, but the models and bindings are still everywhere. | 11k | 1.1k | 2025-08 | MIT |
| [Spark-TTS](https://github.com/SparkAudio/Spark-TTS) | Controllable attributes (gender, pitch, speed) alongside cloning. | 11k | 1.1k | 2025-04 | Apache-2.0 |
| [Kokoro](https://github.com/hexgrad/kokoro) | 82M parameters, runs fast on CPU, Apache licensed. The practical choice for bulk narration. | 11k | 1.2k | 2025-08 | Apache-2.0 |
| [Amphion](https://github.com/open-mmlab/Amphion) | Toolkit covering TTS, singing voice, music and audio generation in one repo. | 10k | 858 | 2026-03 | MIT |
| [VoiceCraft](https://github.com/jasonppy/VoiceCraft) | Speech editing and zero-shot TTS: change one word without re-recording. | 8.6k | 801 | 2026-05 | Custom |
| [MeloTTS](https://github.com/myshell-ai/MeloTTS) | Fast multilingual TTS with a simple Python API. Good for prototyping. | 7.7k | 1.1k | 2024-12 | MIT |
| [piper1-gpl](https://github.com/OHF-Voice/piper1-gpl) | The maintained successor to piper: same speed, current packaging. | 6.5k | 660 | 2026-12 | GPL-3.0 |
| [silero-models](https://github.com/snakers4/silero-models) | Small, fast TTS models that run on CPU and ship in many products. | 6.2k | 382 | 2026-10 | Custom |
| [LuxTTS](https://github.com/ysharma3501/LuxTTS) | Very fast cloning, aimed at bulk narration. | 5.6k | 695 | 2026-06 | Apache-2.0 |
| [MOSS-TTS-Nano](https://github.com/OpenMOSS/MOSS-TTS-Nano) | 100M parameters, real-time CPU inference, 48 kHz output. | 4.7k | 588 | 2026-11 | Apache-2.0 |
| [WhisperSpeech](https://github.com/WhisperSpeech/WhisperSpeech) | TTS built by inverting Whisper, with a clean training path. | 4.7k | 283 | 2025-12 | MIT |
| [RealtimeTTS](https://github.com/KoljaB/RealtimeTTS) | Streaming TTS with low latency, for live agents and captions. | 4.1k | 420 | 2026-11 | Apache-2.0 |
| [MisoTTS](https://github.com/MisoLabsAI/MisoTTS) | An 8B emotive TTS model for expressive narration. | 3.2k | 320 | 2026-06 | Custom |
| [marytts](https://github.com/marytts/marytts) | The old Java workhorse. Still useful for offline, low-resource locales. | 2.6k | 766 | 2025-01 | Custom |
| [pyttsx3](https://github.com/nateshmbhat/pyttsx3) | Offline system TTS from Python. Ugly, reliable, zero setup. | 2.5k | 358 | 2026-10 | MPL-2.0 |
| [IMS-Toucan](https://github.com/DigitalPhonetics/IMS-Toucan) | Multilingual TTS and voice conversion from a research group. | 2.2k | 318 | 2026-01 | Apache-2.0 |

## Voice conversion

| Tool | Best for | Stars | Forks | Updated | Licence |
|---|---|---|---|---|---|
| [RVC WebUI](https://github.com/RVC-Project/Retrieval-based-Voice-Conversion-WebUI) | Retrain a voice from under ten minutes of audio and convert existing recordings. | 39k | 5.4k | 2026-08 | MIT |

## Music and sound effects

| Tool | Best for | Stars | Forks | Updated | Licence |
|---|---|---|---|---|---|
| [ultimatevocalremovergui](https://github.com/Anjok07/ultimatevocalremovergui) | Stem separation: vocals, drums, bass. The practical first step of any remix. | 27k | 2.1k | 2026-10 | MIT |
| [AudioCraft / MusicGen](https://github.com/facebookresearch/audiocraft) | Meta's music and audio generation library; MusicGen is still the reference baseline. | 24k | 2.7k | 2026-03 | MIT |
| [ACE-Step 1.5](https://github.com/ACE-Music/ACE-Step-1.5) | Local music generation that runs on Mac, AMD, Intel and CUDA. The most practical open model for background beds. | 15k | 2.1k | 2026-11 | MIT |
| [YuE](https://github.com/multimodal-art-projection/YuE) | Music generation with symbolic planning, covers and agentic editing. | 14k | 1.6k | 2026-11 | Apache-2.0 |
| [ace-step-ui](https://github.com/fspecii/ace-step-ui) | A Suno-style interface for ACE-Step, if you want a GUI. | 5.3k | 815 | 2026-06 | Custom |
| [ACE-Step](https://github.com/ACE-Music/ACE-Step) | Earlier release with more community checkpoints. | 5.1k | 678 | 2026-02 | Apache-2.0 |
| [stable-audio-tools](https://github.com/Stability-AI/stable-audio-tools) | Conditional audio generation, including Stable Audio Open. | 3.9k | 493 | 2026-11 | MIT |
| [suno-api](https://github.com/gcui-art/suno-api) | Call Suno programmatically from agents, with the caveats that implies. | 3.3k | 930 | 2026-03 | LGPL-3.0 |
| [AudioLDM2](https://github.com/haoheliu/AudioLDM2) | Text-to-audio and text-to-music with a research-first codebase. | 2.6k | 209 | 2024-09 | Custom |
| [FluxMusic](https://github.com/feizc/FluxMusic) | Rectified-flow text-to-music. Research code, decent samples. | 1.7k | 127 | 2024-12 | Custom |
| [muspy](https://github.com/salu133445/muspy) | Symbolic music generation and analysis toolkit. | 531 | 59 | 2026-03 | MIT |

## Mixing, repair and finishing

| Tool | Why it is in this list | Cost |
|------|------------------------|------|
| [Audacity](https://www.audacityteam.org) | Free, cross-platform, good enough for noise reduction, levelling and simple cleanup. | Free |
| [REAPER](https://www.reaper.fm) | Cheap, tiny and scriptable DAW. Many video editors keep it for narration and mixes. | Paid, generous trial |
| [iZotope RX](https://www.izotope.com) | The standard for dialogue repair: de-noise, de-hum, de-click, de-reverb. | Paid |
| [Ableton Live](https://www.ableton.com) | Music beds, sound design and score work. | Paid |
| [Logic Pro](https://www.apple.com/logic-pro/) | Mac-only DAW with strong bundled instruments and a low price. | Paid |
| [Waves](https://www.waves.com) | Plugin bundles for broadcast-style processing. | Paid |

## The chain that works

```text
capture clean → de-noise → EQ (high-pass 80 Hz) → compress 3:1 →
de-ess → normalise to -14 LUFS for YouTube, -16 for podcasts →
listen on phone speakers before you call it done
```

- **Record 48 kHz, 24-bit.** Anything else creates conversion steps you will regret.
- **Target loudness, not peaks.** YouTube normalises to about -14 LUFS; Spotify about -14; broadcast -23 LUFS.
- **Two passes beat one.** Fix noise before compression, not after.

## Gotchas

- **Cloning needs consent.** A cloned voice is a legal and ethical problem the moment it leaves your machine; get written permission and keep the reference audio.
- **Licences differ between weights and code.** Coqui, fish-speech and IndexTTS all have restrictions worth reading.
- **AI music beds still need arrangement.** A loop repeated for eight minutes is worse than silence with a well-placed SFX.
- **Check the room before blaming the microphone.** A duvet and a carpet beat most plugins.

## Related

- [Awesome Video Creation skills: voiceover production](../skills/audio/voiceover-production.md)
- [Awesome Video Creation skills: music and SFX](../skills/audio/music-and-sfx.md)
- [Free assets](free-assets.md) — music, SFX and stock libraries with clear licences
