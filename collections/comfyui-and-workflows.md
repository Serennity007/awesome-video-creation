# ComfyUI and video pipelines

<p align="right"><sub><a href="../README.md">Awesome Video Creation</a> · <a href="README.md">Collections</a></sub></p>

Where AI video actually gets assembled: node graphs, wrapper nodes, and the Python layers underneath them. If you only install one thing from this repository, install ComfyUI and learn the graph model — most open video models ship a ComfyUI workflow before they ship a usable CLI.

## Engines

| Project | What it gives you | Licence | ⭐ |
|---------|-------------------|---------|----|
| [ComfyUI](https://github.com/Comfy-Org/ComfyUI) | Node-graph execution for diffusion models, with video model support, API mode and a huge custom-node ecosystem. | GPL-3.0 | 150k |
| [DiffSynth-Studio](https://github.com/modelscope/DiffSynth-Studio) | Scriptable pipelines for video, image and audio models, including LoRA training and long-video tricks. | Apache-2.0 | 13k |
| [VideoSys](https://github.com/NUS-HPC-AI-Lab/VideoSys) | Inference system with memory and attention optimisations for video diffusion. | Apache-2.0 | 2.0k |
| [diffusers](https://github.com/huggingface/diffusers) | The reference Python library. If a model has no ComfyUI node yet, this is how you run it. | Apache-2.0 | 35k |

## ComfyUI layers

| Project | What it adds | Licence | ⭐ |
|---------|--------------|---------|----|
| [ComfyUI-Manager](https://github.com/Comfy-Org/ComfyUI-Manager) | Install, update and snapshot custom nodes and models. The first thing to add after ComfyUI itself. | GPL-3.0 | 17k |
| [ComfyUI_examples](https://github.com/comfyanonymous/ComfyUI_examples) | Official example graphs, including video models. Good reference when a downloaded workflow fails. | Custom | 4.7k |
| [ComfyUI Workflows (ZHO)](https://github.com/ZHO-ZHO-ZHO/ComfyUI-Workflows-ZHO) | A large Chinese-language collection of ready graphs across many models. | GPL-3.0 | 8.0k |
| [ComfyUI-WanVideoWrapper](https://github.com/kijai/ComfyUI-WanVideoWrapper) | Wan 2.1/2.2 nodes with the options the core repo doesn't expose. | Apache-2.0 | 6.8k |
| [ComfyUI-CogVideoXWrapper](https://github.com/kijai/ComfyUI-CogVideoXWrapper) | CogVideoX nodes with memory-saving modes. | Apache-2.0 | 1.5k |
| [ComfyUI-SeedVR2 VideoUpscaler](https://github.com/numz/ComfyUI-SeedVR2_VideoUpscaler) | One-step video upscaling inside a graph, instead of a separate ffmpeg round-trip. | Apache-2.0 | 3.0k |
| [ComfyUI-to-Python-Extension](https://github.com/pydn/ComfyUI-to-Python-Extension) | Converts a graph into a standalone Python script. The bridge from prototyping to a repeatable pipeline. | MIT | 2.4k |

## Programmatic and hosted runtimes

| Project | What it gives you | Licence | ⭐ |
|---------|-------------------|---------|----|
| [Gradio](https://github.com/gradio-app/gradio) | Quick web UI for a model you are testing. Most demo spaces are built with it. | Apache-2.0 | 44k |
| [ModelScope](https://github.com/modelscope/modelscope) | Model hub and inference wrappers, strongest for Chinese model releases. | Apache-2.0 | 9.2k |
| [Replicate Python client](https://github.com/replicate/replicate-python) | Run hosted models without owning a GPU. Useful for batch jobs you don't want to babysit. | Apache-2.0 | 920 |

## Agent-driven editing

| Project | What it gives you | Licence | ⭐ |
|---------|-------------------|---------|----|
| [BaoCut](https://github.com/JimLiu/baocut) | Transcribes, subtitles, translates and cuts on an editable timeline, with an agent driving the edit. | Custom | 1.9k |

Our own take on the same idea is the [OrkasVideoStudio workflow](../skills/post-production/orkas-videostudio-workflow.md) — plan, draft, review, then verify before delivery.

## Gotchas

- **Custom nodes execute arbitrary code.** Install from the Manager's registry, not from a random zip in a tutorial.
- **Workflow JSON is not portable.** Missing nodes, model paths and renamed widgets are the three reasons a shared graph won't open.
- **Pin versions for anything you ship.** A working graph in March is a broken graph in June if you auto-update.
- **ComfyUI is GPL-3.0.** If you wrap it in a product, read the licence before distributing.

## Related

- [Open-weight video models](ai-video-models.md) — what runs inside these graphs
- [Editing and code](editing-and-code.md) — what to do with the clips afterwards
