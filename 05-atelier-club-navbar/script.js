(() => {
  const header = document.getElementById('vaHeader');
  const capsule = document.getElementById('vaCapsule');
  const baseTabs = Array.from(document.querySelectorAll('#vaBaseTabs .va-tab'));
  const clipOverlay = document.getElementById('vaClipOverlay');

  const locationTrigger = document.getElementById('locationTrigger');
  const locationMenu = document.getElementById('locationMenu');
  const locationOpts = Array.from(locationMenu.querySelectorAll('.va-location-opt'));
  const currentClubLabel = document.getElementById('currentClubLabel');
  const drawerClubStatus = document.getElementById('vaDrawerClubStatus');
  const heroStatus = document.getElementById('vaHeroStatus');

  const menuBtn = document.getElementById('vaMenuBtn');
  const drawer = document.getElementById('vaDrawer');
  const drawerLinks = Array.from(drawer.querySelectorAll('.va-drawer-link'));

  /* Scroll-aware compaction */
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Dual-layer clip-path pill animation */
  function updateClipOverlay(tabEl) {
    if (!tabEl || capsule.offsetParent === null) return;
    const overlayRect = clipOverlay.getBoundingClientRect();
    const tabRect = tabEl.getBoundingClientRect();
    const leftPx = Math.max(0, tabRect.left - overlayRect.left);
    const rightPx = Math.max(0, overlayRect.right - tabRect.right);
    clipOverlay.style.clipPath = `inset(0 ${rightPx}px 0 ${leftPx}px round 999px)`;
  }

  function syncActiveTab() {
    const active = baseTabs.find((tab) => tab.classList.contains('is-active')) || baseTabs[0];
    updateClipOverlay(active);
  }

  baseTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      baseTabs.forEach((t) => {
        t.classList.remove('is-active');
        t.removeAttribute('aria-current');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-current', 'page');
      updateClipOverlay(tab);
    });
  });

  window.addEventListener('resize', syncActiveTab);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncActiveTab);
  }
  syncActiveTab();

  /* Origin-aware Location Switcher */
  let locCloseTimer = null;

  function setLocationOpen(open) {
    clearTimeout(locCloseTimer);
    locationTrigger.setAttribute('aria-expanded', String(open));
    if (open) {
      locationMenu.hidden = false;
      requestAnimationFrame(() => locationMenu.classList.add('is-open'));
    } else {
      locationMenu.classList.remove('is-open');
      locCloseTimer = setTimeout(() => {
        locationMenu.hidden = true;
      }, 180);
    }
  }

  locationTrigger.addEventListener('click', () => {
    const isOpen = locationTrigger.getAttribute('aria-expanded') === 'true';
    setLocationOpen(!isOpen);
  });

  locationOpts.forEach((opt) => {
    opt.addEventListener('click', () => {
      const club = opt.dataset.club;
      const hours = opt.dataset.hours;
      locationOpts.forEach((item) => {
        const selected = item === opt;
        item.classList.toggle('is-selected', selected);
        item.setAttribute('aria-selected', String(selected));
      });
      currentClubLabel.textContent = club;
      drawerClubStatus.textContent = `${club} — ${hours}`;
      heroStatus.textContent = `Currently viewing Verdant ${club} · ${hours}. Switch tabs inside the smoked-glass capsule to see the seamless dual-layer clip-path color transition.`;
      setLocationOpen(false);
      locationTrigger.focus();
    });
  });

  locationMenu.addEventListener('keydown', (e) => {
    const idx = locationOpts.indexOf(document.activeElement);
    if (e.key === 'ArrowDown' && idx >= 0) {
      e.preventDefault();
      locationOpts[(idx + 1) % locationOpts.length].focus();
    } else if (e.key === 'ArrowUp' && idx >= 0) {
      e.preventDefault();
      locationOpts[(idx - 1 + locationOpts.length) % locationOpts.length].focus();
    } else if (e.key === 'Escape') {
      setLocationOpen(false);
      locationTrigger.focus();
    }
  });

  document.addEventListener('click', (e) => {
    if (!locationMenu.contains(e.target) && !locationTrigger.contains(e.target)) {
      if (locationTrigger.getAttribute('aria-expanded') === 'true') {
        setLocationOpen(false);
      }
    }
  });

  /* Mobile Drawer */
  let drawerCloseTimer = null;

  function setDrawerOpen(open) {
    clearTimeout(drawerCloseTimer);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    if (open) {
      drawer.hidden = false;
      requestAnimationFrame(() => drawer.classList.add('is-open'));
    } else {
      drawer.classList.remove('is-open');
      drawerCloseTimer = setTimeout(() => {
        drawer.hidden = true;
      }, 220);
    }
  }

  menuBtn.addEventListener('click', () => {
    const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
    setDrawerOpen(!isOpen);
  });

  drawerLinks.forEach((link) => {
    link.addEventListener('click', () => {
      drawerLinks.forEach((l) => {
        l.classList.remove('is-active');
        l.removeAttribute('aria-current');
      });
      link.classList.add('is-active');
      link.setAttribute('aria-current', 'page');
      setDrawerOpen(false);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (menuBtn.getAttribute('aria-expanded') === 'true') {
        setDrawerOpen(false);
        menuBtn.focus();
      } else if (locationTrigger.getAttribute('aria-expanded') === 'true') {
        setLocationOpen(false);
        locationTrigger.focus();
      }
    }
  });
})();
