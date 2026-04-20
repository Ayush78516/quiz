const quizData = [
    {
        question: "Which scheduling algorithm may lead to starvation?",
        a: "Round Robin", b: "Shortest Job First", c: "First Come First Served", d: "None",
        correct: "b",
    },
    {
        question: "In JavaScript, 'localStorage' data is stored in:",
        a: "Server Database", b: "Cloud Storage", c: "Web Browser", d: "Session Cookies",
        correct: "c",
    }
];

const quiz = document.getElementById('quiz');
const answerEls = document.querySelectorAll('.answer');
const questionEl = document.getElementById('question');
const a_text = document.getElementById('a_text');
const b_text = document.getElementById('b_text');
const c_text = document.getElementById('c_text');
const d_text = document.getElementById('d_text');
const submitBtn = document.getElementById('submit');

let currentQuiz = 0;
let score = 0;

loadQuiz();

function loadQuiz() {
    deselectAnswers();
    const currentQuizData = quizData[currentQuiz];
    questionEl.innerText = currentQuizData.question;
    a_text.innerText = currentQuizData.a;
    b_text.innerText = currentQuizData.b;
    c_text.innerText = currentQuizData.c;
    d_text.innerText = currentQuizData.d;
}

function deselectAnswers() {
    answerEls.forEach(answerEl => answerEl.checked = false);
}

function getSelected() {
    let answer;
    answerEls.forEach(answerEl => {
        if(answerEl.checked) answer = answerEl.id;
    });
    return answer;
}

submitBtn.addEventListener('click', () => {
    const answer = getSelected();
    if(answer) {
        if(answer === quizData[currentQuiz].correct) score++;
        currentQuiz++;
        if(currentQuiz < quizData.length) loadQuiz();
        else quiz.innerHTML = `<h2>Result: ${score}/${quizData.length} correct.</h2> <button onclick="location.reload()">Reload</button>`;
    }
});