
// ELEMENTS

const heartScene = document.getElementById("heartScene");
const bow = document.getElementById("bow");
const heartTarget = document.getElementById("heartTarget");
const flyingArrow = document.getElementById("flyingArrow");

const redTransition = document.getElementById("redTransition");
const loveScene = document.getElementById("loveScene");

const loveTitle = document.getElementById("loveTitle");
const loveMessage = document.getElementById("loveMessage");
const tapNextNote = document.getElementById("tapNextNote");

let surpriseStarted = false;
let canGoNext = false;


// TOUCH ANYWHERE TO OPEN PAGE 3
loveScene.addEventListener("click", () => {
    if (canGoNext) {
        window.location.href = "page3.html";
    }
});


// HEART CLICK

heartTarget.addEventListener("click", startSurprise);

function startSurprise() {

    if (surpriseStarted) return;

    surpriseStarted = true;

    document.getElementById("heartInstruction").textContent =
        "Sending my love to you... ❤️";

    heartTarget.style.animation = "none";

    shootArrow();
}


// BOW SHOOTS ARROW TOWARDS HEART

function shootArrow() {

    const bowPosition = bow.getBoundingClientRect();
    const targetPosition = heartTarget.getBoundingClientRect();

    const startX = bowPosition.left + bowPosition.width / 2;
    const startY = bowPosition.top + bowPosition.height / 2;

    const endX = targetPosition.left + targetPosition.width / 2;
    const endY = targetPosition.top + targetPosition.height / 2;

    const angle = Math.atan2(endY - startY, endX - startX);

    const arrowLength = 65;

    const finalX = endX - Math.cos(angle) * arrowLength / 2;
    const finalY = endY - Math.sin(angle) * arrowLength / 2;

    flyingArrow.style.left = startX + "px";
    flyingArrow.style.top = startY + "px";

    flyingArrow.style.transform =
        `translate(-50%, -50%) rotate(${angle}rad)`;

    flyingArrow.style.opacity = "1";

    const arrowAnimation = flyingArrow.animate(
        [
            {
                left: startX + "px",
                top: startY + "px"
            },
            {
                left: finalX + "px",
                top: finalY + "px"
            }
        ],
        {
            duration: 1300,
            easing: "ease-in",
            fill: "forwards"
        }
    );

    arrowAnimation.onfinish = () => {

        flyingArrow.style.opacity = "0";

        heartTarget.animate(
            [
                {
                    transform: "scale(1)",
                    opacity: 1
                },
                {
                    transform: "scale(1.8)",
                    opacity: 0
                }
            ],
            {
                duration: 400,
                fill: "forwards"
            }
        );

        setTimeout(showRedTransition, 450);
    };
}


// RED TRANSITION

function showRedTransition() {

    redTransition.animate(
        [
            { opacity: 0 },
            { opacity: 1 }
        ],
        {
            duration: 900,
            easing: "ease-in",
            fill: "forwards"
        }
    ).onfinish = () => {

        heartScene.style.display = "none";

        loveScene.style.visibility = "visible";

        loveScene.animate(
            [
                { opacity: 0 },
                { opacity: 1 }
            ],
            {
                duration: 1000,
                fill: "forwards"
            }
        );

        setTimeout(() => {

            redTransition.style.display = "none";

            showLoveTitle();

        }, 1000);
    };
}


// CENTER LOVE TITLE

function showLoveTitle() {

    loveTitle.animate(
        [
            {
                opacity: 0,
                transform: "translate(-50%, -50%) scale(0.4)"
            },
            {
                opacity: 1,
                transform: "translate(-50%, -50%) scale(1.1)"
            },
            {
                opacity: 1,
                transform: "translate(-50%, -50%) scale(1)"
            }
        ],
        {
            duration: 1800,
            easing: "ease-out",
            fill: "forwards"
        }
    ).onfinish = () => {

        setTimeout(showSpecialMessage, 3000);
    };
}


// SPECIAL MESSAGE REVEAL

function showSpecialMessage() {

    loveTitle.animate(
        [
            { opacity: 1 },
            { opacity: 0 }
        ],
        {
            duration: 800,
            fill: "forwards"
        }
    ).onfinish = () => {

        loveTitle.style.display = "none";

        loveMessage.animate(
            [
                {
                    opacity: 0,
                    transform: "translateY(30px)"
                },
                {
                    opacity: 1,
                    transform: "translateY(0)"
                }
            ],
            {
                duration: 1800,
                easing: "ease-out",
                fill: "forwards"
            }
        ).onfinish = () => {

            canGoNext = true;
            tapNextNote.classList.add("show");
        };
    };
}
