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

const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const noFlow = document.getElementById('no-flow');
const noFlowText = document.getElementById('no-flow-text');
const respectFlow = document.getElementById('respect-flow');
const noSignalBox = document.getElementById('no-signal-box');
const heartbreakAvatarWrap = document.getElementById('heartbreak-avatar-wrap');
const bringBackBtn = document.getElementById('bring-back-btn');
const yesFlow = document.getElementById('yes-flow');
const unionStage = document.getElementById('union-stage');
const sparkleLayer = document.getElementById('sparkle-layer');
const btsCameoLayer = document.getElementById('bts-cameo-layer');
const akashAvatarFinal = document.getElementById('akash-avatar-final');
const questionSubtitle = document.getElementById('question-subtitle');
const akashUnionAvatar = document.querySelector('.akash-union');

let noTapCount = 0;

const noMessage =
  'Anisha, before you decide, I want you to know something from my heart. I did not come to you to force a feeling. I came to you because with you I found peace, respect, and a reason to become better every day.\n\nI will value your emotions, your boundaries, your dreams, and your dignity. If you ever choose this journey, I promise to walk beside you with loyalty, patience, and truth.';

const defaultSubtitle = 'I ask with respect, sincerity, and my full heart. Your answer will always be honored.';

const btsMembers = [
  { file: 'rm.png', name: 'RM' },
  { file: 'jin.png', name: 'Jin' },
  { file: 'suga.png', name: 'Suga' },
  { file: 'j-hope.png', name: 'J-Hope' },
  { file: 'jimin.png', name: 'Jimin' },
  { file: 'v.png', name: 'V' },
  { file: 'jung-kook.png', name: 'Jung Kook' }
];

let sparkleTimer = null;
let timelineTimers = [];
let signalTimers = [];

function hideAllFlows() {
  noFlow.classList.add('hidden');
  respectFlow.classList.add('hidden');
  yesFlow.classList.add('hidden');
}

function clearSignalLossSequence() {
  signalTimers.forEach((id) => clearTimeout(id));
  signalTimers = [];
  document.body.classList.remove('signal-loss-mode');
  noSignalBox.classList.add('hidden');
  noSignalBox.classList.remove('blinking', 'fading-out');
}

function animateTopAvatarToUnion() {
  return new Promise((resolve) => {
    const sourceRect = akashAvatarFinal.getBoundingClientRect();
    const targetRect = akashUnionAvatar.getBoundingClientRect();

    akashAvatarFinal.classList.add('in-transfer');
    akashUnionAvatar.classList.add('awaiting-arrival');

    const flyingAvatar = document.createElement('img');
    flyingAvatar.className = 'avatar-flight-clone';
    flyingAvatar.src = akashAvatarFinal.src;
    flyingAvatar.alt = 'Akash';
    flyingAvatar.style.left = `${sourceRect.left}px`;
    flyingAvatar.style.top = `${sourceRect.top}px`;
    flyingAvatar.style.width = `${sourceRect.width}px`;
    flyingAvatar.style.height = `${sourceRect.height}px`;
    document.body.appendChild(flyingAvatar);

    const loveHeart = document.createElement('div');
    loveHeart.className = 'love-flight-heart';
    loveHeart.textContent = 'ðŸ’—';
    loveHeart.style.left = `${sourceRect.left + sourceRect.width * 0.5 - 37}px`;
    loveHeart.style.top = `${sourceRect.top - 18}px`;
    document.body.appendChild(loveHeart);

    const dx = targetRect.left - sourceRect.left;
    const dy = targetRect.top - sourceRect.top;

    const anim = flyingAvatar.animate(
      [
        { transform: 'translate(0px, 0px) scale(1) rotate(0deg)', opacity: 1, offset: 0 },
        {
          transform: `translate(${dx * 0.46}px, ${dy * 0.54 - 80}px) scale(1.07) rotate(-9deg)`,
          opacity: 1,
          offset: 0.52
        },
        { transform: `translate(${dx}px, ${dy}px) scale(0.9) rotate(0deg)`, opacity: 0.95, offset: 1 }
      ],
      {
        duration: 1250,
        easing: 'cubic-bezier(0.24, 0.78, 0.22, 1)',
        fill: 'forwards'
      }
    );

    loveHeart.classList.add('visible');
    loveHeart.animate(
      [
        { transform: 'translate(0px, 0px) scale(0.55)', opacity: 0 },
        { transform: `translate(${dx * 0.46}px, ${dy * 0.5 - 78}px) scale(1.05)`, opacity: 1, offset: 0.45 },
        { transform: `translate(${dx}px, ${dy}px) scale(0.78)`, opacity: 0 }
      ],
      {
        duration: 1250,
        easing: 'cubic-bezier(0.24, 0.78, 0.22, 1)',
        fill: 'forwards'
      }
    );

    anim.onfinish = () => {
      flyingAvatar.remove();
      loveHeart.remove();
      akashAvatarFinal.classList.add('transferred');
      akashAvatarFinal.classList.remove('in-transfer');
      akashUnionAvatar.classList.remove('awaiting-arrival');
      resolve();
    };
  });
}

function resetCelebrationState() {
  if (sparkleTimer) {
    clearInterval(sparkleTimer);
    sparkleTimer = null;
  }

  timelineTimers.forEach((id) => clearTimeout(id));
  timelineTimers = [];

  sparkleLayer.innerHTML = '';
  btsCameoLayer.innerHTML = '';
  unionStage.classList.remove('magnetized', 'unite', 'bts-party', 'bts-fade', 'collide');
}

function createSparkle() {
  const sparkle = document.createElement('span');
  sparkle.className = 'sparkle';
  sparkle.textContent = Math.random() > 0.5 ? 'âœ¨' : 'ðŸ’œ';

  const x = Math.random() * 100;
  const delay = Math.random() * 0.25;
  const duration = 1.8 + Math.random() * 1.2;

  sparkle.style.left = `${x}%`;
  sparkle.style.animationDelay = `${delay}s`;
  sparkle.style.animationDuration = `${duration}s`;

  sparkleLayer.appendChild(sparkle);
  setTimeout(() => {
    if (sparkle.parentNode) {
      sparkle.remove();
    }
  }, Math.ceil((delay + duration) * 1000));
}

function runCelebration() {
  resetCelebrationState();
  unionStage.classList.add('magnetized');

  timelineTimers.push(setTimeout(() => {
    unionStage.classList.add('unite');
  }, 560));

  timelineTimers.push(setTimeout(() => {
    btsMembers.forEach((member, index) => {
      const avatar = document.createElement('img');
      avatar.className = 'bts-cameo';
      avatar.src = `images/${member.file}`;
      avatar.alt = member.name;
      const angle = (index / btsMembers.length) * Math.PI * 2;
      const x = Math.cos(angle) * 150;
      const y = Math.sin(angle) * 74;
      avatar.style.setProperty('--member-index', String(index));
      avatar.style.setProperty('--bts-x', `${x.toFixed(1)}px`);
      avatar.style.setProperty('--bts-y', `${y.toFixed(1)}px`);
      btsCameoLayer.appendChild(avatar);
    });
    unionStage.classList.add('bts-party');
  }, 1200));

  timelineTimers.push(setTimeout(() => {
    unionStage.classList.add('bts-fade');
  }, 2550));

  timelineTimers.push(setTimeout(() => {
    unionStage.classList.add('collide');
  }, 3450));

  let burstCount = 0;

  sparkleTimer = setInterval(() => {
    createSparkle();
    burstCount += 1;
    if (burstCount > 92) {
      clearInterval(sparkleTimer);
      sparkleTimer = null;
    }
  }, 80);
}

function onYes() {
  clearSignalLossSequence();
  hideAllFlows();
  yesFlow.classList.remove('hidden');
  yesBtn.disabled = true;
  noBtn.disabled = true;
  noBtn.textContent = 'No';
  animateTopAvatarToUnion().then(() => {
    runCelebration();
  });
}

function onNo() {
  clearSignalLossSequence();
  noTapCount += 1;

  if (noTapCount === 1) {
    hideAllFlows();
    noFlow.classList.remove('hidden');
    noFlowText.textContent = noMessage;
    noBtn.textContent = 'No (final)';
    return;
  }

  hideAllFlows();
  respectFlow.classList.remove('hidden');
  heartbreakAvatarWrap.classList.add('heartbreak-end');
  akashAvatarFinal.classList.add('no-signal');
  questionSubtitle.textContent = 'No signal from Akash...';
  yesBtn.disabled = true;
  noBtn.disabled = true;

  noSignalBox.classList.remove('hidden');
  noSignalBox.classList.add('blinking');

  signalTimers.push(setTimeout(() => {
    noSignalBox.classList.add('fading-out');
  }, 2400));

  signalTimers.push(setTimeout(() => {
    noSignalBox.classList.add('hidden');
    noSignalBox.classList.remove('blinking', 'fading-out');
    document.body.classList.add('signal-loss-mode');
  }, 3400));
}

function onBringBack() {
  clearSignalLossSequence();
  resetCelebrationState();
  noTapCount = 0;
  heartbreakAvatarWrap.classList.remove('heartbreak-end');
  akashAvatarFinal.classList.remove('no-signal');
  akashAvatarFinal.classList.remove('transferred', 'in-transfer');
  akashAvatarFinal.classList.add('restored');
  akashUnionAvatar.classList.remove('awaiting-arrival');
  questionSubtitle.textContent = defaultSubtitle;

  hideAllFlows();
  yesBtn.disabled = false;
  noBtn.disabled = false;
  noBtn.textContent = 'No';

  setTimeout(() => {
    akashAvatarFinal.classList.remove('restored');
  }, 700);
}

document.addEventListener('DOMContentLoaded', () => {
  yesBtn.addEventListener('click', onYes);
  noBtn.addEventListener('click', onNo);
  bringBackBtn.addEventListener('click', onBringBack);
}, { once: true });

