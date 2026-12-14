const questions = [
  {
    category: "Science",
    question: "What planet is known as the Red Planet?",
    choices: ["Mars", "Earth", "Venus"],
    answer: "Mars",
  },
  {
    category: "Math",
    question: "What is 5 + 7?",
    choices: ["10", "11", "12"],
    answer: "12",
  },
  {
    category: "Geography",
    question: "What is the capital of Japan?",
    choices: ["Tokyo", "Seoul", "Beijing"],
    answer: "Tokyo",
  },
  {
    category: "Programming",
    question: "Which language runs in the browser?",
    choices: ["Java", "JavaScript", "Python"],
    answer: "JavaScript",
  },
  {
    category: "History",
    question: "Who was the first President of the United States?",
    choices: ["George Washington", "Abraham Lincoln", "John Adams"],
    answer: "George Washington",
  },
];

function getRandomQuestion(questions) {
  const randomIndex = Math.floor(Math.random() * questions.length);
  return questions[randomIndex];
}

function getRandomComputerChoice(choices) {
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}

function getResults(question, computerChoice) {
  if (computerChoice === question.answer) {
    return "The computer's choice is correct!";
  } else {
    return `The computer's choice is wrong. The correct answer is: ${question.answer}`;
  }
}
