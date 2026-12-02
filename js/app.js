import { questions as questionsMod1 } from './questions_mod1.js';
import { questionsMod2 } from './questions_mod2.js';
import { initTheme } from './theme.js';

const questionBanks = {
    mod1: questionsMod1,
    mod2: questionsMod2
};

// Estado da Aplicação
const state = {
    currentModule: 'mod1',
    currentQuestions: [],
    currentQuestionIndex: 0,
    score: 0,
    currentMode: 'random'
};

// Elementos do DOM
const dom = {
    screens: {
        start: document.getElementById('start-screen'),
        quiz: document.getElementById('quiz-screen'),
        result: document.getElementById('result-screen')
    },
    questionText: document.getElementById('question-text'),
    optionsContainer: document.getElementById('options-container'),
    progressBar: document.getElementById('progress-bar'),
    questionCounter: document.getElementById('question-counter'),
    scoreCounter: document.getElementById('score-counter'),
    finalScore: document.getElementById('final-score'),
    finalGrade: document.getElementById('final-grade'),
    feedbackMsg: document.getElementById('feedback-msg'),
    justificationContainer: document.getElementById('justification-container'),
    justificationTitle: document.getElementById('justification-title'),
    justificationText: document.getElementById('justification-text'),
    nextBtnContainer: document.getElementById('next-btn-container')
};

function shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function switchScreen(screenName) {
    Object.values(dom.screens).forEach(screen => screen.classList.remove('active'));
    dom.screens[screenName].classList.add('active');
}

function startGame(moduleKey, mode) {
    state.currentModule = moduleKey || state.currentModule;
    state.currentMode = mode || state.currentMode;

    const selectedBank = questionBanks[state.currentModule];
    state.currentQuestions = state.currentMode === 'sequential' 
        ? [...selectedBank] 
        : shuffleArray(selectedBank);
    
    state.currentQuestionIndex = 0;
    state.score = 0;
    
    switchScreen('quiz');
    loadQuestion();
}

function loadQuestion() {
    const q = state.currentQuestions[state.currentQuestionIndex];
    const total = state.currentQuestions.length;
    
    dom.questionText.textContent = q.question;
    dom.progressBar.style.width = `${(state.currentQuestionIndex / total) * 100}%`;
    dom.questionCounter.textContent = `Questão ${state.currentQuestionIndex + 1} / ${total}`;
    dom.scoreCounter.textContent = `Acertos: ${state.score}`;
    
    dom.optionsContainer.innerHTML = '';
    dom.justificationContainer.classList.remove('show');
    dom.nextBtnContainer.classList.remove('show');
    
    const originalCorrectText = q.options[q.answer];
    const shuffledOptions = shuffleArray(q.options);
    const newCorrectIndex = shuffledOptions.indexOf(originalCorrectText);

    shuffledOptions.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.classList.add('option-btn');
        btn.textContent = opt;
        btn.addEventListener('click', () => handleOptionSelect(index, btn, newCorrectIndex));
        dom.optionsContainer.appendChild(btn);
    });
}

function handleOptionSelect(selectedIndex, buttonClicked, correctIndex) {
    const buttons = dom.optionsContainer.querySelectorAll('.option-btn');
    buttons.forEach(btn => btn.disabled = true);

    const isCorrect = selectedIndex === correctIndex;
    
    if (isCorrect) {
        buttonClicked.classList.add('correct');
        state.score++;
        dom.scoreCounter.textContent = `Acertos: ${state.score}`;
        dom.justificationTitle.textContent = "✅ Correto!";
        dom.justificationTitle.style.color = "var(--correct-text)";
    } else {
        buttonClicked.classList.add('wrong');
        buttons[correctIndex].classList.add('correct');
        dom.justificationTitle.textContent = "❌ Incorreto";
        dom.justificationTitle.style.color = "var(--wrong-text)";
    }

    const q = state.currentQuestions[state.currentQuestionIndex];
    dom.justificationText.textContent = q.justification;
    dom.justificationContainer.classList.add('show');
    dom.nextBtnContainer.classList.add('show');
}

function nextQuestion() {
    state.currentQuestionIndex++;
    if (state.currentQuestionIndex < state.currentQuestions.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    switchScreen('result');
    dom.progressBar.style.width = '100%';
    
    const total = state.currentQuestions.length;
    dom.finalScore.textContent = `${state.score} / ${total}`;
    
    const grade = ((state.score / total) * 10).toFixed(1);
    dom.finalGrade.textContent = `Nota: ${grade} / 10`;
    
    if (state.score >= 25) {
        dom.feedbackMsg.textContent = state.currentModule === 'mod1'
            ? "Excelente! Você dominou alinhamento, genomas e RNA-Seq."
            : "Excelente! Você dominou scRNA-seq e Docking Molecular.";
        dom.finalGrade.style.color = "#48bb78";
    } else if (state.score >= 15) {
        dom.feedbackMsg.textContent = "Muito bom! Continue praticando os conceitos para fixá-los de vez.";
        dom.finalGrade.style.color = "#ecc94b";
    } else {
        dom.feedbackMsg.textContent = "Continue tentando! A repetição é a chave do aprendizado.";
        dom.finalGrade.style.color = "#f56565";
    }
}

// Registro de Eventos e Inicialização
function bindEvents() {
    document.querySelectorAll('[data-mode]').forEach(btn => {
        btn.addEventListener('click', () => {
            startGame(btn.dataset.module, btn.dataset.mode);
        });
    });

    document.getElementById('btn-back-menu').addEventListener('click', () => switchScreen('start'));
    document.getElementById('btn-result-menu').addEventListener('click', () => switchScreen('start'));
    document.getElementById('next-btn').addEventListener('click', nextQuestion);
    document.getElementById('btn-restart').addEventListener('click', () => {
        startGame(state.currentModule, state.currentMode);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    bindEvents();
});