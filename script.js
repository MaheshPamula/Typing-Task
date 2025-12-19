let time = 120;
let timer;
let started = false;

function startTest() {
  if (!started) {
    started = true;
    timer = setInterval(updateTime, 1000);
  }
}

function updateTime() {
  if (time > 0) {
    time--;
    document.getElementById("time").innerText = time;
  } else {
    clearInterval(timer);
    calculateResult();
    document.getElementById("input").disabled = true;
  }
}

function calculateResult() {
  let text = document.getElementById("text").innerText;
  let input = document.getElementById("input").value;

  let textWords = text.split(" ");
  let inputWords = input.split(" ");

  let correct = 0;

  for (let i = 0; i < inputWords.length; i++) {
    if (inputWords[i] === textWords[i]) {
      correct++;
    }
  }

  let wpm = Math.round((inputWords.length / 120) * 60);
  let accuracy = Math.round((correct / textWords.length) * 100);

  document.getElementById("wpm").innerText = wpm;
  document.getElementById("accuracy").innerText = accuracy;
}








