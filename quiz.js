let questions = [
    {
        question: "What does CPU stand for?",
        answer: "central processing unit"
    },
    {
        question: "Which language is used to structure a webpage?",
        answer: "html"
    },
    {
        question: "What is the brain of a computer called?",
        answer: "cpu"
    },
    {
        question: "Which of the following is an input device?",
        answer: "keyboard"
    },
    {
        question: "What does RAM stand for?",
        answer: "random access memory"
    }
];

let score = 0;

for (let i = 0; i < questions.length; i++) {

    let userAnswer = prompt(questions[i].question);

    if (userAnswer !== null &&
        userAnswer.toLowerCase().trim() === questions[i].answer) {

        alert("Correct Answer!");
        score++;

    } else {
        alert("Wrong Answer! Correct answer: " + questions[i].answer);
    }
}

alert("Quiz Completed!\nYour Score: " + score + "/" + questions.length);