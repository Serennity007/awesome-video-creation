# Datasets and benchmarks

<p align="right"><sub><a href="../README.md">Awesome Video Creation</a> · <a href="README.md">Collections</a></sub></p>

How video models are trained and scored. Read this before you believe a comparison table: most "SOTA" claims come from a leaderboard with a narrow prompt set, and most fine-tunes train on data you cannot legally redistribute.

## Benchmarks

| Benchmark | What it measures | Licence | ⭐ |
|----------|------------------|---------|----|
| [VBench](https://github.com/Vchitect/VBench) | The de-facto benchmark for generated video quality: 16 dimensions from subject consistency to motion smoothness | Apache-2.0 | 1.9k |
| [StreamEval](https://github.com/StreamEval/StreamEval) | Interactive streaming video generation, evaluated while it is still being generated | Apache-2.0 | 628 |
| [Video-Bench](https://github.com/Video-Bench/Video-Bench) | Video generation benchmark with an emphasis on perceptual and semantic alignment | Apache-2.0 | 82 |

The [VBench project page](https://vchitect.github.io/VBench-project/) keeps the leaderboard, which is more useful than the repository when you just want to compare models.

## Datasets and corpora

| Resource | What you get | Licence | ⭐ |
|----------|--------------|---------|----|
| [Panda-70M](https://github.com/snap-research/Panda-70M) | 70 million video-caption pairs built with cross-modality teachers, plus tooling | Custom | 710 |
| [Awesome-Video-Datasets](https://github.com/xiaobai1217/Awesome-Video-Datasets) | Index of video datasets by task, from action recognition to captioning | Custom | 1.7k |
| [Hugging Face Datasets](https://huggingface.co/datasets) | Where most video datasets actually end up being hosted and versioned | Platform | — |
| [Video Generation Post-Training list](https://github.com/people-robots/Awesome-Video-Generation-Post-Training) | Papers, datasets and benchmarks for post-training and alignment | MIT | 216 |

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
