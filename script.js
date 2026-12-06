
const questions = [
    {
        question: "Shoxruxning sevimli sport turi qaysi?",
        answers: ["Basketbol", "Futbol", "Tennis", "Voleybol"],
        correct: 1
    },
    {
        question: "Shoxruxning sevimli futbolchisi kim?",
        answers: ["Lionel Messi", "Neymar", "Cristiano Ronaldo", "Mbappe"],
        correct: 2
    },
    {
        question: "Shoxrux qaysi shaharda yashaydi?",
        answers: ["Toshkent", "Samarqand", "Buxoro", "Andijon"],
        correct: 2
    },
    {
        question: "Shoxruxning sevimli avtomobil markasi qaysi?",
        answers: ["Mercedes-Benz", "BMW", "Audi", "Toyota"],
        correct: 1
    },
    {
        question: "Shoxrux qaysi telefonni yoqtiradi?",
        answers: ["iPhone 17", "Samsung S25 Ultra", "Xiaomi 15", "Google Pixel"],
        correct: 1
    },
    {
        question: "Shoxrux qaysi dasturlash tilini o'rganmoqda?",
        answers: ["Java", "C++", "Python", "PHP"],
        correct: 2
    },
    {
        question: "Shoxruxning sevimli hayvoni qaysi?",
        answers: ["It", "Mushuk", "Quyon", "Ot"],
        correct: 1
    },
    {
        question: "Shoxruxning noutbuki qaysi brend?",
        answers: ["Lenovo", "Acer", "Dell", "HP"],
        correct: 3
    },
    {
        question: "Shoxrux qaysi o'yinni yoqtiradi?",
        answers: ["Minecraft", "PUBG Mobile", "Free Fire", "Roblox"],
        correct: 1
    },
    {
        question: "Shoxruxning Telegram kanalida nima sotiladi?",
        answers: [
            "Kiyimlar",
            "Telefonlar",
            "PUBG UC va Telegram Premium",
            "Kompyuterlar"
        ],
        correct: 2
    }
];

let currentQuestion = 0;
let totalScore = 0;
let selectedAnswer = null;

function startQuiz() {
    currentQuestion = 0;
    totalScore = 0;

    document.getElementById("start-screen").classList.add("hidden");
    document.getElementById("result-screen").classList.add("hidden");
    document.getElementById("quiz-screen").classList.remove("hidden");

    showQuestion();
}

function showQuestion() {
    selectedAnswer = null;

    let q = questions[currentQuestion];

    document.getElementById("question-number").textContent =
        `Savol ${currentQuestion + 1} / 10`;

    document.getElementById("score").textContent =
        `Ball: ${totalScore}`;

    document.getElementById("question").textContent = q.question;

    document.getElementById("progress-bar").style.width =
        ((currentQuestion + 1) / 10 * 100) + "%";

    let answersDiv = document.getElementById("answers");
    answersDiv.innerHTML = "";

    q.answers.forEach((answer, index) => {
        let button = document.createElement("button");

        button.className = "answer";
        button.textContent = answer;

        button.onclick = function() {
            checkAnswer(index);
        };

        answersDiv.appendChild(button);
    });

    document.getElementById("next-btn").disabled = true;
}

function checkAnswer(index) {
    if (selectedAnswer !== null) return;

    selectedAnswer = index;

    let q = questions[currentQuestion];
    let buttons = document.querySelectorAll(".answer");

    if (index === q.correct) {
        totalScore++;
    }

    buttons.forEach((button, i) => {
        button.disabled = true;

        if (i === q.correct) {
            button.classList.add("correct");
        }

        if (i === index && index !== q.correct) {
            button.classList.add("wrong");
        }
    });

    document.getElementById("score").textContent =
        `Ball: ${totalScore}`;

    document.getElementById("next-btn").disabled = false;
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById("quiz-screen").classList.add("hidden");
    document.getElementById("result-screen").classList.remove("hidden");

    document.getElementById("final-score").textContent =
        `${totalScore} / 10`;

    let message = "";

    if (totalScore === 10) {
        message = "Ajoyib! Siz Shoxruxni juda yaxshi bilasiz! 🔥";
    } else if (totalScore >= 7) {
        message = "Zo'r! Siz Shoxrux haqida ko'p narsa bilasiz!";
    } else if (totalScore >= 4) {
        message = "Yaxshi! Lekin yana o'rganishingiz kerak.";
    } else {
        message = "Shoxrux haqida hali ko'p narsani bilmas ekansiz!";
    }

    document.getElementById("result-text").textContent = message;
}

function restartQuiz() {
    startQuiz();
}
