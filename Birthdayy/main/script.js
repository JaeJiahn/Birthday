
// All quiz questions and their correct answers
const questions = [
    {
        question: "What is Takashi Mitsuya's exact birthday?",
        choices: [
            "June 12, 1990",
            "June 21, 1990",
            "July 12, 1990",
            "May 12, 1990"
        ],
        answer: 0
    },
    {
        question: "What is Mitsuya's blood type?",
        choices: ["O", "B", "A", "AB"],
        answer: 2
    },
    {
        question: "Which position does Mitsuya hold in the Tokyo Manji Gang?",
        choices: [
            "First Division Captain",
            "Second Division Captain",
            "Third Division Captain",
            "Fourth Division Captain"
        ],
        answer: 1
    },
    {
        question: "Which of these is NOT one of Mitsuya's listed aliases?",
        choices: ["Taka-chan", "Joker", "Taka", "None of the above"],
        answer: 2
    },
    {
        question: "What is Mitsuya's special skill according to the official character book?",
        choices: [
            "Designing clothes from memory",
            "Telling the type of fabric just by touching it",
            "Repairing sewing machines",
            "Drawing clothing patterns perfectly"
        ],
        answer: 1
    },
    {
        question: "What is Mitsuya's favorite spot?",
        choices: [
            "The Toman hideout",
            "A rooftop after school",
            "An empty classroom after school",
            "His family's living room"
        ],
        answer: 2
    },
    {
        question: "What does Mitsuya particularly like doing?",
        choices: [
            "Sewing clothes for his sisters",
            "Removing wrinkles by ironing",
            "Altering clothes for his sisters",
            "Organizing his fabric collection"
        ],
        answer: 1
    },
    {
        question: "Which of these does Mitsuya dislike?",
        choices: [
            "Hakkai overdoing things",
            "Takemichi being too serious",
            "Draken teasing him",
            "Mikey being late"
        ],
        answer: 0
    },
    {
        question: "What does Mitsuya's dream involve?",
        choices: [
            "Becoming a gang leader",
            "Becoming a magazine editor",
            "Becoming a designer",
            "Opening a motorcycle shop"
        ],
        answer: 2
    },
    {
        question: "Who had known Mitsuya the longest among Toman's members?",
        choices: ["Mikey", "Draken", "Baji", "Hakkai"],
        answer: 0
    },
    {
        question: "Where is Mitsuya's dragon tattoo located?",
        choices: [
            "Left temple",
            "Right temple",
            "Back of his neck",
            "Left shoulder"
        ],
        answer: 1
    },
    {
        question: "Which of these is one of Mitsuya's younger sisters?",
        choices: ["Yuzuha", "Luna", "Yua", "Iana"],
        answer: 1
    },
    {
        question: "How many sisters does Mitsuya have?",
        choices: ["1", "3", "2", "4"],
        answer: 2
    },
    {
        question: "What is Mitsuya's general attitude toward fighting?",
        choices: [
            "He actively seeks fights",
            "He refuses to fight under any circumstances",
            "He prefers peace but will fight to protect what is dear to him",
            "He only fights when Mikey orders him to"
        ],
        answer: 2
    },
    {
        question: "What is Mitsuya's listed motorcycle?",
        choices: [
            "Goki Suzuki GSX 250E 1984",
            "Suzuki GSX 400 Impulse",
            "Suzuki GT380",
            "Suzuki GSX250E"
        ],
        answer: 1
    },
    {
        question: "What rank did Mitsuya receive in the Character Popularity Poll mentioned on his Wiki page?",
        choices: ["5th", "6th", "8th", "10th"],
        answer: 2,
        round: "BONUS ROUND 😈"
    },
    {
        question: 'In the "Who do you want to marry?" question mentioned in the official character book trivia, where did Mitsuya rank?',
        choices: ["1st", "2nd", "3rd", "4th"],
        answer: 1,
        round: "BONUS ROUND 😈"
    },
    {
        question: 'In the "Who\'s likely to be rich?" question, what rank did Mitsuya receive?',
        choices: ["1st", "2nd", "3rd", "4th"],
        answer: 2,
        round: "BONUS ROUND 😈"
    },
    {
        question: "Which statement about Mitsuya's mechanical ability is specifically mentioned in his trivia?",
        choices: [
            "He is excellent with machines",
            "He repairs Toman's motorcycles",
            "He is not good with mechanical stuff",
            "He designed his own motorcycle"
        ],
        answer: 2,
        round: "BONUS ROUND 😈"
    },
    {
        question: "According to Hakkai, what unusual thing does Mitsuya do when using a keyboard?",
        choices: [
            "He only uses one finger",
            "He types without looking",
            "He uses only his left hand",
            "He types extremely fast"
        ],
        answer: 0,
        round: "FINAL BOSS QUESTION 💀"
    }
];

// Quiz variables
let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let userAnswers = [];

// Get HTML elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const reviewScreen = document.getElementById("review-screen");

const questionNumber = document.getElementById("question-number");
const scoreDisplay = document.getElementById("score-display");
const progress = document.getElementById("progress");
const roundLabel = document.getElementById("round-label");
const questionText = document.getElementById("question");
const choicesContainer = document.getElementById("choices");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");

// Switch between screens
function showScreen(screen) {
    document.querySelectorAll(".screen").forEach(item => {
        item.classList.remove("active");
    });

    screen.classList.add("active");
}

// Start the quiz
document.getElementById("start-btn").addEventListener("click", () => {
    currentQuestion = 0;
    score = 0;
    userAnswers = [];

    showScreen(quizScreen);
    displayQuestion();
});

// Display the current question
function displayQuestion() {
    selectedAnswer = null;

    const q = questions[currentQuestion];

    questionNumber.textContent =
        `QUESTION ${currentQuestion + 1} / ${questions.length}`;

    scoreDisplay.textContent = `Score: ${score}`;

    progress.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    roundLabel.textContent = q.round || "MAIN ROUND ♡";

    questionText.textContent = q.question;

    feedback.textContent = "";
    nextBtn.disabled = true;

    nextBtn.textContent =
        currentQuestion === questions.length - 1
            ? "SEE MY RESULTS →"
            : "NEXT QUESTION →";

    choicesContainer.innerHTML = "";

    // Create the four answer buttons
    q.choices.forEach((choice, index) => {
        const button = document.createElement("button");

        button.classList.add("choice");

        const letter = String.fromCharCode(65 + index);

        button.textContent = `${letter}. ${choice}`;

        button.addEventListener("click", () => {
            selectAnswer(index);
        });

        choicesContainer.appendChild(button);
    });
}

// Check the selected answer
function selectAnswer(index) {
    if (selectedAnswer !== null) return;

    selectedAnswer = index;

    const q = questions[currentQuestion];
    const buttons = document.querySelectorAll(".choice");

    userAnswers[currentQuestion] = index;

    buttons.forEach((button, i) => {
        button.disabled = true;

        if (i === q.answer) {
            button.classList.add("correct");
        }

        if (i === index && index !== q.answer) {
            button.classList.add("wrong");
        }
    });

    // Update score and feedback
    if (index === q.answer) {
        score++;
        feedback.textContent = "CORRECT! YOU KNOW YOUR TAKA! ♡";
        feedback.style.color = "#438653";
    } else {
        feedback.textContent = "WRONG! BETTER LUCK NEXT TIME 😭";
        feedback.style.color = "#b94c4c";
    }

    scoreDisplay.textContent = `Score: ${score}`;

    nextBtn.disabled = false;
}

// Move to the next question
nextBtn.addEventListener("click", () => {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        displayQuestion();
    } else {
        showResults();
    }
});

// Calculate and display the final result
function showResults() {
    showScreen(resultScreen);

    document.getElementById("final-score").textContent =
        `${score}/${questions.length}`;

    document.getElementById("correct-count").textContent = score;

    document.getElementById("wrong-count").textContent =
        questions.length - score;

    let title = "";
    let message = "";

    if (score >= 18) {
        title = "MITSUYA'S SOULMATE??? 😭";
        message = "GIRL, ARE YOU TWO SECRETLY MARRIED?! YOU KNOW HIM WAY TOO WELL.";
    } else if (score >= 15) {
        title = "Certified Taka-chan fan 🥰";
        message = "Now THAT is a dedicated fan. Mitsuya would be proud!";
    } else if (score >= 11) {
        title = "You know him pretty well 👀";
        message = "Not bad! But there are still a few things to learn about Taka.";
    } else if (score >= 6) {
        title = "You have some studying to do";
        message = "Time to revisit the Mitsuya archives. Hahahaha!";
    } else {
        title = "GIRL... DO YOU EVEN KNOW MITSUYA 😭";
        message = "I'M SPEECHLESS. PLEASE GO STUDY YOUR TAKA-CHAN LORE.";
    }

    document.getElementById("result-title").textContent = title;
    document.getElementById("result-message").textContent = message;
}

// Show all correct answers and the friend's answers
document.getElementById("review-btn").addEventListener("click", () => {
    const reviewContainer = document.getElementById("answer-review");

    reviewContainer.innerHTML = "";

    questions.forEach((q, index) => {
        const userAnswer = userAnswers[index];
        const correctAnswer = q.answer;

        const isCorrect = userAnswer === correctAnswer;

        const item = document.createElement("div");
        item.classList.add("review-item");

        const question = document.createElement("strong");
        question.textContent = `${index + 1}. ${q.question}`;

        const yourAnswer = document.createElement("p");
        yourAnswer.className = isCorrect ? "right-answer" : "wrong-answer";

        yourAnswer.textContent =
            `Your answer: ${String.fromCharCode(65 + userAnswer)}. ${q.choices[userAnswer]}`;

        const correct = document.createElement("p");
        correct.className = "right-answer";

        correct.textContent =
            `Correct answer: ${String.fromCharCode(65 + correctAnswer)}. ${q.choices[correctAnswer]}`;

        item.appendChild(question);
        item.appendChild(yourAnswer);

        if (!isCorrect) {
            item.appendChild(correct);
        }

        reviewContainer.appendChild(item);
    });

    showScreen(reviewScreen);
});

// Return to results
document.getElementById("back-btn").addEventListener("click", () => {
    showScreen(resultScreen);
});

// Restart the quiz
document.getElementById("restart-btn").addEventListener("click", () => {
    currentQuestion = 0;
    score = 0;
    userAnswers = [];

    showScreen(startScreen);
});
