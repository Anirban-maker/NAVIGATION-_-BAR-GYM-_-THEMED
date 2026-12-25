(() => {
  const sleeves = Array.from(document.querySelectorAll('.sleeve-item'));
  const activeLabel = document.getElementById('activeLabel');
  const activeDesc = document.getElementById('activeDesc');

  sleeves.forEach((sleeve) => {
    sleeve.addEventListener('click', (e) => {
      e.preventDefault();
      sleeves.forEach((item) => {
        const active = item === sleeve;
        item.classList.toggle('is-active', active);
        if (active) item.setAttribute('aria-current', 'page');
        else item.removeAttribute('aria-current');
      });
      activeLabel.textContent = sleeve.dataset.label;
      activeDesc.textContent = sleeve.dataset.desc;
    });
  });
})();
