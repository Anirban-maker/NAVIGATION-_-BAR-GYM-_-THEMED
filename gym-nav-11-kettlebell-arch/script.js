(() => {
  const buttons = Array.from(document.querySelectorAll('.kb-btn'));
  const activeLabel = document.getElementById('activeLabel');
  const activeDesc = document.getElementById('activeDesc');

  buttons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      buttons.forEach((item) => {
        const active = item === btn;
        item.classList.toggle('is-active', active);
        if (active) item.setAttribute('aria-current', 'page');
        else item.removeAttribute('aria-current');
      });
      activeLabel.textContent = btn.dataset.label;
      activeDesc.textContent = btn.dataset.desc;
    });
  });
})();
