# Datasets and benchmarks

<p align="right"><sub><a href="../README.md">Awesome Video Creation</a> · <a href="README.md">Collections</a></sub></p>

How video models are trained and scored. Read this before you believe a comparison table: most "SOTA" claims come from a leaderboard with a narrow prompt set, and most fine-tunes train on data you cannot legally redistribute.

<!-- metrics:start -->
**16 GitHub projects** · 27k stars combined · 4.2k forks · 38% pushed in the last 12 months.

<sub>**Updated** = last push · `Custom` = the repo ships its own licence. Tables are ordered by stars, not by preference. Metrics refresh weekly via [scripts/awesome.mjs](../scripts/awesome.mjs).</sub>
<!-- metrics:end -->

## Benchmarks

| Benchmark | What it measures | Stars | Forks | Updated | Licence |
|---|---|---|---|---|---|
| [SlowFast](https://github.com/facebookresearch/SlowFast) | Video understanding baseline. Useful when your generated motion has to be measurable. | 7.5k | 1.3k | 2026-03 | Apache-2.0 |
| [vmaf](https://github.com/Netflix/vmaf) | Perceptual quality metric used in encoding decisions across the industry. | 5.7k | 857 | 2026-12 | Custom |
| [mmaction2](https://github.com/open-mmlab/mmaction2) | Action recognition toolbox and the datasets that come with it. | 5.2k | 1.4k | 2026-03 | Apache-2.0 |
| [VBench](https://github.com/Vchitect/VBench) | The de-facto benchmark for generated video quality: 16 dimensions from subject consistency to motion smoothness. | 1.9k | 138 | 2026-08 | Apache-2.0 |
| [StreamEval](https://github.com/StreamEval/StreamEval) | Interactive streaming video generation, evaluated while it is still being generated. | 628 | 9 | 2026-10 | Apache-2.0 |
| [DOVER](https://github.com/VQAssessment/DOVER) | Video quality assessment that tracks human preference better than PSNR. | 538 | 59 | 2024-08 | Custom |
| [DVQA](https://github.com/Tencent/DVQA) | Deep video quality assessment, with a public benchmark. | 483 | 92 | 2022-12 | Custom |
| [Video-Bench](https://github.com/Video-Bench/Video-Bench) | Video generation benchmark with an emphasis on perceptual and semantic alignment. | 82 | 4 | 2025-06 | Apache-2.0 |

The [VBench project page](https://vchitect.github.io/VBench-project/) keeps the leaderboard, which is more useful than the repository when you just want to compare models.

## Datasets and corpora

| Resource | What you get | Stars | Forks | Updated | Licence |
|---|---|---|---|---|---|
| [Awesome-Video-Datasets](https://github.com/xiaobai1217/Awesome-Video-Datasets) | Index of video datasets by task, from action recognition to captioning. | 1.7k | 121 | 2023-03 | Custom |
| [Panda-70M](https://github.com/snap-research/Panda-70M) | 70 million video-caption pairs built with cross-modality teachers, plus tooling. | 710 | 29 | 2024-10 | Custom |
| [webvid](https://github.com/m-bain/webvid) | The WebVid tooling. The dataset itself was withdrawn, but the pipeline still teaches the trade-offs. | 691 | 39 | 2024-08 | Custom |
| [video2dataset](https://github.com/iejMac/video2dataset) | Turn a list of video URLs into a training dataset at scale. | 672 | 77 | 2024-07 | MIT |
| [OpenVid-1M](https://github.com/NJU-PCALab/OpenVid-1M) | A million high-quality video-text pairs with a reproducible filter. | 486 | 22 | 2025-05 | Custom |
| [Video-Dataset-Loading-Pytorch](https://github.com/RaivoKoot/Video-Dataset-Loading-Pytorch) | Dataloaders that do not run out of memory. Unglamorous and essential. | 473 | 44 | 2023-01 | BSD-2-Clause |
| [CelebV-Text](https://github.com/celebv-text/CelebV-Text) | Large-scale facial video-text dataset for talking-head work. | 409 | 31 | 2024-01 | Custom |
| [Video Generation Post-Training list](https://github.com/people-robots/Awesome-Video-Generation-Post-Training) | Papers, datasets and benchmarks for post-training and alignment. | 216 | 6 | 2026-11 | MIT |
| [Hugging Face Datasets](https://huggingface.co/datasets) | Where most video datasets actually end up being hosted and versioned. | — | — | — | Platform |

Historical corpora still appear in papers but are hard to obtain legitimately: WebVid (withdrawn), HD-VILA, HowTo100M, Kinetics (YouTube links, many dead). If a paper's results depend on them, treat the reproduction as uncertain.

## How to read a benchmark result

- **Look at the prompt set.** A model that wins on 100 short prompts may collapse on a five-line narrative scene.
- **Check the metric.** FVD and human preference disagree constantly; VBench's 16 dimensions are more useful than one aggregate score.
- **Ask what was compared.** Different frame counts, resolutions and CFG settings make a table meaningless.
- **Prefer leaderboards with submissions open for a year.** A one-week snapshot is a launch announcement.

## Licensing reality

- **Video training data is legally unsettled.** Most large models were trained on crawled footage; the licence on the weights does not launder the provenance of the data.
- **Dataset licences are often research-only.** Panda-70M and several captioned corpora restrict commercial use.
- **If you fine-tune, keep your own data.** Commissioned footage, your own archive and licensed stock are the only combinations that survive a legal review.

## Gotchas

- **Benchmarks do not measure prompt adherence in your domain.** Test on twenty prompts from your own work.
- **Dataset links rot fast.** Many research datasets are distributed through forms or university servers that die quietly.
- **Do not fine-tune on a benchmark's evaluation set.** It happens more often than anyone admits, and it makes the comparison worthless.

## Related

- [Open-weight video models](ai-video-models.md) — the models being scored
- [awesome-lists](awesome-lists.md) — research indexes that track new benchmarks
