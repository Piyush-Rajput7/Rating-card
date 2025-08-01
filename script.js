// Wait for the entire DOM to be loaded before running the script
document.addEventListener('DOMContentLoaded', () => {
    // Get references to the main elements we need to interact with
    const ratingForm = document.getElementById('ratingForm');
    const thankYouCard = document.getElementById('thankYouCard');
    const selectedRatingSpan = document.getElementById('selectedRating'); // The <span> to display the chosen rating

    // Add an event listener to the rating form for when it's submitted
    ratingForm.addEventListener('submit', (event) => {
        // Prevent the default form submission behavior (which would reload the page)
        event.preventDefault();

        // Find the selected radio button within the form
        // querySelector(':checked') will return the first radio button that is checked
        // within the 'rating' group.
        const selectedRadio = document.querySelector('input[name="rating"]:checked');

        // Check if a radio button was actually selected
        if (selectedRadio) {
            // Get the value of the selected rating (e.g., "1", "2", "3", etc.)
            const ratingValue = selectedRadio.value;

            // Update the text content of the span in the thank you card
            selectedRatingSpan.textContent = ratingValue;

            // Hide the rating form by adding the 'hidden' class
            ratingForm.classList.add('hidden');

            // Show the thank you card by removing the 'hidden' class
            thankYouCard.classList.remove('hidden');

            // Optional: For better accessibility, move focus to the thank you heading
            // This helps screen reader users know that the content has changed
            const thankYouHeading = document.getElementById('thankYouHeading');
            if (thankYouHeading) {
                thankYouHeading.focus();
            }

        } else {
            // This block should ideally not be reached if 'required' attribute is working
            // but it's good for robustness or if custom validation is desired.
            // Since we're avoiding alert(), you could add a temporary message on the UI here.
            // For this project, the 'required' attribute handles the validation visually.
            console.log('No rating selected. The browser\'s "required" validation should prevent submission.');
        }
    });
});
