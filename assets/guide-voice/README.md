# Guided learning audio

These MP3s use synthetic narration from Masrur’s authorised reference with [Kyutai Pocket TTS](https://github.com/kyutai-labs/pocket-tts), the [sherpa-onnx quantised model](https://huggingface.co/csukuangfj2/sherpa-onnx-pocket-tts-int8-2026-01-26) and the [ONNX export](https://github.com/KevinAHM/pocket-tts-onnx-export). The model weights are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The source reference is excluded. Clips were trimmed, normalised and encoded at 40 kb/s.

The matching JS indexes contain the file number, start and duration in milliseconds. The reader uses a passage, question and explanation per topic plus a separate clue track. In Years 3–6 each Maths strategy has a focus question and three spoken instructions, so the same method accompanies changing figures and calculations. Kindergarten steps are keyed by the Maths cue or English lesson text. Specialist pronunciation recordings and songs remain separate.

Run `node scripts/check-guided-learning.mjs` from the repository root after changing the lessons or their indexes.

The K–6 Maths player also uses 216 method clips in `spiral-*.mp3` and 84 clips in `pilot-*.mp3`, made with the same authorised synthetic voice and settings. The pilot bank covers the twenty fixed Year 5 division and Year 6 percentage models and the general comparison of two packing offers. Keep the fixed data and spoken values aligned when editing these lessons.

The Kindergarten topic player loads the sprouts bank on its own. Its 413 distinct clips cover 80 worked examples and 29 reusable methods. Repeated lines share a recording. The four clip IDs for a model follow the prompt, then steps one to three in `js/kindergarten-guides.js`. Retain the same picture inputs when updating spoken lines. The shared praise and retry cues remain in the Year 2 bank.

The Year 1 Maths player loads `branches-*.mp3` with `js/branches-voice.js`. The 66 files contain 655 distinct clips of the same authorised synthetic Masrur voice. Each of the 110 fixed models uses its own script. Changing practice and test figures use the method script in `Y1Cues`. The four clip IDs follow the prompt and three steps in `js/year1-models.js`. Regenerate the corresponding recordings and index whenever the spoken values change.

The Year 2 Maths player uses 768 distinct clips in 77 `grove-*.mp3` files with the same authorised synthetic Masrur voice. The index in `js/grove-voice.js` maps each of 120 worked models to the prompt and three steps from `js/year2-models.js`. Practice and test reviews use the method cues with the current quantities displayed on screen. The optional older picture lessons retain their original recordings. Regenerate affected audio and update the index when changing spoken lines.

The Year 3 Maths player uses the same authorised synthetic Masrur voice. The 73 `canopy-*.mp3` files contain 728 distinct clips. The index in `js/canopy-voice.js` associates the prompt and three steps with each of 110 worked models and each reusable method in `js/year3-models.js`. Check all quantities and update the audio and time offsets together when editing a script.

Year 4 Maths uses the same authorised synthetic voice in 90 ridge MP3 files. The 895 distinct clips cover 130 worked models and reusable practice and review cues. Each index entry in `js/ridge-voice.js` maps the question and three steps to their recordings. Keep `js/year4-models.js` and the audio aligned when changing an example. Dynamic problems use the method narration with the generated numbers and steps displayed on the page.

Year 5 Maths uses 809 distinct clips in 81 summit MP3 files with the same authorised synthetic voice. They cover 140 fixed examples plus the changing practice and review cues. Division retains its 10 existing pilot models and method recordings. Keep `js/year5-models.js`, `js/summit-voice.js` and the corresponding files together when changing a spoken quantity.

K–6 Science uses the authorised synthetic Masrur voice for 1,269 lines in 55 content-addressed science MP3 files. The line IDs in js/science-lessons.js connect the paired demonstrations, prompts, choices and review to their audio. Each track gives the file index, start and length in milliseconds. Update the audio, file digest and time offsets together when editing spoken words. Run node scripts/check-science-lab.mjs to verify the files, examples and question sets.

Space lessons use the same authorised synthetic Masrur voice, combining existing Science tracks with 120 additional lines for Years 2, 4, 5 and 6 in eight space MP3s. The supplementary index in js/space-data.js appends the new entries without changing earlier IDs. Check the active time offsets together with the caption highlights, pause, seek and speed controls whenever changing the clips.

Selective Mathematical Reasoning uses the same authorised synthetic Masrur voice. Seventeen reasoning-*.mp3 files provide 291 active cues for 97 strategies plus three number-specific clips for the first Decimals example. Changing that question also requires updating the recorded example. The scripts and time offsets are in js/reasoning-voice.js. The calculations and diagrams in js/reasoning-models.js show the quantities for each example. Run node scripts/check-selective-maths.mjs to verify the recordings and question sets.
