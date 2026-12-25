(() => {
  const stackRig = document.getElementById('stackRig');
  const plates = Array.from(document.querySelectorAll('.plate-btn'));
  const selectorPin = document.getElementById('selectorPin');
  const lanyardPath = document.getElementById('lanyardPath');
  const lanyardAnchor = document.querySelector('.lanyard-anchor');
  const activeLabel = document.getElementById('activeLabel');
  const activeDesc = document.getElementById('activeDesc');
  const pinCalloutSub = document.getElementById('pinCalloutSub');

  function positionPin(plateBtn) {
    const hole = plateBtn.querySelector('.pin-hole');
    if (!hole) return;
    const rigRect = stackRig.getBoundingClientRect();
    const holeRect = hole.getBoundingClientRect();
    const px = holeRect.left + holeRect.width / 2 - rigRect.left;
    const py = holeRect.top + holeRect.height / 2 - rigRect.top;

    selectorPin.style.left = `${px}px`;
    selectorPin.style.top = `${py}px`;

    if (lanyardAnchor && lanyardAnchor.offsetParent !== null) {
      const aRect = lanyardAnchor.getBoundingClientRect();
      const ax = aRect.left + aRect.width / 2 - rigRect.left;
      const ay = aRect.top + aRect.height / 2 - rigRect.top;
      const sag = Math.max(48, Math.abs(px - ax) * 0.25 + 42);
      const midX = (ax + px) / 2;
      const d = `M ${ax} ${ay} Q ${midX} ${Math.max(ay, py) + sag} ${px} ${py + 8}`;
      lanyardPath.setAttribute('d', d);
    } else {
      lanyardPath.setAttribute('d', '');
    }
  }

  function selectPlate(plateBtn) {
    plates.forEach((item) => {
      const active = item === plateBtn;
      item.classList.toggle('is-active', active);
      if (active) item.setAttribute('aria-current', 'page');
      else item.removeAttribute('aria-current');
    });
    const label = plateBtn.dataset.label;
    activeLabel.textContent = label;
    activeDesc.textContent = plateBtn.dataset.desc;
    pinCalloutSub.textContent = `(INSERTED INTO ${label})`;
    positionPin(plateBtn);
  }

  plates.forEach((plate) => {
    plate.addEventListener('click', (e) => {
      e.preventDefault();
      selectPlate(plate);
    });
  });

  window.addEventListener('resize', () => {
    const active = plates.find((p) => p.classList.contains('is-active')) || plates[0];
    positionPin(active);
  });

  requestAnimationFrame(() => positionPin(plates[0]));
})();
