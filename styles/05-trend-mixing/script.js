/* ==========================================================================
   Form & Force — Vanilla ES6 Interactions
   Zero frameworks, zero dependencies, prefers-reduced-motion safe.
   ========================================================================== */
(() => {
  'use strict';

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

  /* ------------------------------------------------------------------------
     1. Accessible Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const initDrawer = () => {
    const toggle = document.querySelector('[data-drawer-toggle]');
    const drawer = document.getElementById('mobile-drawer');
    if (!toggle || !drawer) return;

    const closeBtn = drawer.querySelector('[data-drawer-close]');
    const backdrop = drawer.querySelector('[data-drawer-backdrop]');
    const links = drawer.querySelectorAll('a');
    let lastFocused = null;

    const openDrawer = () => {
      lastFocused = document.activeElement;
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      toggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    };

    const closeDrawer = (restoreFocus = true) => {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      if (restoreFocus && lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      } else if (restoreFocus) {
        toggle.focus();
      }
    };

    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      if (isOpen) {
        closeDrawer(true);
      } else {
        openDrawer();
      }
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', () => closeDrawer(true));
    }

    if (backdrop) {
      backdrop.addEventListener('click', () => closeDrawer(true));
    }

    links.forEach((link) => {
      link.addEventListener('click', () => closeDrawer(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer(true);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 768 && drawer.classList.contains('is-open')) {
        closeDrawer(false);
      }
    });
  };

  /* ------------------------------------------------------------------------
     2. Kinetic Cursor-Shifted Hero Word (`force.`)
     ------------------------------------------------------------------------ */
  const initKineticWord = () => {
    const heroZone = document.querySelector('[data-kinetic-zone]');
    const word = document.querySelector('[data-kinetic-word]');
    if (!heroZone || !word) return;
    if (reducedMotionQuery.matches || !finePointerQuery.matches) return;

    let targetX = 0;
    let currentX = 0;
    let rafId = null;

    const tick = () => {
      currentX += (targetX - currentX) * 0.14;
      if (Math.abs(targetX - currentX) < 0.05) {
        currentX = targetX;
      }
      word.style.setProperty('--kinetic-x', `${currentX.toFixed(2)}px`);
      if (currentX !== targetX) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const scheduleTick = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    heroZone.addEventListener('pointermove', (event) => {
      if (reducedMotionQuery.matches) return;
      const rect = heroZone.getBoundingClientRect();
      const norm = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      targetX = Math.max(-18, Math.min(18, norm * 16));
      word.classList.add('is-engaged');
      scheduleTick();
    });

    heroZone.addEventListener('pointerleave', () => {
      targetX = 0;
      word.classList.remove('is-engaged');
      scheduleTick();
    });

    reducedMotionQuery.addEventListener('change', (e) => {
      if (e.matches) {
        targetX = 0;
        currentX = 0;
        word.style.removeProperty('--kinetic-x');
      }
    });
  };

  /* ------------------------------------------------------------------------
     3. Interactive Stacked Kinetic Index Strip (index.html)
     ------------------------------------------------------------------------ */
  const initIndexStrip = () => {
    const triggers = document.querySelectorAll('[data-index-key]');
    const titleEl = document.querySelector('[data-preview-title]');
    const copyEl = document.querySelector('[data-preview-copy]');
    const durationEl = document.querySelector('[data-preview-duration]');
    const groupEl = document.querySelector('[data-preview-group]');
    const tagEl = document.querySelector('[data-preview-tag]');
    const linkEl = document.querySelector('[data-preview-link]');

    if (!triggers.length || !titleEl || !copyEl) return;

    const disciplines = {
      strength: {
        tag: '01 / Strength',
        title: 'Heavy barbell, clean mechanics.',
        copy: 'Low-rep squat, press, and hinge blocks run on 14 calibrated platforms with coach sightlines on every set.',
        duration: '60 MIN',
        group: '8 MAX',
        href: 'programs.html#strength',
        linkLabel: 'View strength blocks'
      },
      engine: {
        tag: '02 / Engine',
        title: 'Repeatable pace under fatigue.',
        copy: 'Structured interval conditioning pairing 25m sled turf, rower splits, and aerobic recovery windows.',
        duration: '45 MIN',
        group: '12 MAX',
        href: 'programs.html#engine',
        linkLabel: 'View engine blocks'
      },
      mobility: {
        tag: '03 / Mobility',
        title: 'Range you can actually load.',
        copy: 'Active end-range drills, loaded carries, and breath resets designed to keep hips and shoulders resilient.',
        duration: '50 MIN',
        group: '10 MAX',
        href: 'programs.html#mobility',
        linkLabel: 'View mobility blocks'
      }
    };

    const activate = (key) => {
      const data = disciplines[key];
      if (!data) return;

      triggers.forEach((btn) => {
        const isActive = btn.getAttribute('data-index-key') === key;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
      });

      if (tagEl) tagEl.textContent = data.tag;
      titleEl.textContent = data.title;
      copyEl.textContent = data.copy;
      if (durationEl) durationEl.textContent = data.duration;
      if (groupEl) groupEl.textContent = data.group;
      if (linkEl) {
        linkEl.setAttribute('href', data.href);
        linkEl.textContent = `${data.linkLabel} →`;
      }
    };

    triggers.forEach((btn) => {
      const key = btn.getAttribute('data-index-key');
      btn.addEventListener('click', () => activate(key));
      btn.addEventListener('focus', () => activate(key));
      if (finePointerQuery.matches) {
        btn.addEventListener('pointerenter', () => activate(key));
      }
    });
  };

  /* ------------------------------------------------------------------------
     4. Programs Filter Rail (programs.html)
     ------------------------------------------------------------------------ */
  const initProgramFilters = () => {
    const filterButtons = document.querySelectorAll('[data-filter]');
    const rows = document.querySelectorAll('[data-category]');
    const countEl = document.querySelector('[data-filter-count]');
    if (!filterButtons.length || !rows.length) return;

    const applyFilter = (category) => {
      let visible = 0;

      filterButtons.forEach((btn) => {
        const active = btn.getAttribute('data-filter') === category;
        btn.setAttribute('aria-pressed', String(active));
      });

      rows.forEach((row) => {
        const match = category === 'all' || row.getAttribute('data-category') === category;
        row.classList.toggle('is-hidden', !match);
        if (match) visible += 1;
      });

      if (countEl) {
        countEl.textContent = `Showing ${visible} of ${rows.length} blocks`;
      }
    };

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        applyFilter(btn.getAttribute('data-filter'));
      });
    });

    // Support deep link hash filtering on initial load if matching category
    const hash = window.location.hash.replace('#', '').toLowerCase();
    if (hash && ['strength', 'engine', 'mobility'].includes(hash)) {
      applyFilter(hash);
    } else {
      applyFilter('all');
    }
  };

  /* ------------------------------------------------------------------------
     5. Visit Booking Form + Mono Receipt Confirmation (visit.html)
     ------------------------------------------------------------------------ */
  const initBookingForm = () => {
    const form = document.getElementById('booking-form');
    const receipt = document.getElementById('booking-receipt');
    if (!form || !receipt) return;

    const nameInput = document.getElementById('full-name');
    const emailInput = document.getElementById('email');
    const programSelect = document.getElementById('program');
    const slotSelect = document.getElementById('time-slot');
    const notesInput = document.getElementById('notes');
    const resetBtn = document.getElementById('receipt-reset');

    // Pre-select program from URL query (?program=strength)
    const params = new URLSearchParams(window.location.search);
    const requestedProgram = (params.get('program') || '').toLowerCase();
    if (requestedProgram && programSelect) {
      const option = Array.from(programSelect.options).find(
        (opt) => opt.value.toLowerCase() === requestedProgram
      );
      if (option) programSelect.value = option.value;
    }

    const setError = (input, errorId, message) => {
      const errorEl = document.getElementById(errorId);
      if (!input || !errorEl) return;
      if (message) {
        input.setAttribute('aria-invalid', 'true');
        errorEl.textContent = message;
      } else {
        input.removeAttribute('aria-invalid');
        errorEl.textContent = '';
      }
    };

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const validate = () => {
      let valid = true;
      let firstInvalid = null;

      const nameVal = (nameInput.value || '').trim();
      if (nameVal.length < 2) {
        setError(nameInput, 'full-name-error', 'Enter your full name (at least 2 characters).');
        valid = false;
        if (!firstInvalid) firstInvalid = nameInput;
      } else {
        setError(nameInput, 'full-name-error', '');
      }

      const emailVal = (emailInput.value || '').trim();
      if (!emailPattern.test(emailVal)) {
        setError(emailInput, 'email-error', 'Enter a valid email address.');
        valid = false;
        if (!firstInvalid) firstInvalid = emailInput;
      } else {
        setError(emailInput, 'email-error', '');
      }

      if (!programSelect.value) {
        setError(programSelect, 'program-error', 'Choose a training discipline.');
        valid = false;
        if (!firstInvalid) firstInvalid = programSelect;
      } else {
        setError(programSelect, 'program-error', '');
      }

      if (!slotSelect.value) {
        setError(slotSelect, 'time-slot-error', 'Select a preferred session window.');
        valid = false;
        if (!firstInvalid) firstInvalid = slotSelect;
      } else {
        setError(slotSelect, 'time-slot-error', '');
      }

      if (!valid && firstInvalid) {
        firstInvalid.focus();
      }
      return valid;
    };

    const makeRefCode = () => {
      const num = Math.floor(1000 + Math.random() * 9000);
      return `FF-${num}`;
    };

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!validate()) return;

      const programLabel = programSelect.options[programSelect.selectedIndex].text;
      const slotLabel = slotSelect.options[slotSelect.selectedIndex].text;
      const noteText = (notesInput.value || '').trim() || 'None';

      document.getElementById('receipt-ref').textContent = makeRefCode();
      document.getElementById('receipt-name').textContent = nameInput.value.trim();
      document.getElementById('receipt-email').textContent = emailInput.value.trim();
      document.getElementById('receipt-program').textContent = programLabel;
      document.getElementById('receipt-slot').textContent = slotLabel;
      document.getElementById('receipt-notes').textContent = noteText;

      form.hidden = true;
      receipt.hidden = false;
      receipt.focus();
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        form.reset();
        form.hidden = false;
        receipt.hidden = true;
        nameInput.focus();
      });
    }
  };

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */
  initDrawer();
  initKineticWord();
  initIndexStrip();
  initProgramFilters();
  initBookingForm();
})();
