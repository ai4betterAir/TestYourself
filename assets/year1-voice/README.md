# Year 1 narration

The picture lessons use synthetic narration based on Masrur’s authorised voice reference. These are local MP3 tracks with offsets in `js/year1-voice.js`. Playback never requests a device voice. The reference audio is not included.

Generated with [Pocket TTS by Kyutai](https://github.com/kyutai-labs/pocket-tts) using the [sherpa-onnx quantised model](https://huggingface.co/csukuangfj2/sherpa-onnx-pocket-tts-int8-2026-01-26), based on the [ONNX export](https://github.com/KevinAHM/pocket-tts-onnx-export). The model weights are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Recordings were trimmed, normalised, combined and encoded for this course.

Run `node scripts/check-year1-pictures.mjs` to check question and recording references. All file names include a digest of the audio so that a changed track cannot use a stale cached recording.
