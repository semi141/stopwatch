let hour = 0, minute = 0, second = 0, millisecond = 0;
let timer = null;

const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("reset");

function updateDisplay() {
  const h = String(hour).padStart(2, "0");
  const m = String(minute).padStart(2, "0");
  const s = String(second).padStart(2, "0");
  const ms = String(millisecond).padStart(2, "0");
  document.getElementById("display").textContent = `${h}:${m}:${s}:${ms}`;
}

// スタートボタン
document.getElementById("start").addEventListener("click", () => {
  if (timer === null) {
    timer = setInterval(() => {
      millisecond++;
      if (millisecond >= 100) {
        millisecond = 0;
        second++;
      }
      if (second >= 60) {
        second = 0;
        minute++;
      }
      if (minute >= 60) {
        minute = 0;
        hour++;
      }
      updateDisplay();
    }, 10);

    startBtn.disabled = true;
    stopBtn.disabled = false;
    resetBtn.disabled = false;
  }
});

// ストップボタン
document.getElementById("stop").addEventListener("click", () => {
  clearInterval(timer);
  timer = null;

  startBtn.disabled = false;
});

// リセットボタン
document.getElementById("reset").addEventListener("click", () => {
  clearInterval(timer);
  timer = null;
  hour = 0; minute = 0; second = 0; millisecond = 0;
  updateDisplay();

  startBtn.disabled = false;
});
