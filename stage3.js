(() => {
  const { btsMembers, noMessage, defaultSubtitle } = window.Stage3Data;

  const ui = {
    yesBtn: document.getElementById('yes-btn'),
    noBtn: document.getElementById('no-btn'),
    noFlow: document.getElementById('no-flow'),
    noFlowText: document.getElementById('no-flow-text'),
    respectFlow: document.getElementById('respect-flow'),
    noSignalBox: document.getElementById('no-signal-box'),
    heartbreakAvatarWrap: document.getElementById('heartbreak-avatar-wrap'),
    bringBackBtn: document.getElementById('bring-back-btn'),
    yesFlow: document.getElementById('yes-flow'),
    unionStage: document.getElementById('union-stage'),
    sparkleLayer: document.getElementById('sparkle-layer'),
    btsCameoLayer: document.getElementById('bts-cameo-layer'),
    akashAvatarFinal: document.getElementById('akash-avatar-final'),
    questionSubtitle: document.getElementById('question-subtitle'),
    akashUnionAvatar: document.querySelector('.akash-union')
  };

  const state = {
    noTapCount: 0,
    sparkleTimer: null,
    timelineTimers: [],
    signalTimers: []
  };

  const clearTimers = (timers) => {
    timers.forEach((timer) => clearTimeout(timer));
    timers.length = 0;
  };

  function hideAllFlows() {
    ui.noFlow.classList.add('hidden');
    ui.respectFlow.classList.add('hidden');
    ui.yesFlow.classList.add('hidden');
  }

  function clearSignalLossSequence() {
    clearTimers(state.signalTimers);
    document.body.classList.remove('signal-loss-mode');
    ui.noSignalBox.classList.add('hidden');
    ui.noSignalBox.classList.remove('blinking', 'fading-out');
  }

  function animateTopAvatarToUnion() {
    return new Promise((resolve) => {
      const sourceRect = ui.akashAvatarFinal.getBoundingClientRect();
      const targetRect = ui.akashUnionAvatar.getBoundingClientRect();
      const dx = targetRect.left - sourceRect.left;
      const dy = targetRect.top - sourceRect.top;

      ui.akashAvatarFinal.classList.add('in-transfer');
      ui.akashUnionAvatar.classList.add('awaiting-arrival');

      const flyingAvatar = document.createElement('img');
      flyingAvatar.className = 'avatar-flight-clone';
      flyingAvatar.src = ui.akashAvatarFinal.src;
      flyingAvatar.alt = 'Akash';
      flyingAvatar.style.left = `${sourceRect.left}px`;
      flyingAvatar.style.top = `${sourceRect.top}px`;
      flyingAvatar.style.width = `${sourceRect.width}px`;
      flyingAvatar.style.height = `${sourceRect.height}px`;
      document.body.appendChild(flyingAvatar);

      const heart = document.createElement('div');
      heart.className = 'love-flight-heart';
      heart.textContent = '💗';
      heart.style.left = `${sourceRect.left + sourceRect.width * 0.5 - 37}px`;
      heart.style.top = `${sourceRect.top - 18}px`;
      document.body.appendChild(heart);

      flyingAvatar.animate(
        [
          { transform: 'translate(0px, 0px) scale(1)', opacity: 1, offset: 0 },
          { transform: `translate(${dx * 0.46}px, ${dy * 0.54 - 80}px) scale(1.07) rotate(-9deg)`, opacity: 1, offset: 0.52 },
          { transform: `translate(${dx}px, ${dy}px) scale(0.9)`, opacity: 0.95, offset: 1 }
        ],
        { duration: 1250, easing: 'cubic-bezier(0.24, 0.78, 0.22, 1)', fill: 'forwards' }
      ).onfinish = () => {
        flyingAvatar.remove();
        heart.remove();
        ui.akashAvatarFinal.classList.add('transferred');
        ui.akashAvatarFinal.classList.remove('in-transfer');
        ui.akashUnionAvatar.classList.remove('awaiting-arrival');
        resolve();
      };

      heart.classList.add('visible');
      heart.animate(
        [
          { transform: 'translate(0px, 0px) scale(0.55)', opacity: 0 },
          { transform: `translate(${dx * 0.46}px, ${dy * 0.5 - 78}px) scale(1.05)`, opacity: 1, offset: 0.45 },
          { transform: `translate(${dx}px, ${dy}px) scale(0.78)`, opacity: 0 }
        ],
        { duration: 1250, easing: 'cubic-bezier(0.24, 0.78, 0.22, 1)', fill: 'forwards' }
      );
    });
  }

  function resetCelebrationState() {
    if (state.sparkleTimer) {
      clearInterval(state.sparkleTimer);
      state.sparkleTimer = null;
    }

    clearTimers(state.timelineTimers);
    ui.sparkleLayer.innerHTML = '';
    ui.btsCameoLayer.innerHTML = '';
    ui.unionStage.classList.remove('magnetized', 'unite', 'bts-party', 'bts-fade', 'collide');
  }

  function createSparkle() {
    const sparkle = document.createElement('span');
    sparkle.className = 'sparkle';
    sparkle.textContent = Math.random() > 0.5 ? '✨' : '💜';
    sparkle.style.left = `${Math.random() * 100}%`;
    sparkle.style.animationDelay = `${Math.random() * 0.25}s`;
    sparkle.style.animationDuration = `${1.8 + Math.random() * 1.2}s`;
    ui.sparkleLayer.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 3100);
  }

  function runCelebration() {
    resetCelebrationState();
    ui.unionStage.classList.add('magnetized');

    state.timelineTimers.push(setTimeout(() => ui.unionStage.classList.add('unite'), 560));
    state.timelineTimers.push(setTimeout(() => {
      btsMembers.forEach((member, index) => {
        const avatar = document.createElement('img');
        avatar.className = 'bts-cameo';
        avatar.src = `images/${member.file}`;
        avatar.alt = member.name;
        const angle = (index / btsMembers.length) * Math.PI * 2;
        avatar.style.setProperty('--member-index', String(index));
        avatar.style.setProperty('--bts-x', `${Math.cos(angle) * 150}px`);
        avatar.style.setProperty('--bts-y', `${Math.sin(angle) * 74}px`);
        ui.btsCameoLayer.appendChild(avatar);
      });
      ui.unionStage.classList.add('bts-party');
    }, 1200));
    state.timelineTimers.push(setTimeout(() => ui.unionStage.classList.add('bts-fade'), 2550));
    state.timelineTimers.push(setTimeout(() => ui.unionStage.classList.add('collide'), 3450));

    let burstCount = 0;
    state.sparkleTimer = setInterval(() => {
      createSparkle();
      burstCount += 1;
      if (burstCount > 92) {
        clearInterval(state.sparkleTimer);
        state.sparkleTimer = null;
      }
    }, 80);
  }

  function onYes() {
    clearSignalLossSequence();
    hideAllFlows();
    ui.yesFlow.classList.remove('hidden');
    ui.yesBtn.disabled = true;
    ui.noBtn.disabled = true;
    ui.noBtn.textContent = 'No';
    animateTopAvatarToUnion().then(runCelebration);
  }

  function onNo() {
    clearSignalLossSequence();
    state.noTapCount += 1;

    if (state.noTapCount === 1) {
      hideAllFlows();
      ui.noFlow.classList.remove('hidden');
      ui.noFlowText.textContent = noMessage;
      ui.noBtn.textContent = 'No (final)';
      return;
    }

    hideAllFlows();
    ui.respectFlow.classList.remove('hidden');
    ui.heartbreakAvatarWrap.classList.add('heartbreak-end');
    ui.akashAvatarFinal.classList.add('no-signal');
    ui.questionSubtitle.textContent = 'No signal from Akash...';
    ui.yesBtn.disabled = true;
    ui.noBtn.disabled = true;
    ui.noSignalBox.classList.remove('hidden');
    ui.noSignalBox.classList.add('blinking');

    state.signalTimers.push(setTimeout(() => ui.noSignalBox.classList.add('fading-out'), 2400));
    state.signalTimers.push(setTimeout(() => {
      ui.noSignalBox.classList.add('hidden');
      ui.noSignalBox.classList.remove('blinking', 'fading-out');
      document.body.classList.add('signal-loss-mode');
    }, 3400));
  }

  function onBringBack() {
    clearSignalLossSequence();
    resetCelebrationState();
    state.noTapCount = 0;
    ui.heartbreakAvatarWrap.classList.remove('heartbreak-end');
    ui.akashAvatarFinal.classList.remove('no-signal', 'transferred', 'in-transfer');
    ui.akashAvatarFinal.classList.add('restored');
    ui.akashUnionAvatar.classList.remove('awaiting-arrival');
    ui.questionSubtitle.textContent = defaultSubtitle;
    hideAllFlows();
    ui.yesBtn.disabled = false;
    ui.noBtn.disabled = false;
    ui.noBtn.textContent = 'No';
    setTimeout(() => ui.akashAvatarFinal.classList.remove('restored'), 700);
  }

  function init() {
    ui.yesBtn.addEventListener('click', onYes);
    ui.noBtn.addEventListener('click', onNo);
    ui.bringBackBtn.addEventListener('click', onBringBack);
  }

  document.addEventListener('DOMContentLoaded', init, { once: true });
})();
