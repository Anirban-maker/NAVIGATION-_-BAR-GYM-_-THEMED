(() => {
  const blocks = Array.from(document.querySelectorAll('.chalk-block'));
  const activeLabel = document.getElementById('activeLabel');
  const activeDesc = document.getElementById('activeDesc');

  blocks.forEach((block) => {
    block.addEventListener('click', (e) => {
      e.preventDefault();
      blocks.forEach((item) => {
        const active = item === block;
        item.classList.toggle('is-active', active);
        if (active) item.setAttribute('aria-current', 'page');
        else item.removeAttribute('aria-current');
      });
      activeLabel.textContent = block.dataset.label;
      activeDesc.textContent = block.dataset.desc;
    });
  });
})();
