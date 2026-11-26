
// Get the button and letter sections
const openButton = document.getElementById("open-letter");
const envelopeSection = document.getElementById("envelope-section");
const letterSection = document.getElementById("letter-section");

// Open the letter when the button is clicked
openButton.addEventListener("click", () => {

    // Hide the envelope
    envelopeSection.style.opacity = "0";
    envelopeSection.style.transform = "translateY(-15px)";

    // Show the letter after a short delay
    setTimeout(() => {
        envelopeSection.style.display = "none";

        letterSection.classList.add("show");

        // Move the page toward the letter
        letterSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }, 400);

});
