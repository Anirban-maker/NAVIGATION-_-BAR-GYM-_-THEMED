(() => {
  const modeButtons = Array.from(document.querySelectorAll('.fd-mode-btn'));
  const modeTitle = document.getElementById('modeTitle');
  const modeDetail = document.getElementById('modeDetail');

  const navLinks = Array.from(document.querySelectorAll('.fd-link'));
  const dockLinks = Array.from(document.querySelectorAll('.fd-bottom-dock a.fd-dock-item'));

  const desktopTimerBtn = document.getElementById('restTimerBtn');
  const desktopTimerText = document.getElementById('restTimerText');
  const mobileTimerBtn = document.getElementById('mobileTimerBtn');
  const mobileTimerText = document.getElementById('mobileTimerText');
  const timerReadout = document.getElementById('timerReadout');

  /* Mode Switcher */
  modeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.mode;
      const detail = btn.dataset.detail;
      modeButtons.forEach((item) => {
        const active = item === btn;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      modeTitle.textContent = `${mode} floor open around the clock.`;
      modeDetail.textContent = `${detail}. Run the 60s rest timer from the command rail or resize below 768px to switch to the mobile bottom dock.`;
    });
  });

  /* Active Link Sync */
  function setActive(group, target) {
    group.forEach((el) => {
      const active = el === target;
      el.classList.toggle('is-active', active);
      if (active) el.setAttribute('aria-current', 'page');
      else el.removeAttribute('aria-current');
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', () => setActive(navLinks, link));
  });

  dockLinks.forEach((link) => {
    link.addEventListener('click', () => setActive(dockLinks, link));
  });

  /* Working 60-second Rest Timer */
  let secondsLeft = 60;
  let intervalId = null;

  function renderTimer(state) {
    desktopTimerBtn.dataset.state = state;
    mobileTimerBtn.dataset.state = state;

    if (state === 'running') {
      desktopTimerText.textContent = `${secondsLeft}s left`;
      mobileTimerText.textContent = `${secondsLeft}s`;
      timerReadout.textContent = `Counting down (${secondsLeft}s remaining)`;
      desktopTimerBtn.setAttribute('aria-label', `Pause rest timer, ${secondsLeft} seconds left`);
      mobileTimerBtn.setAttribute('aria-label', `Pause rest timer, ${secondsLeft} seconds left`);
    } else if (state === 'done') {
      desktopTimerText.textContent = 'Set ready';
      mobileTimerText.textContent = 'Go';
      timerReadout.textContent = 'Rest complete — ready for next set';
      desktopTimerBtn.setAttribute('aria-label', 'Reset 60 second rest timer');
      mobileTimerBtn.setAttribute('aria-label', 'Reset 60 second rest timer');
    } else {
      desktopTimerText.textContent = 'Rest 60s';
      mobileTimerText.textContent = '60s';
      timerReadout.textContent = 'Ready (60 seconds)';
      desktopTimerBtn.setAttribute('aria-label', 'Start 60 second rest timer');
      mobileTimerBtn.setAttribute('aria-label', 'Start 60 second rest timer');
    }
  }

  function toggleTimer() {
    if (intervalId !== null) {
      clearInterval(intervalId);
      intervalId = null;
      secondsLeft = 60;
      renderTimer('idle');
      return;
    }

    if (secondsLeft <= 0) secondsLeft = 60;
    renderTimer('running');
    intervalId = setInterval(() => {
      secondsLeft -= 1;
      if (secondsLeft <= 0) {
        clearInterval(intervalId);
        intervalId = null;
        secondsLeft = 60;
        renderTimer('done');
        return;
      }
      renderTimer('running');
    }, 1000);
  }

  desktopTimerBtn.addEventListener('click', toggleTimer);
  mobileTimerBtn.addEventListener('click', toggleTimer);
})();
