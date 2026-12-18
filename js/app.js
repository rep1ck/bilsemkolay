// BilsemKolay App Logic

let currentClass = null;
let currentCategory = null;
let currentQuestions = [];
let currentIndex = 0;
let score = 0;
let veliMode = false;
let answered = false;
let isTestMode = false;
let currentTestNum = null;

// --------------- Navigation ---------------
function goHome() {
  showScreen('homeScreen');
  currentClass = null;
  currentCategory = null;
  isTestMode = false;
}

function selectClass(classNum) {
  currentClass = classNum;
  document.getElementById('categoryTitle').textContent = `${classNum}. Sınıf`;
  showUnits();
  renderCategories();
  renderTests();
  showScreen('categoryScreen');
}

function backToCategories() {
  showScreen('categoryScreen');
  document.getElementById('resultScreen').classList.add('hidden');
  document.getElementById('feedbackBox').classList.add('hidden');
  document.querySelector('.question-card').style.display = 'block';
  isTestMode = false;
}

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function showUnits() {
  document.getElementById('tabUnits').classList.add('active');
  document.getElementById('tabTests').classList.remove('active');
  document.getElementById('categoryList').classList.remove('hidden');
  document.getElementById('testList').classList.add('hidden');
}

function showTests() {
  document.getElementById('tabTests').classList.add('active');
  document.getElementById('tabUnits').classList.remove('active');
  document.getElementById('categoryList').classList.add('hidden');
  document.getElementById('testList').classList.remove('hidden');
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

// --------------- Hazır Testler ---------------
function renderTests() {
  const list = document.getElementById('testList');
  list.innerHTML = '';

  for (let i = 1; i <= 10; i++) {
    const card = document.createElement('div');
    card.className = 'category-card test-card';
    card.onclick = () => startTest(i);
    card.innerHTML = `
      <div class="category-icon">📝</div>
      <h3>Deneme ${i}</h3>
      <p>Karışık soru tipleri</p>
      <p style="margin-top:8px;font-weight:700;color:#d97706">12 soru</p>
    `;
    list.appendChild(card);
  }
}

function startTest(testNum) {
  isTestMode = true;
  currentTestNum = testNum;
  currentCategory = 'test';
  
  // Tüm kategorilerden soruları topla
  const allQs = [];
  const cats = getCategoriesForClass(currentClass);
  cats.forEach(key => {
    const qs = QUESTIONS[currentClass][key] || [];
    qs.forEach(q => allQs.push({...q, _cat: key}));
  });

  // Karıştır ve 12 soru al (mümkünse)
  shuffleArray(allQs);
  currentQuestions = allQs.slice(0, Math.min(12, allQs.length));
  
  // Test numarasına göre biraz farklı başlangıç (tekrar edilebilirlik için seed benzeri)
  if (testNum > 1 && allQs.length > 12) {
    const offset = (testNum - 1) * 3 % Math.max(1, allQs.length - 12);
    currentQuestions = allQs.slice(offset, offset + 12);
    if (currentQuestions.length < 12) {
      currentQuestions = currentQuestions.concat(allQs.slice(0, 12 - currentQuestions.length));
    }
  }

  currentIndex = 0;
  score = 0;
  answered = false;

  document.getElementById('resultScreen').classList.add('hidden');
  document.getElementById('feedbackBox').classList.add('hidden');
  document.querySelector('.question-card').style.display = 'block';

  showScreen('quizScreen');
  renderQuestion();
}

// --------------- Quiz ---------------
function startQuiz(categoryKey) {
  isTestMode = false;
  currentCategory = categoryKey;
  currentQuestions = [...(QUESTIONS[currentClass][categoryKey] || [])];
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

  const typeName = isTestMode 
    ? (CATEGORIES[q._cat] ? CATEGORIES[q._cat].name : 'Karışık') 
    : CATEGORIES[currentCategory].name;

  document.getElementById('questionType').textContent = typeName;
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

  const total = currentQuestions.length;
  document.getElementById('progressText').textContent = `${currentIndex + 1} / ${total}`;
  document.getElementById('progressFill').style.width = `${(currentIndex / total) * 100}%`;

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

  if (veliMode) {
    explanationText.innerHTML = `<strong>Çözüm:</strong> ${q.explanation}<br><br><strong>Veli İpucu:</strong> ${q.tip || ''}`;
    explanationBox.classList.remove('hidden');
  } else {
    explanationBox.classList.add('hidden');
  }

  feedbackBox.classList.remove('hidden');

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
  
  const total = currentQuestions.length;
  const pct = Math.round((score / total) * 100);
  let message = `${total} sorudan ${score} tanesini doğru yaptın! (${pct}%) 🌟`;
  
  if (isTestMode) {
    message = `Deneme ${currentTestNum} tamamlandı!<br>${message}`;
  }
  
  document.getElementById('resultScore').innerHTML = message;
}

function restartQuiz() {
  if (isTestMode) {
    startTest(currentTestNum);
  } else {
    startQuiz(currentCategory);
  }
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

document.addEventListener('DOMContentLoaded', () => {});
