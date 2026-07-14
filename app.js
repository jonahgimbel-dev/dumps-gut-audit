// DUMPS GUT AUDIT QUIZ CONTROLLER

// 1. QUESTION DATA SET
const quizQuestions = [
    {
        category: "EXIT EFFICIENCY",
        question: "How many wipes does it take to get a clean exit?",
        options: [
            { text: "1 wipe (The Mythic Ghost Wipe)", score: 100 },
            { text: "2 - 3 wipes (Acceptable civilian)", score: 75 },
            { text: "4 - 6 wipes (System warning)", score: 40 },
            { text: "7+ wipes (Like cleaning peanut butter out of carpet)", score: 10 }
        ]
    },
    {
        category: "THRONE TIME",
        question: "How long are you spending on the throne per session?",
        options: [
            { text: "Under 2 minutes (Efficient Operation)", score: 100 },
            { text: "2 - 5 minutes (Standard Operation)", score: 80 },
            { text: "5 - 10 minutes (System Lag)", score: 50 },
            { text: "10+ minutes (Legs are asleep, read three articles)", score: 15 }
        ]
    },
    {
        category: "CERTAINTY FACTOR",
        question: "How often do you feel like the job wasn't fully finished?",
        options: [
            { text: "Never. Clean breaks only.", score: 100 },
            { text: "Occasionally. Unfinished business.", score: 70 },
            { text: "Frequently. The phantom marker strikes again.", score: 35 },
            { text: "Always. I live in constant doubt.", score: 10 }
        ]
    },
    {
        category: "FUEL INTAKE",
        question: "What is your current daily fiber armor?",
        options: [
            { text: "Optimized (High-fiber diet, clean greens daily)", score: 100 },
            { text: "Standard (Average diet, occasionally a vegetable)", score: 60 },
            { text: "Unoptimized (Protein, processed carbs, energy drinks)", score: 20 },
            { text: "Zero (What is fiber?)", score: 5 }
        ]
    }
];

// 2. STATE MANAGER
let currentQuestionIndex = 0;
let userAnswers = [];
let finalScore = 0;

// 3. DOM ELEMENT SELECTORS
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultsScreen = document.getElementById('results-screen');

const startQuizBtn = document.getElementById('start-quiz-btn');
const currentQuestionNum = document.getElementById('current-question-num');
const progressFill = document.getElementById('progress-fill');
const questionCategory = document.getElementById('question-category');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');

const tierBadge = document.getElementById('tier-badge');
const gaugeFill = document.getElementById('gauge-fill');
const gaugeNeedle = document.getElementById('gauge-needle');
const scoreNumElement = document.getElementById('score-num');
const tierTitle = document.getElementById('tier-title');
const feedbackText = document.getElementById('feedback-text');

const leadCard = document.getElementById('lead-card');
const couponCard = document.getElementById('coupon-card');
const emailCaptureForm = document.getElementById('email-capture-form');
const userEmailInput = document.getElementById('user-email');
const formError = document.getElementById('form-error');
const couponCodeDisplay = document.getElementById('coupon-code');

// 4. EVENT LISTENERS
startQuizBtn.addEventListener('click', startQuiz);
emailCaptureForm.addEventListener('submit', handleEmailSubmit);

// 5. FUNCTIONS
function startQuiz() {
    startScreen.classList.remove('active');
    setTimeout(() => {
        quizScreen.classList.add('active');
        loadQuestion(0);
    }, 200);
}

function loadQuestion(index) {
    if (index >= quizQuestions.length) {
        calculateAndShowResults();
        return;
    }

    currentQuestionIndex = index;
    const currentQuestion = quizQuestions[index];

    // Update Progress Indicator
    currentQuestionNum.textContent = index + 1;
    const progressPercent = ((index) / quizQuestions.length) * 100;
    progressFill.style.width = `${progressPercent === 0 ? 10 : progressPercent}%`;

    // Render Question Text
    questionCategory.textContent = `CATEGORY: ${currentQuestion.category}`;
    questionText.textContent = currentQuestion.question;

    // Render Options
    optionsContainer.innerHTML = '';
    currentQuestion.options.forEach((option, idx) => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.id = `option-${index}-${idx}`;
        button.textContent = option.text;
        button.addEventListener('click', () => selectOption(option.score));
        optionsContainer.appendChild(button);
    });
}

function selectOption(score) {
    userAnswers.push(score);
    
    // Add active animation class to card before shifting
    const card = document.querySelector('.quiz-card');
    card.style.opacity = '0';
    card.style.transform = 'translateY(-10px)';

    setTimeout(() => {
        loadQuestion(currentQuestionIndex + 1);
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
    }, 250);
}

function calculateAndShowResults() {
    quizScreen.classList.remove('active');
    
    // Calculate final score average
    const totalScore = userAnswers.reduce((sum, current) => sum + current, 0);
    finalScore = Math.round(totalScore / quizQuestions.length);

    setTimeout(() => {
        resultsScreen.classList.add('active');
        
        // Trigger Gauge Animations
        animateGauge(finalScore);
        
        // Render Result Tier Details
        renderTierDetails(finalScore);
    }, 200);
}

function animateGauge(score) {
    // 1. Animate needle rotation
    // -90deg is 0 score, 90deg is 100 score (180deg total movement range)
    const rotationDeg = -90 + (score / 100) * 180;
    gaugeNeedle.style.setProperty('--needle-deg', `${rotationDeg}deg`);

    // 2. Animate SVG arc stroke offset
    // Circumference of semi-circle is 126. Complete offset at 0 score, 0 offset at 100 score.
    const dashOffset = 126 - (score / 100) * 126;
    gaugeFill.style.strokeDashoffset = dashOffset;

    // 3. Count up score text display
    let currentScoreDisplay = 0;
    const intervalTime = 1200 / score; // Complete animation in 1.2s
    
    if (score === 0) {
        scoreNumElement.textContent = '0';
        return;
    }

    const counter = setInterval(() => {
        currentScoreDisplay++;
        scoreNumElement.textContent = currentScoreDisplay;
        
        if (currentScoreDisplay >= score) {
            clearInterval(counter);
        }
    }, intervalTime);
}

function renderTierDetails(score) {
    if (score <= 39) {
        // TIER 1: CRITICAL FAILURE
        tierBadge.textContent = "CRITICAL SYSTEM FAILURE";
        tierBadge.style.backgroundColor = "var(--error)";
        tierBadge.style.borderColor = "var(--error)";
        tierTitle.textContent = "STATUS: CRITICAL PIPELINE FAILURE";
        feedbackText.textContent = "Your exit efficiency is in the red. You are wasting a significant portion of your week in the bathroom and destroying your household toilet paper budget. Your GI tract is behaving like a swamp. We need to fix the source with high-strength soluble fiber.";
        couponCodeDisplay.textContent = "FIXMYEXIT";
    } else if (score <= 79) {
        // TIER 2: UNOPTIMIZED CARGO
        tierBadge.textContent = "UNOPTIMIZED CARGO";
        tierBadge.style.backgroundColor = "var(--concrete-grey)";
        tierBadge.style.borderColor = "var(--concrete-grey)";
        tierTitle.textContent = "STATUS: UNOPTIMIZED FLOW RATE";
        feedbackText.textContent = "Average civilian performance. You are close to clean exits, but you're still wasting minutes and extra wipes on 'the Marker' aftermath. Your pipeline is laggy. Incorporating Dumps Daily will consolidate your cargo and secure the Ghost Wipe.";
        couponCodeDisplay.textContent = "STAYONMISSION";
    } else {
        // TIER 3: GHOST WIPE CERTIFIED
        tierBadge.textContent = "GHOST WIPE CERTIFIED";
        tierBadge.style.backgroundColor = "var(--success)";
        tierBadge.style.borderColor = "var(--success)";
        tierTitle.textContent = "STATUS: PEAK EFFICIENCY";
        feedbackText.textContent = "Outstanding. You handle business like an engineered machine. You are experiencing the holy grail of digestive regularity: the clean, single-wipe exit. Use Dumps Daily to lock in this standard and defend against unoptimized days.";
        couponCodeDisplay.textContent = "GHOSTWIPE";
    }
}

function handleEmailSubmit(event) {
    event.preventDefault();
    const email = userEmailInput.value.trim();

    if (!validateEmail(email)) {
        formError.textContent = "INVALID ACCESS PATH. CHECK YOUR EMAIL ADDRESS.";
        return;
    }

    formError.textContent = "";
    
    // Simulate lead capture API call, then transition
    leadCard.classList.add('hidden');
    
    setTimeout(() => {
        leadCard.style.display = 'none';
        couponCard.classList.remove('hidden');
    }, 150);
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}
