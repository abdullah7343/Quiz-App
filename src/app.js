// // ==============================
// // QUIZ STATE
// // ==============================

// let questions = [
//   {
//     category: "JavaScript",
//     question: "Which keyword is used to declare a variable in JavaScript?",
//     options: ["let", "variable", "define", "declare"],
//     answer: "let"
//   },
//   {
//     category: "JavaScript",
//     question: "Which symbol is used for comments in JavaScript?",
//     options: ["//", "##", "<!--", "**"],
//     answer: "//"
//   },
//   {
//     category: "JavaScript",
//     question: "Which method is used to select an element by ID?",
//     options: [
//       "querySelector()",
//       "getElementById()",
//       "getElement()",
//       "selectId()"
//     ],
//     answer: "getElementById()"
//   },
//   {
//     category: "JavaScript",
//     question: "Which keyword is used to create a constant?",
//     options: ["var", "let", "const", "constant"],
//     answer: "const"
//   },
//   {
//     category: "JavaScript",
//     question: "Which method adds an item to the end of an array?",
//     options: ["push()", "pop()", "shift()", "add()"],
//     answer: "push()"
//   },
//   {
//     category: "JavaScript",
//     question: "Which method removes the last item from an array?",
//     options: ["remove()", "delete()", "pop()", "shift()"],
//     answer: "pop()"
//   },
//   {
//     category: "JavaScript",
//     question: "Which operator is used for strict equality?",
//     options: ["==", "=", "===", "!="],
//     answer: "==="
//   },
//   {
//     category: "JavaScript",
//     question: "Which keyword is used to define a function?",
//     options: ["function", "func", "define", "method"],
//     answer: "function"
//   },
//   {
//     category: "JavaScript",
//     question: "Which object is used to store data in the browser?",
//     options: ["session", "localStorage", "browserStorage", "dataStorage"],
//     answer: "localStorage"
//   },
//   {
//     category: "JavaScript",
//     question: "Which method converts JSON text into a JavaScript object?",
//     options: [
//       "JSON.parse()",
//       "JSON.stringify()",
//       "JSON.convert()",
//       "JSON.object()"
//     ],
//     answer: "JSON.parse()"
//   }
// ];

// let quizQuestions = [];
// let currentQuestion = 0;
// let userAnswers = [];
// let score = 0;
// let timer;
// let timeLeft = 45;


// // ==============================
// // DOM ELEMENTS
// // ==============================

// const quizScreen = document.querySelector("#quiz-screen");
// const resultScreen = document.querySelector("#result-screen");

// const category = document.querySelector("#category");
// const questionNumber = document.querySelector("#question-number");
// const questionText = document.querySelector("#question");

// const answersContainer = document.querySelector("#answers");

// const progressBar = document.querySelector("#progress-bar");
// const progressText = document.querySelector("#progress-text");

// const timerElement = document.querySelector("#timer");

// const previousBtn = document.querySelector("#previous-btn");
// const nextBtn = document.querySelector("#next-btn");

// const restartBtn = document.querySelector("#restart-btn");

// const finalScore = document.querySelector("#final-score");
// const percentage = document.querySelector("#percentage");

// const header= document.querySelector("#header")
// const themeBtn = document.querySelector("#theme-btn");


// // ==============================
// // START QUIZ
// // ==============================

// function startQuiz() {

//   quizQuestions = questions;

//   currentQuestion = 0;

//   userAnswers = new Array(quizQuestions.length).fill(null);

//   score = 0;

//   quizScreen.classList.remove("hidden");
//   resultScreen.classList.add("hidden");

//   showQuestion();
// }


// // ==============================
// // SHOW QUESTION
// // ==============================

// function showQuestion() {

//   const question = quizQuestions[currentQuestion];

//   category.textContent = question.category;

//   questionNumber.textContent =
//     `Question ${currentQuestion + 1} of ${quizQuestions.length}`;

//   questionText.textContent = question.question;

//   renderAnswers(question);

//   updateProgress();

//   updateButtons();

//   startTimer();
// }


// // ==============================
// // SHOW ANSWERS
// // ==============================

// function renderAnswers(question) {

//   answersContainer.innerHTML = "";

//   question.options.forEach((option, index) => {

//     const button = document.createElement("button");

//     button.className =
//       "answer-option w-full rounded-xl border border-slate-300 p-4 text-left transition hover:border-blue-500 hover:bg-blue-50";

//     button.innerHTML = `
//       <span class="font-medium">${String.fromCharCode(65 + index)}.</span>
//       ${option}
//     `;

//     button.addEventListener("click", function () {

//       selectAnswer(option, button);

//     });

//     answersContainer.appendChild(button);

//   });

//   restoreAnswer();
// }


// // ==============================
// // SELECT ANSWER
// // ==============================

// function selectAnswer(answer, selectedButton) {

//   userAnswers[currentQuestion] = answer;

//   const allButtons =
//     answersContainer.querySelectorAll(".answer-option");

//   allButtons.forEach((button) => {

//     button.classList.remove(
//       "border-blue-500",
//       "bg-blue-50"
//     );

//   });

//   selectedButton.classList.add(
//     "border-blue-500",
//     "bg-blue-50"
//   );

//   saveQuiz();
// }


// // ==============================
// // RESTORE PREVIOUS ANSWER
// // ==============================

// function restoreAnswer() {

//   const savedAnswer = userAnswers[currentQuestion];

//   if (!savedAnswer) {
//     return;
//   }

//   const allButtons =
//     answersContainer.querySelectorAll(".answer-option");

//   allButtons.forEach((button) => {

//     if (button.textContent.trim().includes(savedAnswer)) {

//       button.classList.add(
//         "border-blue-500",
//         "bg-blue-50"
//       );

//     }

//   });
// }


// // ==============================
// // PROGRESS
// // ==============================

// function updateProgress() {

//   const progress =
//     ((currentQuestion + 1) / quizQuestions.length) * 100;

//   progressBar.style.width = `${progress}%`;

//   progressText.textContent = `${Math.round(progress)}%`;
// }


// // ==============================
// // BUTTONS
// // ==============================

// function updateButtons() {

//   if (currentQuestion === 0) {

//     previousBtn.disabled = true;

//     previousBtn.classList.add(
//       "opacity-50",
//       "cursor-not-allowed"
//     );

//   } else {

//     previousBtn.disabled = false;

//     previousBtn.classList.remove(
//       "opacity-50",
//       "cursor-not-allowed"
//     );

//   }

//   if (currentQuestion === quizQuestions.length - 1) {

//     nextBtn.textContent = "Finish";

//   } else {

//     nextBtn.textContent = "Next";

//   }
// }


// // ==============================
// // NEXT BUTTON
// // ==============================

// nextBtn.addEventListener("click", function () {

//   if (currentQuestion < quizQuestions.length - 1) {

//     currentQuestion++;

//     showQuestion();

//     saveQuiz();

//   } else {

//     finishQuiz();

//   }

// });


// // ==============================
// // PREVIOUS BUTTON
// // ==============================

// previousBtn.addEventListener("click", function () {

//   if (currentQuestion > 0) {

//     currentQuestion--;

//     showQuestion();

//     saveQuiz();

//   }

// });


// // ==============================
// // TIMER
// // ==============================

// function startTimer() {

//   clearInterval(timer);

//   timeLeft = 45;

//   timerElement.textContent = `⏱ ${timeLeft}s`;

//   timer = setInterval(function () {

//     timeLeft--;

//     timerElement.textContent = `⏱ ${timeLeft}s`;

//     if (timeLeft <= 0) {

//       clearInterval(timer);

//       if (currentQuestion < quizQuestions.length - 1) {

//         currentQuestion++;

//         showQuestion();

//       } else {

//         finishQuiz();

//       }

//     }

//   }, 1000);

// }


// // ==============================
// // FINISH QUIZ
// // ==============================

// function finishQuiz() {

//   clearInterval(timer);

//   score = 0;

//   quizQuestions.forEach((question, index) => {

//     if (userAnswers[index] === question.answer) {

//       score++;

//     }

//   });

//   const resultPercentage =
//     Math.round((score / quizQuestions.length) * 100);

//   finalScore.textContent =
//     `${score} / ${quizQuestions.length}`;

//   percentage.textContent =
//     `${resultPercentage}%`;

//   quizScreen.classList.add("hidden");

//   resultScreen.classList.remove("hidden");

//   localStorage.removeItem("quizState");

// }


// // ==============================
// // RESTART QUIZ
// // ==============================

// restartBtn.addEventListener("click", function () {

//   localStorage.removeItem("quizState");

//   startQuiz();

// });


// // ==============================
// // LOCAL STORAGE
// // ==============================

// function saveQuiz() {

//   const quizState = {

//     currentQuestion: currentQuestion,

//     userAnswers: userAnswers,

//   };

//   localStorage.setItem(
//     "quizState",
//     JSON.stringify(quizState)
//   );

// }


// // ==============================
// // LOAD SAVED QUIZ
// // ==============================

// function loadQuiz() {

//   const savedQuiz =
//     localStorage.getItem("quizState");

//   if (!savedQuiz) {

//     startQuiz();

//     return;

//   }

//   const quizState =
//     JSON.parse(savedQuiz);

//   currentQuestion =
//     quizState.currentQuestion;

//   userAnswers =
//     quizState.userAnswers;

//   quizQuestions = questions;

//   showQuestion();

// }


// // ==============================
// // THEME
// // ==============================

// themeBtn.addEventListener("click", function () {

//   const isDark = document.body.classList.toggle("bg-slate-900");


//   // ==============================
//   // BODY
//   // ==============================

//   if (isDark) {

//     document.body.classList.remove("bg-slate-100");

//     document.body.classList.add("text-white");

//     document.body.classList.remove("text-slate-900");

//   } else {

//     document.body.classList.remove("bg-slate-900");

//     document.body.classList.add("bg-slate-100");

//     document.body.classList.remove("text-white");

//     document.body.classList.add("text-slate-900");

//   }


//   // ==============================
//   // HEADER
//   // ==============================

//   header.classList.toggle("bg-white", !isDark);
//   header.classList.toggle("bg-gray-600", isDark);


//   // ==============================
//   // QUIZ SCREEN
//   // ==============================

//   quizScreen.classList.toggle("bg-white", !isDark);
//   quizScreen.classList.toggle("bg-gray-800", isDark);


//   // ==============================
//   // TIMER
//   // ==============================

//   timer.classList.toggle("bg-slate-100", !isDark);
//   timer.classList.toggle("bg-gray-700", isDark);


//   // ==============================
//   // RESULT SCREEN
//   // ==============================

//   resultScreen.classList.toggle("bg-white", !isDark);
//   resultScreen.classList.toggle("bg-gray-800", isDark);


//   // ==============================
//   // THEME BUTTON
//   // ==============================

//   themeBtn.classList.toggle("bg-slate-800", isDark);
//   themeBtn.classList.toggle("text-white", isDark);


//   // ==============================
//   // ANSWER BUTTONS
//   // ==============================

//   const answerButtons =
//     answersContainer.querySelectorAll(".answer-option");

//   answerButtons.forEach((button) => {

//     if (isDark) {

//       button.classList.remove(
//         "hover:bg-blue-100",
//         "hover:border-blue-500"
//       );

//       button.classList.add(
//         "hover:bg-gray-700",
//         "hover:border-blue-400"
//       );

//     } else {

//       button.classList.remove(
//         "hover:bg-gray-700",
//         "hover:border-blue-400"
//       );

//       button.classList.add(
//         "hover:bg-blue-100",
//         "hover:border-blue-500"
//       );

//     }

//   });


//   // ==============================
//   // SAVE THEME
//   // ==============================

//   localStorage.setItem(
//     "theme",
//     isDark ? "dark" : "light"
//   );

// });


// // ==============================
// // LOAD THEME
// // ==============================

// function loadTheme() {

//   const savedTheme =
//     localStorage.getItem("theme");


//   if (savedTheme === "dark") {

//     // ==============================
//     // BODY
//     // ==============================

//     document.body.classList.remove("bg-slate-100");

//     document.body.classList.add("bg-slate-900");

//     document.body.classList.remove("text-slate-900");

//     document.body.classList.add("text-white");


//     // ==============================
//     // HEADER
//     // ==============================

//     header.classList.remove("bg-white");

//     header.classList.add("bg-gray-600");


//     // ==============================
//     // TIMER
//     // ==============================

//     timer.classList.remove("bg-slate-100");

//     timer.classList.add("bg-gray-700");


//     // ==============================
//     // QUIZ SCREEN
//     // ==============================

//     quizScreen.classList.remove("bg-white");

//     quizScreen.classList.add("bg-gray-800");


//     // ==============================
//     // RESULT SCREEN
//     // ==============================

//     resultScreen.classList.remove("bg-white");

//     resultScreen.classList.add("bg-gray-800");


//     // ==============================
//     // THEME BUTTON
//     // ==============================

//     themeBtn.classList.add("bg-slate-800");

//     themeBtn.classList.add("text-white");


//     // ==============================
//     // ANSWER BUTTONS
//     // ==============================

//     const answerButtons =
//       answersContainer.querySelectorAll(".answer-option");

//     answerButtons.forEach((button) => {

//       button.classList.remove(
//         "hover:bg-blue-100",
//         "hover:border-blue-500"
//       );

//       button.classList.add(
//         "hover:bg-gray-700",
//         "hover:border-blue-400"
//       );

//     });

//   }

// }

// // ==============================
// // APP START
// // ==============================

// loadTheme();

// loadQuiz();


// ==============================
// QUIZ STATE
// ==============================

let questions = [];
let quizQuestions = [];
let currentQuestion = 0;
let userAnswers = [];
let score = 0;
let timer;
let timeLeft = 45;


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