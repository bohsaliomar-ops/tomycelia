# Valentine's Day Website ♡

A romantic, personalized website for your long-distance love.

## Quick Start

1. Open `index.html` in your browser, or run a simple local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Or using Node.js (npx)
   npx serve .
   ```
2. Visit `http://localhost:8000` in your browser.

## Personalize It

### 1. Config (`config.js`)

- **herName** — Change "My Love" to her name or nickname
- **reunionDate** — Set the date you'll see each other (for the countdown)
  - Format: `new Date(year, month-1, day, hour, minute)`
  - Example: March 15, 2025 at 6 PM → `new Date(2025, 2, 15, 18, 0)`

### 2. Love Letter (`index.html`)

Find the `<section class="message-section">` and edit the text in the `.letter` div. Replace the placeholder message with your own words.

### 3. Why I Love You

In `index.html`, find `.reason-card` elements and change the `<p>` text to your own reasons. Add or remove cards as you like.

## Sharing

- **Host online**: Upload the folder to GitHub Pages, Netlify, Vercel, or any static host
- **Send as ZIP**: Zip the folder and send; she can open `index.html` locally
- **Surprise link**: Host it and send her the URL on Valentine's Day

## Files

- `index.html` — Main page structure and content
- `styles.css` — Styling and animations
- `script.js` — Countdown timer and interactive hearts
- `config.js` — Easy personalization (name, reunion date)

Made with love ♡
"# tomycelia" 
