// Run from the repository root with Node. No network or paid API is needed.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import vm from 'node:vm';

const context = vm.createContext({window: {}});
for (const name of ['design/year1', ...[
  'early-lessons', 'year23-lessons', 'year45-lessons', 'year6-lessons',
  'maths-methods', 'maths-path', 'maths-guides', 'lesson-clues', 'k-narration',
  'guide-voice', 'readers-voice', 'hints-voice', 'early-voice'
].map(x => 'js/' + x)]) {
  vm.runInContext(readFileSync(name + '.js', 'utf8'), context);
}
const { MathsGuide, mathsPath, GuideVoice, ReadersVoice, HintsVoice, LessonClues,
  EarlyVoice, kVoice } = context.window;
const data = vm.runInContext('({K:kindergartenActivities,1:year1Topics,...year23Lessons,...year45Lessons,...year6Lessons})', context);
let count = 0;
for (const bank of [GuideVoice, ReadersVoice, HintsVoice, EarlyVoice]) {
  const durations = bank.files.map(name => {
    const bytes = readFileSync('assets/guide-voice/' + name);
    const hash = createHash('sha256').update(bytes).digest('hex').slice(0,10);
    assert(name.endsWith('-' + hash + '.mp3'), name);
    return bytes.length / 5; // constant 40 kilobits per second
  });
  bank.tracks.forEach(([index, start, length], i) => {
    assert(start >= 0 && length > 250 && start + length <= durations[index],
      bank.files[index] + ' track ' + i);
    count++;
  });
}
for (const [id, [file]] of Object.entries(kVoice)) {
  if (!file.startsWith('masrur-')) assert(EarlyVoice.tracks[EarlyVoice.ids['km:' + id]], id);
}
for (const id of ['fish0','fish1','fish2','fishHint']) assert(EarlyVoice.tracks[EarlyVoice.ids[id]]);
for (const id of ['recall','well','again']) assert(HintsVoice.tracks[HintsVoice.ids[id]]);
let lessons = 0;
for (const year of 'K123456') {
  for (const subject of ['english','reading','vocabulary','science','general-knowledge']) {
    if (subject === 'english' && 'K1'.includes(year) || year === '1' && subject === 'reading') continue;
    const group = subject === 'general-knowledge' ? 'gk' : subject;
    const rows = year === '1' ? data[year].filter(t => t.id.startsWith(group + '-')) : data[year][subject];
    const clues = LessonClues[year][subject];
    assert.equal(rows.length, clues.length, year + subject);
    rows.forEach((row, i) => {
      const key = [year,subject,i].join('-');
      const [target, foil, clue] = clues[i];
      const model = year === 'K' ? row[1] : row.lesson.model;
      assert(target && foil && target !== foil && clue, key);
      lessons++;
      if (key === 'K-reading-0') return;
      assert(model.toLowerCase().includes(target.toLowerCase()), key);
      const item = ReadersVoice.ids[key];
      assert(item.reason && item.clips.length === 3 && item.clips.every(j => ReadersVoice.tracks[j]), key);
      assert(HintsVoice.tracks[HintsVoice.ids[key]], key);
    });
  }
}
let sections = 0;
for (const year of '3456') {
  const route = mathsPath(year, data[year].maths.map(q => [q.title]));
  assert.equal(route.filter(s => s.op).length, 4);
  for (const {i, op} of route) {
    const unit = MathsGuide(year, i, op);
    assert.equal(unit.groups.length, 5);
    assert.equal(unit.test().length, 20);
    for (const group of unit.groups) {
      assert.equal(group.length, 3);
      assert(group.every(q => q.key === group[0].key));
    }
    const seen = new Set();
    for (const q of [...unit.groups.flat(), ...unit.test()]) {
      const key = [year, i, q.key, q.n].join('/');
      assert(q.choices.includes(q.answer) && new Set(q.choices).size === 3, key);
      assert(q.steps.length === 3 && q.steps.every(s => s.label && s.sum) && q.visual && q.solved, key);
      const clips = GuideVoice.ids[q.key];
      assert(clips.length === 4 && clips.every(j => GuideVoice.tracks[j]), key);
      assert(!/NaN|undefined|Infinity/.test(JSON.stringify(q)), key);
      assert(!seen.has(q.prompt + q.visual), key);
      seen.add(q.prompt + q.visual);
    }
    sections++;
  }
}
console.log('Verified', lessons, 'guided lessons,', sections, 'maths sections and', count, 'voice clips.');
