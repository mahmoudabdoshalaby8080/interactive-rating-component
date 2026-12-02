// Get HTML Elements
const ratingButtons = document.querySelectorAll(".rating-btn");
const submitButton = document.getElementById("submit-btn");

const ratingCard = document.getElementById("rating-card");
const thankYouCard = document.getElementById("thank-you-card");

const selectedRatingText = document.getElementById("selected-rating");

// Store selected rating
let selectedRating = null;

// Rating Buttons
ratingButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active class from all buttons
        ratingButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Add active class to clicked button
        button.classList.add("active");

        // Get selected rating
        selectedRating = button.dataset.rating;

    });

});

// Submit Button
submitButton.addEventListener("click", () => {

    // Check if user selected a rating
    if (selectedRating === null) {
        alert("Please select a rating first!");
        return;
    }

    // Display selected rating
    selectedRatingText.textContent = selectedRating;

    // Hide rating card
    ratingCard.classList.add("hidden");

    // Show thank you card
    thankYouCard.classList.remove("hidden");

});