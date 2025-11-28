// script.js
const quizData = [
    {
        question: "What is the main purpose of planning in management?",
        options: ["To guess the future", "To reduce uncertainty", "To increase stress", "To avoid teamwork"],
        correct: 1
    },
    {
        question: "Which CSS property is used to change the text color?",
        options: ["text-color", "font-color", "color", "text-style"],
        correct: 2
    },
    {
        question: "Meeting notes written after a meeting are called:?",
        options: ["Minutes", "Syllabus", "Receipt", "Menu"],
        correct: 0
    },
    {
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language", "Hyper Tool Markup Language"],
        correct: 0
    },
    {
        question: "How do you create a function in JavaScript?",
        options: ["function = myFunction()", "function: myFunction()", "function myFunction()", "myFunction() = function"],
        correct: 2
    }
];

const questionsContainer = document.getElementById('questions-container');
const quizForm = document.getElementById('quiz-form');
const resultContainer = document.getElementById('result-container');
const answersContainer = document.getElementById('answers-container');
const scoreElement = document.getElementById('score');
const feedbackElement = document.getElementById('feedback');
const answersQuestionsContainer = document.getElementById('answers-questions-container');
const confirmModal = document.getElementById('confirm-modal');
const confirmSubmitBtn = document.getElementById('confirm-submit-btn');
const cancelSubmitBtn = document.getElementById('cancel-submit-btn');

let userAnswers = {}; // To store user's selections
let submitEvent = null; // To store the submit event for later processing

function loadQuiz() {
    questionsContainer.innerHTML = '';
    quizData.forEach((q, index) => {
        const questionDiv = document.createElement('div');
        questionDiv.className = 'question';
        questionDiv.innerHTML = `
            <h3>Question ${index + 1}: ${q.question}</h3>
            <div class="options">
                ${q.options.map((option, optIndex) => `
                    <label>
                        <input type="radio" name="q${index}" value="${optIndex}">
                        <span>${option}</span>
                    </label>
                `).join('')}
            </div>
        `;
        questionsContainer.appendChild(questionDiv);
    });
}

function showModal() {
    confirmModal.style.display = 'flex';
}

function hideModal() {
    confirmModal.style.display = 'none';
}

function processSubmission() {
    // Collect user answers
    userAnswers = {};
    let score = 0;
    let total = quizData.length;
    let attempted = 0;
    
    quizData.forEach((q, index) => {
        const selected = document.querySelector(`input[name="q${index}"]:checked`);
        if (selected) {
            attempted++;
            const userChoice = parseInt(selected.value);
            userAnswers[index] = userChoice;
            if (userChoice === q.correct) {
                score++;
            }
        }
    });
    
    // Handle case where not all questions are answered
    if (attempted === 0) {
        alert("Please answer at least one question before submitting.");
        hideModal();
        return;
    }
    
    // Display results
    scoreElement.textContent = `${score} out of ${total}`;
    feedbackElement.textContent = `You scored ${score} out of ${total} questions correctly. Great job!`;
    
    quizForm.style.display = 'none';
    resultContainer.style.display = 'block';
    answersContainer.style.display = 'none';
    hideModal();
}

quizForm.addEventListener('submit', function(e) {
    e.preventDefault();
    submitEvent = e; // Store event if needed, but mainly to prevent default
    
    showModal();
});

confirmSubmitBtn.addEventListener('click', function() {
    processSubmission();
});

cancelSubmitBtn.addEventListener('click', function() {
    hideModal();
});

document.getElementById('view-answers-btn').addEventListener('click', function() {
    resultContainer.style.display = 'none';
    answersContainer.style.display = 'block';
    loadAnswersReview();
});

document.getElementById('back-to-results-btn').addEventListener('click', function() {
    answersContainer.style.display = 'none';
    resultContainer.style.display = 'block';
});

function loadAnswersReview() {
    answersQuestionsContainer.innerHTML = '';
    quizData.forEach((q, index) => {
        const userChoice = userAnswers[index];
        const isCorrect = userChoice === q.correct;
        const questionDiv = document.createElement('div');
        questionDiv.className = `question answer-${isCorrect ? 'correct' : 'wrong'}`;
        questionDiv.innerHTML = `
            <h3>Question ${index + 1}: ${q.question}</h3>
            <div class="options">
                ${q.options.map((option, optIndex) => {
                    let className = '';
                    if (userChoice === optIndex) {
                        if (isCorrect) {
                            className = 'correct';
                        } else {
                            className = 'wrong';
                        }
                    } else if (optIndex === q.correct && userChoice !== q.correct) {
                        className = 'correct';
                    }
                    return `
                        <div class="answer-option ${className}">
                            ${option} ${className === 'correct' ? '✅' : className === 'wrong' ? '❌' : ''}
                        </div>
                    `;
                }).join('')}
            </div>
        `;
        answersQuestionsContainer.appendChild(questionDiv);
    });
}

loadQuiz();