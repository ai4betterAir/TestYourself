# Year 2 Maths

These local MP3 files contain synthetic narration from Masrur’s authorised reference, using [Kyutai Pocket TTS](https://github.com/kyutai-labs/pocket-tts) with the [sherpa-onnx quantised model](https://huggingface.co/csukuangfj2/sherpa-onnx-pocket-tts-int8-2026-01-26), based on the [ONNX export](https://github.com/KevinAHM/pocket-tts-onnx-export). Model weights are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Clips were trimmed, normalised, grouped by strategy and encoded at 48 kb/s. The speaker reference is excluded.

Each row in `MentalVoice.ids` follows the corresponding question in `MentalMaths.flat()`, with the prompt followed by one clip per worked step. Tracks store the file index, start in milliseconds and length in milliseconds. Run `node scripts/check-year2-mental.mjs` after changing questions or recordings.

The orchard MP3s use the same speaker and model. OrchardVoice.ids is keyed by lesson number and then by the flattened example and practice index in OrchardData. The first clip is the question, followed by the worked steps in order. All activities share the MentalVoice feedback clips.
