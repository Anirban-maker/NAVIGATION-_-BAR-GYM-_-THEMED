(function () {
  'use strict';

  var ZONE_TELEMETRY = {
    strength: 'Bay A \u00b7 14 platforms \u00b7 Next block 06:30 (60 min)',
    conditioning: 'Turf lane \u00b7 25m sled track \u00b7 Next block 08:00 (45 min)',
    mobility: 'Bay B \u00b7 8 recovery stations \u00b7 Next block 12:15 (50 min)'
  };

  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function initEntrance() {
    var root = document.documentElement;
    if (!root.classList.contains('m-enter')) {
      return;
    }

    if (reducedMotion) {
      root.classList.remove('m-enter');
      return;
    }

    window.requestAnimationFrame(function () {
      root.classList.add('is-ready');
      window.setTimeout(function () {
        root.classList.remove('m-enter', 'is-ready');
      }, 700);
    });
  }

  function initZonePreview() {
    var schematic = document.getElementById('floor-schematic');
    var telemetry = document.getElementById('zone-telemetry');
    var buttons = document.querySelectorAll('.mode-btn');

    if (!schematic || !telemetry || !buttons.length) {
      return;
    }

    buttons.forEach(function (button) {
      button.addEventListener('click', function () {
        var zone = button.getAttribute('data-zone');
        if (!zone || !ZONE_TELEMETRY[zone]) {
          return;
        }

        buttons.forEach(function (btn) {
          btn.setAttribute('aria-pressed', btn === button ? 'true' : 'false');
        });

        schematic.setAttribute('data-active-zone', zone);
        telemetry.textContent = ZONE_TELEMETRY[zone];
      });
    });
  }

  function initScheduleAndBooking() {
    var filterButtons = document.querySelectorAll('.filter-btn');
    var scheduleRows = document.querySelectorAll('.schedule-row');
    var disciplineLinks = document.querySelectorAll('.discipline-filter-link');
    var slotSummary = document.getElementById('selected-slot-summary');
    var bookCta = document.getElementById('visit-book-cta');

    if (!scheduleRows.length || !slotSummary || !bookCta) {
      return;
    }

    function updateSelectedSlot(row) {
      var time = row.getAttribute('data-time') || '';
      var title = row.getAttribute('data-title') || '';
      var duration = row.getAttribute('data-duration') || '';
      var bay = row.getAttribute('data-bay') || '';

      scheduleRows.forEach(function (item) {
        item.setAttribute('aria-pressed', item === row ? 'true' : 'false');
      });

      slotSummary.textContent =
        'Selected trial slot: ' + time + ' ' + title + ' (' + duration + ', ' + bay + ')';

      var subject = 'Trial session \u2014 ' + time + ' ' + title;
      bookCta.setAttribute(
        'href',
        'mailto:hello@alderstrength.example?subject=' + encodeURIComponent(subject)
      );
    }

    function applyFilter(filter) {
      filterButtons.forEach(function (btn) {
        var btnFilter = btn.getAttribute('data-filter');
        btn.setAttribute('aria-pressed', btnFilter === filter ? 'true' : 'false');
      });

      var firstVisible = null;
      var activeVisible = false;

      scheduleRows.forEach(function (row) {
        var matches = filter === 'all' || row.getAttribute('data-discipline') === filter;
        row.hidden = !matches;

        if (matches) {
          if (!firstVisible) {
            firstVisible = row;
          }
          if (row.getAttribute('aria-pressed') === 'true') {
            activeVisible = true;
          }
        }
      });

      if (!activeVisible && firstVisible) {
        updateSelectedSlot(firstVisible);
      }
    }

    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var filter = btn.getAttribute('data-filter') || 'all';
        applyFilter(filter);
      });
    });

    scheduleRows.forEach(function (row) {
      row.addEventListener('click', function () {
        updateSelectedSlot(row);
      });
    });

    disciplineLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        var filter = link.getAttribute('data-filter-zone') || 'all';
        applyFilter(filter);
      });
    });
  }

  function initMobileDrawer() {
    var toggle = document.getElementById('menu-toggle');
    var drawer = document.getElementById('mobile-nav-drawer');

    if (!toggle || !drawer) {
      return;
    }

    var drawerLinks = drawer.querySelectorAll('a');

    function setOpen(open, restoreFocus) {
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute(
        'aria-label',
        open ? 'Close navigation menu' : 'Open navigation menu'
      );
      drawer.hidden = !open;

      if (!open && restoreFocus) {
        toggle.focus();
      }
    }

    toggle.addEventListener('click', function () {
      var isOpen = toggle.getAttribute('aria-expanded') === 'true';
      setOpen(!isOpen, false);
    });

    drawerLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        setOpen(false, false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false, true);
      }
    });

    document.addEventListener('click', function (event) {
      if (toggle.getAttribute('aria-expanded') !== 'true') {
        return;
      }
      var target = event.target;
      if (target instanceof Node && !drawer.contains(target) && !toggle.contains(target)) {
        setOpen(false, false);
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 768 && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false, false);
      }
    });
  }

  function initTactilePress() {
    if (reducedMotion) {
      return;
    }

    var pressTargets = document.querySelectorAll('.btn, .mode-btn, .filter-btn');

    pressTargets.forEach(function (el) {
      el.addEventListener('pointerdown', function () {
        el.classList.add('is-pressed');
      });

      function clearPress() {
        el.classList.remove('is-pressed');
      }

      el.addEventListener('pointerup', clearPress);
      el.addEventListener('pointercancel', clearPress);
      el.addEventListener('pointerleave', clearPress);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initEntrance();
    initZonePreview();
    initScheduleAndBooking();
    initMobileDrawer();
    initTactilePress();
  });
})();
