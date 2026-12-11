
// Check whether music has already started in this session
const musicStarted = sessionStorage.getItem("musicStarted");

// Create the audio player
const backgroundMusic = new Audio("assets/mixkit-yoga-song-444.mp3");

backgroundMusic.loop = true;
backgroundMusic.volume = 0.2;

// Restore the previous playback position
const savedTime = sessionStorage.getItem("musicTime");

if (savedTime) {
    backgroundMusic.currentTime = Number(savedTime);
}

// Start music if it has already been started on the Welcome page
if (musicStarted === "true") {
    backgroundMusic.play().catch(error => {
        console.log("Music playback could not start:", error);
    });
}

// Save the playback position before leaving a page
window.addEventListener("pagehide", () => {
    if (!backgroundMusic.paused) {
        sessionStorage.setItem("musicTime", backgroundMusic.currentTime);
    }
});

// Fade out music on ending pages
const endingPages = ["stillness.html", "coexistence.html", "lost.html"];

const currentPage = window.location.pathname.split("/").pop();

if (endingPages.includes(currentPage)) {
    let fadeVolume = backgroundMusic.volume;

    const fadeInterval = setInterval(() => {
        fadeVolume -= 0.01;

        if (fadeVolume <= 0) {
            fadeVolume = 0;
            backgroundMusic.volume = 0;
            backgroundMusic.pause();
            clearInterval(fadeInterval);
        } else {
            backgroundMusic.volume = fadeVolume;
        }
    }, 100);
}
