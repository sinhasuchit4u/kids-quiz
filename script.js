const startButton = document.getElementById('start-btn');
const quizContainer = document.getElementById('quiz-container');
const questionElement = document.getElementById('question');
const optionsList = document.getElementById('options');
const nextButton = document.getElementById('next-btn');
const prevButton = document.getElementById('prev-btn');
const skipButton = document.getElementById('skip-btn');
const submitButton = document.getElementById('submit-btn');
const scoreContainer = document.getElementById('score-container');
const scoreElement = document.getElementById('score');
const timerElement = document.getElementById('time');
const attemptedCountElement = document.getElementById('attempted-count');
const totalCountElement = document.getElementById('total-count');

let questions = [];
let currentQuestionIndex = 0;
let score = 0;
let timer;
let timeLeft = 1800; // 30 minutes in seconds

async function fetchQuestions(subject, level) {
    const apiUrl = `https://opentdb.com/api.php?amount=20&category=${subject}&difficulty=${level}&type=multiple`;
    const response = await fetch(apiUrl);
    const data = await response.json();
    questions = data.results;
    currentQuestionIndex = 0;
    score = 0;
    attemptedCountElement.innerText = 0; // Reset attempted count
    totalCountElement.innerText = questions.length; // Set total count
    quizContainer.style.display = 'block';
    scoreContainer.style.display = 'none';
    startTimer();
    showQuestion();
}

function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        timerElement.innerText = `${minutes}:${seconds < 10 ? '0' + seconds : seconds}`;
        if (timeLeft <= 0) {
            clearInterval(timer);
            submitQuiz();
        }
    }, 1000);
}

function showQuestion() {
    const currentQuestion = questions[currentQuestionIndex];
    questionElement.innerHTML = currentQuestion.question; // Use innerHTML to handle special characters
    optionsList.innerHTML = '';

    const options = [...currentQuestion.incorrect_answers, currentQuestion.correct_answer];
    options.sort(() => Math.random() - 0.5); // Shuffle options

    options.forEach(option => {
        const li = document.createElement('li');
        li.innerHTML = option; // Use innerHTML for options
        li.onclick = () => selectOption(option);
        optionsList.appendChild(li);
    });

    // Show/hide navigation buttons
    prevButton.style.display = currentQuestionIndex > 0 ? 'inline-block' : 'none';
    nextButton.style.display = currentQuestionIndex < questions.length - 1 ? 'inline-block' : 'none';
    skipButton.style.display = 'inline-block';
    submitButton.style.display = currentQuestionIndex === questions.length - 1 ? 'inline-block' : 'none';
}

function selectOption(selectedOption) {
    const currentQuestion = questions[currentQuestionIndex];
    if (selectedOption === currentQuestion.correct_answer) {
        score++;
    }
    attemptedCountElement.innerText = currentQuestionIndex + 1; // Update attempted count
    nextButton.style.display = 'inline-block';
}

prevButton.addEventListener('click', () => {
    currentQuestionIndex--;
    showQuestion();
});

nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    showQuestion();
});

skipButton.addEventListener('click', () => {
    currentQuestionIndex++;
    showQuestion();
});

submitButton.addEventListener('click', submitQuiz);

function submitQuiz() {
    clearInterval(timer);
    quizContainer.style.display = 'none';
    scoreContainer.style.display = 'block';
    scoreElement.innerText = `${score} out of ${questions.length}`;
}

startButton.addEventListener('click', () => {
    const subject = document.getElementById('subject').value;
    const level = document.getElementById('level').value;
    fetchQuestions(subject, level);
});