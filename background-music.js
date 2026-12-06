const backgroundSong = new Audio("background-song.mp3");

backgroundSong.loop = true;
backgroundSong.preload = "auto";

const currentPage = window.location.pathname.toLowerCase();

const isPage1 = currentPage.endsWith("index.html") ||
                currentPage.endsWith("/");
const isPage5 = currentPage.endsWith("page5.html");

let musicStarted = false;
let positionRestored = false;

function saveSongPosition() {
    if (musicStarted && Number.isFinite(backgroundSong.currentTime)) {
        sessionStorage.setItem(
            "backgroundSongTime",
            String(backgroundSong.currentTime)
        );
    }
}

function restoreSongPosition() {
    if (positionRestored) return;

    const savedTime = Number(
        sessionStorage.getItem("backgroundSongTime") || 0
    );

    if (savedTime > 0) {
        backgroundSong.currentTime = savedTime;
    }

    positionRestored = true;
}

window.startBackgroundSong = async function () {
    if (musicStarted && !backgroundSong.paused) return;

    try {
        if (backgroundSong.readyState < 1) {
            await new Promise((resolve, reject) => {
                backgroundSong.addEventListener(
                    "loadedmetadata", resolve, { once: true }
                );
                backgroundSong.addEventListener(
                    "error", reject, { once: true }
                );
                backgroundSong.load();
            });
        }

        restoreSongPosition();
        await backgroundSong.play();
        musicStarted = true;
    } catch (error) {
        console.log("Song 1 could not play:", error);
    }
};

window.resumeBackgroundSong = function () {
    return window.startBackgroundSong();
};

if (!isPage1 && !isPage5) {
    window.startBackgroundSong();
}

backgroundSong.addEventListener("timeupdate", saveSongPosition);
backgroundSong.addEventListener("pause", saveSongPosition);

window.addEventListener("pagehide", () => {
    saveSongPosition();
    backgroundSong.pause();
});

document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
        saveSongPosition();
    }
});
