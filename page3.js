
const codeInputs = document.querySelectorAll(".code-input");
const codeMessage = document.getElementById("codeMessage");

const introScreen = document.getElementById("introScreen");
const birthdayCard = document.getElementById("birthdayCard");
const loadingScreen = document.getElementById("loadingScreen");
const finalScreen = document.getElementById("finalScreen");
const loadingText = document.getElementById("loadingText");
const tapNextNote = document.getElementById("tapNextNote");

const correctCode = "2508";

let canGoNext = false;


// TOUCH ANYWHERE ON FINAL SCREEN TO OPEN PAGE 4

finalScreen.addEventListener("click", () => {
    if (canGoNext) {
        window.location.href = "page4.html";
    }
});


// SECRET CODE INPUT

codeInputs.forEach((input, index) => {

    input.addEventListener("input", () => {

        input.value = input.value.replace(/\D/g, "").slice(0, 1);

        if (input.value && index < codeInputs.length - 1) {
            codeInputs[index + 1].focus();
        }

        checkCode();
    });


    input.addEventListener("keydown", (event) => {

        if (
            event.key === "Backspace" &&
            !input.value &&
            index > 0
        ) {
            codeInputs[index - 1].focus();
        }

    });


    input.addEventListener("paste", (event) => {

        event.preventDefault();

        const pasted = event.clipboardData
            .getData("text")
            .replace(/\D/g, "")
            .slice(0, 4);

        pasted.split("").forEach((digit, i) => {
            codeInputs[i].value = digit;
        });

        codeInputs[Math.min(pasted.length, 3)].focus();

        checkCode();
    });

});


// CHECK SECRET CODE

function checkCode() {

    const enteredCode = Array.from(codeInputs)
        .map(input => input.value)
        .join("");

    if (enteredCode.length !== 4) {

        codeMessage.textContent = "";
        return;

    }


    if (enteredCode === correctCode) {

        codeMessage.textContent = "✨ The magic begins... ✨";

        codeInputs.forEach(input => {
            input.disabled = true;
        });

        setTimeout(startSurprise, 1200);

    } else {

        codeMessage.innerHTML =
            "Oops! Wrong code! 💗<br>Try again, chellameyy! ❤️";

        setTimeout(() => {

            codeInputs.forEach(input => {
                input.value = "";
            });

            codeInputs[0].focus();

            codeMessage.textContent = "";

        }, 1800);

    }

}


// START SURPRISE

function startSurprise() {

    birthdayCard.classList.add("fade-out");

    setTimeout(() => {
        introScreen.style.background = "#ffffff";
    }, 500);


    setTimeout(() => {

        introScreen.classList.add("hidden");

        loadingScreen.classList.remove("hidden");

        showLoadingMessages();

    }, 1800);

}


// LOADING MESSAGES

const messages = [
    "Someone special has arrived...",
    "Loading memories...",
    "Collecting smiles...",
    "Preparing surprises..."
];


function showLoadingMessages() {

    let index = 0;

    function nextMessage() {

        if (index < messages.length) {

            loadingText.textContent = messages[index];

            index++;

            setTimeout(nextMessage, 1500);

        } else {

            loadingScreen.classList.add("hidden");

            finalScreen.classList.remove("hidden");

            canGoNext = true;

            // SHOW TAP FOR NEXT NOTE
            tapNextNote.classList.add("show");

        }

    }

    nextMessage();

}
