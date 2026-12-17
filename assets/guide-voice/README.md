# Guided learning audio

These MP3s use synthetic narration from Masrur’s authorised reference with [Kyutai Pocket TTS](https://github.com/kyutai-labs/pocket-tts), the [sherpa-onnx quantised model](https://huggingface.co/csukuangfj2/sherpa-onnx-pocket-tts-int8-2026-01-26) and the [ONNX export](https://github.com/KevinAHM/pocket-tts-onnx-export). The model weights are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The source reference is excluded. Clips were trimmed, normalised and encoded at 40 kb/s.

The matching JS indexes contain the file number, start and duration in milliseconds. The reader uses a passage, question and explanation per topic plus a separate clue track. In Years 3–6 each Maths strategy has a focus question and three spoken instructions, so the same method accompanies changing figures and calculations. Kindergarten steps are keyed by the Maths cue or English lesson text. Specialist pronunciation recordings and songs remain separate.

Run `node scripts/check-guided-learning.mjs` from the repository root after changing the lessons or their indexes.

The K–6 Maths player also uses 216 method clips in `spiral-*.mp3` and 84 clips in `pilot-*.mp3`, made with the same authorised synthetic voice and settings. The pilot bank covers the twenty fixed Year 5 division and Year 6 percentage models and the general comparison of two packing offers. Keep the fixed data and spoken values aligned when editing these lessons.
