const video = document.getElementById("video");
const playPause = document.getElementById("playPause");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const speed = document.getElementById("speed");
const fullscreen = document.getElementById("fullscreen");
const fileInput = document.getElementById("fileInput");
const time = document.getElementById("time");

// Upload Video
fileInput.addEventListener("change", function () {
    const file = this.files[0];
    if (file) {
        const url = URL.createObjectURL(file);
        video.src = url;
        video.load();
    }
});

// Play Pause
playPause.addEventListener("click", () => {
    if (video.paused) {
        video.play();
        playPause.innerText = "⏸";
    } else {
        video.pause();
        playPause.innerText = "▶";
    }
});

// Update Progress
video.addEventListener("timeupdate", () => {
    progress.value = (video.currentTime / video.duration) * 100 || 0;

    let currentMin = Math.floor(video.currentTime / 60);
    let currentSec = Math.floor(video.currentTime % 60);

    let totalMin = Math.floor(video.duration / 60) || 0;
    let totalSec = Math.floor(video.duration % 60) || 0;

    if(currentSec < 10) currentSec = "0" + currentSec;
    if(totalSec < 10) totalSec = "0" + totalSec;

    time.innerText = `${currentMin}:${currentSec} / ${totalMin}:${totalSec}`;
});

// Seek Video
progress.addEventListener("input", () => {
    video.currentTime = (progress.value / 100) * video.duration;
});

// Volume
volume.addEventListener("input", () => {
    video.volume = volume.value;
});

// Speed Control
speed.addEventListener("change", () => {
    video.playbackRate = speed.value;
});

// Fullscreen
fullscreen.addEventListener("click", () => {
    video.requestFullscreen();
});

// Keyboard Shortcuts
document.addEventListener("keydown", (e) => {
    if(e.code === "Space"){
        playPause.click();
    }
});