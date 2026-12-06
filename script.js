
document.addEventListener("DOMContentLoaded", () => {

    // ELEMENTS
    const startScreen = document.getElementById("startScreen");
    const startButton = document.getElementById("startButton");

    const countdown = document.getElementById("countdown");
    const countNumber = countdown.querySelector(".count-number");

    const birthdayPage = document.getElementById("birthdayPage");
    const cakeSection = document.getElementById("cakeSection");
    const cake = document.getElementById("cake");
    const message = document.getElementById("message");

    const enterButton = document.getElementById("enterButton");
    const effects = document.getElementById("effects");

    let started = false;

    // INITIAL SCREEN
    startScreen.style.display = "flex";
    countdown.style.display = "none";
    birthdayPage.style.display = "none";

    // LET'S START BUTTON
    startButton.addEventListener("click", () => {

        if (started) return;
        started = true;

        // Start Song 1 from the user's button interaction
        if (window.startBackgroundSong) {
            window.startBackgroundSong();
        }

        startScreen.style.display = "none";
        countdown.style.display = "flex";

        // COUNTDOWN: 3, 2, 1
        let count = 3;
        countNumber.textContent = count;

        const timer = setInterval(() => {

            count--;

            if (count > 0) {
                countNumber.textContent = count;
            } else {
                clearInterval(timer);

                countdown.style.display = "none";
                birthdayPage.style.display = "flex";
            }

        }, 1000);

    });


    // CAKE CLICK
    cake.addEventListener("click", () => {

        cakeSection.style.display = "none";
        message.style.display = "block";

        // Floating hearts
        for (let i = 0; i < 20; i++) {

            const heart = document.createElement("span");

            heart.className = "heart";
            heart.textContent = "❤️";

            heart.style.left = Math.random() * 100 + "%";
            heart.style.animationDuration = (5 + Math.random() * 5) + "s";
            heart.style.animationDelay = Math.random() * 3 + "s";
            heart.style.fontSize = (15 + Math.random() * 20) + "px";

            effects.appendChild(heart);
        }

    });


    // ENTER PAGE 2
    enterButton.addEventListener("click", () => {
        window.location.href = "page2.html";
    });

});
