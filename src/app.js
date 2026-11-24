
// ==============================
// DOM ELEMENTS
// ==============================

const quizScreen = document.querySelector("#quiz-screen");
const resultScreen = document.querySelector("#result-screen");
const category = document.querySelector("#category");
const questionNumber = document.querySelector("#question-number");
const questionText = document.querySelector("#question");
const answersContainer = document.querySelector("#answers");
const progressBar = document.querySelector("#progress-bar");
const progressText = document.querySelector("#progress-text");
const timerElement = document.querySelector("#timer");
const previousBtn = document.querySelector("#previous-btn");
const nextBtn = document.querySelector("#next-btn");
const restartBtn = document.querySelector("#restart-btn");
const finalScore = document.querySelector("#final-score");
const percentage = document.querySelector("#percentage");
const themeBtn = document.querySelector("#theme-btn");

// ==============================
// QUESTIONS DATA
// ==============================

questions = [
    {
        category: "JavaScript",
        question: "Which keyword is used to declare a variable in JavaScript?",
        options: ["let", "variable", "define", "declare"],
        answer: "let"
    },

    {
        category: "JavaScript",
        question: "Which method is used to add an element at the end of an array?",
        options: ["push()", "pop()", "shift()", "unshift()"],
        answer: "push()"
    },

    {
        category: "JavaScript",
        question: "Which symbol is used for comments in JavaScript?",
        options: ["//", "<!-- -->", "#", "/*/"],
        answer: "//"
    },

    {
        category: "JavaScript",
        question: "Which keyword is used to create a constant?",
        options: ["let", "var", "const", "constant"],
        answer: "const"
    },

    {
        category: "JavaScript",
        question: "Which method converts JSON into a JavaScript object?",
        options: [
            "JSON.parse()",
            "JSON.stringify()",
            "JSON.convert()",
            "JSON.object()"],
        answer: "JSON.parse()"
    }
];

// ==============================
// START QUIZ
// ==============================

quizQuestions = questions;

displayQuestion();
// ==============================
// DISPLAY QUESTION
// ==============================

function displayQuestion() {

    const question = quizQuestions[currentQuestion];

    category.textContent = question.category;

    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${quizQuestions.length}`;

    questionText.textContent = question.question;

    answersContainer.innerHTML = "";

    question.options.forEach(function (option, index) {

        const button = document.createElement("button");

        button.className =
            "answer-option w-full rounded-xl border border-slate-300 p-4 text-left transition hover:border-blue-500 hover:bg-blue-100";

        button.innerHTML = `
            <span class="font-medium">${String.fromCharCode(65 + index)}.</span>
            ${option}
        `;

        if (userAnswers[currentQuestion] === option) {

            if (option === question.answer) {
                button.classList.add("bg-green-200", "border-green-500");
            } else {
                button.classList.add("bg-red-200", "border-red-500");
            }
        }

        button.addEventListener("click", function () {
            selectAnswer(option, button);
        });

        answersContainer.appendChild(button);
    });

    updateProgress();
    startTimer();
}
// ==============================
// UPDATE PROGRESS
// ==============================

function updateProgress() {

    const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;

    progressBar.style.width = `${progress}%`;

    progressText.textContent = `${progress}%`;
}

// ==============================
// START TIMER
// ==============================

function startTimer() {

    clearInterval(timer);

    timeLeft = 45;

    timerElement.textContent = `⏱ ${timeLeft}s`;

    timer = setInterval(function () {

        timeLeft--;

        timerElement.textContent = `⏱ ${timeLeft}s`;

        if (timeLeft === 0) {

            clearInterval(timer);

            if (currentQuestion < quizQuestions.length - 1) {

                currentQuestion++;

                displayQuestion();

            } else {

                showResult();

            }
        }

    }, 1000);
}

// ==============================
// SELECT ANSWER
// ==============================

function selectAnswer(selectedAnswer, button) {

    if (userAnswers[currentQuestion]) {
        return;
    }

    const question = quizQuestions[currentQuestion];

    userAnswers[currentQuestion] = selectedAnswer;

    if (selectedAnswer === question.answer) {

        score++;

        button.classList.add(
            "bg-green-200",
            "border-green-500"
        );

    } else {

        button.classList.add(
            "bg-red-200",
            "border-red-500"
        );
    }

    saveQuizData();
}

// ==============================
// NEXT QUESTION
// ==============================

nextBtn.addEventListener("click", function () {

    if (currentQuestion < quizQuestions.length - 1) {

        currentQuestion++;

        saveQuizData()
        displayQuestion();

    } else {

        showResult();

    }
});

// ==============================
// PREVIOUS QUESTION
// ==============================

previousBtn.addEventListener("click", function () {

    if (currentQuestion > 0) {

        currentQuestion--;

        saveQuizData()
        displayQuestion();

    }

});

// ==============================
// SHOW RESULT
// ==============================

function showResult() {

    clearInterval(timer);

    quizScreen.classList.add("hidden");

    resultScreen.classList.remove("hidden");

    finalScore.textContent =
        `${score} / ${quizQuestions.length}`;

    const resultPercentage =
        (score / quizQuestions.length) * 100;

    percentage.textContent =
        `${resultPercentage}%`;
}

// ==============================
// RESTART QUIZ
// ==============================

restartBtn.addEventListener("click", function () {

    clearInterval(timer);

    currentQuestion = 0;
    userAnswers = [];
    score = 0;
    timeLeft = 45;

    resultScreen.classList.add("hidden");

    quizScreen.classList.remove("hidden");

    displayQuestion();
});

// ==============================
// SAVE QUIZ DATA
// ==============================

function saveQuizData() {

    localStorage.setItem(
        "quizData",
        JSON.stringify({
            currentQuestion: currentQuestion,
            userAnswers: userAnswers,
            score: score
        })
    );
}

function loadQuizData() {

    const savedData = localStorage.getItem("quizData");

    if (savedData) {

        const data = JSON.parse(savedData);

        currentQuestion = data.currentQuestion;
        userAnswers = data.userAnswers;
        score = data.score;
    }
}

// ==============================
// RESTART QUIZ
// ==============================

restartBtn.addEventListener("click", function () {

    clearInterval(timer);

    localStorage.removeItem("quizData");

    currentQuestion = 0;
    userAnswers = [];
    score = 0;
    timeLeft = 45;

    resultScreen.classList.add("hidden");

    quizScreen.classList.remove("hidden");

    displayQuestion();
});

// ==============================
// THEME TOGGLE
// ==============================

themeBtn.addEventListener("click", function () {

    if (document.body.classList.contains("bg-slate-900")) {

        // LIGHT THEME

        document.body.classList.remove("bg-slate-900");
        document.body.classList.add("bg-slate-100");

        document.body.classList.remove("text-white");

        document.querySelector("#header").classList.remove("bg-slate-800");
        document.querySelector("#header").classList.add("bg-white");

        quizScreen.classList.remove("bg-slate-800");
        quizScreen.classList.add("bg-white");

        resultScreen.classList.remove("bg-slate-800");
        resultScreen.classList.add("bg-white");

        timerElement.classList.remove("bg-slate-700");
        timerElement.classList.add("bg-slate-100");

        themeBtn.classList.remove("bg-slate-700");
        themeBtn.classList.add("bg-slate-300");
        themeBtn.classList.remove("text-white");

        questionNumber.classList.remove("text-slate-300");
        questionNumber.classList.add("text-slate-500");

        localStorage.setItem("theme", "light");

    } else {

        // DARK THEME

        document.body.classList.remove("bg-slate-100");
        document.body.classList.add("bg-slate-900");

        document.body.classList.add("text-white");

        document.querySelector("#header").classList.remove("bg-white");
        document.querySelector("#header").classList.add("bg-slate-800");

        quizScreen.classList.remove("bg-white");
        quizScreen.classList.add("bg-slate-800");

        resultScreen.classList.remove("bg-white");
        resultScreen.classList.add("bg-slate-800");

        timerElement.classList.remove("bg-slate-100");
        timerElement.classList.add("bg-slate-700");

        themeBtn.classList.remove("bg-slate-300");
        themeBtn.classList.add("bg-slate-700");
        themeBtn.classList.add("text-white");

        questionNumber.classList.remove("text-slate-500");
        questionNumber.classList.add("text-slate-300");

        localStorage.setItem("theme", "dark");
    }

});

// ==============================
// LOAD THEME
// ==============================

function loadTheme() {

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {

        document.body.classList.remove("bg-slate-100");
        document.body.classList.add("bg-slate-900");
        document.body.classList.add("text-white");

        document.querySelector("#header").classList.remove("bg-white");
        document.querySelector("#header").classList.add("bg-slate-800");

        quizScreen.classList.remove("bg-white");
        quizScreen.classList.add("bg-slate-800");

        resultScreen.classList.remove("bg-white");
        resultScreen.classList.add("bg-slate-800");

        timerElement.classList.remove("bg-slate-100");
        timerElement.classList.add("bg-slate-700");

        themeBtn.classList.remove("bg-slate-300");
        themeBtn.classList.add("bg-slate-700");
        themeBtn.classList.add("text-white");

        questionNumber.classList.remove("text-slate-500");
        questionNumber.classList.add("text-slate-300");

    } else {

        // DEFAULT = LIGHT

        document.body.classList.remove("bg-slate-900");
        document.body.classList.add("bg-slate-100");

        document.body.classList.remove("text-white");

        document.querySelector("#header").classList.remove("bg-slate-800");
        document.querySelector("#header").classList.add("bg-white");

        quizScreen.classList.remove("bg-slate-800");
        quizScreen.classList.add("bg-white");

        resultScreen.classList.remove("bg-slate-800");
        resultScreen.classList.add("bg-white");

        timerElement.classList.remove("bg-slate-700");
        timerElement.classList.add("bg-slate-100");

        themeBtn.classList.remove("bg-slate-700");
        themeBtn.classList.add("bg-slate-300");
        themeBtn.classList.remove("text-white");

        questionNumber.classList.remove("text-slate-300");
        questionNumber.classList.add("text-slate-500");
    }
}

// ==============================
// START QUIZ
// ==============================

loadTheme();

loadQuizData();

displayQuestion();