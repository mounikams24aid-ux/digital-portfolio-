// ---- Priority queue demo (signature element) ----
const tasks = [
  { name: "Submit lab report", score: 0.62 },
  { name: "Fix login bug", score: 0.91 },
  { name: "Reply to client email", score: 0.47 },
  { name: "Prep quiz questions", score: 0.78 },
];

const queueEl = document.getElementById('queue');
const resortBtn = document.getElementById('resortBtn');

function renderQueue(list) {
  queueEl.innerHTML = '';
  list.forEach((t, i) => {
    const chip = document.createElement('div');
    chip.className = 'queue-chip';
    chip.innerHTML = `
      <span class="rank">${i + 1}</span>
      <span>${t.name}</span>
      <span class="score">${t.score.toFixed(2)}</span>
    `;
    queueEl.appendChild(chip);
  });
}

function sortedByScore() {
  return [...tasks].sort((a, b) => b.score - a.score);
}

renderQueue(sortedByScore());

resortBtn.addEventListener('click', () => {
  // simulate the model re-scoring tasks slightly, then re-ranking
  tasks.forEach(t => {
    const jitter = (Math.random() - 0.5) * 0.3;
    t.score = Math.min(0.98, Math.max(0.1, t.score + jitter));
  });
  renderQueue(sortedByScore());
});

// ---- Quiz ----
const quizData = [
  {
    q: "In supervised learning, what does the model learn from?",
    options: ["Labeled examples", "Random noise", "Unlabeled clusters only", "Nothing — it's hardcoded"],
    correct: 0,
  },
  {
    q: "What does clustering do that classification doesn't?",
    options: [
      "Requires labeled data",
      "Groups data without predefined categories",
      "Only works on images",
      "Predicts a single number",
    ],
    correct: 1,
  },
  {
    q: "A model scoring 90% on training data but 60% on new data is a sign of:",
    options: ["Underfitting", "Overfitting", "Perfect generalization", "A data leak in testing"],
    correct: 1,
  },
  {
    q: "Which library is commonly used for classical ML in Python?",
    options: ["React", "scikit-learn", "Flexbox", "MongoDB"],
    correct: 1,
  },
  {
    q: "Regression is best suited for predicting:",
    options: ["A category label", "A continuous number", "A cluster ID", "A boolean only"],
    correct: 1,
  },
];

let current = 0;
let answered = false;

const qEl = document.getElementById('quizQuestion');
const optsEl = document.getElementById('quizOptions');
const progEl = document.getElementById('quizProgress');
const fbEl = document.getElementById('quizFeedback');

function loadQuestion() {
  answered = false;
  fbEl.textContent = '';
  const item = quizData[current];
  progEl.textContent = `Question ${current + 1} of ${quizData.length}`;
  qEl.textContent = item.q;
  optsEl.innerHTML = '';
  item.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option';
    btn.textContent = opt;
    btn.addEventListener('click', () => selectAnswer(idx, btn));
    optsEl.appendChild(btn);
  });
}

function selectAnswer(idx, btn) {
  if (answered) return;
  answered = true;
  const item = quizData[current];
  const allBtns = optsEl.querySelectorAll('.quiz-option');
  allBtns.forEach((b, i) => {
    if (i === item.correct) b.classList.add('correct');
    else if (i === idx) b.classList.add('incorrect');
  });
  fbEl.textContent = idx === item.correct ? "Correct." : "Not quite — correct answer highlighted.";
  setTimeout(() => {
    current = (current + 1) % quizData.length;
    loadQuestion();
  }, 1400);
}

loadQuestion();
