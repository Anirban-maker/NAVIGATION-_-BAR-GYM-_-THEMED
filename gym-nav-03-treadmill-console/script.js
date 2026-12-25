(() => {
  const memButtons = Array.from(document.querySelectorAll('.mem-btn'));
  const activeLabel = document.getElementById('activeLabel');
  const activeDesc = document.getElementById('activeDesc');
  const inclineReadout = document.getElementById('inclineReadout');

  const startBtn = document.getElementById('startBtn');
  const startLabel = document.getElementById('startLabel');
  const lcdClock = document.getElementById('lcdClock');
  const lcdTime = document.getElementById('lcdTime');
  const speedUpBtn = document.getElementById('speedUpBtn');
  const speedDownBtn = document.getElementById('speedDownBtn');
  const menuToggleBtn = document.getElementById('menuToggleBtn');

  memButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      memButtons.forEach((item) => {
        const active = item === btn;
        item.classList.toggle('is-active', active);
        if (active) item.setAttribute('aria-current', 'page');
        else item.removeAttribute('aria-current');
      });
      activeLabel.textContent = btn.dataset.label;
      activeDesc.textContent = btn.dataset.desc;
    });
  });

  let incline = 1;
  let running = false;
  let elapsed = 0;
  let timerId = null;

  function formatTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  function updateIncline() {
    inclineReadout.textContent = `Level ${incline}`;
  }

  speedUpBtn.addEventListener('click', () => {
    incline = Math.min(15, incline + 1);
    updateIncline();
  });

  speedDownBtn.addEventListener('click', () => {
    incline = Math.max(1, incline - 1);
    updateIncline();
  });

  menuToggleBtn.addEventListener('click', () => {
    elapsed = 0;
    lcdTime.textContent = '00:00';
  });

  startBtn.addEventListener('click', () => {
    running = !running;
    startBtn.setAttribute('aria-pressed', String(running));
    lcdClock.dataset.running = String(running);
    startLabel.textContent = running ? 'STOP' : 'START';

    if (running) {
      timerId = setInterval(() => {
        elapsed += 1;
        lcdTime.textContent = formatTime(elapsed);
      }, 1000);
    } else {
      clearInterval(timerId);
      timerId = null;
    }
  });
})();
