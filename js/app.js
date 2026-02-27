// ==================== MEDCERT PRO - MAIN APPLICATION ====================
// Complete SPA with adaptive learning engine, scoring system, and full functionality

// ==================== STATE MANAGEMENT ====================
const STATE = {
    currentScreen: 'welcome',
    selectedCertification: null,
    userData: null,
    examState: null,
    currentQuestion: 0,
    examQuestions: [],
    examAnswers: [],
    examMarked: [],
    examStartTime: null,
    timerInterval: null,
    charts: {},
    currentFlashcard: 0,
    filteredFlashcards: [],
    currentGlossaryFilter: ''
};

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    // Load user data from localStorage or create default
    STATE.userData = loadUserData();
    
    // Initialize theme
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
    
    // Check if user has selected certification
    if (STATE.userData.targetCertification) {
        STATE.selectedCertification = STATE.userData.targetCertification;
        navigateTo('dashboard');
    } else {
        navigateTo('welcome');
    }
    
    // Hide navbar on welcome screen
    updateNavbarVisibility();
}

function loadUserData() {
    const saved = localStorage.getItem('medcertUserData');
    if (saved) {
        return JSON.parse(saved);
    }
    
    // Default user data
    return {
        userName: 'MedCert Student',
        targetCertification: null,
        studyData: {
            'Anatomia_y_Fisiologia': { correct: 0, incorrect: 0, total: 0 },
            'Signos_Vitales': { correct: 0, incorrect: 0, total: 0 },
            'Farmacologia': { correct: 0, incorrect: 0, total: 0 },
            'Flebotomia': { correct: 0, incorrect: 0, total: 0 },
            'Administracion_Medica': { correct: 0, incorrect: 0, total: 0 },
            'Billing_y_Coding': { correct: 0, incorrect: 0, total: 0 }
        },
        weakAreas: [],
        streakDays: 0,
        bestStreak: 0,
        totalHours: 0,
        examHistory: [],
        lastStudyDate: null,
        flashcardMastery: {}
    };
}

function saveUserData() {
    localStorage.setItem('medcertUserData', JSON.stringify(STATE.userData));
}

// ==================== NAVIGATION ====================
function navigateTo(screen) {
    // Hide all screens
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    
    // Show target screen
    const targetScreen = document.getElementById(`${screen}-screen`);
    if (targetScreen) {
        targetScreen.classList.add('active');
        STATE.currentScreen = screen;
        
        // Update navbar active state
        document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
        
        // Initialize screen content
        switch(screen) {
            case 'welcome':
                updateNavbarVisibility();
                break;
            case 'dashboard':
                updateNavbarVisibility();
                loadDashboard();
                break;
            case 'blueprint':
                updateNavbarVisibility();
                loadBlueprint();
                break;
            case 'exam-config':
                updateNavbarVisibility();
                loadExamConfig();
                break;
            case 'exam':
                hideNavbar();
                renderExamQuestion();
                break;
            case 'results':
                hideNavbar();
                displayResults();
                break;
            case 'review':
                updateNavbarVisibility();
                loadReview();
                break;
            case 'study':
                updateNavbarVisibility();
                loadStudyModules();
                break;
            case 'flashcards':
                updateNavbarVisibility();
                loadFlashcards();
                break;
            case 'glossary':
                updateNavbarVisibility();
                loadGlossary();
                break;
            case 'profile':
                updateNavbarVisibility();
                loadProfile();
                break;
        }
        
        // Scroll to top
        window.scrollTo(0, 0);
    }
}

function updateNavbarVisibility() {
    const navbar = document.getElementById('navbar');
    if (STATE.currentScreen === 'welcome' || !STATE.selectedCertification) {
        navbar.style.display = 'none';
        document.querySelector('.main-content').style.marginTop = '0';
    } else {
        navbar.style.display = 'block';
        document.querySelector('.main-content').style.marginTop = 'var(--navbar-height)';
    }
}

function hideNavbar() {
    document.getElementById('navbar').style.display = 'none';
    document.querySelector('.main-content').style.marginTop = '0';
}

// ==================== THEME TOGGLE ====================
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
    
    // Redraw charts if they exist
    if (STATE.currentScreen === 'dashboard') {
        setTimeout(() => loadDashboard(), 100);
    }
}

function updateThemeIcon(theme) {
    const icon = document.querySelector('#themeToggle i');
    if (icon) {
        icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
}

// ==================== WELCOME SCREEN ====================
function selectCertification(cert) {
    STATE.selectedCertification = cert;
    STATE.userData.targetCertification = cert;
    saveUserData();
    navigateTo('dashboard');
}

// ==================== DASHBOARD ====================
function loadDashboard() {
    // Update user info
    document.getElementById('userName').textContent = STATE.userData.userName;
    document.getElementById('userCert').textContent = STATE.selectedCertification;
    
    // Calculate statistics
    const stats = calculateStatistics();
    
    // Update stat cards
    document.getElementById('totalQuestions').textContent = stats.totalQuestions;
    document.getElementById('accuracy').textContent = stats.accuracy + '%';
    document.getElementById('streak').textContent = stats.streak;
    document.getElementById('studyHours').textContent = stats.hours + 'h';
    
    // Load charts
    loadCategoryChart(stats.categoryData);
    loadDomainChart(stats.domainData);
    
    // Load weak areas
    loadWeakAreas();
    
    // Load progress modules
    loadProgressModules();
}

function calculateStatistics() {
    const studyData = STATE.userData.studyData;
    let totalCorrect = 0;
    let totalIncorrect = 0;
    let totalQuestions = 0;
    
    const categoryData = [];
    const domainData = [];
    
    Object.keys(studyData).forEach(category => {
        const data = studyData[category];
        totalCorrect += data.correct;
        totalIncorrect += data.incorrect;
        totalQuestions += data.total;
        
        if (data.total > 0) {
            const percentage = Math.round((data.correct / data.total) * 100);
            categoryData.push({
                category: DATA.categories.find(c => c.id === category)?.name || category,
                percentage: percentage,
                correct: data.correct,
                total: data.total
            });
            
            domainData.push({
                category: DATA.categories.find(c => c.id === category)?.name || category,
                value: data.total
            });
        }
    });
    
    const accuracy = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;
    
    return {
        totalQuestions,
        accuracy,
        streak: STATE.userData.streakDays,
        hours: STATE.userData.totalHours.toFixed(1),
        categoryData,
        domainData
    };
}

function loadCategoryChart(categoryData) {
    const ctx = document.getElementById('categoryChart');
    if (!ctx) return;
    
    // Destroy existing chart
    if (STATE.charts.category) {
        STATE.charts.category.destroy();
    }
    
    const labels = categoryData.map(d => d.category);
    const data = categoryData.map(d => d.percentage);
    
    STATE.charts.category = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Precisión (%)',
                data: data,
                backgroundColor: 'rgba(0, 180, 216, 0.7)',
                borderColor: 'rgba(0, 180, 216, 1)',
                borderWidth: 2,
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                }
            }
        }
    });
}

function loadDomainChart(domainData) {
    const ctx = document.getElementById('domainChart');
    if (!ctx) return;
    
    // Destroy existing chart
    if (STATE.charts.domain) {
        STATE.charts.domain.destroy();
    }
    
    const labels = domainData.map(d => d.category);
    const data = domainData.map(d => d.value);
    
    const colors = [
        'rgba(59, 130, 246, 0.7)',
        'rgba(239, 68, 68, 0.7)',
        'rgba(16, 185, 129, 0.7)',
        'rgba(245, 158, 11, 0.7)',
        'rgba(139, 92, 246, 0.7)',
        'rgba(236, 72, 153, 0.7)'
    ];
    
    STATE.charts.domain = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: colors,
                borderWidth: 2,
                borderColor: getComputedStyle(document.documentElement).getPropertyValue('--bg-primary')
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'right'
                }
            }
        }
    });
}

function loadWeakAreas() {
    const container = document.getElementById('weakAreas');
    if (!container) return;
    
    const weakAreas = identifyWeakAreas();
    
    if (weakAreas.length === 0) {
        container.innerHTML = '<p style="color: var(--text-secondary);">¡Excelente! No se han detectado áreas débiles. Continúa practicando.</p>';
        return;
    }
    
    container.innerHTML = weakAreas.map(area => `
        <div class="weak-area-badge">
            <i class="fas fa-exclamation-circle"></i>
            <span>${area.name} (${area.percentage}%)</span>
        </div>
    `).join('');
}

function identifyWeakAreas() {
    const studyData = STATE.userData.studyData;
    const weakAreas = [];
    
    Object.keys(studyData).forEach(category => {
        const data = studyData[category];
        if (data.total >= 5) { // Only consider if answered at least 5 questions
            const percentage = Math.round((data.correct / data.total) * 100);
            if (percentage < 70) {
                weakAreas.push({
                    id: category,
                    name: DATA.categories.find(c => c.id === category)?.name || category,
                    percentage: percentage
                });
            }
        }
    });
    
    return weakAreas.sort((a, b) => a.percentage - b.percentage);
}

function loadProgressModules() {
    const container = document.getElementById('progressModules');
    if (!container) return;
    
    const studyData = STATE.userData.studyData;
    
    container.innerHTML = DATA.categories.map(cat => {
        const data = studyData[cat.id] || { correct: 0, total: 0 };
        const percentage = data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0;
        
        return `
            <div class="progress-module" onclick="navigateTo('study')">
                <div class="module-icon">${cat.icon}</div>
                <div class="module-info">
                    <div class="module-name">${cat.name}</div>
                    <div class="progress-text">${data.correct}/${data.total} correctas (${percentage}%)</div>
                    <div class="progress-bar-container">
                        <div class="progress-bar-fill" style="width: ${percentage}%"></div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// ==================== BLUEPRINT ====================
function loadBlueprint() {
    showBlueprint(STATE.selectedCertification);
}

function showBlueprint(cert) {
    // Update active tab
    document.querySelectorAll('.blueprint-tab').forEach(tab => tab.classList.remove('active'));
    event?.target?.classList.add('active');
    
    const content = document.getElementById('blueprint-content');
    if (!content) return;
    
    const blueprint = DATA.blueprints[cert];
    if (!blueprint) return;
    
    content.innerHTML = blueprint.map(category => `
        <div class="blueprint-category">
            <div class="category-header">
                <div class="category-title">
                    <h3>${category.category}</h3>
                </div>
                <div class="category-percentage">${category.percentage}%</div>
            </div>
            <div class="subtopics">
                ${category.subtopics.map(topic => `
                    <div class="subtopic">
                        <i class="fas fa-check-circle"></i>
                        <span>${topic}</span>
                    </div>
                `).join('')}
            </div>
        </div>
    `).join('');
}

// ==================== EXAM CONFIGURATION ====================
function loadExamConfig() {
    // Populate category checkboxes
    const container = document.getElementById('categorySelection');
    if (!container) return;
    
    container.innerHTML = DATA.categories.map(cat => `
        <label class="checkbox-option">
            <input type="checkbox" value="${cat.id}" checked>
            <span>${cat.icon} ${cat.name}</span>
        </label>
    `).join('');
    
    // Update official count
    const officialCount = DATA.certifications[STATE.selectedCertification].questions;
    document.getElementById('officialCount').textContent = officialCount;
    document.getElementById('numQuestions').value = Math.min(20, officialCount);
}

function startExam() {
    // Get selected categories
    const selectedCategories = Array.from(document.querySelectorAll('#categorySelection input:checked'))
        .map(cb => cb.value);
    
    if (selectedCategories.length === 0) {
        alert('Por favor selecciona al menos una categoría');
        return;
    }
    
    // Get difficulty
    const difficulty = document.querySelector('input[name="difficulty"]:checked').value;
    
    // Get number of questions
    const numQuestions = parseInt(document.getElementById('numQuestions').value);
    
    // Get timed mode
    const timedMode = document.getElementById('timedMode').checked;
    
    // Filter questions
    let availableQuestions = DATA.questions.filter(q => 
        selectedCategories.includes(q.category) &&
        (difficulty === 'all' || q.difficulty === difficulty)
    );
    
    // Shuffle and select questions
    availableQuestions = shuffleArray(availableQuestions);
    STATE.examQuestions = availableQuestions.slice(0, Math.min(numQuestions, availableQuestions.length));
    
    if (STATE.examQuestions.length === 0) {
        alert('No hay preguntas disponibles con los filtros seleccionados');
        return;
    }
    
    // Initialize exam state
    STATE.currentQuestion = 0;
    STATE.examAnswers = new Array(STATE.examQuestions.length).fill(null);
    STATE.examMarked = new Array(STATE.examQuestions.length).fill(false);
    STATE.examStartTime = Date.now();
    STATE.examState = {
        timedMode: timedMode,
        timeLimit: timedMode ? DATA.certifications[STATE.selectedCertification].timeMinutes * 60 : null
    };
    
    // Start timer if timed mode
    if (timedMode) {
        startExamTimer();
    }
    
    navigateTo('exam');
}

function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// ==================== EXAM SCREEN ====================
function startExamTimer() {
    const timerDisplay = document.getElementById('timerDisplay');
    const timeLimit = STATE.examState.timeLimit;
    
    STATE.timerInterval = setInterval(() => {
        const elapsed = Math.floor((Date.now() - STATE.examStartTime) / 1000);
        const remaining = timeLimit - elapsed;
        
        if (remaining <= 0) {
            clearInterval(STATE.timerInterval);
            autoFinishExam();
            return;
        }
        
        const hours = Math.floor(remaining / 3600);
        const minutes = Math.floor((remaining % 3600) / 60);
        const seconds = remaining % 60;
        
        timerDisplay.textContent = 
            String(hours).padStart(2, '0') + ':' +
            String(minutes).padStart(2, '0') + ':' +
            String(seconds).padStart(2, '0');
        
        // Warning color when less than 5 minutes
        if (remaining < 300) {
            timerDisplay.parentElement.style.background = 'linear-gradient(135deg, #ef4444, #f59e0b)';
        }
    }, 1000);
}

function renderExamQuestion() {
    const question = STATE.examQuestions[STATE.currentQuestion];
    if (!question) return;
    
    // Update progress
    document.getElementById('currentQ').textContent = STATE.currentQuestion + 1;
    document.getElementById('totalQ').textContent = STATE.examQuestions.length;
    
    const progress = ((STATE.currentQuestion + 1) / STATE.examQuestions.length) * 100;
    document.getElementById('examProgressBar').style.width = progress + '%';
    
    // Render question tags
    document.getElementById('questionTags').innerHTML = `
        <span class="question-tag tag-category">${DATA.categories.find(c => c.id === question.category)?.name || question.category}</span>
        <span class="question-tag tag-difficulty ${question.difficulty}">${question.difficulty.toUpperCase()}</span>
    `;
    
    // Render question text
    document.getElementById('questionText').textContent = question.question;
    
    // Render options
    const optionsContainer = document.getElementById('questionOptions');
    optionsContainer.innerHTML = question.options.map((option, index) => {
        const isSelected = STATE.examAnswers[STATE.currentQuestion] === index;
        return `
            <div class="option ${isSelected ? 'selected' : ''}" onclick="selectOption(${index})">
                <div class="option-label">${String.fromCharCode(65 + index)}</div>
                <div class="option-text">${option}</div>
            </div>
        `;
    }).join('');
    
    // Update mark button
    const markText = document.getElementById('markText');
    markText.textContent = STATE.examMarked[STATE.currentQuestion] ? 'Marcada' : 'Marcar';
    
    // Update navigation buttons
    document.getElementById('prevBtn').disabled = STATE.currentQuestion === 0;
    document.getElementById('nextBtn').textContent = 
        STATE.currentQuestion === STATE.examQuestions.length - 1 ? 'Finalizar' : 'Siguiente';
    
    // Update question map
    renderQuestionMap();
}

function selectOption(index) {
    STATE.examAnswers[STATE.currentQuestion] = index;
    renderExamQuestion();
}

function markQuestion() {
    STATE.examMarked[STATE.currentQuestion] = !STATE.examMarked[STATE.currentQuestion];
    document.getElementById('markText').textContent = STATE.examMarked[STATE.currentQuestion] ? 'Marcada' : 'Marcar';
    renderQuestionMap();
}

function previousQuestion() {
    if (STATE.currentQuestion > 0) {
        STATE.currentQuestion--;
        renderExamQuestion();
    }
}

function nextQuestion() {
    if (STATE.currentQuestion < STATE.examQuestions.length - 1) {
        STATE.currentQuestion++;
        renderExamQuestion();
    } else {
        finishExam();
    }
}

function toggleQuestionMap() {
    document.getElementById('questionMap').classList.toggle('active');
}

function renderQuestionMap() {
    const mapGrid = document.getElementById('mapGrid');
    if (!mapGrid) return;
    
    mapGrid.innerHTML = STATE.examQuestions.map((q, index) => {
        const isAnswered = STATE.examAnswers[index] !== null;
        const isMarked = STATE.examMarked[index];
        const isCurrent = index === STATE.currentQuestion;
        
        let classes = 'map-item';
        if (isMarked) classes += ' marked';
        else if (isAnswered) classes += ' answered';
        if (isCurrent) classes += ' current';
        
        return `
            <div class="${classes}" onclick="jumpToQuestion(${index})">
                ${index + 1}
            </div>
        `;
    }).join('');
}

function jumpToQuestion(index) {
    STATE.currentQuestion = index;
    renderExamQuestion();
    toggleQuestionMap();
}

function finishExam() {
    // Check for unanswered questions
    const unanswered = STATE.examAnswers.filter(a => a === null).length;
    
    if (unanswered > 0) {
        const confirm = window.confirm(`Tienes ${unanswered} preguntas sin responder. ¿Deseas finalizar el examen de todos modos?`);
        if (!confirm) return;
    }
    
    // Stop timer
    if (STATE.timerInterval) {
        clearInterval(STATE.timerInterval);
    }
    
    // Calculate results
    calculateExamResults();
    
    // Navigate to results
    navigateTo('results');
}

function autoFinishExam() {
    alert('El tiempo ha terminado. El examen se finalizará automáticamente.');
    calculateExamResults();
    navigateTo('results');
}

// ==================== EXAM RESULTS ====================
function calculateExamResults() {
    let correctCount = 0;
    const categoryResults = {};
    
    STATE.examQuestions.forEach((question, index) => {
        const userAnswer = STATE.examAnswers[index];
        const isCorrect = userAnswer === question.correctAnswer;
        
        if (isCorrect) correctCount++;
        
        // Track by category
        if (!categoryResults[question.category]) {
            categoryResults[question.category] = { correct: 0, total: 0 };
        }
        categoryResults[question.category].total++;
        if (isCorrect) categoryResults[question.category].correct++;
        
        // Update user study data
        if (!STATE.userData.studyData[question.category]) {
            STATE.userData.studyData[question.category] = { correct: 0, incorrect: 0, total: 0 };
        }
        STATE.userData.studyData[question.category].total++;
        if (isCorrect) {
            STATE.userData.studyData[question.category].correct++;
        } else {
            STATE.userData.studyData[question.category].incorrect++;
        }
    });
    
    // Calculate scores
    const rawScore = correctCount / STATE.examQuestions.length;
    const scaledScore = Math.round(200 + (rawScore * 700));
    const percentageScore = Math.round(rawScore * 100);
    const passed = scaledScore >= DATA.certifications[STATE.selectedCertification].passingScore;
    
    // Calculate time
    const totalTime = Math.floor((Date.now() - STATE.examStartTime) / 1000);
    const hours = Math.floor(totalTime / 3600);
    const minutes = Math.floor((totalTime % 3600) / 60);
    const seconds = totalTime % 60;
    const timeString = String(hours).padStart(2, '0') + ':' + 
                      String(minutes).padStart(2, '0') + ':' + 
                      String(seconds).padStart(2, '0');
    
    // Save results
    STATE.examResults = {
        correctCount,
        totalQuestions: STATE.examQuestions.length,
        rawScore,
        scaledScore,
        percentageScore,
        passed,
        totalTime: timeString,
        categoryResults
    };
    
    // Update exam history
    STATE.userData.examHistory.unshift({
        date: new Date().toISOString(),
        score: scaledScore,
        percentage: percentageScore,
        passed: passed,
        questions: STATE.examQuestions.length
    });
    
    // Update streak
    updateStreak();
    
    // Update total hours (approximate)
    STATE.userData.totalHours += totalTime / 3600;
    
    saveUserData();
}

function updateStreak() {
    const today = new Date().toDateString();
    const lastStudy = STATE.userData.lastStudyDate;
    
    if (lastStudy === today) {
        // Already studied today
        return;
    }
    
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    
    if (lastStudy === yesterday.toDateString()) {
        // Consecutive day
        STATE.userData.streakDays++;
    } else if (lastStudy !== today) {
        // Streak broken
        STATE.userData.streakDays = 1;
    }
    
    if (STATE.userData.streakDays > STATE.userData.bestStreak) {
        STATE.userData.bestStreak = STATE.userData.streakDays;
    }
    
    STATE.userData.lastStudyDate = today;
}

function displayResults() {
    const results = STATE.examResults;
    
    // Update badge and title
    const badge = document.getElementById('resultsBadge');
    const title = document.getElementById('resultsTitle');
    const subtitle = document.getElementById('resultsSubtitle');
    
    if (results.passed) {
        badge.innerHTML = '<i class="fas fa-trophy"></i>';
        badge.classList.remove('failed');
        title.textContent = '¡Excelente Trabajo!';
        subtitle.textContent = '¡Has aprobado el simulacro! Estás en buen camino para la certificación.';
    } else {
        badge.innerHTML = '<i class="fas fa-chart-line"></i>';
        badge.classList.add('failed');
        title.textContent = 'Necesitas Más Estudio';
        subtitle.textContent = 'No te desanimes. Revisa las áreas débiles y vuelve a intentarlo.';
    }
    
    // Update scores
    document.getElementById('scaledScore').textContent = results.scaledScore;
    document.getElementById('correctCount').textContent = `${results.correctCount}/${results.totalQuestions}`;
    document.getElementById('percentageScore').textContent = results.percentageScore + '%';
    document.getElementById('totalTime').textContent = results.totalTime;
    
    // Update category results
    const categoryContainer = document.getElementById('categoryResults');
    categoryContainer.innerHTML = Object.keys(results.categoryResults).map(catId => {
        const data = results.categoryResults[catId];
        const percentage = Math.round((data.correct / data.total) * 100);
        const categoryName = DATA.categories.find(c => c.id === catId)?.name || catId;
        
        return `
            <div class="category-result">
                <div class="category-result-header">
                    <span class="category-result-name">${categoryName}</span>
                    <span class="category-result-score">${data.correct}/${data.total} (${percentage}%)</span>
                </div>
                <div class="progress-bar-container">
                    <div class="progress-bar-fill" style="width: ${percentage}%"></div>
                </div>
            </div>
        `;
    }).join('');
}

function reviewAnswers() {
    navigateTo('review');
}

// ==================== REVIEW SCREEN ====================
function loadReview() {
    filterReview('all');
}

function filterReview(filter) {
    // Update active filter
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    event?.target?.classList.add('active');
    
    const container = document.getElementById('reviewContent');
    if (!container) return;
    
    let questionsToReview = STATE.examQuestions.map((q, index) => ({
        question: q,
        userAnswer: STATE.examAnswers[index],
        isCorrect: STATE.examAnswers[index] === q.correctAnswer,
        isMarked: STATE.examMarked[index],
        index: index
    }));
    
    // Apply filter
    if (filter === 'incorrect') {
        questionsToReview = questionsToReview.filter(q => !q.isCorrect);
    } else if (filter === 'marked') {
        questionsToReview = questionsToReview.filter(q => q.isMarked);
    }
    
    if (questionsToReview.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--text-secondary); padding: 2rem;">No hay preguntas en esta categoría.</p>';
        return;
    }
    
    container.innerHTML = questionsToReview.map(item => {
        const q = item.question;
        const userAnswerIndex = item.userAnswer;
        const correctAnswerIndex = q.correctAnswer;
        
        return `
            <div class="review-item">
                <div class="review-item-header">
                    <span class="review-item-number">Pregunta ${item.index + 1}</span>
                    <div class="question-tags">
                        <span class="question-tag tag-category">${DATA.categories.find(c => c.id === q.category)?.name || q.category}</span>
                        <span class="question-tag tag-difficulty ${q.difficulty}">${q.difficulty.toUpperCase()}</span>
                        ${item.isMarked ? '<span class="question-tag" style="background: #fef3c7; color: #92400e;"><i class="fas fa-bookmark"></i> Marcada</span>' : ''}
                    </div>
                </div>
                <div class="question-text">${q.question}</div>
                <div class="review-options">
                    ${q.options.map((option, index) => {
                        const isUserAnswer = index === userAnswerIndex;
                        const isCorrectAnswer = index === correctAnswerIndex;
                        
                        let classes = 'review-option';
                        if (isUserAnswer && !isCorrectAnswer) {
                            classes += ' user-answer';
                        } else if (isCorrectAnswer) {
                            classes += ' correct-answer';
                            if (isUserAnswer) {
                                classes += ' correct';
                            }
                        }
                        
                        let icon = '';
                        if (isCorrectAnswer) {
                            icon = '<i class="fas fa-check"></i>';
                        } else if (isUserAnswer) {
                            icon = '<i class="fas fa-times"></i>';
                        }
                        
                        return `
                            <div class="${classes}">
                                <div class="option-icon">${icon}</div>
                                <div class="option-label">${String.fromCharCode(65 + index)}</div>
                                <div class="option-text">${option}</div>
                            </div>
                        `;
                    }).join('')}
                </div>
                <div class="explanation-box primary">
                    <strong><i class="fas fa-lightbulb"></i> Explicación Detallada:</strong>
                    <p>${q.explanation}</p>
                </div>
                <div class="explanation-box warning">
                    <strong><i class="fas fa-stethoscope"></i> Razonamiento Clínico:</strong>
                    <p>${q.clinicalReasoning}</p>
                </div>
                <div class="explanation-box secondary">
                    <strong><i class="fas fa-times-circle"></i> ¿Por qué las otras opciones son incorrectas?</strong>
                    <p>${q.whyIncorrect}</p>
                </div>
            </div>
        `;
    }).join('');
}

// ==================== STUDY MODULES ====================
function loadStudyModules() {
    const container = document.getElementById('modulesGrid');
    if (!container) return;
    
    container.innerHTML = DATA.categories.map(cat => {
        const studyData = STATE.userData.studyData[cat.id] || { correct: 0, total: 0 };
        const percentage = studyData.total > 0 ? Math.round((studyData.correct / studyData.total) * 100) : 0;
        
        return `
            <div class="module-card" onclick="openModule('${cat.id}')">
                <div class="module-card-header">
                    <div class="module-card-icon">${cat.icon}</div>
                    <div class="module-card-title">
                        <h3>${cat.name}</h3>
                    </div>
                </div>
                <div class="module-card-stats">
                    <span><i class="fas fa-chart-line"></i> ${percentage}% precisión</span>
                    <span><i class="fas fa-list-check"></i> ${studyData.total} preguntas</span>
                </div>
            </div>
        `;
    }).join('');
}

function openModule(categoryId) {
    STATE.currentModule = categoryId;
    const category = DATA.categories.find(c => c.id === categoryId);
    
    document.getElementById('moduleTitle').innerHTML = `${category.icon} ${category.name}`;
    
    const moduleQuestions = DATA.questions.filter(q => q.category === categoryId);
    
    const content = document.getElementById('moduleContent');
    content.innerHTML = `
        <div class="content-section">
            <h3><i class="fas fa-book-open"></i> Mini-Lección</h3>
            <p>Este módulo cubre los conceptos fundamentales de <strong>${category.name}</strong> necesarios para la certificación como Medical Assistant.</p>
            <p>Total de preguntas disponibles: <strong>${moduleQuestions.length}</strong></p>
        </div>
        
        <div class="content-section">
            <h3><i class="fas fa-lightbulb"></i> Conceptos Clave</h3>
            <div class="key-concepts">
                ${moduleQuestions.slice(0, 5).map(q => `
                    <div class="concept-item">
                        <div class="concept-term">${q.question.substring(0, 80)}...</div>
                        <div class="concept-definition">${q.explanation.substring(0, 150)}...</div>
                    </div>
                `).join('')}
            </div>
        </div>
        
        <div class="content-section">
            <h3><i class="fas fa-clipboard-question"></i> Preguntas de Práctica</h3>
            <button class="btn-primary" onclick="startModulePractice()">
                <i class="fas fa-play"></i> Comenzar Práctica (${moduleQuestions.length} preguntas)
            </button>
        </div>
        
        <div class="content-section">
            <h3><i class="fas fa-layer-group"></i> Flashcards del Módulo</h3>
            <button class="btn-outline" onclick="openModuleFlashcards('${categoryId}')">
                <i class="fas fa-layer-group"></i> Ver Flashcards
            </button>
        </div>
    `;
    
    navigateTo('module-detail');
}

function startModulePractice() {
    // Simulate exam config with current module only
    const moduleQuestions = DATA.questions.filter(q => q.category === STATE.currentModule);
    STATE.examQuestions = shuffleArray(moduleQuestions).slice(0, 20);
    STATE.currentQuestion = 0;
    STATE.examAnswers = new Array(STATE.examQuestions.length).fill(null);
    STATE.examMarked = new Array(STATE.examQuestions.length).fill(false);
    STATE.examStartTime = Date.now();
    STATE.examState = { timedMode: false };
    
    navigateTo('exam');
}

function openModuleFlashcards(categoryId) {
    // Filter flashcards and navigate
    navigateTo('flashcards');
    setTimeout(() => {
        document.getElementById('moduleFilter').value = categoryId;
        filterFlashcards();
    }, 100);
}

// ==================== FLASHCARDS ====================
function loadFlashcards() {
    // Populate module filter
    const filter = document.getElementById('moduleFilter');
    if (filter) {
        filter.innerHTML = '<option value="all">Todos los Módulos</option>' +
            DATA.categories.map(cat => `<option value="${cat.id}">${cat.name}</option>`).join('');
    }
    
    filterFlashcards();
}

function filterFlashcards() {
    const selectedModule = document.getElementById('moduleFilter').value;
    
    if (selectedModule === 'all') {
        STATE.filteredFlashcards = [...DATA.flashcards];
    } else {
        STATE.filteredFlashcards = DATA.flashcards.filter(fc => fc.category === selectedModule);
    }
    
    STATE.currentFlashcard = 0;
    updateFlashcardStats();
    renderFlashcard();
}

function updateFlashcardStats() {
    const mastered = STATE.filteredFlashcards.filter(fc => 
        (STATE.userData.flashcardMastery[fc.id] || 0) >= 3
    ).length;
    const pending = STATE.filteredFlashcards.length - mastered;
    
    document.getElementById('masteredCount').textContent = mastered;
    document.getElementById('pendingCount').textContent = pending;
}

function renderFlashcard() {
    if (STATE.filteredFlashcards.length === 0) {
        document.getElementById('flashcardWrapper').innerHTML = 
            '<p style="text-align: center; padding: 2rem;">No hay flashcards en esta categoría.</p>';
        return;
    }
    
    const card = STATE.filteredFlashcards[STATE.currentFlashcard];
    const category = DATA.categories.find(c => c.id === card.category);
    
    // Reset flip
    document.getElementById('flashcard').classList.remove('flipped');
    
    // Update card content
    document.getElementById('cardCategory').textContent = category.name;
    document.getElementById('cardQuestion').textContent = card.question;
    document.getElementById('cardAnswer').textContent = card.answer;
    document.getElementById('cardExample').textContent = card.clinicalExample;
    document.getElementById('cardError').textContent = card.commonError;
    
    // Update progress
    document.getElementById('currentCard').textContent = STATE.currentFlashcard + 1;
    document.getElementById('totalCards').textContent = STATE.filteredFlashcards.length;
    
    const progress = ((STATE.currentFlashcard + 1) / STATE.filteredFlashcards.length) * 100;
    document.getElementById('flashcardProgress').style.width = progress + '%';
}

function flipCard() {
    document.getElementById('flashcard').classList.toggle('flipped');
}

function rateCard(difficulty) {
    const card = STATE.filteredFlashcards[STATE.currentFlashcard];
    
    // Update mastery level
    if (!STATE.userData.flashcardMastery[card.id]) {
        STATE.userData.flashcardMastery[card.id] = 0;
    }
    
    if (difficulty === 'easy') {
        STATE.userData.flashcardMastery[card.id] = Math.min(5, STATE.userData.flashcardMastery[card.id] + 2);
    } else if (difficulty === 'medium') {
        STATE.userData.flashcardMastery[card.id] = Math.min(5, STATE.userData.flashcardMastery[card.id] + 1);
    } else {
        STATE.userData.flashcardMastery[card.id] = Math.max(0, STATE.userData.flashcardMastery[card.id] - 1);
    }
    
    saveUserData();
    
    // Move to next card
    if (STATE.currentFlashcard < STATE.filteredFlashcards.length - 1) {
        STATE.currentFlashcard++;
        renderFlashcard();
        updateFlashcardStats();
    } else {
        // Completed all cards
        alert('¡Has completado todas las flashcards! Puedes volver a empezar o seleccionar otro módulo.');
        STATE.currentFlashcard = 0;
        renderFlashcard();
        updateFlashcardStats();
    }
}

// ==================== GLOSSARY ====================
function loadGlossary() {
    // Create alphabet filter
    const alphabetContainer = document.getElementById('alphabetFilter');
    if (alphabetContainer) {
        alphabetContainer.innerHTML = 
            'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(letter => 
                `<button class="letter-btn" onclick="filterByLetter('${letter}')">${letter}</button>`
            ).join('') +
            '<button class="letter-btn" onclick="filterByLetter(\'all\')">TODAS</button>';
    }
    
    renderGlossary(DATA.glossary);
}

function searchGlossary() {
    const query = document.getElementById('glossarySearch').value.toLowerCase();
    
    if (query.length === 0) {
        renderGlossary(DATA.glossary);
        return;
    }
    
    const filtered = DATA.glossary.filter(item => 
        item.term.toLowerCase().includes(query) || 
        item.definition.toLowerCase().includes(query)
    );
    
    renderGlossary(filtered);
}

function filterByLetter(letter) {
    // Update active state
    document.querySelectorAll('.letter-btn').forEach(btn => btn.classList.remove('active'));
    event?.target?.classList.add('active');
    
    if (letter === 'all') {
        renderGlossary(DATA.glossary);
        return;
    }
    
    const filtered = DATA.glossary.filter(item => 
        item.term.charAt(0).toUpperCase() === letter
    );
    
    renderGlossary(filtered);
}

function renderGlossary(items) {
    const container = document.getElementById('glossaryContent');
    if (!container) return;
    
    if (items.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--text-secondary); padding: 2rem;">No se encontraron términos.</p>';
        return;
    }
    
    container.innerHTML = items.map(item => `
        <div class="glossary-item">
            <div class="glossary-term">${item.term}</div>
            <div class="glossary-definition">${item.definition}</div>
            ${item.clinicalExample ? `
                <div class="glossary-clinical">
                    <strong>Ejemplo clínico:</strong> ${item.clinicalExample}
                </div>
            ` : ''}
            <div class="glossary-meta">
                <span class="glossary-tag">${DATA.categories.find(c => c.id === item.category)?.name || item.category}</span>
            </div>
        </div>
    `).join('');
}

// ==================== PROFILE ====================
function loadProfile() {
    // Update profile info
    document.getElementById('profileName').textContent = STATE.userData.userName;
    document.getElementById('avatarCircle').textContent = STATE.userData.userName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
    document.getElementById('certSelect').value = STATE.selectedCertification;
    
    // Calculate stats
    const stats = calculateStatistics();
    
    document.getElementById('profileHours').textContent = STATE.userData.totalHours.toFixed(1) + 'h';
    document.getElementById('profileQuestions').textContent = stats.totalQuestions;
    document.getElementById('profileAccuracy').textContent = stats.accuracy + '%';
    document.getElementById('profileStreak').textContent = STATE.userData.streakDays;
    document.getElementById('profileBestStreak').textContent = STATE.userData.bestStreak;
    document.getElementById('profileExams').textContent = STATE.userData.examHistory.length;
    
    // Load exam history
    loadExamHistory();
}

function loadExamHistory() {
    const container = document.getElementById('examHistory');
    if (!container) return;
    
    if (STATE.userData.examHistory.length === 0) {
        container.innerHTML = '<p style="color: var(--text-secondary);">No has completado ningún simulacro todavía.</p>';
        return;
    }
    
    container.innerHTML = STATE.userData.examHistory.slice(0, 10).map(exam => {
        const date = new Date(exam.date);
        const dateString = date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
        
        return `
            <div class="history-item">
                <span class="history-date">${dateString}</span>
                <span class="history-score ${exam.passed ? 'passed' : 'failed'}">
                    ${exam.score} (${exam.percentage}%) - ${exam.passed ? 'APROBADO' : 'NECESITA ESTUDIO'}
                </span>
            </div>
        `;
    }).join('');
}

function editName() {
    const newName = prompt('Ingresa tu nombre:', STATE.userData.userName);
    if (newName && newName.trim()) {
        STATE.userData.userName = newName.trim();
        saveUserData();
        loadProfile();
    }
}

function changeCertification() {
    const newCert = document.getElementById('certSelect').value;
    STATE.selectedCertification = newCert;
    STATE.userData.targetCertification = newCert;
    saveUserData();
    alert('Certificación actualizada. Los simulacros futuros usarán el formato ' + newCert);
}

function resetProgress() {
    const confirm = window.confirm('¿Estás seguro de que deseas resetear TODO tu progreso? Esta acción no se puede deshacer.');
    
    if (!confirm) return;
    
    const doubleConfirm = window.confirm('Esta acción eliminará:\n- Historial de simulacros\n- Estadísticas de estudio\n- Progreso de flashcards\n- Racha de días\n\n¿Continuar?');
    
    if (!doubleConfirm) return;
    
    // Reset all data except name and certification
    const name = STATE.userData.userName;
    const cert = STATE.userData.targetCertification;
    
    STATE.userData = loadUserData();
    STATE.userData.userName = name;
    STATE.userData.targetCertification = cert;
    STATE.selectedCertification = cert;
    
    saveUserData();
    
    alert('Progreso reseteado exitosamente.');
    navigateTo('dashboard');
}

// ==================== UTILITY FUNCTIONS ====================
function showLoading() {
    document.getElementById('loadingOverlay').classList.add('active');
}

function hideLoading() {
    document.getElementById('loadingOverlay').classList.remove('active');
}

// ==================== INITIALIZE ====================
// The app initializes automatically when DOM is loaded
console.log('MedCert Pro - Medical Assistant Certification Prep Platform');
console.log('Version 1.0 - Complete Study System with Adaptive Learning');
