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
  - Index: secure-channel intro, loading simulation, and countdown reveal
  - Stage 1: chat-based relationship conversation and progression gate
  - Stage 2: swipe-based cards with progress tracking and trust dialogue
  - Stage 3: choice-driven finale with animated outcomes
- Single global audio track: `audio/song.mp3`
- Shared music control system with persistent on/off preference
- Stage-1-first audio start with continuity across stage 2 and stage 3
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
| `index.html` | Intro + countdown gateway |
| `stage1.html` | Stage 1 live chat experience |
| `stage2.html` | Stage 2 opinion board |
| `stage3.html` | Stage 3 final choice flow |
| `styles.css` | Main visual system and responsive styles |
| `music-system.js` | Shared music engine (session + progress + controls) |
| `app-utils.js` | Shared utility helpers |
| `script.js` | Index boot and countdown flow |
| `stage1-data.js` | Stage 1 content dataset |
| `stage1.js` | Stage 1 chat controller |
| `stage2-data.js` | Stage 2 quote dataset |
| `stage2.js` | Stage 2 card/swipe interactions |
| `stage3-data.js` | Stage 3 finale dataset |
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
- Music starts from Stage 1 and persists through Stage 2 and Stage 3.
- Playback progress and on/off preference are remembered across stage navigation.
- If autoplay is blocked by browser policy, first user interaction resumes playback.

## Architecture

- `script.js` owns only the index boot and countdown-to-stage-1 redirect.
- `stage1.js` owns the chat experience and consumes `stage1-data.js` plus `app-utils.js`.
- `stage2.js` and `stage3.js` are controller files that read from their own data modules.
- Shared concerns live in `music-system.js` and `app-utils.js` instead of being duplicated across pages.

## Deployment

This project is deployed using GitHub Pages from the `main` branch.

## Author

- GitHub: [MrNayekOfficial](https://github.com/MrNayekOfficial)
