(() => {
  const stage = document.getElementById('sculptureStage');
  const svg = document.getElementById('kineticSvg');
  const modeButtons = Array.from(document.querySelectorAll('.mode-btn'));
  const modeCaption = document.getElementById('modeCaption');
  const layers = Array.from(svg.querySelectorAll('.layer'));
  const spiralPath = document.getElementById('spiralPath');
  const morphBlob = document.getElementById('morphBlob');

  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerLinks = Array.from(mobileDrawer.querySelectorAll('a'));

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Build crisp Archimedean/Logarithmic Spiral path centered at (300, 248) */
  function buildSpiralPath() {
    const cx = 300;
    const cy = 248;
    const turns = 3.2;
    const steps = 180;
    const pts = [];
    for (let i = 0; i <= steps; i += 1) {
      const t = (i / steps) * turns * Math.PI * 2;
      const r = 4 + (i / steps) * 116;
      const x = cx + Math.cos(t) * r;
      const y = cy + Math.sin(t) * r;
      pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    spiralPath.setAttribute('d', pts.join(' '));
  }
  buildSpiralPath();

  /* Gentle organic blob morphing (only when motion allowed) */
  const BLOB_SHAPES = [
    'M300,92 C368,84 434,122 454,186 C474,250 444,328 386,368 C328,408 240,404 186,356 C132,308 118,224 152,164 C186,104 232,100 300,92 Z',
    'M308,82 C382,92 448,138 462,202 C476,266 432,340 370,378 C308,416 226,396 174,344 C122,292 126,204 166,148 C206,92 234,72 308,82 Z',
  ];

  if (!reducedMotion && morphBlob) {
    let toggle = false;
    setInterval(() => {
      toggle = !toggle;
      morphBlob.setAttribute('d', BLOB_SHAPES[toggle ? 1 : 0]);
    }, 3200);
    morphBlob.style.transition = 'd 2.8s cubic-bezier(0.45, 0, 0.55, 1)';
  }

  /* Mode Switcher: Sculpture / Explode / Wireframe */
  const CAPTIONS = {
    sculpture: 'Move pointer or switch modes to inspect every curved, organic, and 3D form.',
    explode: 'Exploded view — sphere, torus, cylinder, blob, spiral, parabola, ellipse, and wedge separated.',
    wireframe: 'Wireframe view — underlying vector geometry stripped of fills and shading.',
  };

  let currentMode = 'sculpture';
  let parallaxX = 0;
  let parallaxY = 0;

  function applyTransforms() {
    const isExplode = currentMode === 'explode';
    layers.forEach((layer, idx) => {
      const ex = isExplode ? Number(layer.dataset.explodeX || 0) : 0;
      const ey = isExplode ? Number(layer.dataset.explodeY || 0) : 0;
      const depth = (idx + 1) * 2.1;
      const px = reducedMotion ? 0 : parallaxX * depth;
      const py = reducedMotion ? 0 : parallaxY * depth;
      layer.style.transform = `translate3d(${(ex + px).toFixed(1)}px, ${(ey + py).toFixed(1)}px, 0)`;
    });
  }

  modeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      currentMode = btn.dataset.mode;
      stage.dataset.mode = currentMode;
      modeButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      modeCaption.textContent = CAPTIONS[currentMode] || CAPTIONS.sculpture;
      applyTransforms();
    });
  });

  /* Subtle pointer parallax on desktop */
  if (!reducedMotion) {
    stage.addEventListener('pointermove', (e) => {
      const rect = stage.getBoundingClientRect();
      parallaxX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      parallaxY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      applyTransforms();
    });

    stage.addEventListener('pointerleave', () => {
      parallaxX = 0;
      parallaxY = 0;
      applyTransforms();
    });
  }

  /* Accessible Mobile Drawer */
  function setDrawer(open) {
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobileDrawer.hidden = !open;
  }

  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    setDrawer(!isOpen);
  });

  drawerLinks.forEach((link) => {
    link.addEventListener('click', () => setDrawer(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
      setDrawer(false);
      menuToggle.focus();
    }
  });
})();
