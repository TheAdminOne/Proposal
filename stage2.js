(() => {
  const { lines, trustDialogue, memberMotionMap } = window.Stage2Data;

  const ui = {
    stream: document.getElementById('quote-stream'),
    template: document.getElementById('quote-template'),
    nextButton: document.getElementById('to-stage-3'),
    counter: document.getElementById('quote-counter'),
    status: document.getElementById('quote-status'),
    progressFill: document.getElementById('quote-progress-fill'),
    progressBar: document.querySelector('.quote-progress'),
    trustPanel: document.getElementById('trust-dialogue'),
    trustText: document.getElementById('trust-dialogue-text'),
    prevButton: document.getElementById('prev-card'),
    nextCardButton: document.getElementById('next-card')
  };

  const state = {
    index: 0,
    viewed: new Set([0]),
    touchStartX: null
  };

  function createCard(item) {
    const fragment = ui.template.content.cloneNode(true);
    const card = fragment.querySelector('.quote-card');
    const avatar = fragment.querySelector('.quote-avatar');
    const name = fragment.querySelector('.quote-name');
    const role = fragment.querySelector('.quote-role');
    const emoji = fragment.querySelector('.quote-emoji');
    const line = fragment.querySelector('.quote-line');
    const dignity = fragment.querySelector('.quote-dignity');

    card.classList.add(memberMotionMap[item.author] ?? 'motion-default');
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

  function render(item, direction = 'next') {
    const incoming = createCard(item);
    incoming.classList.add(direction === 'prev' ? 'swipe-in-right' : state.index === 0 ? 'swipe-in-left' : 'swipe-in-right');

    const active = ui.stream.querySelector('.quote-card');
    if (!active) {
      ui.stream.appendChild(incoming);
      return;
    }

    active.classList.add(direction === 'prev' ? 'swipe-out-left' : 'swipe-out-right');
    setTimeout(() => {
      if (active.parentNode) {
        active.remove();
      }
      ui.stream.appendChild(incoming);
    }, 320);
  }

  function updateMeta() {
    const total = lines.length;
    const shown = state.viewed.size;
    const percent = Math.round((shown / total) * 100);

    ui.counter.textContent = `${shown} / ${total}`;
    ui.progressFill.style.width = `${percent}%`;
    ui.progressBar.setAttribute('aria-valuenow', String(percent));

    if (shown < total) {
      ui.status.innerHTML = '<span class="status-dot"></span>Swipe through all BTS opinions...';
      return;
    }

    ui.status.innerHTML = '<span class="status-dot done"></span>All BTS opinions viewed';
    ui.trustPanel.classList.remove('hidden');
    ui.trustText.textContent = trustDialogue;
    ui.nextButton.disabled = false;
    ui.nextButton.textContent = 'Proceed';
    ui.nextButton.classList.add('ready-glow');
  }

  function moveTo(index, direction = 'next') {
    if (index < 0 || index >= lines.length || index === state.index) {
      return;
    }

    state.index = index;
    state.viewed.add(index);
    render(lines[index], direction);
    updateMeta();
  }

  function setupControls() {
    ui.prevButton.addEventListener('click', () => moveTo(state.index - 1, 'prev'));
    ui.nextCardButton.addEventListener('click', () => moveTo(state.index + 1, 'next'));

    ui.stream.addEventListener('touchstart', (event) => {
      state.touchStartX = event.changedTouches[0].clientX;
    }, { passive: true });

    ui.stream.addEventListener('touchend', (event) => {
      if (state.touchStartX === null) {
        return;
      }

      const deltaX = event.changedTouches[0].clientX - state.touchStartX;
      state.touchStartX = null;

      if (deltaX < -40) {
        moveTo(state.index + 1, 'next');
      } else if (deltaX > 40) {
        moveTo(state.index - 1, 'prev');
      }
    }, { passive: true });

    window.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        moveTo(state.index - 1, 'prev');
      }
      if (event.key === 'ArrowRight') {
        moveTo(state.index + 1, 'next');
      }
    });
  }

  function init() {
    ui.stream.innerHTML = '';
    ui.stream.appendChild(createCard(lines[0]));
    updateMeta();
    setupControls();

    ui.nextButton.addEventListener('click', () => {
      window.location.href = 'stage3.html';
    });
  }

  document.addEventListener('DOMContentLoaded', init, { once: true });
})();
