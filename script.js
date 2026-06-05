const questions = [
{
    question: "What does HTML stand for?",
    options: [
        "Hyper Text Markup Language",
        "High Text Machine Language",
        "Hyper Transfer Markup Language",
        "Home Tool Markup Language"
    ],
    answer: 0
},
{
    question: "Which language is used for styling web pages?",
    options: ["HTML", "CSS", "Java", "Python"],
    answer: 1
},
{
    question: "Which language adds interactivity to websites?",
    options: ["C++", "JavaScript", "SQL", "PHP"],
    answer: 1
},
{
    question: "Which tag is used for a hyperlink?",
    options: ["<link>", "<a>", "<href>", "<url>"],
    answer: 1
},
{
    question: "Which company developed JavaScript?",
    options: ["Google", "Microsoft", "Netscape", "Apple"],
    answer: 2
}
];

let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 15;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const scoreEl = document.getElementById("score");
const timerEl = document.getElementById("timer");

function loadQuestion() {
    clearInterval(timer);
    timeLeft = 15;

    questionEl.innerText =
        `Q${currentQuestion + 1}. ${questions[currentQuestion].question}`;

    optionsEl.innerHTML = "";

    questions[currentQuestion].options.forEach((option, index) => {
        const btn = document.createElement("button");
        btn.innerText = option;
        btn.classList.add("option");

        btn.onclick = () => checkAnswer(index);

        optionsEl.appendChild(btn);
    });

    startTimer();
}

function startTimer() {
    timerEl.innerText = `Time Left: ${timeLeft}s`;

    timer = setInterval(() => {
        timeLeft--;
        timerEl.innerText = `Time Left: ${timeLeft}s`;

        if (timeLeft === 0) {
            clearInterval(timer);
            nextQuestion();
        }
    }, 1000);
}

function checkAnswer(selected) {
    clearInterval(timer);

    if (selected === questions[currentQuestion].answer) {
        score++;
    }

    nextQuestion();
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.querySelector(".quiz-container").innerHTML = `
        <h1>Quiz Completed 🎉</h1>
        <h2>Your Score: ${score}/${questions.length}</h2>
        <button onclick="restartQuiz()">Restart Quiz</button>
    `;
}

function restartQuiz() {
    location.reload();
}

loadQuestion();