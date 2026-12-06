
const movieScene = document.getElementById("movieScene");
const wishScene = document.getElementById("wishScene");
const surpriseScene = document.getElementById("surpriseScene");
const dreamScene = document.getElementById("dreamScene");
const letterScene = document.getElementById("letterScene");

function showScene(scene) {
    document.querySelectorAll(".scene").forEach(item => {
        item.classList.remove("active");
    });

    scene.classList.add("active");
}

// OUR MOVIE: move to cake after 4 seconds
setTimeout(() => {
    showScene(wishScene);
}, 4000);


// MAKE A WISH: click all 5 candles
const candles = document.querySelectorAll(".candle");
let blownCandles = 0;

candles.forEach(candle => {
    candle.addEventListener("click", () => {
        if (candle.classList.contains("blown")) return;

        candle.classList.add("blown");
        blownCandles++;

        if (blownCandles === candles.length) {
            setTimeout(() => {
                showScene(surpriseScene);
            }, 1500);
        }
    });
});


// ONE LAST SURPRISE: only Ragul can unlock
const nameInput = document.getElementById("nameInput");
const unlockButton = document.getElementById("unlockButton");
const nameMessage = document.getElementById("nameMessage");

function checkName() {
    const enteredName = nameInput.value.trim().toLowerCase();

    if (enteredName === "ragul") {
        nameMessage.textContent = "Surprise unlocked! ❤️";

        setTimeout(() => {
            showScene(dreamScene);
        }, 1000);
    } else {
        nameMessage.textContent = "Oops! Wrong name! Try again ❤️";
        nameInput.value = "";
        nameInput.focus();
    }
}

unlockButton.addEventListener("click", checkName);

nameInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        checkName();
    }
});


// OUR LITTLE DREAMS
const dreamCards = document.querySelectorAll(".dream-card");
const dreamPopup = document.getElementById("dreamPopup");
const dreamTitle = document.getElementById("dreamTitle");
const dreamDescription = document.getElementById("dreamDescription");

const dreams = {
    trip: {
        title: "Dream Trip 🌍",
        description: "Namma rendu perum sernthu oru beautiful trip poganum. Neraya photos eduthu, sunsets paathu, cute memories create pannanum."
    },

    home: {
        title: "Our Dream Home 🏡",
        description: "Namma own-ah oru chinna beautiful home irukkanum. Anga love, happiness, laughter nu eppovume full-ah irukkanum."
    },

    forever: {
        title: "Forever Together ❤️",
        description: "Evlo challenges vandhalum rendu perum orutharukku oruthar support-ah irukkanum. Eppovume sernthu happy-ah life-ah enjoy pannanum."
    }
};

const openedDreams = new Set();

dreamCards.forEach(card => {
    card.addEventListener("click", () => {
        const dream = dreams[card.dataset.dream];

        dreamTitle.textContent = dream.title;
        dreamDescription.textContent = dream.description;

        openedDreams.add(card.dataset.dream);
        card.classList.add("opened");

        dreamPopup.classList.add("show");
    });
});


// Close popup; after all three dreams, show final letter
function closeDreamPopup() {
    dreamPopup.classList.remove("show");

    if (openedDreams.size === 3) {
        setTimeout(() => {
            showScene(letterScene);
        }, 700);
    }
}

document.getElementById("closePopup").addEventListener("click", closeDreamPopup);
document.getElementById("closeDreamButton").addEventListener("click", closeDreamPopup);
