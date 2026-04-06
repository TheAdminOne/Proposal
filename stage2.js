const lines = [
  {
    author: 'RM',
    role: 'BTS Leader',
    avatar: 'images/rm.png',
    text: 'Love journeys are not built on speed, they are built on respect, patience, and emotional safety. Akash carries your name with care in every conversation, and that quiet consistency is the strongest foundation for a lasting relationship.',
    akashNote: 'Anisha, I will never rush you. I only want to keep you safe and respected in every step of life.',
    emoji: '💜🧠',
    theme: 'theme-rm'
  },
  {
    author: 'Jin',
    role: 'BTS',
    avatar: 'images/jin.png',
    text: 'A heart that silently prays for your smile already speaks a beautiful truth about love. The one who values your peace before his own desire is not temporary; he is choosing your joy as his daily responsibility.',
    akashNote: 'Anisha, your smile is precious to me. If you say yes, I will protect that smile with my whole heart.',
    emoji: '💜🌙',
    theme: 'theme-jin'
  },
  {
    author: 'Suga',
    role: 'BTS',
    avatar: 'images/suga.png',
    text: 'He may not speak loudly, but his consistency is loud. Real commitment is measured by what stays after the excitement fades, and Akash has remained present with dignity, honesty, and steadiness in every phase.',
    akashNote: 'Anisha, my promise is consistency. I will be there in silence, in storms, and in every ordinary day.',
    emoji: '💜🎧',
    theme: 'theme-suga'
  },
  {
    author: 'J-Hope',
    role: 'BTS',
    avatar: 'images/j-hope.png',
    text: 'His hope is not selfish. He dreams of a future where both of you feel seen, heard, and emotionally safe. That kind of love does not ask for control; it asks for partnership and shared happiness.',
    akashNote: 'Anisha, I want a future where your heart feels light, your worries feel less, and your happiness comes first.',
    emoji: '💜✨',
    theme: 'theme-jhope'
  },
  {
    author: 'Jimin',
    role: 'BTS',
    avatar: 'images/jimin.png',
    text: 'When someone protects your feelings carefully, that is love in its softest and strongest form. Emotional gentleness is not weakness; it is maturity, and Akash shows that maturity whenever he speaks about you.',
    akashNote: 'Anisha, I know your heart is delicate. I will always speak gently and love you with emotional respect.',
    emoji: '💜🫶',
    theme: 'theme-jimin'
  },
  {
    author: 'V',
    role: 'BTS',
    avatar: 'images/v.png',
    text: 'There is poetry in his honesty. The calm you feel around him is not fantasy; it is emotional truth. Some people bring noise, some bring peace, and the heart naturally trusts the one who brings peace.',
    akashNote: 'Anisha, my love for you is simple and true. I do not want perfection, I only want us to be real.',
    emoji: '💜🎨',
    theme: 'theme-v'
  },
  {
    author: 'Jung Kook',
    role: 'BTS',
    avatar: 'images/jung-kook.png',
    text: 'Vulnerability takes courage. A man who is brave enough to be honest about his feelings is ready for a real love journey, not a game. Akash has shown that courage with loyalty and pure intention.',
    akashNote: 'Anisha, I choose you with courage. If you trust me, I will love you loyally and stand by you always.',
    emoji: '💜🦋',
    theme: 'theme-jk'
  },
  {
    author: 'Akash',
    role: 'From his heart',
    avatar: 'images/akash.jpg',
    text: 'Anisha, I do not want to win you with pressure, I want to earn your trust with truth. I love you with respect, not possessiveness, and if you walk toward me, I will walk beside you with care every day.',
    akashNote: 'I will never force your answer. I only wish to build a beautiful, respectful love with you.',
    emoji: '💜🌹',
    theme: 'theme-akash'
  },
  {
    author: 'Akash',
    role: 'From his heart',
    avatar: 'images/akash.jpg',
    text: 'If your heart allows this journey, I promise patience, emotional safety, and loyalty. I will celebrate your dreams, protect your peace, and choose you in every season of life with the same sincerity.',
    akashNote: 'Whatever your answer, I will honor it with dignity. But if you say yes, I will love you truly.',
    emoji: '💜🤍',
    theme: 'theme-akash'
  }
];

const trustDialogue =
  'All seven stars agree: Akash is sincere, steady, and deeply respectful. This bond is safe to trust.\n\nAnisha, if your heart feels calm with him, let that calm guide your answer.\n\nNo pressure. Your choice is fully yours.';

const quoteStream = document.getElementById('quote-stream');
const quoteTemplate = document.getElementById('quote-template');
const nextButton = document.getElementById('to-stage-3');
const quoteCounter = document.getElementById('quote-counter');
const quoteStatus = document.getElementById('quote-status');
const quoteProgressFill = document.getElementById('quote-progress-fill');
const quoteProgressBar = document.querySelector('.quote-progress');
const trustDialoguePanel = document.getElementById('trust-dialogue');
const trustDialogueText = document.getElementById('trust-dialogue-text');
const prevCardBtn = document.getElementById('prev-card');
const nextCardBtn = document.getElementById('next-card');
const stage2Bgm = document.getElementById('stage2-bgm');
const musicToggleBtn = document.getElementById('music-toggle-btn');
const musicPreferenceKey = 'proposal-music-enabled';

const memberMotionMap = {
  'RM': 'motion-rm',
  'Jin': 'motion-jin',
  'Suga': 'motion-suga',
  'J-Hope': 'motion-jhope',
  'Jimin': 'motion-jimin',
  'V': 'motion-v',
  'Jung Kook': 'motion-jk'
};

let currentIndex = 0;
const viewedCards = new Set([0]);
let touchStartX = null;
let stage2MusicEnabled = readMusicPreference();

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

function updateMusicButton() {
  if (!musicToggleBtn) {
    return;
  }

  musicToggleBtn.classList.toggle('muted', !stage2MusicEnabled);
  musicToggleBtn.setAttribute('aria-pressed', String(stage2MusicEnabled));
  const label = musicToggleBtn.querySelector('.music-label');
  if (label) {
    label.textContent = stage2MusicEnabled ? 'Music On' : 'Music Off';
  }
}

function toggleStage2Music() {
  if (!stage2Bgm) {
    return;
  }

  stage2MusicEnabled = !stage2MusicEnabled;
  writeMusicPreference(stage2MusicEnabled);
  if (stage2MusicEnabled) {
    attemptPlay(stage2Bgm);
  } else {
    stage2Bgm.pause();
  }

  updateMusicButton();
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

function initStage2Music() {
  if (musicToggleBtn) {
    musicToggleBtn.addEventListener('click', toggleStage2Music);
  }

  if (!stage2Bgm) {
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

  stage2Bgm.volume = 0.35;
  stage2Bgm.muted = !stage2MusicEnabled;
  updateMusicButton();
  if (stage2MusicEnabled) {
    attemptPlay(stage2Bgm);
  }

  const resumeOnGesture = () => {
    if (stage2MusicEnabled) {
      attemptPlay(stage2Bgm);
    }
    document.removeEventListener('pointerdown', resumeOnGesture);
    document.removeEventListener('keydown', resumeOnGesture);
  };

  document.addEventListener('pointerdown', resumeOnGesture, { once: true });
  document.addEventListener('keydown', resumeOnGesture, { once: true });
}

function createQuoteCard(item) {
  const fragment = quoteTemplate.content.cloneNode(true);
  const card = fragment.querySelector('.quote-card');
  const avatar = fragment.querySelector('.quote-avatar');
  const name = fragment.querySelector('.quote-name');
  const role = fragment.querySelector('.quote-role');
  const emoji = fragment.querySelector('.quote-emoji');
  const line = fragment.querySelector('.quote-line');
  const dignity = fragment.querySelector('.quote-dignity');

  const motionClass = memberMotionMap[item.author] ?? 'motion-default';
  card.classList.add(motionClass);
  if (item.theme) {
    card.classList.add(item.theme);
  }

  avatar.src = item.avatar;
  avatar.alt = item.author;
  name.textContent = item.author;
  role.textContent = item.role;
  emoji.textContent = item.emoji ?? '💜';
  line.textContent = item.text;
  dignity.textContent = `Akash to Anisha: ${item.akashNote ?? ''}`;
  return card;
}

function appendQuote(item, index) {
  const incomingCard = createQuoteCard(item);
  const incomingDirection = index % 2 === 0 ? 'swipe-in-left' : 'swipe-in-right';
  const outgoingDirection = index % 2 === 0 ? 'swipe-out-right' : 'swipe-out-left';
  incomingCard.classList.add(incomingDirection);

  const activeCard = quoteStream.querySelector('.quote-card');
  if (!activeCard) {
    quoteStream.appendChild(incomingCard);
    return;
  }

  activeCard.classList.add(outgoingDirection);
  setTimeout(() => {
    if (activeCard.parentNode) {
      activeCard.remove();
    }
    quoteStream.appendChild(incomingCard);
  }, 320);
}

function moveTo(index, direction = 'next') {
  if (index < 0 || index >= lines.length || index === currentIndex) {
    return;
  }

  currentIndex = index;
  viewedCards.add(currentIndex);

  const item = lines[currentIndex];
  if (direction === 'prev') {
    const card = createQuoteCard(item);
    card.classList.add('swipe-in-right');
    const activeCard = quoteStream.querySelector('.quote-card');
    if (activeCard) {
      activeCard.classList.add('swipe-out-left');
      setTimeout(() => {
        if (activeCard.parentNode) {
          activeCard.remove();
        }
        quoteStream.appendChild(card);
      }, 320);
    } else {
      quoteStream.appendChild(card);
    }
  } else {
    appendQuote(item, currentIndex);
  }

  updateMeta();
}

function showTrustDialogueIfReady() {
  if (viewedCards.size < lines.length) {
    return;
  }

  trustDialoguePanel.classList.remove('hidden');
  trustDialogueText.textContent = trustDialogue;
  nextButton.disabled = false;
  nextButton.textContent = 'Proceed';
  nextButton.classList.add('ready-glow');
}

function updateMeta() {
  const total = lines.length;
  const shown = viewedCards.size;
  const percent = Math.round((shown / total) * 100);

  quoteCounter.textContent = `${shown} / ${total}`;
  quoteProgressFill.style.width = `${percent}%`;
  quoteProgressBar.setAttribute('aria-valuenow', String(percent));

  if (shown < total) {
    quoteStatus.innerHTML = '<span class="status-dot"></span>Swipe through all BTS opinions...';
  } else {
    quoteStatus.innerHTML = '<span class="status-dot done"></span>All BTS opinions viewed';
    showTrustDialogueIfReady();
  }
}

function setupSwipeControls() {
  prevCardBtn.addEventListener('click', () => {
    moveTo(currentIndex - 1, 'prev');
  });

  nextCardBtn.addEventListener('click', () => {
    moveTo(currentIndex + 1, 'next');
  });

  quoteStream.addEventListener('touchstart', (event) => {
    touchStartX = event.changedTouches[0].clientX;
  }, { passive: true });

  quoteStream.addEventListener('touchend', (event) => {
    if (touchStartX === null) {
      return;
    }

    const deltaX = event.changedTouches[0].clientX - touchStartX;
    touchStartX = null;

    if (deltaX < -40) {
      moveTo(currentIndex + 1, 'next');
    } else if (deltaX > 40) {
      moveTo(currentIndex - 1, 'prev');
    }
  }, { passive: true });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      moveTo(currentIndex - 1, 'prev');
    } else if (event.key === 'ArrowRight') {
      moveTo(currentIndex + 1, 'next');
    }
  });
}

function runQuotes() {
  quoteStream.innerHTML = '';
  quoteStream.appendChild(createQuoteCard(lines[currentIndex]));
  updateMeta();
  setupSwipeControls();
}

document.addEventListener('DOMContentLoaded', () => {
  runQuotes();
  initStage2Music();
  nextButton.addEventListener('click', () => {
    window.location.href = 'stage3.html';
  });
}, { once: true });