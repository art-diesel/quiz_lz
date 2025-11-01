export default class Quiz {
  constructor(questions) {
    this.questions = questions;
    this.currentIndex = 0;
    this.score = 0;
    this.playerName = "";
    this.answers = new Array(questions.length).fill(null);
  }

  setPlayerName(name) {
    this.playerName = name;
  }

  getCurrentQuestion() {
    return this.questions[this.currentIndex];
  }

  answerQuestion(answerIndex) {
    this.answers[this.currentIndex] = answerIndex;
  }

  nextQuestion() {
    if (this.currentIndex < this.questions.length - 1) {
      this.currentIndex++;
    }
  }

  prevQuestion() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
    }
  }

  calculateScore() {
    this.score = this.answers.reduce((acc, ans, i) => {
      if (ans !== null && this.questions[i].isCorrect(ans)) {
        return acc + 1;
      }
      return acc;
    }, 0);
  }

  restart() {
    this.currentIndex = 0;
    this.score = 0;
    this.playerName = "";
    this.answers.fill(null);
  }
}
