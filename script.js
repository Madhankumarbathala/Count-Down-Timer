const minutesInput = document.getElementById("minutes");
const secondsInput = document.getElementById("seconds");
const startBtn = document.getElementById("startbtn");
const pauseBtn = document.getElementById("Pausebtn");
const resetBtn = document.getElementById("Resetbtn");
const timeDisplay = document.getElementById("timedisplay");
const statusMsg = document.getElementById("status");

let totalSeconds = 0;
let timer = null;

function updateDisplay() {
  let mins = Math.floor(totalSeconds / 60);
  let secs = totalSeconds % 60;
  timeDisplay.textContent =
    String(mins).padStart(2, "0") + ":" + String(secs).padStart(2, "0");

  if (totalSeconds <= 10 && totalSeconds > 0) {
    timeDisplay.classList.add("warning");
  } else {
    timeDisplay.classList.remove("warning");
  }
}

function startTimer() {
  if (timer) return; 


  if (totalSeconds === 0) {
    totalSeconds =
      parseInt(minutesInput.value || 0) * 60 +
      parseInt(secondsInput.value || 0);
  }
  if (totalSeconds <= 0) return;

  statusMsg.textContent = "Running...";
  timeDisplay.classList.remove("finished");

  timer = setInterval(() => {
    totalSeconds--;
    updateDisplay();

    if (totalSeconds <= 0) {
      clearInterval(timer);
      timer = null;
      timeDisplay.classList.remove("warning");
      timeDisplay.classList.add("finished");
      statusMsg.textContent = "Time's up!";
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timer);
  timer = null;
  statusMsg.textContent = "Paused";
}

function resetTimer() {
  clearInterval(timer);
  timer = null;
  totalSeconds = 0;
  minutesInput.value = 0;
  secondsInput.value = 30;
  timeDisplay.classList.remove("warning", "finished");
  updateDisplay();
  statusMsg.textContent = "Ready";
}

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);

updateDisplay();
statusMsg.textContent = "Ready";