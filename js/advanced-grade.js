(() => {
  const byId = id => document.getElementById(id);
  const requested = new URLSearchParams(location.search).get('year');
  const grade = ['3','4','5','6'].includes(requested) ? requested : '4';
  const level = grade === '3' || grade === '4' ? 'oc' : grade;
  const maths = [];
  if (grade === '3' || grade === '5') {
    maths.push({topics: TY_YEARS345.topics[grade], question: id => TY_YEARS345.question(grade,id)});
  }
  if (grade === '4') maths.push(TY_YEAR4);
  if (grade === '5') maths.push(TY_YEAR5_TESTS);
  if (grade === '6') maths.push(TY_YEAR6);
  if (grade === '5' || grade === '6') maths.push(SKILLUP_MR_EXTRA);
  const subjects = {'Maths': maths, 'Reading': [SKILLUP_READING], 'Thinking skills': [SKILLUP_THINKING], 'Writing vocabulary': [SKILLUP_WRITING_VOCAB]};
  byId('heading').textContent = 'Grade ' + grade + ' advanced practice';
  byId('back').href = 'learning.html?year=' + grade;
  const subject = byId('subject'), topic = byId('topic');
  let questions = [];
  function render() {
    const q = questions[topic.selectedIndex]();
    const marker = '\n\nQUESTION\n';
    const parts = q.text.split(marker);
    byId('passage').textContent = q.passage || (parts.length > 1 ? parts[0] : '');
    byId('question').textContent = parts.at(-1);
    const image = byId('diagram');
    image.hidden = !q.image;
    if (q.image) { image.src = q.image; image.alt = q.imageAlt || 'Question diagram'; }
    const answers = byId('answers'), feedback = byId('feedback');
    answers.replaceChildren(); feedback.textContent = '';
    for (const choice of q.choices) {
      const button = document.createElement('button');
      button.textContent = choice;
      button.onclick = () => {
        const correct = String(choice) === String(q.answer);
        feedback.dataset.correct = String(correct);
        feedback.textContent = (correct ? 'Correct! ' : 'Correct answer: ' + q.answer + '. ') + (q.explanation || q.tip || '');
        for (const option of answers.children) option.disabled = true;
      };
      answers.append(button);
    }
  }
  function loadTopics() {
    questions = []; topic.replaceChildren();
    for (const bank of subjects[subject.value]) {
      for (const [id, , title] of bank.topics) {
        topic.add(new Option(title)); questions.push(() => bank.question(id, level));
      }
    }
    const sample = window.advancedSamples[subject.value];
    if (sample && grade === '4') {
      topic.add(new Option('Worked challenge')); questions.push(() => sample);
    }
    render();
  }
  Object.keys(subjects).forEach(name => subject.add(new Option(name)));
  subject.onchange = loadTopics; topic.onchange = render; byId('next').onclick = render;
  loadTopics();
})();
