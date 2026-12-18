// BilsemKolay App Logic

let currentClass = null;
let currentCategory = null;
let currentQuestions = [];
let currentIndex = 0;
let score = 0;
let veliMode = false;
let answered = false;

// --------------- Navigation ---------------
function goHome() {
  showScreen('homeScreen');
  currentClass = null;
  currentCategory = null;
}

function selectClass(classNum) {
  currentClass = classNum;
  document.getElementById('categoryTitle').textContent = `${classNum}. Sınıf - Soru Tipleri`;
  renderCategories();
  showScreen('categoryScreen');
}

function backToCategories() {
  showScreen('categoryScreen');
  // Reset quiz state
  document.getElementById('resultScreen').classList.add('hidden');
  document.getElementById('feedbackBox').classList.add('hidden');
  document.querySelector('.question-card').style.display = 'block';
}

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

// --------------- Categories ---------------
function renderCategories() {
  const list = document.getElementById('categoryList');
  list.innerHTML = '';

  const cats = getCategoriesForClass(currentClass);
  cats.forEach(key => {
    const cat = CATEGORIES[key];
    const count = (QUESTIONS[currentClass][key] || []).length;
    const card = document.createElement('div');
    card.className = 'category-card';
    card.onclick = () => startQuiz(key);
    card.innerHTML = `
      <div class="category-icon">${cat.icon}</div>
      <h3>${cat.name}</h3>
      <p>${cat.desc}</p>
      <p style="margin-top:8px;font-weight:700;color:var(--primary)">${count} soru</p>
    `;
    list.appendChild(card);
  });
}

// --------------- Quiz ---------------
function startQuiz(categoryKey) {
  currentCategory = categoryKey;
  currentQuestions = [...(QUESTIONS[currentClass][categoryKey] || [])];
  // Shuffle for variety
  shuffleArray(currentQuestions);
  currentIndex = 0;
  score = 0;
  answered = false;

  document.getElementById('resultScreen').classList.add('hidden');
  document.getElementById('feedbackBox').classList.add('hidden');
  document.querySelector('.question-card').style.display = 'block';

  showScreen('quizScreen');
  renderQuestion();
}

function renderQuestion() {
  if (currentIndex >= currentQuestions.length) {
    showResult();
    return;
  }

  const q = currentQuestions[currentIndex];
  answered = false;

  document.getElementById('questionType').textContent = CATEGORIES[currentCategory].name;
  document.getElementById('questionText').textContent = q.text;
  document.getElementById('questionVisual').innerHTML = q.visual || '';

  const optionsContainer = document.getElementById('optionsContainer');
  optionsContainer.innerHTML = '';

  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.innerHTML = opt;
    btn.onclick = () => selectOption(i);
    optionsContainer.appendChild(btn);
  });

  // Progress
  const total = currentQuestions.length;
  document.getElementById('progressText').textContent = `${currentIndex + 1} / ${total}`;
  document.getElementById('progressFill').style.width = `${((currentIndex) / total) * 100}%`;

  document.getElementById('feedbackBox').classList.add('hidden');
}

function selectOption(selectedIndex) {
  if (answered) return;
  answered = true;

  const q = currentQuestions[currentIndex];
  const buttons = document.querySelectorAll('.option-btn');

  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.correct) {
      btn.classList.add('correct');
    } else if (i === selectedIndex) {
      btn.classList.add('wrong');
    }
  });

  const isCorrect = selectedIndex === q.correct;
  if (isCorrect) score++;

  // Feedback
  const feedbackBox = document.getElementById('feedbackBox');
  const icon = document.getElementById('feedbackIcon');
  const text = document.getElementById('feedbackText');
  const explanationBox = document.getElementById('explanationBox');
  const explanationText = document.getElementById('explanationText');

  if (isCorrect) {
    icon.textContent = '✅';
    text.textContent = 'Harika! Doğru cevap!';
    text.style.color = 'var(--success)';
  } else {
    icon.textContent = '❌';
    text.textContent = 'Bu sefer olmadı. Doğru cevap işaretlendi.';
    text.style.color = 'var(--error)';
  }

  // Veli mode explanation
  if (veliMode) {
    explanationText.innerHTML = `<strong>Çözüm:</strong> ${q.explanation}<br><br><strong>Veli İpucu:</strong> ${q.tip || ''}`;
    explanationBox.classList.remove('hidden');
  } else {
    explanationBox.classList.add('hidden');
  }

  feedbackBox.classList.remove('hidden');

  // Update progress fill fully for current
  const total = currentQuestions.length;
  document.getElementById('progressFill').style.width = `${((currentIndex + 1) / total) * 100}%`;
}

function nextQuestion() {
  currentIndex++;
  renderQuestion();
}

function showResult() {
  document.querySelector('.question-card').style.display = 'none';
  document.getElementById('feedbackBox').classList.add('hidden');

  const result = document.getElementById('resultScreen');
  result.classList.remove('hidden');
  document.getElementById('resultScore').textContent = 
    `${currentQuestions.length} sorudan ${score} tanesini doğru yaptın! 🌟`;
}

function restartQuiz() {
  startQuiz(currentCategory);
}

// --------------- Veli Mode ---------------
function toggleVeliMode() {
  veliMode = !veliMode;
  const btn = document.getElementById('veliToggle');
  if (veliMode) {
    btn.classList.add('active');
    btn.innerHTML = '<span>👨‍👩‍👧</span> Veli Modu Açık';
  } else {
    btn.classList.remove('active');
    btn.innerHTML = '<span>👨‍👩‍👧</span> Veli Modu';
  }
}

// --------------- Helpers ---------------
function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  // Nothing special needed, home is default
});
