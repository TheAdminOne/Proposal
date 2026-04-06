(function () {
  const musicPreferenceKey = 'proposal-music-enabled';
  const musicTimeKey = 'proposal-music-current-time';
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

  function readSavedTime() {
    try {
      const value = Number(localStorage.getItem(musicTimeKey));
      if (Number.isFinite(value) && value >= 0) {
        return value;
      }
      return 0;
    } catch {
      return 0;
    }
  }

  function writeSavedTime(time) {
    if (!Number.isFinite(time) || time < 0) {
      return;
    }

    try {
      localStorage.setItem(musicTimeKey, String(time));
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
      writeSavedTime(bgm.currentTime);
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

  const savedTime = readSavedTime();
  if (savedTime > 0) {
    const restoreTime = () => {
      if (!Number.isFinite(bgm.duration) || bgm.duration <= 0) {
        bgm.currentTime = savedTime;
        return;
      }

      // Keep time safely within media duration.
      bgm.currentTime = Math.min(savedTime, Math.max(0, bgm.duration - 0.25));
    };

    if (bgm.readyState >= 1) {
      restoreTime();
    } else {
      bgm.addEventListener('loadedmetadata', restoreTime, { once: true });
    }
  }

  if (musicEnabled && !isStageOne) {
    attemptPlay(bgm);
  }

  window.ProposalMusicSystem = {
    playNow() {
      if (!bgm || !musicEnabled) {
        return Promise.resolve();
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

  let lastSavedAt = 0;
  const saveProgressThrottled = () => {
    const now = Date.now();
    if (now - lastSavedAt < 1000) {
      return;
    }
    lastSavedAt = now;
    writeSavedTime(bgm.currentTime);
  };

  bgm.addEventListener('timeupdate', saveProgressThrottled);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      writeSavedTime(bgm.currentTime);
    }
  });
  window.addEventListener('beforeunload', () => {
    writeSavedTime(bgm.currentTime);
  });

  document.addEventListener('pointerdown', resumeOnGesture, { once: true });
  document.addEventListener('keydown', resumeOnGesture, { once: true });
})();