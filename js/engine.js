let currentQuestions = [];
let currentModeKey = '';
let currentModeTitle = '';
let currentQuestionIndex = 0;
let score = 0;
let correctCount = 0;
let wrongQuestions = [];

// Rastreamento para conquistas
let currentStreak = 0;

let activeShuffledOptions = [];
let activeCorrectIndex = -1;

const QUESTION_TIME_LIMIT = 60;
let timeLeft = QUESTION_TIME_LIMIT;
let timerInterval = null;

function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function startQuiz(modeKey) {
  const config = MODES_CONFIG[modeKey];
  if (!config || !questionDatabase[modeKey]) return;

  currentModeKey = modeKey;
  currentQuestions = [...questionDatabase[modeKey]];
  currentModeTitle = config.title;

  currentQuestionIndex = 0;
  score = 0;
  correctCount = 0;
  currentStreak = 0;
  wrongQuestions = [];
  document.getElementById('hud-mode').innerText = currentModeTitle;

  showScreen('screen-quiz');
  loadQuestion();
}

function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(screenId).classList.add('active');
}

function startTimer() {
  clearInterval(timerInterval);
  timeLeft = QUESTION_TIME_LIMIT;
  updateTimerDisplay();

  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimerDisplay();

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      handleTimeOut();
    }
  }, 1000);
}

function stopTimer() {
  clearInterval(timerInterval);
}

function updateTimerDisplay() {
  const timerBadge = document.getElementById('hud-timer');
  const timerBar = document.getElementById('timer-bar');

  timerBadge.innerText = `⏱ ${timeLeft}s`;
  const percentage = (timeLeft / QUESTION_TIME_LIMIT) * 100;
  timerBar.style.width = `${percentage}%`;

  if (timeLeft <= 10) {
    timerBadge.classList.add('timer-urgent');
    timerBar.style.backgroundColor = 'var(--error)';
  } else if (timeLeft <= 25) {
    timerBadge.classList.remove('timer-urgent');
    timerBar.style.backgroundColor = 'var(--warning)';
  } else {
    timerBadge.classList.remove('timer-urgent');
    timerBar.style.backgroundColor = 'var(--accent)';
  }
}

function handleTimeOut() {
  unlockAchievement("inicio_jornada");
  currentStreak = 0; // Quebra o combo

  const qData = currentQuestions[currentQuestionIndex];
  const buttons = document.querySelectorAll('.opt-btn');
  const feedback = document.getElementById('feedback');

  buttons.forEach(btn => btn.disabled = true);
  buttons[activeCorrectIndex].classList.add('correct');

  wrongQuestions.push({
    question: qData.q,
    userAnswer: "Tempo Esgotado (Nenhuma selecionada)",
    correctAnswer: activeShuffledOptions[activeCorrectIndex],
    explanation: qData.explanation
  });

  feedback.className = 'feedback-box wrong';
  feedback.style.display = 'block';
  feedback.innerHTML = `<strong>Tempo Esgotado! ⏱</strong> A resposta correta era: "${activeShuffledOptions[activeCorrectIndex]}". ${qData.explanation || ''}`;

  document.getElementById('btn-next').style.display = 'block';
}

function loadQuestion() {
  const qData = currentQuestions[currentQuestionIndex];
  document.getElementById('hud-progress').innerText = `Questão: ${currentQuestionIndex + 1}/${currentQuestions.length}`;
  document.getElementById('hud-score').innerText = `Pontos: ${score}`;
  document.getElementById('question-text').innerText = qData.q;

  const visualWrapper = document.getElementById('visual-wrapper');
  const visualGraphic = document.getElementById('visual-graphic');
  const visualCaption = document.getElementById('visual-caption');

  if (qData.visual && graphics[qData.visual]) {
    visualGraphic.innerHTML = graphics[qData.visual];
    visualCaption.innerText = qData.caption || '';
    visualWrapper.style.display = 'flex';
  } else {
    visualWrapper.style.display = 'none';
    visualGraphic.innerHTML = '';
  }

  const correctText = qData.options[qData.answer];
  activeShuffledOptions = shuffleArray(qData.options);
  activeCorrectIndex = activeShuffledOptions.indexOf(correctText);

  const optContainer = document.getElementById('options-container');
  optContainer.innerHTML = '';

  const feedback = document.getElementById('feedback');
  feedback.className = 'feedback-box';
  feedback.style.display = 'none';
  feedback.innerHTML = '';

  document.getElementById('btn-next').style.display = 'none';

  activeShuffledOptions.forEach((optText, idx) => {
    const btn = document.createElement('button');
    btn.className = 'opt-btn';
    btn.innerText = optText;
    btn.onclick = () => selectOption(idx);
    optContainer.appendChild(btn);
  });

  startTimer();
}

function selectOption(selectedIdx) {
  stopTimer();
  const timeSpent = QUESTION_TIME_LIMIT - timeLeft;

  // Conquista: Início da Jornada (primeira resposta)
  unlockAchievement("inicio_jornada");

  const qData = currentQuestions[currentQuestionIndex];
  const buttons = document.querySelectorAll('.opt-btn');
  const feedback = document.getElementById('feedback');

  buttons.forEach(btn => btn.disabled = true);

  if (selectedIdx === activeCorrectIndex) {
    const speedBonus = timeLeft * 2;
    const roundScore = 100 + speedBonus;
    score += roundScore;
    correctCount++;
    currentStreak++;

    // Conquista: Velocista (< 5 segundos)
    if (timeSpent < 5) {
      unlockAchievement("velocista");
    }

    // Conquista: SUPER COMBO (5 acertos seguidos)
    if (currentStreak >= 5) {
      unlockAchievement("super_combo");
    }

    buttons[selectedIdx].classList.add('correct');
    feedback.className = 'feedback-box correct';
    feedback.style.display = 'block';
    feedback.innerHTML = `<strong>Correto! (+${roundScore} pts)</strong> [Base: 100 + Velocidade: ${speedBonus} pts em ${timeSpent}s]. ${qData.explanation || ''}`;
  } else {
    currentStreak = 0; // Reseta o combo
    wrongQuestions.push({
      question: qData.q,
      userAnswer: activeShuffledOptions[selectedIdx],
      correctAnswer: activeShuffledOptions[activeCorrectIndex],
      explanation: qData.explanation
    });

    buttons[selectedIdx].classList.add('wrong');
    buttons[activeCorrectIndex].classList.add('correct');
    feedback.className = 'feedback-box wrong';
    feedback.style.display = 'block';
    feedback.innerHTML = `<strong>Incorreto! (0 pts)</strong> ${qData.explanation || ''}`;
  }

  document.getElementById('hud-score').innerText = `Pontos: ${score}`;
  document.getElementById('btn-next').style.display = 'block';
}

function nextQuestion() {
  currentQuestionIndex++;
  if (currentQuestionIndex < currentQuestions.length) {
    loadQuestion();
  } else {
    finishGame();
  }
}

function finishGame() {
  showScreen('screen-results');

  const total = currentQuestions.length;
  const percentage = Math.round((correctCount / total) * 100);

  document.getElementById('final-score').innerText = `${score} pts`;
  document.getElementById('final-correctness').innerText = `${correctCount} / ${total} acertos (${percentage}%)`;

  // Desbloqueia a conquista do modo atual se gabaritou
  if (correctCount === total && MODES_CONFIG[currentModeKey]) {
    unlockAchievement(MODES_CONFIG[currentModeKey].ach);
  }
  const ratio = correctCount / currentQuestions.length;
  let msg = '';
  if (ratio === 1) {
    msg = "Desempenho Genômico Perfeito! Você gabaritou todas as questões deste módulo!";
  } else if (ratio >= 0.7) {
    msg = "Excelente aproveitamento! Seu domínio conceitual e analítico está amplamente consolidado.";
  } else if (ratio >= 0.5) {
    msg = "Bom desempenho! Veja o painel de erros abaixo para reforçar os pontos onde ainda houve dúvida.";
  } else {
    msg = "Aproveite a revisão abaixo para fixar os conceitos e tente uma nova rodada!";
  }
  document.getElementById('final-message').innerText = msg;

  const reviewArea = document.getElementById('review-area');
  const reviewList = document.getElementById('review-list');
  reviewList.innerHTML = '';

  if (wrongQuestions.length > 0) {
    reviewArea.style.display = 'block';
    wrongQuestions.forEach((item, index) => {
      const itemDiv = document.createElement('div');
      itemDiv.className = 'review-item';
      itemDiv.innerHTML = `
        <div class="review-q">${index + 1}. ${item.question}</div>
        <div class="review-ans user"><strong>Sua resposta:</strong> ${item.userAnswer}</div>
        <div class="review-ans correct"><strong>Resposta correta:</strong> ${item.correctAnswer}</div>
        <div class="review-exp"><strong>Justificativa:</strong> ${item.explanation}</div>
      `;
      reviewList.appendChild(itemDiv);
    });
  } else {
    reviewArea.style.display = 'none';
  }
}

function returnToMenu() {
  stopTimer();
  updateMenuAchievementsCount();
  showScreen('screen-menu');
}