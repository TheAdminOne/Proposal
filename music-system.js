(function () {
  const musicPreferenceKey = 'proposal-music-enabled';
  const musicToggleBtn = document.getElementById('music-toggle-btn');
  const bgm = document.querySelector('audio[id$="bgm"], audio');
  const isStageOne = document.body.classList.contains('stage-one');

  function readMusicPreference() {
    try {
      const storedValue = localStorage.getItem(musicPreferenceKey);
      if (storedValue === null) {
        return true;
      }

      return storedValue === 'true';
    } catch {
      return true;
    }
  }

  function writeMusicPreference(enabled) {
    try {
      localStorage.setItem(musicPreferenceKey, String(enabled));
    } catch {
      return;
    }
  }

  function attemptPlay(audio) {
    if (!audio) {
      return Promise.resolve();
    }

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      return playPromise.catch(() => {});
    }

    return Promise.resolve();
  }

  let musicEnabled = readMusicPreference();

  // Stage one should always begin with music enabled by default.
  if (isStageOne && !musicEnabled) {
    musicEnabled = true;
    writeMusicPreference(true);
  }

  function updateMusicButton() {
    if (!musicToggleBtn) {
      return;
    }

    musicToggleBtn.classList.toggle('muted', !musicEnabled);
    musicToggleBtn.setAttribute('aria-pressed', String(musicEnabled));
    const label = musicToggleBtn.querySelector('.music-label');
    if (label) {
      label.textContent = musicEnabled ? 'Music On' : 'Music Off';
    }
  }

  function toggleMusic() {
    musicEnabled = !musicEnabled;
    writeMusicPreference(musicEnabled);

    if (!bgm) {
      updateMusicButton();
      return;
    }

    bgm.muted = !musicEnabled;
    if (musicEnabled) {
      attemptPlay(bgm);
    } else {
      bgm.pause();
    }

    updateMusicButton();
  }

  if (musicToggleBtn) {
    musicToggleBtn.addEventListener('click', toggleMusic);
  }

  if (!bgm) {
    if (musicToggleBtn) {
      musicToggleBtn.disabled = true;
      musicToggleBtn.classList.add('muted');
      const label = musicToggleBtn.querySelector('.music-label');
      if (label) {
        label.textContent = 'Music N/A';
      }
    }
    return;
  }

  bgm.volume = 1;
  bgm.muted = !musicEnabled;
  updateMusicButton();

  // On stage one, start a muted pre-buffer to improve autoplay reliability.
  if (isStageOne) {
    bgm.currentTime = 0;
    bgm.muted = true;
    attemptPlay(bgm);
  } else if (musicEnabled) {
    attemptPlay(bgm);
  }

  window.ProposalMusicSystem = {
    playNow(options = {}) {
      if (!bgm || !musicEnabled) {
        return Promise.resolve();
      }

      if (options.fromStart) {
        bgm.currentTime = 0;
      }

      bgm.muted = false;
      bgm.volume = 1;

      const directPlay = bgm.play();
      if (!directPlay || typeof directPlay.catch !== 'function') {
        return Promise.resolve();
      }

      return directPlay.catch(() => {
        // Fallback: start muted first, then unmute once playback starts.
        bgm.muted = true;
        const mutedPlay = bgm.play();
        if (!mutedPlay || typeof mutedPlay.catch !== 'function') {
          return Promise.resolve();
        }

        return mutedPlay
          .then(() => {
            bgm.muted = false;
          })
          .catch(() => {});
      });
    }
  };

  const resumeOnGesture = () => {
    if (musicEnabled) {
      attemptPlay(bgm);
    }
  };

  document.addEventListener('pointerdown', resumeOnGesture, { once: true });
  document.addEventListener('keydown', resumeOnGesture, { once: true });
})();