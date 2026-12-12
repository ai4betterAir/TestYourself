(() => {
  const api = window.SKILLUP_VOCAB_API;
  const extra = window.SKILLUP_VOCAB_EXTRA_API;
  const $ = id => document.getElementById(id);
  const panel = $('practice');
  const grid = $('vocabGrid');
  if (!api?.skills?.length || !panel || !grid) return;
  const cards = [...grid.querySelectorAll('.skill-card')];
  const baseCards = cards.filter(card => !card.dataset.extra);
  if (baseCards.length !== api.skills.length) return;
  const oldSections = [...panel.querySelectorAll('.vocab-progress, .vocab-question, .word-coach')];
  const batch = document.createElement('div');
  batch.className = 'six-question-batch';
  const help = document.createElement('p');
  help.className = 'six-question-help';
  help.textContent = 'Answer all six questions below. Each answer gives immediate feedback.';
  const host = document.createElement('div');
  host.id = 'sixQuestionSet';
  host.className = 'six-question-set';
  const summary = document.createElement('p');
  summary.id = 'sixQuestionSummary';
  summary.className = 'six-question-summary';
  summary.setAttribute('role', 'status');
  summary.setAttribute('aria-live', 'polite');
  const next = document.createElement('button');
  next.type = 'button';
  next.className = 'vbtn secondary';
  next.textContent = '↻ New set of 6';
  batch.append(help, host, summary, next);
  let active = cards.find(card => card.classList.contains('active')) || baseCards[0];

  function render() {
    const extraId = active.dataset.extra;
    const skill = api.skills[baseCards.indexOf(active)];
    const title = extraId ? active.querySelector('strong').textContent : skill[2];
    const generate = extraId ? () => extra.makeQuestion(extraId) : () => api.makeQuestion(skill[0]);
    const questions = Array.from({length:6}, generate).map(q => ({
      prompt: String(q.q), answer: String(q.a), choices: [...new Set(q.c.map(String))], tip: q.tip || ''
    }));
    if (questions.some(q => q.choices.length < 2 || !q.choices.includes(q.answer))) throw new Error('Invalid Vocabulary question');
    const fragment = document.createDocumentFragment();
    let answered = 0, score = 0;
    questions.forEach((q, index) => {
      const card = document.createElement('article');
      card.className = 'six-question-card';
      const number = document.createElement('span');
      number.className = 'six-question-number';
      number.textContent = 'QUESTION ' + (index + 1) + ' OF 6';
      const heading = document.createElement('h3');
      heading.textContent = q.prompt;
      const answers = document.createElement('div');
      answers.className = 'six-answers';
      const feedback = document.createElement('p');
      feedback.className = 'six-question-feedback';
      feedback.setAttribute('role', 'status');
      feedback.setAttribute('aria-live', 'polite');
      let done = false;
      q.choices.forEach(choice => {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = choice;
        button.onclick = () => {
          if (done) return;
          done = true;
          answered++;
          if (choice === q.answer) {
            score++;
            button.classList.add('correct');
            feedback.textContent = '✓ Correct! Great word work.';
          } else {
            button.classList.add('wrong');
            answers.children[q.choices.indexOf(q.answer)].classList.add('correct');
            feedback.textContent = 'Not quite. The best answer is “' + q.answer + '”. ' + q.tip;
          }
          [...answers.children].forEach(item => { item.disabled = true; });
          summary.textContent = answered === 6 ? 'Set complete: ' + score + ' / 6 correct.' : answered + ' of 6 questions answered.';
        };
        answers.appendChild(button);
      });
      card.append(number, heading, answers, feedback);
      fragment.appendChild(card);
    });
    host.replaceChildren(fragment);
    summary.textContent = '0 of 6 questions answered.';
    $('skillTag').textContent = title.toUpperCase();
    $('practiceTitle').textContent = title + ' Challenge';
  }

  // Retain the original controls in the DOM for the existing course generators.
  // Only switch the visible layout after the first batch renders successfully.
  try { render(); } catch (error) { console.error('Vocabulary batch unavailable', error); return; }
  panel.appendChild(batch);
  panel.classList.add('six-question-enabled');
  function refresh() {
    try { render(); }
    catch (error) { console.error('Vocabulary batch unavailable', error); summary.textContent = 'Could not create a new set. Please try again.'; }
  }
  cards.forEach(card => card.addEventListener('click', () => {
    if (card.dataset.extra && !extra) return;
    active = card;
    cards.forEach(item => item.classList.toggle('active', item === card));
    refresh();
  }));
  $('levelSelect').addEventListener('change', refresh);
  next.addEventListener('click', refresh);
  const random = $('randomStart');
  if (random) random.onclick = () => baseCards[Math.floor(Math.random() * baseCards.length)].click();
})();
