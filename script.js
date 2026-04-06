const members = [
  { name: 'RM', image: 'images/rm.png' },
  { name: 'Jin', image: 'images/jin.png' },
  { name: 'Suga', image: 'images/suga.png' },
  { name: 'J-Hope', image: 'images/j-hope.png' },
  { name: 'Jimin', image: 'images/jimin.png' },
  { name: 'V', image: 'images/v.png' },
  { name: 'Jung Kook', image: 'images/jung-kook.png' }
];

const labels = [
  'Preparing encrypted bridge',
  'Validating signatures',
  'Syncing star channels',
  'Routing secure packets',
  'Opening secure chat'
];

const eventLines = [
  '[BOOT] Runtime shield started',
  '[AUTH] Identity token accepted',
  '[NODE] RM relay connected',
  '[NODE] Jin relay connected',
  '[NODE] Suga relay connected',
  '[NODE] J-Hope relay connected',
  '[NODE] Jimin relay connected',
  '[NODE] V relay connected',
  '[NODE] Jung Kook relay connected',
  '[E2EE] End-to-end encryption enabled',
  '[SYNC] Quote session tunnel ready'
];

const memberGrid = document.getElementById('member-grid');
const memberTemplate = document.getElementById('member-template');
const progressFill = document.getElementById('progress-fill');
const progressText = document.getElementById('progress-text');
const statusText = document.getElementById('status-text');
const continueLink = document.getElementById('continue-link');
const systemLog = document.getElementById('system-log');
const integrityValue = document.getElementById('integrity-value');
const packetValue = document.getElementById('packet-value');
const countdownCircle = document.getElementById('countdown-circle');
const countdownNumber = document.getElementById('countdown-number');
const heroPanel = document.querySelector('.hero-panel');
const stage1Intro = document.getElementById('stage1-intro');
const stage1Chat = document.getElementById('stage1-chat');
const chatStreamStage1 = document.getElementById('chat-stream-stage1');
const startConversationBtn = document.getElementById('start-conversation-btn');
const messageTemplateStage1 = document.getElementById('message-template-stage1');
const typingTemplateStage1 = document.getElementById('typing-template-stage1');
const liveDateTimeStage1 = document.getElementById('live-datetime-stage1');
const stage1Bgm = document.getElementById('stage1-bgm');
const musicToggleBtn = document.getElementById('music-toggle-btn');
const musicPreferenceKey = 'proposal-music-enabled';

const starPrelude = {
  author: 'RM',
  image: 'images/rm.png',
  text: 'Anisha, we need a short heart-to-heart about Akash. Start the conversation when you are ready.'
};

const btsSupportReplies = [
  { author: 'RM', image: 'images/rm.png', text: 'You and Akash already share trust. A relationship can grow beautifully from that.' },
  { author: 'Jin', image: 'images/jin.png', text: 'If someone protects your smile this gently, that person deserves a chance.' },
  { author: 'Suga', image: 'images/suga.png', text: 'He is consistent, serious, and honest. This is not a temporary emotion.' },
  { author: 'J-Hope', image: 'images/j-hope.png', text: 'Your vibe together is warm and safe. You should step into it.' },
  { author: 'Jimin', image: 'images/jimin.png', text: 'The way he speaks about you is pure. This can become real love.' },
  { author: 'V', image: 'images/v.png', text: 'Some bonds feel poetic from the start. Yours with Akash is one of them.' },
  { author: 'Jung Kook', image: 'images/jung-kook.png', text: 'He has courage to love deeply. Relationship is the right next step.' }
];

const starCallAkashReplies = [
  { author: 'RM', image: 'images/rm.png', text: 'Team, call Akash into this channel now.' },
  { author: 'Jin', image: 'images/jin.png', text: 'Calling Akash. He should speak directly from his heart.' },
  { author: 'Suga', image: 'images/suga.png', text: 'Akash, join the room and handle this honestly.' },
  { author: 'J-Hope', image: 'images/j-hope.png', text: 'Secure invite sent. Akash is entering chat.' },
  { author: 'Jimin', image: 'images/jimin.png', text: 'Anisha, please hear him once with an open heart.' },
  { author: 'V', image: 'images/v.png', text: 'Akash, this is your moment. Say the truth.' },
  { author: 'Jung Kook', image: 'images/jung-kook.png', text: 'Connection complete. Akash has joined the chat.' }
];

const akashConfessionReplies = [
  {
    author: 'Akash',
    image: 'images/akash.jpg',
    text: 'Anisha, I know you said we are just friends, but I have to be honest. I really love you and you are my crush.'
  },
  {
    author: 'Akash',
    image: 'images/akash.jpg',
    text: 'I will always respect your pace. If you give me one chance, I will protect your peace and love you truly.'
  }
];

let logIndex = 0;
let conversationStarted = false;
let stage1PreludeShown = false;
let liveClockTimer = null;
const chatTimeZone = 'Asia/Kolkata';
let stage1MusicEnabled = readMusicPreference();

function wait(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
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

  musicToggleBtn.classList.toggle('muted', !stage1MusicEnabled);
  musicToggleBtn.setAttribute('aria-pressed', String(stage1MusicEnabled));
  const label = musicToggleBtn.querySelector('.music-label');
  if (label) {
    label.textContent = stage1MusicEnabled ? 'Music On' : 'Music Off';
  }
}

function toggleStage1Music() {
  if (!stage1Bgm) {
    return;
  }

  stage1MusicEnabled = !stage1MusicEnabled;
  writeMusicPreference(stage1MusicEnabled);

  if (stage1MusicEnabled) {
    attemptPlay(stage1Bgm);
  } else {
    stage1Bgm.pause();
  }

  updateMusicButton();
}

function initStage1Music() {
  if (musicToggleBtn) {
    musicToggleBtn.addEventListener('click', toggleStage1Music);
  }

  if (!stage1Bgm) {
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

  stage1Bgm.volume = 0.16;
  stage1Bgm.muted = !stage1MusicEnabled;
  updateMusicButton();
  if (stage1MusicEnabled) {
    attemptPlay(stage1Bgm);
  }

  const resumeOnGesture = () => {
    if (stage1MusicEnabled) {
      attemptPlay(stage1Bgm);
    }
    document.removeEventListener('pointerdown', resumeOnGesture);
    document.removeEventListener('keydown', resumeOnGesture);
  };

  document.addEventListener('pointerdown', resumeOnGesture, { once: true });
  document.addEventListener('keydown', resumeOnGesture, { once: true });
}

function formatMessageTime(date) {
  return new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
    timeZone: chatTimeZone
  }).format(date);
}

function formatLongDateTime(date) {
  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
    timeZone: chatTimeZone
  }).format(date);
}

function formatLiveTimeOnly(date) {
  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
    timeZone: chatTimeZone
  }).format(date);
}

function startLiveDateTime() {
  if (!liveDateTimeStage1 || liveClockTimer) {
    return;
  }

  const update = () => {
    const now = new Date();
    liveDateTimeStage1.textContent = formatLiveTimeOnly(now);
  };

  update();
  liveClockTimer = setInterval(update, 1000);
}

function createStage1MessageCard({ author, image, text, type, timestamp }) {
  const fragment = messageTemplateStage1.content.cloneNode(true);
  const card = fragment.querySelector('.chat-bubble-stage2');
  const avatar = fragment.querySelector('.chat-avatar-small-stage2');
  const name = fragment.querySelector('.chat-name-stage2');
  const time = fragment.querySelector('.chat-time-stage2');
  const body = fragment.querySelector('.chat-text-stage2');
  const messageTime = timestamp instanceof Date ? timestamp : new Date();

  card.classList.add(type);
  avatar.src = image;
  avatar.alt = author;
  name.textContent = author;
  time.textContent = formatMessageTime(messageTime);
  body.textContent = text;

  if (type === 'system') {
    avatar.style.display = 'none';
    name.textContent = 'System';
  }

  return fragment;
}

function appendStage1Message(payload) {
  const enrichedPayload = {
    ...payload,
    timestamp: payload.timestamp instanceof Date ? payload.timestamp : new Date()
  };
  chatStreamStage1.appendChild(createStage1MessageCard(enrichedPayload));
  chatStreamStage1.scrollTop = chatStreamStage1.scrollHeight;
}

function appendStage1Typing(image) {
  const fragment = typingTemplateStage1.content.cloneNode(true);
  fragment.querySelector('.chat-avatar-small-stage2').src = image;
  const node = fragment.firstElementChild;
  chatStreamStage1.appendChild(fragment);
  chatStreamStage1.scrollTop = chatStreamStage1.scrollHeight;
  return node;
}

function removeStage1Typing(node) {
  if (node && node.parentNode) {
    node.remove();
  }
}

function showStage1Chat() {
  if (!stage1Chat) {
    return;
  }

  if (heroPanel) {
    heroPanel.classList.add('chat-mode');
  }

  if (stage1Intro) {
    stage1Intro.setAttribute('aria-hidden', 'true');
  }

  stage1Chat.classList.remove('hidden');
  stage1Chat.scrollIntoView({ behavior: 'smooth', block: 'start' });
  startLiveDateTime();

  if (startConversationBtn) {
    startConversationBtn.addEventListener('click', startStage1Conversation, { once: true });
  }

  showRmPreludeThenEnableStart();
}

async function showRmPreludeThenEnableStart() {
  if (stage1PreludeShown) {
    return;
  }

  stage1PreludeShown = true;

  if (startConversationBtn) {
    startConversationBtn.disabled = true;
    startConversationBtn.textContent = 'Incoming message...';
  }

  await playIncomingMessage(starPrelude, 1040, 980);

  if (startConversationBtn) {
    startConversationBtn.classList.remove('hidden');
    startConversationBtn.disabled = false;
    startConversationBtn.textContent = 'Start conversation';
  }
}

async function playIncomingMessage(payload, typingDelay = 1120, waitAfter = 1240) {
  const typing = appendStage1Typing(payload.image);
  await wait(typingDelay);
  removeStage1Typing(typing);
  appendStage1Message({ ...payload, type: 'member' });
  await wait(waitAfter);
}

async function startStage1Conversation() {
  if (conversationStarted) {
    return;
  }

  conversationStarted = true;
  startConversationBtn.disabled = true;
  startConversationBtn.textContent = 'Conversation in progress...';
  startConversationBtn.classList.add('hidden');

  appendStage1Message({
    author: 'Anisha',
    image: 'images/anisha.jpg',
    text: 'Hi everyone, I want to know the truth about Akash. What do you think?',
    type: 'user'
  });
  await wait(1320);

  for (const reply of btsSupportReplies) {
    await playIncomingMessage(reply, 1120, 1260);
  }

  appendStage1Message({
    author: 'Anisha',
    image: 'images/anisha.jpg',
    text: 'But we are just friends... I never thought beyond that.',
    type: 'user'
  });
  await wait(1400);

  for (const reply of starCallAkashReplies) {
    await playIncomingMessage(reply, 1080, 1220);
  }

  for (const reply of akashConfessionReplies) {
    await playIncomingMessage(reply, 1300, 1440);
  }

  appendStage1Message({
    author: 'System',
    image: 'images/anisha.jpg',
    text: '[AUTH] Token expired. Session expired.',
    type: 'system'
  });

  await wait(1160);
  continueLink.classList.add('show');
}

function createMemberChip(member, delay) {
  const fragment = memberTemplate.content.cloneNode(true);
  const chip = fragment.querySelector('.member-chip');
  const avatar = fragment.querySelector('.member-avatar');
  const name = fragment.querySelector('.member-name');

  avatar.src = member.image;
  avatar.alt = member.name;
  name.textContent = member.name;
  chip.style.animationDelay = `${delay}s`;
  return fragment;
}

function renderStars() {
  memberGrid.innerHTML = '';
  members.forEach((member, index) => {
    memberGrid.appendChild(createMemberChip(member, index * 0.06));
  });
}

function vanishStarsSequentially() {
  const chips = [...memberGrid.querySelectorAll('.member-chip')];
  chips.forEach((chip, index) => {
    setTimeout(() => {
      chip.classList.add('vanish');
    }, 180 * index);
  });

  const totalVanishTime = (chips.length - 1) * 180 + 550;
  setTimeout(() => {
    memberGrid.classList.add('collapsed');
    startStageOneCountdown();
  }, Math.max(0, totalVanishTime));
}

function startStageOneCountdown() {
  if (!countdownCircle || !countdownNumber) {
    return;
  }

  countdownCircle.classList.remove('hidden');

  const seconds = [3, 2, 1, 0];
  let index = 0;

  const tick = () => {
    const value = seconds[index];
    countdownNumber.textContent = value;
    countdownCircle.classList.remove('pulse');
    void countdownCircle.offsetWidth;
    countdownCircle.classList.add('pulse');

    appendLogLine(`[COUNTDOWN] Messaging software starting in ${value} sec`);

    index += 1;
    if (index < seconds.length) {
      setTimeout(tick, 1000);
    } else {
      setTimeout(showStage1Chat, 650);
    }
  };

  tick();
}

function appendLogLine(text) {
  if (!systemLog) {
    return;
  }

  const line = document.createElement('li');
  line.className = 'log-line';
  line.textContent = text;
  systemLog.appendChild(line);
  systemLog.scrollTop = systemLog.scrollHeight;
}

function updateTelemetry(progress) {
  if (integrityValue) {
    integrityValue.textContent = `${progress}%`;
  }

  if (packetValue) {
    const packets = Math.floor(progress * 18) + 24;
    packetValue.textContent = `${packets} packets`;
  }
}


function runStageOne() {
  initStage1Music();
  renderStars();
  updateTelemetry(0);

  setTimeout(vanishStarsSequentially, 700);

  let progress = 0;
  const timer = setInterval(() => {
    progress = Math.min(100, progress + Math.floor(Math.random() * 8) + 7);
    progressFill.style.width = `${progress}%`;
    progressText.textContent = `${progress}%`;
    statusText.textContent = labels[Math.min(labels.length - 1, Math.floor(progress / 23))];
    updateTelemetry(progress);

    const progressPerLog = 100 / eventLines.length;
    while (logIndex < eventLines.length && progress >= Math.ceil((logIndex + 1) * progressPerLog)) {
      appendLogLine(eventLines[logIndex]);
      logIndex += 1;
    }

    if (progress >= 100) {
      clearInterval(timer);
      appendLogLine('[ROUTE] Secure chat ready. Awaiting countdown...');
      statusText.textContent = 'Launching messaging software...';
    }
  }, 140);
}

document.addEventListener('DOMContentLoaded', runStageOne, { once: true });
