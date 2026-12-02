# Subtitles and dubbing

<p align="right"><sub><a href="../README.md">Awesome Video Creation</a> · <a href="README.md">Collections</a></sub></p>

Transcription, caption styling, translation and localisation. Whisper made transcription a solved-ish problem; deciding how many characters a viewer can read per second is still craft.

<!-- metrics:start -->
**28 GitHub projects** · 458k stars combined · 49k forks · 86% pushed in the last 12 months.

<sub>**Updated** = last push · `Custom` = the repo ships its own licence. Tables are ordered by stars, not by preference. Metrics refresh weekly via [scripts/awesome.mjs](../scripts/awesome.mjs).</sub>
<!-- metrics:end -->

## Transcribe

| Tool | Best for | Stars | Forks | Updated | Licence |
|---|---|---|---|---|---|
| [Whisper](https://github.com/openai/whisper) | The reference implementation. Use it to produce honest baseline transcripts. | 114k | 14k | 2026-08 | MIT |
| [whisper.cpp](https://github.com/ggml-org/whisper.cpp) | CPU and Apple-silicon transcription with no Python. Ideal for batch jobs on a laptop. | 56k | 6.4k | 2026-12 | MIT |
| [faster-whisper](https://github.com/SYSTRAN/faster-whisper) | CTranslate2 port: several times faster than the reference at the same accuracy. | 27k | 2.3k | 2026-11 | MIT |
| [WhisperX](https://github.com/m-bain/whisperX) | Word-level timestamps and speaker diarisation. What you want for karaoke-style captions or multi-speaker edits. | 26k | 2.7k | 2026-11 | BSD-2-Clause |
| [Buzz](https://github.com/chidiwilliams/buzz) | Desktop app around Whisper, with translation and a timeline view. | 23k | 1.7k | 2026-11 | MIT |
| [FunASR](https://github.com/modelscope/FunASR) | Training and inference toolkit with VAD, punctuation and diarisation. | 21k | 2.2k | 2026-12 | MIT |
| [VideoLingo](https://github.com/Huanshere/VideoLingo) | Netflix-style subtitle cutting, translation and dubbing in one pipeline. | 19k | 2.1k | 2026-11 | Apache-2.0 |
| [VideoCaptioner](https://github.com/WEIFENG2333/VideoCaptioner) | LLM-assisted subtitling: split sentences, correct, translate, export. Chinese-first, works in English. | 17k | 1.5k | 2026-09 | GPL-3.0 |
| [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) | On-device speech stack: ASR, TTS, diarisation and VAD in one runtime. | 16k | 2.0k | 2026-12 | Apache-2.0 |
| [insanely-fast-whisper](https://github.com/Vaibhavs10/insanely-fast-whisper) | Batched Whisper that finishes a podcast in minutes. | 13k | 951 | 2025-10 | Apache-2.0 |
| [WhisperLiveKit](https://github.com/QuentinFuxa/WhisperLiveKit) | Real-time transcription with diarisation and translation, local. | 11k | 1.2k | 2026-12 | Apache-2.0 |
| [pyannote-audio](https://github.com/pyannote/pyannote-audio) | Speaker diarisation, the component every multi-speaker caption job needs. | 11k | 1.2k | 2026-12 | MIT |
| [SmartSub](https://github.com/buxuku/SmartSub) | Desktop batch tool: transcribe, translate, clone a voice and burn in, all offline. | 6.2k | 514 | 2026-11 | MIT |
| [whisper-diarization](https://github.com/MahmoudAshraf97/whisper-diarization) | Whisper plus diarisation, wired together already. | 5.7k | 500 | 2026-08 | BSD-2-Clause |
| [Qwen3-ASR](https://github.com/QwenLM/Qwen3-ASR) | Alibaba's ASR family, strong on Chinese dialects and noisy audio. | 4.0k | 375 | 2026-06 | Apache-2.0 |
| [whisper_streaming](https://github.com/ufal/whisper_streaming) | Streaming Whisper for live captioning. | 3.7k | 410 | 2025-11 | MIT |
| [Whisper-WebUI](https://github.com/jhj0517/Whisper-WebUI) | Simple subtitle WebUI when you do not want to touch Python. | 2.9k | 446 | 2025-12 | Apache-2.0 |
| [MOSS-Transcribe-Diarize](https://github.com/OpenMOSS/MOSS-Transcribe-Diarize) | A 0.9B model for long-form transcription with speaker labels. | 2.3k | 140 | 2026-10 | Apache-2.0 |

## Edit and typeset

| Tool | Best for | Stars | Forks | Updated | Licence |
|---|---|---|---|---|---|
| [SubtitleEdit](https://github.com/SubtitleEdit/subtitleedit) | The Swiss army knife of subtitle editing: timing, spell check, format conversion, batch fixes. | 15k | 1.4k | 2026-12 | MIT |
| [video-subtitle-extractor](https://github.com/YaoFANGUK/video-subtitle-extractor) | Pulls hard-coded subtitles out of a video as SRT. | 9.8k | 991 | 2026-04 | Apache-2.0 |
| [Aegisub](https://github.com/Aegisub/Aegisub) | Advanced typesetting and karaoke effects. Still unmatched for stylised subtitles. | 3.4k | 337 | 2025-01 | Custom |

## Translate and dub

| Tool | Best for | Stars | Forks | Updated | Licence |
|---|---|---|---|---|---|
| [pyVideoTrans](https://github.com/jianchang512/pyvideotrans) | End-to-end video translation: transcribe, translate, synthesise speech, embed subtitles. | 20k | 2.5k | 2026-12 | GPL-3.0 |
| [YouDub Desktop](https://github.com/liuzhao1225/YouDub-Desktop) | Localisation pipeline for YouTube and Bilibili, with voice cloning and audio mixing. | 5.9k | 635 | 2026-12 | Apache-2.0 |
| [Linly-Dubbing](https://github.com/Kedreamix/Linly-Dubbing) | Chinese-first dubbing: ASR, translation, TTS and mixing. | 3.4k | 392 | 2025-03 | Apache-2.0 |
| [Translate-Subtitle-File](https://github.com/1c7/Translate-Subtitle-File) | Subtitle translation with LLM backends and desktop apps. | 2.6k | 196 | 2026-11 | Custom |
| [Auto-Synced-Translated-Dubs](https://github.com/ThioJoe/Auto-Synced-Translated-Dubs) | Translated dubs that keep the original timing. | 1.8k | 169 | 2026-05 | AGPL-3.0 |
| [subtitle-translator-electron](https://github.com/gnehs/subtitle-translator-electron) | Electron app for LLM-based subtitle translation. | 1.7k | 97 | 2026-10 | MIT |

For the voice side of dubbing, see [Voice and audio](voice-and-audio.md). For lip-synced dubbing, see [Avatars and lip sync](avatars-and-lipsync.md).

## Remove burnt-in subtitles

| Tool | Best for | Stars | Forks | Updated | Licence |
|---|---|---|---|---|---|
| [video-subtitle-remover](https://github.com/YaoFANGUK/video-subtitle-remover) | Removes hard-coded subtitles and text watermarks without losing resolution. | 14k | 1.7k | 2026-06 | Apache-2.0 |

## A caption burn-in that looks right

```bash
ffmpeg -i input.mp4 \
  -vf "subtitles=captions.srt:force_style='FontName=Inter,FontSize=22,Outline=1,Shadow=0,MarginV=40'" \
  -c:v libx264 -crf 20 -c:a copy output.mp4
```

Then check the output on a phone, not a monitor. Two lines maximum, 42 characters per line, under 20 characters per second of speech.

## Gotchas

- **Auto-captions need a human pass.** Names, brands and numbers are where Whisper fails, and those are exactly what viewers screenshot.
- **Translate after correcting, not before.** Machine translation on a mis-transcribed sentence produces confident nonsense.
- **Reading speed beats accuracy of timestamp.** If a line cannot be read in the time available, cut it rather than shrink the font.
- **SRT versus VTT.** Web players want `.vtt`; most editors want `.srt`; YouTube accepts both but prefers its own upload flow.
- **Hard subs are hard to remove.** Choose burned-in captions only when the platform will not accept a subtitle track.

## Related

- [Voice and audio](voice-and-audio.md) — TTS for dubbing
- [Awesome Video Creation skills: multi-platform publishing](../skills/publishing/multi-platform-publishing.md)
- [Free assets](free-assets.md) — caption fonts with open licences
