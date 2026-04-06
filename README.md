# Proposal

<p align="center">
  <a href="https://mrnayekofficial.github.io/Proposal/"><img src="https://img.shields.io/badge/Live-Demo-00C2FF?style=for-the-badge&logo=githubpages&logoColor=white" alt="Live Demo" /></a>
  <img src="https://img.shields.io/badge/Stage-1%20%E2%86%92%202%20%E2%86%92%203-FF5FA2?style=for-the-badge" alt="3 Stage Flow" />
  <img src="https://img.shields.io/badge/Music-One%20Song%20System-7CFFB2?style=for-the-badge" alt="One Song Music" />
  <img src="https://img.shields.io/badge/Responsive-Mobile%20Ready-8A7DFF?style=for-the-badge" alt="Responsive" />
</p>

An interactive, story-driven web experience with cinematic transitions, animated chat flow, swipeable opinion cards, and a unified background music system.

## Live Website

- Open here: [https://mrnayekofficial.github.io/Proposal/](https://mrnayekofficial.github.io/Proposal/)

## Highlights

- Multi-stage emotional journey:
  - Stage 1: secure-channel intro, loading simulation, and countdown reveal
  - Stage 2: swipe-based cards with progress tracking and trust dialogue
  - Stage 3: choice-driven finale with animated outcomes
- Single global audio track: `audio/song.mp3`
- Shared music control system with persistent on/off preference
- Countdown-based auto music trigger on stage 1
- Smooth mobile responsiveness and reduced-motion support

## Tech Stack

| Layer | Details |
|---|---|
| Structure | HTML5 |
| Styling | CSS3 (custom animations, responsive media queries) |
| Logic | Vanilla JavaScript (modular per stage) |
| Hosting | GitHub Pages |

## Project Structure

| Path | Purpose |
|---|---|
| `index.html` | Stage 1 entry experience |
| `stage2.html` | Stage 2 opinion board |
| `stage3.html` | Stage 3 final choice flow |
| `styles.css` | Main visual system and responsive styles |
| `music-system.js` | Shared music logic across all pages |
| `script.js` | Stage 1 logic and countdown flow |
| `stage2.js` | Stage 2 card/swipe interactions |
| `stage3.js` | Stage 3 branching and animations |
| `audio/song.mp3` | Unified music file |
| `images/` | Character and visual assets |

## Quick Start

1. Clone the repository.
2. Open the project folder.
3. Run with a local static server (recommended) or open `index.html` directly.

Example local server (if Python is installed):

```bash
python -m http.server 5500
```

Then visit `http://localhost:5500`.

## Music Behavior

- Music is controlled by a single shared system.
- Stage 1 attempts automatic start with countdown timing.
- The toggle button can always turn music on or off.
- Browser autoplay restrictions may still vary by device and browser policy.

## Deployment

This project is deployed using GitHub Pages from the `main` branch.

## Author

- GitHub: [MrNayekOfficial](https://github.com/MrNayekOfficial)
