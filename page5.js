
// =====================================
// PAGE SECTION CONTROL
// =====================================

const sections = [
    "musicSection",
    "storySection",
    "constellationSection",
    "giftsSection",
    "birthdayMessageSection",
    "heartGameSection"
];

function showSection(id) {
    sections.forEach(sectionId => {
        document.getElementById(sectionId).classList.remove("active");
    });

    document.getElementById(id).classList.add("active");
}

showSection("musicSection");


// =====================================
// MUSIC PLAYER - SONG 2
// =====================================

const song = document.getElementById("birthdaySong");

const playPause = document.getElementById("playPause");
const progressBar = document.getElementById("progressBar");

const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");

const albumDisc = document.getElementById("albumDisc");
const equalizer = document.getElementById("equalizer");

function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return "0:00";

    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);

    return `${mins}:${secs.toString().padStart(2, "0")}`;
}

playPause.addEventListener("click", async () => {
    if (song.paused) {
        try {
            await song.play();
        } catch (error) {
            alert("Song play aagala. Audio file check pannunga.");
        }
    } else {
        song.pause();
    }
});

song.addEventListener("play", () => {
    playPause.textContent = "❚❚";
    albumDisc.classList.add("playing");
    equalizer.classList.add("playing");
});

song.addEventListener("pause", () => {
    playPause.textContent = "▶";
    albumDisc.classList.remove("playing");
    equalizer.classList.remove("playing");
});

song.addEventListener("loadedmetadata", () => {
    duration.textContent = formatTime(song.duration);
});

song.addEventListener("timeupdate", () => {
    currentTime.textContent = formatTime(song.currentTime);

    if (song.duration) {
        progressBar.value =
            (song.currentTime / song.duration) * 100;
    }
});

progressBar.addEventListener("input", () => {
    if (song.duration) {
        song.currentTime =
            (progressBar.value / 100) * song.duration;
    }
});

document.getElementById("previousSong").addEventListener("click", () => {
    song.currentTime = 0;
});

document.getElementById("nextSong").addEventListener("click", () => {
    song.currentTime = 0;
});


// =====================================
// CONTINUE - RESUME SONG 1
// =====================================

document.getElementById("continueToStory").addEventListener("click", () => {

    song.pause();

    sessionStorage.setItem("resumeBackgroundSong", "true");

    showSection("storySection");

    if (window.resumeBackgroundSong) {
        window.resumeBackgroundSong();
    }
});


// =====================================
// OUR STORY
// =====================================

const timelineCards = document.querySelectorAll(".timeline-card");

timelineCards.forEach(card => {
    card.addEventListener("click", () => {
        card.classList.toggle("revealed");
    });
});

document.getElementById("continueToConstellation").addEventListener("click", () => {
    showSection("constellationSection");
});


// =====================================
// OUR CONSTELLATION
// =====================================

const stars = document.querySelectorAll(".memory-star");

const constellationSection =
    document.getElementById("constellationSection");

const constellationMessage =
    document.getElementById("constellationMessage");

let clickedStars = 0;

stars.forEach(star => {
    star.addEventListener("click", () => {

        if (star.classList.contains("unlocked")) return;

        star.classList.add("unlocked");
        clickedStars++;

        constellationMessage.textContent =
            `${clickedStars}/3 memories unlocked ⭐`;

        if (clickedStars === 1) {
            constellationSection.classList.add("blue");
        }

        if (clickedStars === 2) {
            constellationSection.classList.remove("blue");
        }

        if (clickedStars === 3) {

            constellationMessage.textContent =
                "All memories unlocked! ❤️";

            constellationSection.classList.add("blue");

            setTimeout(() => {
                constellationSection.classList.remove("blue");
                showSection("giftsSection");
            }, 1200);
        }
    });
});


// =====================================
// MYSTERY GIFTS
// =====================================

const giftMessages = [
    "Un smile enakku eppovume romba special! ❤️",
    "Un kooda irukkura ovvoru moment-um enakku precious! 💗",
    "Nee en life-la vandhadhu enakku oru beautiful gift! 🎀",
    "Un dreams ellamey kandippa achieve pannanum! ✨",
    "I love you so much, my Prince! ❤️"
];

const gifts = document.querySelectorAll(".gift-box");

const giftCounter = document.getElementById("giftCounter");
const giftPopup = document.getElementById("giftPopup");
const giftMessage = document.getElementById("giftMessage");

const closeGift = document.getElementById("closeGift");
const closeGiftBottom = document.getElementById("closeGiftBottom");

const allGiftsFound = document.getElementById("allGiftsFound");

let foundGifts = 0;

gifts.forEach((gift, index) => {
    gift.addEventListener("click", () => {

        if (gift.classList.contains("opened")) return;

        gift.classList.add("opened");
        foundGifts++;

        giftCounter.textContent = `${foundGifts}/5 gifts found`;
        giftMessage.textContent = giftMessages[index];

        giftPopup.classList.add("show");
    });
});


// BOTH BUTTONS CLOSE THE GIFT POPUP

closeGift.addEventListener("click", closeGiftPopup);
closeGiftBottom.addEventListener("click", closeGiftPopup);

function closeGiftPopup() {
    giftPopup.classList.remove("show");

    if (foundGifts === 5) {
        allGiftsFound.classList.add("show");
    }
}


// =====================================
// FINAL SURPRISE
// =====================================

document.getElementById("openFinalSurprise").addEventListener("click", () => {

    showSection("birthdayMessageSection");

});


// =====================================
// BIRTHDAY MESSAGE - TOUCH ANYWHERE
// =====================================

const birthdayMessageSection =
    document.getElementById("birthdayMessageSection");

birthdayMessageSection.addEventListener("click", () => {

    if (birthdayMessageSection.classList.contains("active")) {
        showSection("heartGameSection");
    }

});


// =====================================
// HEART COLLECTION GAME
// =====================================

const startGame = document.getElementById("startGame");
const heartCounter = document.getElementById("heartCounter");
const heartGameArea = document.getElementById("heartGameArea");
const secretUnlocked = document.getElementById("secretUnlocked");

let collectedHearts = 0;
let gameStarted = false;
let heartSpawner = null;

const heartSymbols = ["❤️", "💗", "💖", "💕", "💘", "💝"];

startGame.addEventListener("click", () => {

    if (gameStarted) return;

    gameStarted = true;
    startGame.style.display = "none";

    createHearts();

    heartSpawner = setInterval(createHearts, 650);
});

function createHearts() {

    if (collectedHearts >= 10) return;

    const heart = document.createElement("button");

    heart.type = "button";
    heart.className = "floating-heart";

    heart.textContent = heartSymbols[
        Math.floor(Math.random() * heartSymbols.length)
    ];

    heart.style.left = `${Math.random() * 88}%`;
    heart.style.animationDuration = `${4 + Math.random() * 3}s`;
    heart.style.fontSize = `${24 + Math.random() * 18}px`;

    heart.addEventListener("click", () => {

        if (heart.classList.contains("collected")) return;

        heart.classList.add("collected");
        heart.remove();

        collectedHearts++;

        heartCounter.textContent = `${collectedHearts}/10 hearts`;

        if (collectedHearts === 10) {
            clearInterval(heartSpawner);
            finishGame();
        }
    });

    heart.addEventListener("animationend", () => {
        heart.remove();
    });

    heartGameArea.appendChild(heart);
}

function finishGame() {

    heartGameArea.innerHTML = "";
    startGame.style.display = "none";

    secretUnlocked.classList.add("show");

    setTimeout(() => {
        window.location.href = "page6.html";
    }, 3000);
}
