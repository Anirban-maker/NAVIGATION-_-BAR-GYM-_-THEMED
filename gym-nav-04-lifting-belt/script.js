(() => {
  const links = Array.from(document.querySelectorAll('.buckle-link, .stamp-link'));
  const activeLabel = document.getElementById('activeLabel');
  const activeDesc = document.getElementById('activeDesc');

  links.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      links.forEach((item) => {
        const active = item === link;
        item.classList.toggle('is-active', active);
        if (active) item.setAttribute('aria-current', 'page');
        else item.removeAttribute('aria-current');
      });
      activeLabel.textContent = link.dataset.label;
      activeDesc.textContent = link.dataset.desc;
    });
  });
})();
