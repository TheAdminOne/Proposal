(function () {
  const musicPreferenceKey = 'proposal-music-enabled';
  const musicToggleBtn = document.getElementById('music-toggle-btn');
  const bgm = document.querySelector('audio[id$="bgm"], audio');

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
  if (musicEnabled) {
    attemptPlay(bgm);
  }

  const resumeOnGesture = () => {
    if (musicEnabled) {
      attemptPlay(bgm);
    }
  };

  document.addEventListener('pointerdown', resumeOnGesture, { once: true });
  document.addEventListener('keydown', resumeOnGesture, { once: true });
})();