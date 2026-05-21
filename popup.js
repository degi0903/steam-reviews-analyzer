// Listen for button click and execute content script
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('analyzeBtn').addEventListener('click', async () => {
        // Find the active tab in the browser
        let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
        
        // Change text to show loading state
        document.getElementById('summaryResult').innerText = "Analyzing reviews...";

        // Execute content.js on the Steam page
        chrome.scripting.executeScript({
            target: { tabId: tab.id },
            files: ['content.js']
        }, (injectionResults) => {
            // Display the extracted data or AI summary in our popup UI
            const summaryDiv = document.getElementById('summaryResult');
            if (injectionResults && injectionResults[0] && injectionResults[0].result) {
                summaryDiv.innerText = injectionResults[0].result;
            } else {
                summaryDiv.innerText = "Error: Please make sure you are on a Steam game page.";
            }
        });
    });
});