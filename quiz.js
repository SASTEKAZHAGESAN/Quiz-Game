const quiz = [
  {
    question: "1. Which language is used for web styling?",
    options: ["Python", "HTML", "CSS", "C"],
    answer: "CSS"
  },
  {
    question: "2. Which language runs inside the browser?",
    options: ["Java", "C++", "JavaScript", "SQL"],
    answer: "JavaScript"
  },
  {
    question: "3. What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Makeup Language",
      "Hyper Tool Multi Language",
      "None"
    ],
    answer: "Hyper Text Markup Language"
  }
];

let index = 0;
let score = 0;

function showQuestion() {
  document.getElementById("question").innerHTML = quiz[index].question;
  document.getElementById("label1").innerHTML = quiz[index].options[0];
  document.getElementById("label2").innerHTML = quiz[index].options[1];
  document.getElementById("label3").innerHTML = quiz[index].options[2];
  document.getElementById("label4").innerHTML = quiz[index].options[3];

  document.getElementById("opt1").checked = false;
  document.getElementById("opt2").checked = false;
  document.getElementById("opt3").checked = false;
  document.getElementById("opt4").checked = false;
}

function nextQuestion() {
  let selectedOption;
  if (opt1.checked) selectedOption = label1.innerHTML;
  if (opt2.checked) selectedOption = label2.innerHTML;
  if (opt3.checked) selectedOption = label3.innerHTML;
  if (opt4.checked) selectedOption = label4.innerHTML;

  if (selectedOption === quiz[index].answer) {
    score++;
  }

  index++;

  if (index < quiz.length) {
    showQuestion();
  } else {
    document.getElementById("result").innerHTML =
      "Quiz Completed ⭐<br>Your Score: " + score + "/" + quiz.length;
  }
}

showQuestion(); // display first question
