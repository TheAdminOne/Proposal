(function () {
  const musicPreferenceKey = 'proposal-music-enabled';
  const musicTimeKey = 'proposal-music-current-time';
  const musicSessionStartedKey = 'proposal-music-session-started';
  const musicToggleBtn = document.getElementById('music-toggle-btn');
  const bgm = document.querySelector('audio[id$="bgm"], audio');
  const isStage1Page = document.body.classList.contains('stage-one-chat');
  let autoplayBlocked = false;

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

  function hasSessionStarted() {
    try {
      return sessionStorage.getItem(musicSessionStartedKey) === 'true';
    } catch {
      return false;
    }
  }

  function markSessionStarted() {
    try {
      sessionStorage.setItem(musicSessionStartedKey, 'true');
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

  function waitForMetadata(audio) {
    if (!audio) {
      return Promise.resolve();
    }

    if (audio.readyState >= 1) {
      return Promise.resolve();
    }

    return new Promise((resolve) => {
      audio.addEventListener('loadedmetadata', () => resolve(), { once: true });
    });
  }

  async function restoreSavedTime(audio) {
    const savedTime = readSavedTime();
    if (!audio || savedTime <= 0) {
      return;
    }

    await waitForMetadata(audio);

    if (!Number.isFinite(audio.duration) || audio.duration <= 0) {
      audio.currentTime = savedTime;
      return;
    }

    audio.currentTime = Math.min(savedTime, Math.max(0, audio.duration - 0.25));
  }

  function attemptPlay(audio) {
    if (!audio) {
      return Promise.resolve();
    }

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      return playPromise.catch(() => {
        autoplayBlocked = true;
      });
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

    if (musicEnabled) {
      bgm.muted = false;
      if (bgm.paused) {
        markSessionStarted();
        restoreSavedTime(bgm).then(() => {
          autoplayBlocked = false;
          attemptPlay(bgm);
        });
      } else {
        attemptPlay(bgm);
      }
    } else {
      writeSavedTime(bgm.currentTime);
      bgm.pause();
      bgm.muted = true;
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
  bgm.loop = true;
  bgm.muted = !musicEnabled;
  updateMusicButton();

  if (musicEnabled) {
    if (isStage1Page && !hasSessionStarted()) {
      markSessionStarted();
      autoplayBlocked = false;
      bgm.currentTime = 0;
      writeSavedTime(0);
      attemptPlay(bgm).then(() => {
        if (bgm.paused) {
          autoplayBlocked = true;
        }
      });
    } else {
      restoreSavedTime(bgm).then(() => {
        attemptPlay(bgm);
      });
    }
  }

  window.ProposalMusicSystem = {
    ensureStartedFromGesture() {
      if (!bgm || !musicEnabled) {
        return Promise.resolve();
      }

      if (!bgm.paused && !autoplayBlocked) {
        return Promise.resolve();
      }

      markSessionStarted();
      bgm.muted = false;
      bgm.volume = 1;
      autoplayBlocked = false;

      if (bgm.currentTime < 0.05) {
        bgm.currentTime = 0;
        writeSavedTime(0);
      }

      return attemptPlay(bgm);
    }
  };

  const resumeOnGesture = () => {
    if (musicEnabled && (bgm.paused || autoplayBlocked)) {
      markSessionStarted();
      bgm.muted = false;
      bgm.volume = 1;
      autoplayBlocked = false;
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

  bgm.addEventListener('ended', () => {
    writeSavedTime(0);
    bgm.currentTime = 0;
    autoplayBlocked = false;
    attemptPlay(bgm);
  });

  bgm.addEventListener('timeupdate', saveProgressThrottled);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      writeSavedTime(bgm.currentTime);
    }
  });

  window.addEventListener('beforeunload', () => {
    writeSavedTime(bgm.currentTime);
  });

  document.addEventListener('pointerdown', resumeOnGesture);
  document.addEventListener('click', resumeOnGesture);
  document.addEventListener('keydown', resumeOnGesture);
})();
