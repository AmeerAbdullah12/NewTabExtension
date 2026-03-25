# Focus Flow: Developer New Tab

A minimalist Chrome Extension that replaces your "New Tab" page with a month-end countdown and consistency quotes.

## Features
* **Month Countdown:** Real-time days, hours, minutes, and seconds remaining in the month.
* **Consistency Quotes:** Fetched live from API-Ninjas to keep you motivated.
* **Minimalist UI:** A dark, developer-centric aesthetic with smooth "flipping" animations.
* **Quote Toggle:** A switch in the bottom-right corner to hide quotes if you want a zero-distraction timer.

## Setup & Installation

1. **Clone/Download** this repository to your local machine.
2. **API Key (Optional but Recommended):**
   * Sign up for a free account at [API-Ninjas](https://api-ninjas.com/).
   * Get your **Quotes API** key from your dashboard.
   * Open `script.js` and paste your key into the `API_KEY` constant at the top.
3. **Load the Extension:**
   * Open Chrome and go to `chrome://extensions/`.
   * Turn on **Developer mode** (top right).
   * Click **Load unpacked** and select the folder containing these files.
4. **Usage:**
   * Open a new tab (`Ctrl + T`) to see the countdown.
   * If you didn't add an API key, simply use the toggle at the bottom to hide the quote section.

## File Overview
* `manifest.json`: The configuration file for Chrome.
* `newtab.html`: The structure of your new tab page.
* `style.css`: The styling and "flip" animations.
* `script.js`: The logic for the timer, API fetching, and user preferences.