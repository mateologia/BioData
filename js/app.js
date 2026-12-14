import { questions as questionsMod1 } from './questions_mod1.js';
import { questionsMod2 } from './questions_mod2.js';
import { questionsMod3 } from './questions_mod3.js';
import { guideData } from './guide_data.js';
import { initTheme } from './theme.js';

const questionBanks = {
    mod1: questionsMod1,
    mod2: questionsMod2,
    mod3: questionsMod3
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
        guide: document.getElementById('guide-screen'),
        quiz: document.getElementById('quiz-screen'),
        result: document.getElementById('result-screen')
    },
    guideCardsContainer: document.getElementById('guide-cards-container'),
    guideModal: document.getElementById('guide-modal'),
    guideModalContainer: document.getElementById('guide-modal-container'),
    closeGuideModalBtn: document.getElementById('close-guide-modal-btn'),
    questionText: document.getElementById('question-text'),
    questionCode: document.getElementById('question-code'),
    plotWrapper: document.getElementById('plot-wrapper'),
    questionPlot: document.getElementById('question-plot'),
    plotModal: document.getElementById('plot-modal'),
    modalPlotImg: document.getElementById('modal-plot-img'),
    closeModalBtn: document.getElementById('close-modal-btn'),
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

function renderGuideCards(targetContainer, filter = 'all') {
    const filtered = filter === 'all'
        ? guideData
        : guideData.filter(item => item.category === filter);

    targetContainer.innerHTML = filtered.map(item => `
        <article class="guide-item-card">
            <div class="guide-item-header">
                <h3>${item.title}</h3>
                <span class="guide-tag">${item.tag}</span>
            </div>
            <p>${item.description}</p>
        </article>
    `).join('');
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

    // Renderiza bloco de código apenas se a questão tiver 'code'
    if (q.code) {
        dom.questionCode.textContent = q.code;
        dom.questionCode.hidden = false;
    } else {
        dom.questionCode.textContent = '';
        dom.questionCode.hidden = true;
    }

    // Renderiza gráfico apenas se a questão tiver 'image'
    if (q.image) {
        dom.questionPlot.src = q.image;
        dom.plotWrapper.hidden = false;
    } else {
        dom.plotWrapper.hidden = true;
        dom.questionPlot.removeAttribute('src');
    }
    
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
    
    const numericGrade = (state.score / total) * 10;
    dom.finalGrade.textContent = `Nota: ${numericGrade.toFixed(1)} / 10`;

    const successMessages = {
        mod1: "Excelente! Você dominou alinhamento, genomas e RNA-Seq.",
        mod2: "Excelente! Você dominou scRNA-seq e Docking Molecular.",
        mod3: "Excelente! Você dominou a interpretação de código e gráficos de Bioinformática."
    };
    
    if (numericGrade >= 8.0) {
        dom.feedbackMsg.textContent = successMessages[state.currentModule] || "Excelente desempenho!";
        dom.finalGrade.style.color = "#48bb78";
    } else if (numericGrade >= 5.0) {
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

    // Navegação do Guia de Gráficos
    document.getElementById('btn-open-guide').addEventListener('click', () => {
        renderGuideCards(dom.guideCardsContainer, 'all');
        switchScreen('guide');
    });

    document.getElementById('btn-guide-back').addEventListener('click', () => {
        switchScreen('start');
    });

    document.querySelectorAll('.filter-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            renderGuideCards(dom.guideCardsContainer, chip.dataset.filter);
        });
    });

    // Consulta rápida do Guia dentro do Quiz
    document.getElementById('btn-quiz-guide').addEventListener('click', () => {
        renderGuideCards(dom.guideModalContainer, 'all');
        dom.guideModal.showModal();
    });

    dom.closeGuideModalBtn.addEventListener('click', () => dom.guideModal.close());
    dom.guideModal.addEventListener('click', (e) => {
        if (e.target === dom.guideModal) dom.guideModal.close();
    });

    // Navegação do Quiz e Resultados
    document.getElementById('btn-back-menu').addEventListener('click', () => switchScreen('start'));
    document.getElementById('btn-result-menu').addEventListener('click', () => switchScreen('start'));
    document.getElementById('next-btn').addEventListener('click', nextQuestion);
    document.getElementById('btn-restart').addEventListener('click', () => {
        startGame(state.currentModule, state.currentMode);
    });

    // Zoom nos gráficos
    dom.questionPlot.addEventListener('click', () => {
        if (!dom.questionPlot.src) return;
        dom.modalPlotImg.src = dom.questionPlot.src;
        dom.plotModal.showModal();
    });

    dom.closeModalBtn.addEventListener('click', () => dom.plotModal.close());
    dom.plotModal.addEventListener('click', (e) => {
        if (e.target === dom.plotModal) dom.plotModal.close();
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    bindEvents();
});
