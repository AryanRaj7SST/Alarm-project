

const s = document.getElementById("s");
const secondsInput = document.getElementById("secondsInput");
const startBtn = document.getElementById("start");
const beep = document.getElementById("beep");
let interval;

startBtn.addEventListener("click", () => {
  let seconds = Number(secondsInput.value);
  if (!seconds || seconds <= 0) return;

  clearInterval(interval);
  s.textContent = seconds;

  interval = setInterval(() => {
    seconds--;
    s.textContent = seconds;

    if (seconds <= 0) {
      clearInterval(interval);
      s.textContent = 0;
      beep.play();
    }
  }, 1000);
});
