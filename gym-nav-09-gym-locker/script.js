(() => {
  const keys = Array.from(document.querySelectorAll('.locker-key'));
  const activeLabel = document.getElementById('activeLabel');
  const activeDesc = document.getElementById('activeDesc');
  const padlockBtn = document.getElementById('padlockBtn');
  const padlockDial = document.getElementById('padlockDial');

  let spinAngle = 0;

  padlockBtn.addEventListener('click', () => {
    spinAngle += 144;
    padlockDial.style.transform = `rotate(${spinAngle}deg)`;
  });

  keys.forEach((key) => {
    key.addEventListener('click', (e) => {
      e.preventDefault();
      keys.forEach((item) => {
        const active = item === key;
        item.classList.toggle('is-active', active);
        if (active) item.setAttribute('aria-current', 'page');
        else item.removeAttribute('aria-current');
      });
      activeLabel.textContent = key.dataset.label;
      activeDesc.textContent = key.dataset.desc;
    });
  });
})();
