(() => {
  const trackPlate = document.getElementById('trackPlate');
  const tags = Array.from(document.querySelectorAll('.tag-item'));
  const carabiner = document.getElementById('carabinerClip');
  const wheels = Array.from(document.querySelectorAll('.pulley-wheel'));
  const activeLabel = document.getElementById('activeLabel');
  const activeDesc = document.getElementById('activeDesc');

  let wheelAngle = 0;

  function moveCarabiner(tag) {
    const hole = tag.querySelector('.tag-hole-bot');
    if (!hole || carabiner.offsetParent === null) return;
    const plateRect = trackPlate.getBoundingClientRect();
    const holeRect = hole.getBoundingClientRect();
    const cx = holeRect.left + holeRect.width / 2 - plateRect.left;
    const cy = holeRect.top + holeRect.height / 2 - plateRect.top - 4;
    carabiner.style.left = `${cx}px`;
    carabiner.style.top = `${cy}px`;
  }

  tags.forEach((tag, idx) => {
    tag.addEventListener('click', (e) => {
      e.preventDefault();
      tags.forEach((item) => {
        const active = item === tag;
        item.classList.toggle('is-active', active);
        if (active) item.setAttribute('aria-current', 'page');
        else item.removeAttribute('aria-current');
      });
      wheelAngle = idx * 36;
      wheels.forEach((w) => {
        w.style.transform = `rotate(${wheelAngle}deg)`;
      });
      activeLabel.textContent = tag.dataset.label;
      activeDesc.textContent = tag.dataset.desc;
      moveCarabiner(tag);
    });
  });

  window.addEventListener('resize', () => {
    const active = tags.find((t) => t.classList.contains('is-active')) || tags[0];
    moveCarabiner(active);
  });

  requestAnimationFrame(() => moveCarabiner(tags[0]));
})();
