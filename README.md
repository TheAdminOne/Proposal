# Proposal - Interactive 3-Stage Web Experience

A romantic, story-driven web project with a multi-stage flow, animated UI, and one unified background music system.

## Live Demo

- GitHub Pages: [https://mrnayekofficial.github.io/Proposal/](https://mrnayekofficial.github.io/Proposal/)

## Features

- 3 connected stages:
  - Stage 1: secure-channel style intro + countdown + chat reveal
  - Stage 2: swipeable opinion cards and progress tracking
  - Stage 3: final choice flow with animated outcomes
- Single global music track (`audio/song.mp3`) across all pages
- Shared music controller with on/off toggle support
- Automatic stage-1 music start at countdown `0`
- Mobile-friendly responsive layout and reduced-motion support

## Project Structure

- `index.html` - Stage 1 entry page
- `stage2.html` - Stage 2 cards page
- `stage3.html` - Stage 3 final decision page
- `styles.css` - Main styling and responsive behavior
- `music-system.js` - Shared background music logic
- `script.js` - Stage 1 logic
- `stage2.js` - Stage 2 logic
- `stage3.js` - Stage 3 logic
- `audio/song.mp3` - Single background music file
- `images/` - Avatars and visual assets

## Run Locally

Open `index.html` in a browser.

For best behavior (especially media autoplay policies), use a local static server instead of opening via file path.

## Notes

- Browser autoplay policies vary. The project includes autoplay fallback logic and a manual music toggle.
- If music was turned off in a prior visit, stage 1 now restores music to ON by default at startup.
