(function() {
    // Search for multiple possible classes that Steam uses for review text
    const reviewElements = document.querySelectorAll('.review_box .content, .apphub_CardTextContent, .text_content');
    let combinedReviews = "";

    // Iterate through elements and extract text
    for (let i = 0; i < reviewElements.length; i++) {
        if (i >= 5) break; // Grab first 5 reviews for MVP
        
        const text = reviewElements[i].innerText.trim();
        if (text.length > 0) {
            combinedReviews += text + " ";
        }
    }

    // Return the result back to the extension popup
    if (combinedReviews.length === 0) {
        return "No text reviews found. Please scroll down to the reviews section and try again.";
    } else {
        // Simulated AI response for the MVP
        return "AI Summary: Based on recent reviews, players praise the atmosphere and graphics, but highlight some performance issues and minor bugs on launch. Overall sentiment is positive.";
    }
})();