import Question from "./question.js";
import Quiz from "./quiz.js";
import UI from "./UI.js";

const questions = [
  new Question("Столица Франции?", ["Берлин", "Париж", "Рим", "Мадрид"], 1),
  new Question("2 + 2 = ?", ["3", "4", "5", "6"], 1),
  new Question("Самая длинная река в мире?", ["Амазонка", "Нил", "Янцзы", "Миссисипи"], 0),
  new Question("Сколько континентов на Земле?", ["5", "6", "7", "8"], 2),
  new Question("Кто написал 'Войну и мир'?", ["Толстой", "Достоевский", "Пушкин", "Чехов"], 0),
  new Question("Какой газ мы вдыхаем?", ["Кислород", "Азот", "Углекислый газ", "Водород"], 0),
  new Question("Сколько дней в високосном году?", ["365", "366", "364", "367"], 1),
  new Question("Самая большая планета?", ["Земля", "Марс", "Юпитер", "Сатурн"], 2),
  new Question("Кто изобрёл лампочку?", ["Эдисон", "Ньютон", "Эйнштейн", "Тесла"], 0),
  new Question("Сколько цветов в радуге?", ["5", "6", "7", "8"], 2),
];

const quiz = new Quiz(questions);
const ui = new UI(document.getElementById("app"));

function startQuiz(name) {
  quiz.setPlayerName(name);
  renderQuestion();
}

function renderQuestion() {
  if (quiz.currentIndex >= quiz.questions.length) {
    quiz.calculateScore();
    ui.showResult(quiz.score, quiz.questions.length, quiz.playerName, () => {
      quiz.restart();
      ui.showStart(startQuiz);
    });
  } else {
    ui.showQuestion(
      quiz.getCurrentQuestion(),
      quiz.currentIndex,
      quiz.questions.length,
      quiz.answers[quiz.currentIndex],
      (answerIndex) => quiz.answerQuestion(answerIndex),
      () => {
        quiz.nextQuestion();
        renderQuestion();
      },
      () => {
        quiz.prevQuestion();
        renderQuestion();
      },
      () => {
        quiz.calculateScore();
        ui.showResult(quiz.score, quiz.questions.length, quiz.playerName, () => {
          quiz.restart();
          ui.showStart(startQuiz);
        });
      }
    );
  }
}

ui.showStart(startQuiz);
