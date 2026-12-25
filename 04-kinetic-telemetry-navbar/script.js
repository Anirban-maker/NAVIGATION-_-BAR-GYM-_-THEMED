(() => {
  const header = document.getElementById('siteHeader');
  const navList = document.getElementById('desktopNavList');
  const indicator = document.getElementById('activeIndicator');
  const desktopLinks = navList.querySelectorAll('.kl-link');

  const trainingTrigger = document.getElementById('trainingTrigger');
  const trainingMega = document.getElementById('trainingMega');

  const menuBtn = document.getElementById('menuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerLinks = mobileDrawer.querySelectorAll('.kl-drawer-link');

  const searchTrigger = document.getElementById('searchTrigger');
  const searchDialog = document.getElementById('searchDialog');
  const searchCloseBtn = document.getElementById('searchCloseBtn');
  const commandInput = document.getElementById('commandInput');
  const resultItems = Array.from(document.querySelectorAll('#commandResults li'));
  const emptyState = document.getElementById('emptyState');

  /* Scroll-elevated surface */
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Sliding active pill indicator (GPU transform + width) */
  function moveIndicator(el) {
    if (!el || navList.offsetParent === null) return;
    const listRect = navList.getBoundingClientRect();
    const targetRect = el.getBoundingClientRect();
    const offsetX = targetRect.left - listRect.left;
    indicator.style.width = `${targetRect.width}px`;
    indicator.style.transform = `translate3d(${offsetX}px, -50%, 0)`;
    indicator.style.opacity = '1';
  }

  function syncActiveIndicator() {
    const active = navList.querySelector('.kl-link.is-active') || trainingTrigger;
    moveIndicator(active);
  }

  desktopLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (link === trainingTrigger) return;
      desktopLinks.forEach((item) => {
        item.classList.remove('is-active');
        item.removeAttribute('aria-current');
      });
      link.classList.add('is-active');
      link.setAttribute('aria-current', 'page');
      moveIndicator(link);
    });
  });

  window.addEventListener('resize', syncActiveIndicator);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncActiveIndicator);
  }
  syncActiveIndicator();

  /* Origin-aware Training Mega Menu */
  let megaCloseTimer = null;

  function setMegaOpen(open) {
    clearTimeout(megaCloseTimer);
    trainingTrigger.setAttribute('aria-expanded', String(open));
    if (open) {
      trainingMega.hidden = false;
      requestAnimationFrame(() => trainingMega.classList.add('is-open'));
    } else {
      trainingMega.classList.remove('is-open');
      megaCloseTimer = setTimeout(() => {
        trainingMega.hidden = true;
      }, 180);
    }
  }

  trainingTrigger.addEventListener('click', () => {
    const isOpen = trainingTrigger.getAttribute('aria-expanded') === 'true';
    setMegaOpen(!isOpen);
  });

  trainingTrigger.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setMegaOpen(true);
      const firstItem = trainingMega.querySelector('a');
      if (firstItem) firstItem.focus();
    }
  });

  trainingMega.addEventListener('keydown', (e) => {
    const items = Array.from(trainingMega.querySelectorAll('a'));
    const idx = items.indexOf(document.activeElement);
    if (e.key === 'ArrowDown' && idx >= 0) {
      e.preventDefault();
      items[(idx + 1) % items.length].focus();
    } else if (e.key === 'ArrowUp' && idx >= 0) {
      e.preventDefault();
      items[(idx - 1 + items.length) % items.length].focus();
    } else if (e.key === 'Escape') {
      setMegaOpen(false);
      trainingTrigger.focus();
    }
  });

  document.addEventListener('click', (e) => {
    if (!trainingMega.contains(e.target) && !trainingTrigger.contains(e.target)) {
      if (trainingTrigger.getAttribute('aria-expanded') === 'true') {
        setMegaOpen(false);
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
      mobileDrawer.hidden = false;
      requestAnimationFrame(() => mobileDrawer.classList.add('is-open'));
    } else {
      mobileDrawer.classList.remove('is-open');
      drawerCloseTimer = setTimeout(() => {
        mobileDrawer.hidden = true;
      }, 220);
    }
  }

  menuBtn.addEventListener('click', () => {
    const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
    setDrawerOpen(!isOpen);
  });

  drawerLinks.forEach((link) => {
    link.addEventListener('click', () => {
      drawerLinks.forEach((item) => {
        item.classList.remove('is-active');
        item.removeAttribute('aria-current');
      });
      link.classList.add('is-active');
      link.setAttribute('aria-current', 'page');
      setDrawerOpen(false);
    });
  });

  /* Instant Keyboard Command Search (zero animation per Emil Kowalski framework) */
  function openSearch() {
    if (searchDialog.open) return;
    setMegaOpen(false);
    setDrawerOpen(false);
    searchDialog.showModal();
    commandInput.value = '';
    filterResults('');
    commandInput.focus();
  }

  function filterResults(query) {
    const q = query.trim().toLowerCase();
    let visibleCount = 0;
    resultItems.forEach((li) => {
      const match = li.textContent.toLowerCase().includes(q);
      li.hidden = !match;
      if (match) visibleCount += 1;
    });
    emptyState.hidden = visibleCount > 0;
  }

  searchTrigger.addEventListener('click', openSearch);
  searchCloseBtn.addEventListener('click', () => searchDialog.close());
  commandInput.addEventListener('input', (e) => filterResults(e.target.value));
  searchDialog.addEventListener('click', (e) => {
    if (e.target === searchDialog) searchDialog.close();
  });

  document.addEventListener('keydown', (e) => {
    const tag = document.activeElement?.tagName;
    if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA' && !searchDialog.open) {
      e.preventDefault();
      openSearch();
    } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearch();
    } else if (e.key === 'Escape') {
      if (menuBtn.getAttribute('aria-expanded') === 'true') {
        setDrawerOpen(false);
        menuBtn.focus();
      } else if (trainingTrigger.getAttribute('aria-expanded') === 'true') {
        setMegaOpen(false);
        trainingTrigger.focus();
      }
    }
  });
})();
