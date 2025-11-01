export default class UI {
  constructor(appElement) {
    this.app = appElement;
  }

  showStart(onStart) {
    this.app.innerHTML = `
      <h2>Добро пожаловать в анкету</h2>
      <input type="text" id="playerName" placeholder="Введите имя">
      <button id="startBtn">Начать</button>
    `;
    document.getElementById("startBtn").onclick = () => {
      const name = document.getElementById("playerName").value.trim();
      if (name) onStart(name);
      else alert("Введите имя!");
    };
  }

  showQuestion(question, currentIndex, total, selectedAnswer, onAnswer, onNext, onPrev, onFinish) {
    this.app.innerHTML = `
      <h3>Вопрос ${currentIndex + 1} из ${total}</h3>
      <p>${question.text}</p>
      <div id="options"></div>
      <div class="nav-buttons">
        <button id="prevBtn">Назад</button>
        <button id="nextBtn">${currentIndex === total - 1 ? "Завершить" : "Дальше"}</button>
      </div>
    `;

    const optionsDiv = document.getElementById("options");
    question.options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.textContent = opt;
      if (selectedAnswer === i) btn.style.background = "#d3d3d3";
      btn.onclick = () => {
        onAnswer(i);
        this.showQuestion(question, currentIndex, total, i, onAnswer, onNext, onPrev, onFinish);
      };
      optionsDiv.appendChild(btn);
    });

    document.getElementById("prevBtn").onclick = onPrev;
    document.getElementById("nextBtn").onclick = () => {
      if (currentIndex === total - 1) {
        onFinish();
      } else {
        onNext();
      }
    };
  }

  showResult(score, total, playerName, onRestart) {
    this.app.innerHTML = `
      <h2>Результат</h2>
      <p>${playerName}, вы набрали ${score} из ${total}</p>
      <button id="restartBtn">Пройти заново</button>
    `;
    document.getElementById("restartBtn").onclick = onRestart;
  }
}
