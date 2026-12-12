// Shared, year-matched question selection for family homework.
const loads = new Map();
const load = path => {
  if (!loads.has(path)) loads.set(path, new Promise((resolve, reject) => {
    const script = document.createElement('script'); script.src = path;
    script.onload = resolve; script.onerror = () => { loads.delete(path); reject(new Error('Could not load the question bank. Please try again.')); };
    document.head.append(script);
  }));
  return loads.get(path);
};
export const subjects = ['Maths', 'English', 'Science'];
const sample = list => list[Math.floor(Math.random() * list.length)];
const shuffle = list => {
  const result = [...list];
  for (let i = result.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [result[i], result[j]] = [result[j], result[i]]; }
  return result;
};
const kindyEnglish = [
  ['letters', 'Letters and sounds', [
    ['Which letter starts the word sun?', 's', ['s', 'm', 't']],
    ['Which word starts with b?', 'ball', ['ball', 'sun', 'cat']],
    ['Which letter starts the word dog?', 'd', ['d', 'b', 's']],
    ['Which word starts with m?', 'moon', ['moon', 'cat', 'dog']],
    ["Which letter starts the word fish?","f",["f","s","m"]],
    ["Which letter starts the word pen?","p",["p","t","b"]],
    ["Which word starts with t?","top",["top","dog","sun"]],
    ["Which word starts with h?","hat",["hat","pen","cup"]],
    ["Which letter starts the word cup?","c",["c","p","m"]],
    ["Which word starts with r?","rat",["rat","cat","bat"]]
  ]],
  ['rhyming', 'Rhyming words', [
    ['Which word rhymes with cat?', 'hat', ['hat', 'dog', 'sun']],
    ['Which word rhymes with sun?', 'run', ['run', 'cat', 'bed']],
    ['Which word rhymes with bed?', 'red', ['red', 'dog', 'hat']],
    ['Which word rhymes with dog?', 'log', ['log', 'sun', 'bed']],
    ["Which word rhymes with pig?","wig",["wig","hat","cup"]],
    ["Which word rhymes with ten?","pen",["pen","dog","sit"]],
    ["Which word rhymes with box?","fox",["fox","bed","sun"]],
    ["Which word rhymes with hop?","top",["top","cat","run"]],
    ["Which word rhymes with cake?","lake",["lake","fish","bed"]],
    ["Which word rhymes with bee?","tree",["tree","hat","dog"]]
  ]],
  ['reading', 'Simple reading', [
    ['Mia has a red hat. What colour is the hat?', 'red', ['red', 'blue', 'green']],
    ['The cat is on the mat. Where is the cat?', 'on the mat', ['on the mat', 'in a box', 'on a bed']],
    ['Sam has two dogs. How many dogs does Sam have?', 'two', ['two', 'one', 'three']],
    ['The dog can run. What can the dog do?', 'run', ['run', 'read', 'write']],
    ["Ben has a blue bag. What colour is the bag?","blue",["blue","red","green"]],
    ["A frog sits on a log. Where is the frog?","on a log",["on a log","in a bag","on a bed"]],
    ["Kim has three pens. How many pens does Kim have?","three",["three","two","four"]],
    ["The bird can sing. What can the bird do?","sing",["sing","read","cook"]],
    ["Ava eats an apple. What does Ava eat?","an apple",["an apple","a pear","a banana"]],
    ["Tom puts on his shoes. What does Tom put on?","shoes",["shoes","a hat","a coat"]]
  ]]
];
// E13 Kindergarten foundation practice; keep existing topic IDs.
kindyEnglish[0][2].push(['Which letter starts the word map?','m',['t','m','s']],['Which word starts with l?','leaf',['fish','dog','leaf']]);
kindyEnglish[1][2].push(['Which word rhymes with rain?','train',['boat','train','cat']],['Which word rhymes with light?','night',['night','leaf','door']]);
kindyEnglish[2][2].push(['I see a green frog. What colour is the frog?','green',['red','blue','green']],['The duck is in the pond. Where is the duck?','in the pond',['on the roof','in the pond','in the bag']]);
function choiceKey(value) {
  const s = String(value).trim().normalize('NFKC');
  const n = s.replace(/,/g, '');
  return /^[+-]?\d+(?:\.\d+)?$/.test(n) && Number.isFinite(Number(n)) ? 'number:' + Number(n) : 'text:' + s;
}
function normalise(q, topic) {
  const raw = q?.choices || q?.options;
  if (typeof q?.text !== 'string' || !q.text.trim() || !Array.isArray(raw) || q.answer == null || raw.some(v => v == null || !String(v).trim())) throw new Error('This question is unavailable. Choose another topic.');
  const answer = String(q.answer).trim();
  const choices = [...new Map(raw.map(v => [choiceKey(v), String(v).trim()])).values()];
  const correct = choices.findIndex(v => choiceKey(v) === choiceKey(answer));
  if (choices.length < 2 || correct < 0) throw new Error('This question is unavailable. Choose another topic.');
  choices[correct] = answer;
  const shuffled = shuffle(choices);
  const hint = q.tip || q.hint || q.explanation || '';
  const explanation = q.explanation || (hint ? hint + ' Correct answer: ' + answer + '.' : 'Correct answer: ' + answer + '.');
  return {text: q.text.trim(), passage: q.passage || '', choices: shuffled, answer: shuffled.indexOf(answer), explanation, hint, topic};
}
export async function getHomeworkBank(year, subject) {
  if (!['K','1','2','3','4','5','6'].includes(year) || !subjects.includes(subject)) throw new Error('Choose a valid school year and subject.');
  if (subject === 'Maths') {
    for (const file of ['year1-bank', 'year1-wordproblems', 'year3to5-bank', 'year4-bank', 'year2-bank', 'year6-bank', 'kindy-bank', 'question-quality-fixes']) await load('js/' + file + '.js');
    const bank = year === 'K' ? window.KINDY_MATHS : year === '1' ? window.TY_YEAR1 : year === '2' ? window.TY_YEAR2 : year === '6' ? window.TY_YEAR6 : window.TY_YEARS345;
    const topics = (['3','4','5'].includes(year) ? bank.topics[year] : bank.topics).filter(t => !/mixed/i.test(t[0])).map(t => ({id:t[0], label:t[2]}));
    return {topics, question: id => normalise(['3','4','5'].includes(year) ? bank.question(year, id) : bank.question(id), id)};
  }
  if (subject === 'Science') {
    await load('js/science-bank.js');
    const questions = window.SKILLUP_SCIENCE[year];
    return {topics:[...new Set(questions.map(q => q.topic))].map(id => ({id, label:id})), question:id => normalise(sample(questions.filter(q => q.topic === id)), id)};
  }
  if (year === 'K') return {topics:kindyEnglish.map(([id,label]) => ({id,label})), question:id => {
    const [text, answer, choices] = sample(kindyEnglish.find(t => t[0] === id)[2]);
    return normalise({text, answer, choices, hint:'Say the words slowly, or reread the sentence.', explanation:id==='reading' ? text.split('. ')[0]+'.' : id==='rhyming' ? 'Say '+text.split(' ').pop().replace('?','')+' and '+answer+' aloud. Both words end with the same sound.' : 'Look at the start of '+(answer.length===1 ? text.split(' ').pop().replace('?','') : answer)+'. Its first letter is '+answer[0]+'.'}, id);
  }};
  await load('js/english-data.js');
  // DATA is the same classic-script lexical binding used by the English course.
  const data = DATA;
  const pool = [];
  for (const skill of ['reading','grammar','spelling']) {
    for (const [index, lesson] of (data[skill][year] || []).entries()) {
      const id = skill + ':' + index;
      let questions;
      if (skill === 'spelling') questions = lesson.words.map(word => {
        const variants = [word, word + word.slice(-1), word.slice(1), word + 'e'];
        return {text:'Which spelling is correct?', answer:word, choices:variants, hint:lesson.learn, explanation:'Spell it one letter at a time: '+[...word].join(' – ')+'.'};
      });
      else questions = (lesson.qs || []).map(q => ({text:q[0], choices:q[1], answer:q[1][q[2]], hint:q[3], passage:lesson.p || ''}));
      if (questions.length) pool.push({id, label:skill[0].toUpperCase() + skill.slice(1) + ' · ' + (lesson.t || lesson.title), questions});
    }
  }
  return {topics:pool.map(({id,label}) => ({id,label})), question:id => normalise(sample(pool.find(t => t.id === id).questions), id)};
}
export function makeHomework(bank, topicIds, count) {
  if (![10,20].includes(count) || !topicIds.length || topicIds.some(id => !bank.topics.some(t => t.id === id))) throw new Error('Choose at least one available topic.');
  const questions = [], seen = new Set(); let attempts = 0;
  // Cycle through the chosen topics so every selected topic is represented.
  while (questions.length < count && attempts++ < count * 35) {
    const id = topicIds[questions.length % topicIds.length];
    let question;
    try { question = bank.question(id); } catch (error) { if (attempts >= count * 35) throw error; continue; }
    const key = JSON.stringify([question.text.trim().toLowerCase(), question.passage.trim(), question.choices.map(choiceKey).sort(), choiceKey(question.choices[question.answer])]);
    if (seen.has(key) && attempts < count * 15) continue;
    seen.add(key); questions.push(question);
  }
  if (questions.length !== count) throw new Error('Could not prepare this question set. Please try again.');
  return shuffle(questions);
}
