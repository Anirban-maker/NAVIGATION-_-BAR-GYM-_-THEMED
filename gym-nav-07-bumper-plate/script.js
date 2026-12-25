(() => {
  const items = Array.from(document.querySelectorAll('.rim-item'));
  const activeLabel = document.getElementById('activeLabel');
  const activeDesc = document.getElementById('activeDesc');

  items.forEach((item) => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      items.forEach((el) => {
        const active = el === item;
        el.classList.toggle('is-active', active);
        if (active) el.setAttribute('aria-current', 'page');
        else el.removeAttribute('aria-current');
      });
      activeLabel.textContent = item.dataset.label;
      activeDesc.textContent = item.dataset.desc;
    });
  });
})();
