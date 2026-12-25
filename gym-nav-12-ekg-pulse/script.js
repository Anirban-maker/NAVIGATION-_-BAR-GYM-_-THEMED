(() => {
  const capsule = document.getElementById('ekgCapsule');
  const links = Array.from(document.querySelectorAll('.ekg-link'));
  const corePath = document.getElementById('ekgCorePath');
  const glowPath = document.getElementById('ekgGlowPath');
  const activeLabel = document.getElementById('activeLabel');
  const activeDesc = document.getElementById('activeDesc');

  /* Build full-width EKG waveform with sharp R-wave spike aligned to centerX (0..1000) */
  function buildEkgPath(centerX) {
    const base = 42;
    const x = (offset) => Math.max(0, Math.min(1000, centerX + offset));
    return [
      `M 0 ${base}`,
      `L ${x(-58)} ${base}`,
      /* P-wave small smooth bump */
      `Q ${x(-46)} ${base - 11} ${x(-36)} ${base}`,
      `L ${x(-22)} ${base}`,
      /* Q-dip */
      `L ${x(-14)} ${base + 9}`,
      /* Sharp tall R-wave spike */
      `L ${x(0)} ${base - 35}`,
      /* Sharp deep S-dip */
      `L ${x(12)} ${base + 21}`,
      `L ${x(22)} ${base}`,
      /* Rounded T-wave */
      `L ${x(32)} ${base}`,
      `Q ${x(48)} ${base - 15} ${x(66)} ${base}`,
      `L 1000 ${base}`,
    ].join(' ');
  }

  let currentX = 110;
  let rafId = null;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function renderAt(cx) {
    const d = buildEkgPath(cx);
    corePath.setAttribute('d', d);
    glowPath.setAttribute('d', d);
  }

  function animateTo(targetX) {
    cancelAnimationFrame(rafId);
    if (reducedMotion) {
      currentX = targetX;
      renderAt(currentX);
      return;
    }
    const startX = currentX;
    const startTime = performance.now();
    const duration = 260;

    function tick(now) {
      const t = Math.min(1, (now - startTime) / duration);
      /* Strong ease-out cubic */
      const eased = 1 - Math.pow(1 - t, 3);
      currentX = startX + (targetX - startX) * eased;
      renderAt(currentX);
      if (t < 1) rafId = requestAnimationFrame(tick);
    }
    rafId = requestAnimationFrame(tick);
  }

  function getLinkCenterInViewBox(link) {
    const capRect = capsule.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();
    const rel = (linkRect.left + linkRect.width / 2 - capRect.left) / capRect.width;
    return rel * 1000;
  }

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
      animateTo(getLinkCenterInViewBox(link));
    });
  });

  window.addEventListener('resize', () => {
    const active = links.find((l) => l.classList.contains('is-active')) || links[0];
    currentX = getLinkCenterInViewBox(active);
    renderAt(currentX);
  });

  requestAnimationFrame(() => {
    currentX = getLinkCenterInViewBox(links[0]);
    renderAt(currentX);
  });
})();
