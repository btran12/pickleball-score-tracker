# Pickleball Score Counter

A simple, responsive scorekeeping web app for casual pickleball matches built with Create React App.

## Features
- Increment team scores by tapping/clicking each team area.
- Decrement scores with dedicated minus buttons.
- Match rules: first to 11 and must win by 2 points.
- Shows a winner banner and provides an on-screen Reset button when the match ends.
- Settings modal to change team names and pick preset colors.
- Responsive layout: stacked teams in portrait, side-by-side in landscape.
- Mobile-friendly: vibration feedback and (optional) tap sound.

## Quick start
Requirements: Node.js and npm installed.

1. Install dependencies

```powershell
npm install
```

2. Start the dev server

```powershell
npm start
```

3. Open the app at `http://localhost:3000` (the dev server will open it automatically in most setups).

## How to use
- Tap/click a team area to add a point to that team.
- Use the `-` button to subtract a point (won't go below 0).
- Open the settings (⚙️) to edit team names and change colors.
- When a player reaches 11 with a 2-point lead (or later if extended), the app will show the winner and the Reset button.

## Files to look at
- `src/App.js` — main app logic and UI.
- `src/App.css` — styling and responsive layout.
- `public/tap.mp3` — optional tap sound used for feedback (if present).

## Customization ideas
- Add a setting in the modal to change the target score (e.g., 15) or toggle the "win by 2" rule.
- Add a win animation or confetti and a dedicated win sound.
- Persist state (scores, names, colors) to `localStorage` to survive reloads.

## Notes
This project was created with the assistance of an AI (GitHub Copilot using GPT-5 mini).

If you'd like, I can:
- Add persistence via `localStorage`.
- Add a settings option to change the match target score.
- Improve accessibility (keyboard navigation and ARIA attributes).

Enjoy — and let me know what else you'd like to add!