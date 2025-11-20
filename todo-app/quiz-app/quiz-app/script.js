const quizBox = document.getElementById("quiz-box");
const resultBox = document.getElementById("result");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const submitBtn = document.getElementById("submitBtn");

let currentQuestion = 0;

// QUIZ QUESTIONS
const quizData = [
    {
        type: "single",
        question: "1. What is the capital of France?",
        options: ["Berlin", "Paris", "Rome", "Madrid"],
        answer: "Paris"
    },
    {
        type: "multi",
        question: "2. Which of the following are fruits?",
        options: ["Apple", "Carrot", "Banana", "Potato"],
        answer: ["Apple", "Banana"]
    },
    {
        type: "fill",
        question: "3. Fill in the blank: The chemical symbol for water is ____.",
        answer: "H2O"
    }
];

let userAnswers = {};

// Load a question
function loadQuestion(index) {
    const q = quizData[index];
    quizBox.innerHTML = "";

    const questionElem = document.createElement("div");
    questionElem.className = "question";
    questionElem.textContent = q.question;

    const optionsElem = document.createElement("div");
    optionsElem.className = "options";

    // Single-select
    if (q.type === "single") {
        q.options.forEach(opt => {
            optionsElem.innerHTML += `
                <label>
                    <input type="radio" name="q${index}" value="${opt}">
                    ${opt}
                </label><br>
            `;
        });
    }

    // Multi-select
    if (q.type === "multi") {
        q.options.forEach(opt => {
            optionsElem.innerHTML += `
                <label>
                    <input type="checkbox" name="q${index}" value="${opt}">
                    ${opt}
                </label><br>
            `;
        });
    }

    // Fill-in-the-blank
    if (q.type === "fill") {
        optionsElem.innerHTML = `
            <input type="text" id="fill${index}" placeholder="Type your answer here">
        `;
    }

    quizBox.appendChild(questionElem);
    quizBox.appendChild(optionsElem);

    restoreAnswer(index);
}

// Save user answers
function saveAnswer(index) {
    const q = quizData[index];

    if (q.type === "single") {
        const selected = document.querySelector(`input[name="q${index}"]:checked`);
        userAnswers[index] = selected ? selected.value : null;
    }

    if (q.type === "multi") {
        const selected = [...document.querySelectorAll(`input[name="q${index}"]:checked`)]
            .map(input => input.value);
        userAnswers[index] = selected;
    }

    if (q.type === "fill") {
        const text = document.getElementById(`fill${index}`).value.trim();
        userAnswers[index] = text;
    }
}

// Restore answers when going back
function restoreAnswer(index) {
    const q = quizData[index];

    if (q.type === "single" && userAnswers[index]) {
        const radio = document.querySelector(`input[value="${userAnswers[index]}"]`);
        if (radio) radio.checked = true;
    }

    if (q.type === "multi" && userAnswers[index]) {
        userAnswers[index].forEach(val => {
            const checkbox = document.querySelector(`input[value="${val}"]`);
            if (checkbox) checkbox.checked = true;
        });
    }

    if (q.type === "fill" && userAnswers[index]) {
        document.getElementById(`fill${index}`).value = userAnswers[index];
    }
}

// Navigation
nextBtn.addEventListener("click", () => {
    saveAnswer(currentQuestion);
    if (currentQuestion < quizData.length - 1) {
        currentQuestion++;
        loadQuestion(currentQuestion);
    }
});

prevBtn.addEventListener("click", () => {
    saveAnswer(currentQuestion);
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion(currentQuestion);
    }
});

// Submit quiz
submitBtn.addEventListener("click", () => {
    saveAnswer(currentQuestion);
    calculateScore();
});

// Calculate score
function calculateScore() {
    let score = 0;

    quizData.forEach((q, index) => {
        if (q.type === "single" && userAnswers[index] === q.answer) {
            score++;
        }

        if (q.type === "multi") {
            const user = userAnswers[index] || [];
            if (
                user.length === q.answer.length &&
                user.every(val => q.answer.includes(val))
            ) {
                score++;
            }
        }

        if (q.type === "fill" && userAnswers[index]?.toLowerCase() === q.answer.toLowerCase()) {
            score++;
        }
    });

    quizBox.innerHTML = "";
    resultBox.innerHTML = `Your Score: <b>${score}</b> / ${quizData.length}`;
}

// First question load
loadQuestion(currentQuestion);
