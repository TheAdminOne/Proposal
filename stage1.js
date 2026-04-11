(() => {
  const { wait, formatTime } = window.ProposalUtils;
  const {
    chatTimeZone,
    starPrelude,
    btsSupportReplies,
    starCallAkashReplies,
    akashConfessionReplies
  } = window.Stage1Data;

  const ui = {
    continueLink: document.getElementById('continue-link'),
    chatStream: document.getElementById('chat-stream-stage1'),
    startBtn: document.getElementById('start-conversation-btn'),
    messageTemplate: document.getElementById('message-template-stage1'),
    typingTemplate: document.getElementById('typing-template-stage1'),
    liveClock: document.getElementById('live-datetime-stage1')
  };

  const state = {
    started: false,
    preludeShown: false,
    clockTimer: null
  };

  const messageTimeFormat = {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
    timeZone: chatTimeZone
  };

  const liveTimeFormat = {
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
    timeZone: chatTimeZone
  };

  function appendMessage(payload) {
    const fragment = ui.messageTemplate.content.cloneNode(true);
    const card = fragment.querySelector('.chat-bubble-stage2');
    const avatar = fragment.querySelector('.chat-avatar-small-stage2');
    const name = fragment.querySelector('.chat-name-stage2');
    const time = fragment.querySelector('.chat-time-stage2');
    const body = fragment.querySelector('.chat-text-stage2');
    const timestamp = payload.timestamp instanceof Date ? payload.timestamp : new Date();

    card.classList.add(payload.type);
    avatar.src = payload.image;
    avatar.alt = payload.author;
    name.textContent = payload.type === 'system' ? 'System' : payload.author;
    time.textContent = formatTime(timestamp, messageTimeFormat);
    body.textContent = payload.text;

    if (payload.type === 'system') {
      avatar.style.display = 'none';
    }

    ui.chatStream.appendChild(fragment);
    ui.chatStream.scrollTop = ui.chatStream.scrollHeight;
  }

  function appendTyping(image) {
    const fragment = ui.typingTemplate.content.cloneNode(true);
    fragment.querySelector('.chat-avatar-small-stage2').src = image;
    const node = fragment.firstElementChild;
    ui.chatStream.appendChild(fragment);
    ui.chatStream.scrollTop = ui.chatStream.scrollHeight;
    return node;
  }

  async function playIncoming(payload, typingDelay = 1120, waitAfter = 1240) {
    const typing = appendTyping(payload.image);
    await wait(typingDelay);
    if (typing && typing.parentNode) {
      typing.remove();
    }
    appendMessage({ ...payload, type: 'member' });
    await wait(waitAfter);
  }

  async function playBatch(replies, typingDelay, waitAfter) {
    for (const reply of replies) {
      await playIncoming(reply, typingDelay, waitAfter);
    }
  }

  function startClock() {
    if (!ui.liveClock || state.clockTimer) {
      return;
    }

    const update = () => {
      ui.liveClock.textContent = formatTime(new Date(), liveTimeFormat);
    };

    update();
    state.clockTimer = setInterval(update, 1000);
  }

  async function showPreludeAndEnableStart() {
    if (state.preludeShown) {
      return;
    }

    state.preludeShown = true;
    ui.startBtn.disabled = true;
    ui.startBtn.textContent = 'Incoming message...';

    await playIncoming(starPrelude, 1040, 980);

    ui.startBtn.classList.remove('hidden');
    ui.startBtn.disabled = false;
    ui.startBtn.textContent = 'Start conversation';
  }

  async function startConversation() {
    if (state.started) {
      return;
    }

    if (window.ProposalMusicSystem && typeof window.ProposalMusicSystem.ensureStartedFromGesture === 'function') {
      window.ProposalMusicSystem.ensureStartedFromGesture();
    }

    state.started = true;
    ui.startBtn.disabled = true;
    ui.startBtn.textContent = 'Conversation in progress...';
    ui.startBtn.classList.add('hidden');

    appendMessage({
      author: 'Anisha',
      image: 'images/anisha.jpg',
      text: 'Hi everyone, I want to know the truth about Akash. What do you think?',
      type: 'user'
    });
    await wait(1320);

    await playBatch(btsSupportReplies, 1120, 1260);

    appendMessage({
      author: 'Anisha',
      image: 'images/anisha.jpg',
      text: 'But we are just friends... I never thought beyond that.',
      type: 'user'
    });
    await wait(1400);

    await playBatch(starCallAkashReplies, 1080, 1220);
    await playBatch(akashConfessionReplies, 1300, 1440);

    appendMessage({
      author: 'System',
      image: 'images/anisha.jpg',
      text: '[AUTH] Token expired. Session expired.',
      type: 'system'
    });

    await wait(1160);
    ui.continueLink.classList.add('show');
  }

  function init() {
    startClock();
    ui.startBtn.addEventListener('click', startConversation, { once: true });
    showPreludeAndEnableStart();
  }

  document.addEventListener('DOMContentLoaded', init, { once: true });
})();
