
// MEMORY BALLOONS

const balloons = document.querySelectorAll(".balloon");

const photoPopup = document.getElementById("photoPopup");
const popupImage = document.getElementById("popupImage");
const popupCaption = document.getElementById("popupCaption");
const closePhoto = document.getElementById("closePhoto");

// OPEN PHOTO POPUP
function openPhotoPopup(src, caption) {

    if (!photoPopup || !popupImage || !popupCaption) return;

    popupImage.src = src;
    popupCaption.textContent = caption;

    photoPopup.style.display = "flex";
}

// CLOSE PHOTO POPUP
function hidePhotoPopup() {

    if (!photoPopup) return;

    photoPopup.style.display = "none";

    if (popupImage) {
        popupImage.src = "";
    }
}

// BALLOON CLICK
balloons.forEach((balloon) => {

    balloon.addEventListener("click", () => {

        const photo = balloon.dataset.photo;
        const caption = balloon.dataset.caption;

        openPhotoPopup(photo, caption);

    });

});

// CLOSE PHOTO BUTTON
if (closePhoto) {

    closePhoto.addEventListener("click", hidePhotoPopup);

}

// CLICK OUTSIDE PHOTO
if (photoPopup) {

    photoPopup.addEventListener("click", (event) => {

        if (event.target === photoPopup) {
            hidePhotoPopup();
        }

    });

}


// OUR GALLERY

const galleryImages = document.querySelectorAll(".gallery-container img");

galleryImages.forEach((image) => {

    image.addEventListener("click", () => {

        openPhotoPopup(image.src, "Our beautiful memory ❤️");

    });

    image.addEventListener("error", () => {

        console.error("Image not found:", image.src);

    });

});


// GALLERY DRAG

const gallery = document.querySelector(".gallery-container");

if (gallery) {

    let isDragging = false;
    let startX = 0;
    let scrollLeft = 0;

    gallery.addEventListener("mousedown", (event) => {

        isDragging = true;

        startX = event.pageX;
        scrollLeft = gallery.scrollLeft;

    });

    gallery.addEventListener("mouseup", () => {

        isDragging = false;

    });

    gallery.addEventListener("mouseleave", () => {

        isDragging = false;

    });

    gallery.addEventListener("mousemove", (event) => {

        if (!isDragging) return;

        event.preventDefault();

        const distance = (event.pageX - startX) * 1.5;

        gallery.scrollLeft = scrollLeft - distance;

    });

}


// LETTER CONTENTS

const letters = {

    1: `My dearest,

Intha special day-la unakku onnu sollanum. Un kooda spend panna ovvoru moment-um en life-la enakku kidaicha azhagana gift. Nee sirikkumbothu enakku romba happy-ah irukkum. Un smile mattum podhum, enoda whole day-ah beautiful-ah maatha.

Un kooda irukkura chinna chinna moments kooda enakku romba special. Eppovume ippadiye happy-ah sirichittu iru.

Happy Birthday, my favourite person! ❤️`,

    2: `My favourite person,

Un kooda irukkura ovvoru chinna moment-um enakku oru beautiful memory. Namma pesura conversations, silly fights, random laughs, namma share pannura chinna chinna moments ellame enakku romba precious.

Enakku perfect days venam. Un kooda innum neraya beautiful memories create pannanum. Future-la intha memories-ah nenachu rendu perum sirikkanum.

Nee enoda favourite memory mattum illa, eppovume enoda favourite person-um neethan! ❤️`,

    3: `My love,

Intha birthday-la unakku neraya happiness, success and peace kidaikkanum nu manasara wish panren. Nee work pannura ovvoru dream-um kandippa achieve pannanum.

Un mela eppovume confidence lose pannidadha. Unnaala neraya achieve panna mudiyum. Life-la evlo challenges vanthalum strong-ah face pannu. Eppovume happy-ah iru, un dreams-ah follow pannu.

Unakku ellamey best-ah nadakkanum. Stay happy, stay blessed, my Prince. ❤️`

};


// LETTER OPENING

const envelopes = document.querySelectorAll(".envelope");

const letterPopup = document.getElementById("letterPopup");
const letterText = document.getElementById("letterText");
const closeLetter = document.getElementById("closeLetter");

let typingTimer = null;


// OPEN LETTER
envelopes.forEach((envelope) => {

    envelope.addEventListener("click", () => {

        const number = envelope.dataset.letter;
        const message = letters[number];

        if (!message || !letterPopup || !letterText) return;

        clearInterval(typingTimer);

        letterText.textContent = "";

        letterPopup.style.display = "flex";

        let index = 0;

        typingTimer = setInterval(() => {

            if (index < message.length) {

                letterText.textContent += message.charAt(index);

                index++;

            } else {

                clearInterval(typingTimer);

            }

        }, 35);

    });

});


// CLOSE LETTER
function closeLetterPopup() {

    if (letterPopup) {
        letterPopup.style.display = "none";
    }

    clearInterval(typingTimer);

    if (letterText) {
        letterText.textContent = "";
    }

}


// CLOSE BUTTON
if (closeLetter) {

    closeLetter.addEventListener("click", closeLetterPopup);

}


// CLICK OUTSIDE LETTER
if (letterPopup) {

    letterPopup.addEventListener("click", (event) => {

        if (event.target === letterPopup) {
            closeLetterPopup();
        }

    });

}


console.log("Page 4 loaded successfully ❤️");
