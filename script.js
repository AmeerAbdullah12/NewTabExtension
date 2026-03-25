

function updateCountdown() {
    const now = new Date();
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);
    const diff = endOfMonth - now;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    updateElementWithAnim('days', String(days).padStart(2, '0'));
    updateElementWithAnim('hours', String(hours).padStart(2, '0'));
    updateElementWithAnim('minutes', String(minutes).padStart(2, '0'));
    updateElementWithAnim('seconds', String(seconds).padStart(2, '0'));
}

function updateElementWithAnim(id, newValue) {
    const el = document.getElementById(id);
    
    // Only animate if the value has actually changed
    if (el.innerText !== newValue) {
        el.classList.add('flip');
        
        // Wait for the exit animation, then swap text and flip back
        setTimeout(() => {
            el.innerText = newValue;
            el.classList.remove('flip');
        }, 150);
    }
}
async function setRandomQuote() {
    const response = await fetch("https://api.api-ninjas.com/v2/randomquotes?category=inspirational,success,wisdom",{
        method : "GET",
        headers:{
            'X-Api-Key': "dEUGkYh8Gq65hSVu8QGzIvfn8fQqmGLDEWqPKWOg"
        }

    })
    const quote = await response.json();

    document.getElementById('quote').innerText = quote[0].quote;
    document.getElementById('author').innerText = quote[0].author;

   
}
const quoteToggle = document.getElementById('quote-toggle');
const quoteContainer = document.querySelector('.quote-container');

// Load the saved preference on startup
chrome.storage.local.get(['showQuotes'], (result) => {
    // If it's undefined (first time), default to true
    const isVisible = result.showQuotes !== false; 
    quoteToggle.checked = isVisible;
    quoteContainer.style.display = isVisible ? 'block' : 'none';
    
    if (isVisible) {
        fetchQuote(); // Only fetch if visible to save API calls
    }
});

//  Listen for changes and save them
quoteToggle.addEventListener('change', () => {
    const isVisible = quoteToggle.checked;
    quoteContainer.style.display = isVisible ? 'block' : 'none';
    
    // Save to Chrome Storage
    chrome.storage.local.set({ showQuotes: isVisible });
    
    if (isVisible) fetchQuote();
});
// Initialize
setInterval(updateCountdown, 1000);
updateCountdown();
setRandomQuote();