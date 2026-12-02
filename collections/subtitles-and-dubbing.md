# Subtitles and dubbing

<p align="right"><sub><a href="../README.md">Awesome Video Creation</a> · <a href="README.md">Collections</a></sub></p>

Transcription, caption styling, translation and localisation. Whisper made transcription a solved-ish problem; deciding how many characters a viewer can read per second is still craft.

## Transcribe

| Tool | Best for | Licence | ⭐ |
|------|----------|---------|----|
| [Whisper](https://github.com/openai/whisper) | The reference implementation. Use it to produce honest baseline transcripts | MIT | 114k |
| [whisper.cpp](https://github.com/ggml-org/whisper.cpp) | CPU and Apple-silicon transcription with no Python. Ideal for batch jobs on a laptop | MIT | 56k |
| [faster-whisper](https://github.com/SYSTRAN/faster-whisper) | CTranslate2 port: several times faster than the reference at the same accuracy | MIT | 27k |
| [WhisperX](https://github.com/m-bain/whisperX) | Word-level timestamps and speaker diarisation. What you want for karaoke-style captions or multi-speaker edits | BSD-2-Clause | 26k |
| [Buzz](https://github.com/chidiwilliams/buzz) | Desktop app around Whisper, with translation and a timeline view | MIT | 23k |
| [VideoCaptioner](https://github.com/WEIFENG2333/VideoCaptioner) | LLM-assisted subtitling: split sentences, correct, translate, export. Chinese-first, works in English | GPL-3.0 | 17k |

## Edit and typeset

| Tool | Best for | Licence | ⭐ |
|------|----------|---------|----|
| [SubtitleEdit](https://github.com/SubtitleEdit/subtitleedit) | The Swiss army knife of subtitle editing: timing, spell check, format conversion, batch fixes | MIT | 15k |
| [Aegisub](https://github.com/Aegisub/Aegisub) | Advanced typesetting and karaoke effects. Still unmatched for stylised subtitles | Custom | 3.4k |

## Translate and dub

| Tool | Best for | Licence | ⭐ |
|------|----------|---------|----|
| [pyVideoTrans](https://github.com/jianchang512/pyvideotrans) | End-to-end video translation: transcribe, translate, synthesise speech, embed subtitles | GPL-3.0 | 20k |
| [YouDub Desktop](https://github.com/liuzhao1225/YouDub-Desktop) | Localisation pipeline for YouTube and Bilibili, with voice cloning and audio mixing | Apache-2.0 | 5.9k |

For the voice side of dubbing, see [Voice and audio](voice-and-audio.md). For lip-synced dubbing, see [Avatars and lip sync](avatars-and-lipsync.md).

## Remove burnt-in subtitles

| Tool | Best for | Licence | ⭐ |
|------|----------|---------|----|
| [video-subtitle-remover](https://github.com/YaoFANGUK/video-subtitle-remover) | Removes hard-coded subtitles and text watermarks without losing resolution | Apache-2.0 | 14k |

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
