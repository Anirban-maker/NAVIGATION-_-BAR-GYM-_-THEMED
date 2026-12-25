(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const EASE_OUT = 'cubic-bezier(0.23, 1, 0.32, 1)';

  let fxLayer = null;
  function getLayer() {
    if (!fxLayer) {
      fxLayer = document.createElement('div');
      fxLayer.className = 'touch-fx-layer';
      fxLayer.setAttribute('aria-hidden', 'true');
      document.body.appendChild(fxLayer);
    }
    return fxLayer;
  }

  function subtleHaptic() {
    try {
      if (navigator.vibrate) navigator.vibrate(8);
    } catch (_) {
      /* Ignore unsupported or blocked vibrate calls */
    }
  }

  /* Soft radial glow ripple at pointer coords */
  function spawnRipple(x, y, color, duration = 300, maxScale = 1.9) {
    const el = document.createElement('span');
    el.className = 'touch-ripple';
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.setProperty('--fx-color', color);
    getLayer().appendChild(el);

    const anim = el.animate(
      [
        { transform: 'scale(0.25)', opacity: 0.9 },
        { transform: `scale(${maxScale})`, opacity: 0 },
      ],
      { duration, easing: EASE_OUT, fill: 'forwards' }
    );
    anim.onfinish = () => el.remove();
  }

  /* Expanding sharp ring shockwave */
  function spawnShockwave(x, y, color, duration = 320, maxScale = 1.65) {
    const el = document.createElement('span');
    el.className = 'touch-shockwave';
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.setProperty('--fx-ring', color);
    getLayer().appendChild(el);

    const anim = el.animate(
      [
        { transform: 'scale(0.22)', opacity: 0.85 },
        { transform: `scale(${maxScale})`, opacity: 0 },
      ],
      { duration, easing: EASE_OUT, fill: 'forwards' }
    );
    anim.onfinish = () => el.remove();
  }

  /* Directional particle burst (chalk dust puffs or forge sparks) */
  function spawnParticles(x, y, opts) {
    const {
      count = 10,
      color = '#f4f5f2',
      minSize = 3,
      maxSize = 9,
      spread = 54,
      duration = 420,
      gravity = 16,
      blur = 0,
    } = opts;
    const layer = getLayer();

    for (let i = 0; i < count; i += 1) {
      const p = document.createElement('span');
      p.className = 'touch-particle';
      const size = minSize + Math.random() * (maxSize - minSize);
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.55;
      const dist = spread * (0.45 + Math.random() * 0.65);
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist + gravity * (0.3 + Math.random() * 0.7);

      p.style.width = `${size}px`;
      p.style.height = `${size}px`;
      p.style.left = `${x - size / 2}px`;
      p.style.top = `${y - size / 2}px`;
      p.style.background = color;
      if (blur) p.style.filter = `blur(${blur}px)`;
      layer.appendChild(p);

      const anim = p.animate(
        [
          { transform: 'translate3d(0, 0, 0) scale(0.9)', opacity: 0.92 },
          { transform: `translate3d(${dx}px, ${dy}px, 0) scale(0.2)`, opacity: 0 },
        ],
        {
          duration: duration * (0.78 + Math.random() * 0.4),
          easing: EASE_OUT,
          fill: 'forwards',
        }
      );
      anim.onfinish = () => p.remove();
    }
  }

  /* Specular sheen sweep across metallic / foil / glass surfaces */
  function spawnGlint(target, color = 'rgba(255, 255, 255, 0.36)', duration = 360) {
    const prevOverflow = target.style.overflow;
    if (!target.classList.contains('touch-glint-host')) {
      target.classList.add('touch-glint-host');
    }
    const g = document.createElement('span');
    g.className = 'touch-glint';
    g.style.setProperty('--fx-glint', color);
    target.appendChild(g);

    const anim = g.animate(
      [
        { transform: 'translate3d(-110%, 0, 0)', opacity: 0.9 },
        { transform: 'translate3d(110%, 0, 0)', opacity: 0.25 },
      ],
      { duration, easing: EASE_OUT, fill: 'forwards' }
    );
    anim.onfinish = () => {
      g.remove();
      if (prevOverflow === '') target.style.overflow = '';
    };
  }

  /* Material-specific animation triggers */
  function triggerEffect(el, fx, x, y) {
    switch (fx) {
      case 'led-flash':
        spawnRipple(x, y, 'rgba(248, 208, 116, 0.5)', 280, 1.75);
        spawnShockwave(x, y, 'rgba(238, 92, 72, 0.65)', 300, 1.45);
        break;

      case 'chalk-puff':
        spawnParticles(x, y, {
          count: 14,
          color: 'rgba(252, 253, 250, 0.88)',
          minSize: 5,
          maxSize: 13,
          spread: 64,
          duration: 460,
          gravity: 18,
          blur: 1.5,
        });
        spawnParticles(x, y, {
          count: 8,
          color: '#ffffff',
          minSize: 2,
          maxSize: 4,
          spread: 74,
          duration: 380,
          gravity: 12,
        });
        spawnRipple(x, y, 'rgba(237, 202, 116, 0.35)', 280, 1.55);
        break;

      case 'membrane-click':
        spawnRipple(x, y, 'rgba(252, 212, 108, 0.44)', 250, 1.6);
        break;

      case 'leather-stamp':
        spawnGlint(el, 'rgba(240, 198, 123, 0.42)', 380);
        spawnShockwave(x, y, 'rgba(240, 198, 123, 0.62)', 290, 1.35);
        break;

      case 'iron-clank':
        spawnParticles(x, y, {
          count: 8,
          color: '#f4c028',
          minSize: 2.5,
          maxSize: 4.5,
          spread: 46,
          duration: 340,
          gravity: 22,
        });
        spawnShockwave(x, y, 'rgba(250, 241, 161, 0.72)', 300, 1.5);
        el.animate(
          [
            { translate: '0 0' },
            { translate: '0 4px' },
            { translate: '0 -1.5px' },
            { translate: '0 0' },
          ],
          { duration: 240, easing: EASE_OUT }
        );
        break;

      case 'chrome-glint':
        spawnGlint(el.querySelector('.sleeve-ring') || el, 'rgba(255, 255, 255, 0.62)', 340);
        spawnRipple(x, y, 'rgba(251, 201, 81, 0.46)', 280, 1.65);
        break;

      case 'rubber-thud':
        spawnShockwave(x, y, 'rgba(253, 205, 98, 0.62)', 340, 1.75);
        el.animate(
          [
            { scale: '1' },
            { scale: '0.92' },
            { scale: '1.03' },
            { scale: '1' },
          ],
          { duration: 260, easing: EASE_OUT }
        );
        break;

      case 'steel-weld':
        spawnParticles(x, y, {
          count: 10,
          color: '#f8c062',
          minSize: 2,
          maxSize: 4,
          spread: 52,
          duration: 320,
          gravity: 24,
        });
        spawnShockwave(x, y, 'rgba(248, 192, 98, 0.68)', 280, 1.5);
        break;

      case 'key-plunge':
        spawnRipple(x, y, 'rgba(236, 182, 101, 0.4)', 260, 1.45);
        break;

      case 'tag-swing': {
        spawnRipple(x, y, 'rgba(227, 177, 61, 0.44)', 260, 1.5);
        el.style.transformOrigin = '50% 6px';
        el.animate(
          [
            { rotate: '0deg' },
            { rotate: '-8deg' },
            { rotate: '5.5deg' },
            { rotate: '-2.5deg' },
            { rotate: '0deg' },
          ],
          { duration: 480, easing: EASE_OUT }
        );
        const carabiner = document.getElementById('carabinerClip');
        if (carabiner) {
          carabiner.style.transformOrigin = '50% 0%';
          carabiner.animate(
            [
              { rotate: '0deg' },
              { rotate: '10deg' },
              { rotate: '-6deg' },
              { rotate: '2.5deg' },
              { rotate: '0deg' },
            ],
            { duration: 520, easing: EASE_OUT }
          );
        }
        break;
      }

      case 'kb-pulse':
        spawnShockwave(x, y, 'rgba(248, 227, 147, 0.78)', 300, 1.55);
        spawnRipple(x, y, 'rgba(248, 227, 147, 0.42)', 260, 1.5);
        break;

      case 'ekg-surge':
        spawnGlint(el.closest('.ekg-capsule') || el, 'rgba(253, 212, 154, 0.16)', 400);
        spawnShockwave(x, y, 'rgba(250, 217, 165, 0.75)', 360, 2.0);
        spawnRipple(x, y, 'rgba(249, 169, 122, 0.48)', 320, 1.9);
        break;

      default:
        spawnRipple(x, y, 'rgba(245, 166, 35, 0.36)', 280, 1.75);
        break;
    }
  }

  /* Resolve selector + effect profile for the current page */
  const SELECTORS = [
    { sel: '.nav-item, .side-jack, .ctrl-btn', fx: 'led-flash', deep: false },
    { sel: '.chalk-block', fx: 'chalk-puff', deep: false },
    { sel: '.mem-btn, .side-key, .start-btn', fx: 'membrane-click', deep: true },
    { sel: '.buckle-link, .stamp-link', fx: 'leather-stamp', deep: false },
    { sel: '.plate-btn', fx: 'iron-clank', deep: false },
    { sel: '.sleeve-item', fx: 'chrome-glint', deep: false },
    { sel: '.rim-item', fx: 'rubber-thud', deep: false },
    { sel: '.rig-item', fx: 'steel-weld', deep: false },
    { sel: '.locker-key', fx: 'key-plunge', deep: true },
    { sel: '.padlock-wrap', fx: 'steel-weld', deep: false },
    { sel: '.tag-item', fx: 'tag-swing', deep: false },
    { sel: '.kb-btn', fx: 'kb-pulse', deep: false },
    { sel: '.ekg-link', fx: 'ekg-surge', deep: false },
    {
      sel: '.card, .kl-link, .kl-cta, .kl-search-trigger, .kl-menu-btn, .va-tab, .va-location-btn, .va-reserve-btn, .va-menu-btn, .fd-mode-btn, .fd-link, .fd-timer-btn, .fd-cta, .fd-dock-item',
      fx: 'ripple',
      deep: false,
    },
  ];

  function resolveConfig(target) {
    if (!(target instanceof Element)) return null;
    const customFx = target.dataset ? target.dataset.touchFx : '';
    for (const cfg of SELECTORS) {
      const match = target.closest(cfg.sel);
      if (match) {
        return { el: match, fx: customFx || cfg.fx, deep: cfg.deep };
      }
    }
    return null;
  }

  let activePressedEl = null;
  let activePressedClass = '';

  function clearPressed() {
    if (activePressedEl) {
      activePressedEl.classList.remove(activePressedClass);
      activePressedEl = null;
      activePressedClass = '';
    }
  }

  document.addEventListener(
    'pointerdown',
    (e) => {
      if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
      const cfg = resolveConfig(e.target);
      if (!cfg) return;

      clearPressed();
      if (!reducedMotion.matches) {
        activePressedEl = cfg.el;
        activePressedClass = cfg.deep ? 'is-touch-pressed-deep' : 'is-touch-pressed';
        cfg.el.classList.add(activePressedClass);

        const x = e.clientX || cfg.el.getBoundingClientRect().left + cfg.el.offsetWidth / 2;
        const y = e.clientY || cfg.el.getBoundingClientRect().top + cfg.el.offsetHeight / 2;
        triggerEffect(cfg.el, cfg.fx, x, y);
      }

      if (e.pointerType === 'touch') subtleHaptic();
    },
    { passive: true }
  );

  ['pointerup', 'pointercancel', 'pointerleave'].forEach((evt) => {
    window.addEventListener(evt, clearPressed, { passive: true });
  });
})();
