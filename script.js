const quizData = [
    {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "CSS", "Python"],
        answer: "CSS"
    },
    {
        question: "Which language adds interactivity to websites?",
        options: ["JavaScript", "C", "Java"],
        answer: "JavaScript"
    },
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Tool Machine Language",
            "Hyper Transfer Mark Language"
        ],
        answer: "Hyper Text Markup Language"
    }
];

let currentQuestion = 0;

function loadQuestion() {
    document.getElementById("result").innerHTML = "";
    document.getElementById("nextBtn").style.display = "none";

    let q = quizData[currentQuestion];
    document.getElementById("question").innerHTML = q.question;

    let answers = "";
    q.options.forEach(option => {
        answers += `<button onclick="checkAnswer(this, '${option}')">${option}</button>`;
    });

    document.getElementById("answers").innerHTML = answers;
}

function checkAnswer(button, selected) {
    let correct = quizData[currentQuestion].answer;

    if(selected === correct) {
        button.classList.add("correct");
        document.getElementById("result").innerHTML = "Correct Answer!";
    } else {
        button.classList.add("wrong");
        document.getElementById("result").innerHTML = "Wrong Answer!";
    }

    document.getElementById("nextBtn").style.display = "block";
}

function nextQuestion() {
    currentQuestion++;

    if(currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        document.getElementById("question").innerHTML = "Quiz Completed!";
        document.getElementById("answers").innerHTML = "";
        document.getElementById("nextBtn").style.display = "none";
        document.getElementById("result").innerHTML = "Well done!";
    }
}

function getFact() {
    fetch('https://official-joke-api.appspot.com/random_joke')
    .then(response => response.json())
    .then(data => {
        document.getElementById("fact").innerHTML =
            data.setup + " - " + data.punchline;
    });
}

loadQuestion();