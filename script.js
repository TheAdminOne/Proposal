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
const systemLog = document.getElementById('system-log');
const integrityValue = document.getElementById('integrity-value');
const packetValue = document.getElementById('packet-value');
const countdownCircle = document.getElementById('countdown-circle');
const countdownNumber = document.getElementById('countdown-number');

let logIndex = 0;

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
      setTimeout(() => {
        window.location.href = 'stage1.html';
      }, 650);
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
