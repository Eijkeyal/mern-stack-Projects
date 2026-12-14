const display = document.getElementById("display");

function playSound(key) {
  const audio = document.getElementById(key);

  if (!audio) return;

  audio.currentTime = 0;
  audio.play();

  display.innerText = audio.parentElement.id;
}

document.querySelectorAll(".drum-pad").forEach((pad) => {
  pad.addEventListener("click", () => {
    playSound(pad.innerText.trim());
  });
});

document.addEventListener("keydown", (event) => {
  const key = event.key.toUpperCase();

  if ("QWEASDZXC".includes(key)) {
    playSound(key);
  }
});
