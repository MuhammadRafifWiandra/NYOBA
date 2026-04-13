const music = document.getElementById("bgMusic");
const btn = document.querySelector(".music-btn");

let isPlaying = false;

function toggleMusic() {
  if (isPlaying) {
    music.pause();
    btn.innerHTML = "🔇 OFF";
  } else {
    music.play();
    btn.innerHTML = "🔊 ON";
  }
  isPlaying = !isPlaying;
}