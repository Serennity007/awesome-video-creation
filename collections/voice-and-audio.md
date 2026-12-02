# Voice and audio

<p align="right"><sub><a href="../README.md">Awesome Video Creation</a> · <a href="README.md">Collections</a></sub></p>

Narration, music and repair. Audio is the cheapest place to gain perceived quality and the most common place to lose it: a viewer forgives soft focus, not a hum, a plosive or a bad room.

## Text to speech and voice cloning

| Tool | Best for | Licence | ⭐ |
|------|----------|---------|----|
| [GPT-SoVITS](https://github.com/bilibili/GPT-SoVITS) | Few-shot cloning from about a minute of audio, with a large Chinese-language community and a WebUI. | MIT | 64k |
| [VibeVoice](https://github.com/microsoft/VibeVoice) | Long-form, multi-speaker speech — the closest open option to a two-host podcast in one pass. | MIT | 58k |
| [VoxCPM](https://github.com/OpenBMB/VoxCPM) | Tokenizer-free multilingual TTS with voice design and cloning. Strong on Mandarin and English. | Apache-2.0 | 43k |
| [OpenVoice](https://github.com/myshell-ai/OpenVoice) | Instant timbre cloning on top of a base voice, with tone and emotion control. | MIT | 38k |
| [fish-speech](https://github.com/fishaudio/fish-speech) | Multilingual TTS with a clean training path and a hosted playground. | Custom | 34k |
| [IndexTTS](https://github.com/index-tts/index-tts) | Industrial-grade zero-shot TTS; strong prosody on Chinese and English. | Custom | 25k |
| [CosyVoice](https://github.com/QwenAudio/CosyVoice) | Alibaba's multilingual voice model with inference, training and deployment code. | Apache-2.0 | 25k |
| [Dia](https://github.com/nari-labs/dia) | Dialogue generation with non-verbal sounds — laughs, sighs, interruptions — in one pass. | Apache-2.0 | 19k |
| [F5-TTS](https://github.com/SWivid/F5-TTS) | Flow-matching TTS with excellent cloning from short references. A solid default for English. | MIT | 16k |
| [Kokoro](https://github.com/hexgrad/kokoro) | 82M parameters, runs fast on CPU, Apache licensed. The practical choice for bulk narration. | Apache-2.0 | 11k |
| [Spark-TTS](https://github.com/SparkAudio/Spark-TTS) | Controllable attributes (gender, pitch, speed) alongside cloning. | Apache-2.0 | 11k |
| [Amphion](https://github.com/open-mmlab/Amphion) | Toolkit covering TTS, singing voice, music and audio generation in one repo. | MIT | 10k |
| [MeloTTS](https://github.com/myshell-ai/MeloTTS) | Fast multilingual TTS with a simple Python API. Good for prototyping. | MIT | 7.7k |
| [RealtimeTTS](https://github.com/KoljaB/RealtimeTTS) | Streaming TTS with low latency, for live agents and captions. | Apache-2.0 | 4.1k |
| [piper](https://github.com/rhasspy/piper) | Tiny, fast, offline TTS. Archived repo, but the models and bindings are still everywhere. | MIT | 11k |
| [Coqui TTS](https://github.com/coqui-ai/TTS) | The old workhorse: many architectures, good documentation, still widely forked. | MPL-2.0 | 46k |

## Voice conversion

| Tool | Best for | Licence | ⭐ |
|------|----------|---------|----|
| [RVC WebUI](https://github.com/RVC-Project/Retrieval-based-Voice-Conversion-WebUI) | Retrain a voice from under ten minutes of audio and convert existing recordings. | MIT | 39k |

## Music and sound effects

| Tool | Best for | Licence | ⭐ |
|------|----------|---------|----|
| [ACE-Step 1.5](https://github.com/ACE-Music/ACE-Step-1.5) | Local music generation that runs on Mac, AMD, Intel and CUDA. The most practical open model for background beds. | MIT | 15k |
| [ACE-Step](https://github.com/ACE-Music/ACE-Step) | Earlier release with more community checkpoints. | Apache-2.0 | 5.1k |
| [AudioCraft / MusicGen](https://github.com/facebookresearch/audiocraft) | Meta's music and audio generation library; MusicGen is still the reference baseline. | MIT | 24k |
| [stable-audio-tools](https://github.com/Stability-AI/stable-audio-tools) | Conditional audio generation, including Stable Audio Open. | MIT | 3.9k |
| [AudioLDM2](https://github.com/haoheliu/AudioLDM2) | Text-to-audio and text-to-music with a research-first codebase. | Custom | 2.6k |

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
