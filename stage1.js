const continueLink = document.getElementById('continue-link');
const chatStreamStage1 = document.getElementById('chat-stream-stage1');
const startConversationBtn = document.getElementById('start-conversation-btn');
const messageTemplateStage1 = document.getElementById('message-template-stage1');
const typingTemplateStage1 = document.getElementById('typing-template-stage1');
const liveDateTimeStage1 = document.getElementById('live-datetime-stage1');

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

let conversationStarted = false;
let stage1PreludeShown = false;
let liveClockTimer = null;
const chatTimeZone = 'Asia/Kolkata';

function wait(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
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

async function playIncomingMessage(payload, typingDelay = 1120, waitAfter = 1240) {
  const typing = appendStage1Typing(payload.image);
  await wait(typingDelay);
  removeStage1Typing(typing);
  appendStage1Message({ ...payload, type: 'member' });
  await wait(waitAfter);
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

async function startStage1Conversation() {
  if (conversationStarted) {
    return;
  }

  if (window.ProposalMusicSystem && typeof window.ProposalMusicSystem.ensureStartedFromGesture === 'function') {
    window.ProposalMusicSystem.ensureStartedFromGesture();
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

function runStage1Chat() {
  startLiveDateTime();

  if (startConversationBtn) {
    startConversationBtn.addEventListener('click', startStage1Conversation, { once: true });
  }

  showRmPreludeThenEnableStart();
}

document.addEventListener('DOMContentLoaded', runStage1Chat, { once: true });
