/* Calmform — Vanilla ES6 interactions
 * 1. Accessible mobile drawer (Escape closes & restores focus)
 * 2. Home 2-tap quick slot selector -> visit.html?slot=...
 * 3. Programs filter chips (card grid + comparison table dimming)
 * 4. Visit booking form (?slot= pre-selection, inline validation, confirmation)
 */

(function () {
  "use strict";

  const SLOT_LABELS = {
    morning: "Morning (06:00 – 11:00)",
    midday: "Midday (11:30 – 15:30)",
    evening: "Evening (16:30 – 20:30)",
  };

  const PROGRAM_LABELS = {
    strength: "Strength Foundations",
    reformer: "Reformer & Control",
    mobility: "Breath & Mobility",
  };

  const PASS_LABELS = {
    trial: "First Trial ($18)",
    single: "Single Class ($30)",
    monthly: "Monthly ($165)",
  };

  /* -----------------------------------------------------------------------
     1. Accessible Mobile Drawer
     ----------------------------------------------------------------------- */
  function initMobileDrawer() {
    const toggle = document.querySelector("[data-drawer-toggle]");
    const drawer = document.getElementById("mobile-drawer");
    const backdrop = document.querySelector("[data-drawer-backdrop]");
    const closeBtn = document.querySelector("[data-drawer-close]");

    if (!toggle || !drawer || !backdrop || !closeBtn) return;

    let lastFocused = null;
    let closeTimer = null;

    function openDrawer() {
      if (closeTimer) {
        clearTimeout(closeTimer);
        closeTimer = null;
      }
      lastFocused = document.activeElement;
      drawer.hidden = false;
      backdrop.hidden = false;
      toggle.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";

      requestAnimationFrame(() => {
        drawer.classList.add("is-open");
        backdrop.classList.add("is-open");
        closeBtn.focus();
      });
    }

    function closeDrawer(restoreFocus = true) {
      if (drawer.hidden) return;
      drawer.classList.remove("is-open");
      backdrop.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";

      closeTimer = window.setTimeout(() => {
        drawer.hidden = true;
        backdrop.hidden = true;
        closeTimer = null;
      }, 210);

      if (restoreFocus && typeof toggle.focus === "function") {
        toggle.focus();
      } else if (restoreFocus && lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    }

    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      if (expanded) {
        closeDrawer(true);
      } else {
        openDrawer();
      }
    });

    closeBtn.addEventListener("click", () => closeDrawer(true));
    backdrop.addEventListener("click", () => closeDrawer(true));

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => closeDrawer(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        event.preventDefault();
        closeDrawer(true);
      }
    });
  }

  /* -----------------------------------------------------------------------
     2. Home Page — 2-Tap Quick Time Selector
     ----------------------------------------------------------------------- */
  function initQuickSlotSelector() {
    const buttons = document.querySelectorAll("[data-slot-choice]");
    const continueLink = document.querySelector("[data-slot-continue]");
    const status = document.querySelector("[data-slot-status]");

    if (!buttons.length || !continueLink) return;

    function selectSlot(slotKey) {
      buttons.forEach((btn) => {
        const isActive = btn.dataset.slotChoice === slotKey;
        btn.setAttribute("aria-pressed", String(isActive));
      });
      continueLink.setAttribute("href", `visit.html?slot=${encodeURIComponent(slotKey)}`);
      if (status && SLOT_LABELS[slotKey]) {
        status.textContent = `Selected window: ${SLOT_LABELS[slotKey]}`;
      }
    }

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        selectSlot(btn.dataset.slotChoice);
      });
    });
  }

  /* -----------------------------------------------------------------------
     3. Programs Page — Practice Filter Chips
     ----------------------------------------------------------------------- */
  function initProgramFilters() {
    const chips = document.querySelectorAll("[data-filter]");
    const cards = document.querySelectorAll("[data-program-card]");
    const rows = document.querySelectorAll("[data-program-row]");
    const emptyState = document.querySelector("[data-filter-empty]");

    if (!chips.length || !cards.length) return;

    function applyFilter(filterKey) {
      chips.forEach((chip) => {
        chip.setAttribute("aria-pressed", String(chip.dataset.filter === filterKey));
      });

      let visibleCount = 0;

      cards.forEach((card) => {
        const categories = (card.dataset.categories || "").split(/\s+/).filter(Boolean);
        const matches = filterKey === "all" || categories.includes(filterKey);
        card.classList.toggle("is-filtered-out", !matches);
        if (matches) visibleCount += 1;
      });

      rows.forEach((row) => {
        const categories = (row.dataset.categories || "").split(/\s+/).filter(Boolean);
        const matches = filterKey === "all" || categories.includes(filterKey);
        row.classList.toggle("is-dimmed", !matches);
      });

      if (emptyState) {
        emptyState.hidden = visibleCount > 0;
      }
    }

    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        applyFilter(chip.dataset.filter);
      });
    });
  }

  /* -----------------------------------------------------------------------
     4. Visit Page — Pre-Select ?slot= & Effortless Form Validation
     ----------------------------------------------------------------------- */
  function initBookingForm() {
    const form = document.getElementById("booking-form");
    const confirmation = document.getElementById("booking-confirmation");
    if (!form || !confirmation) return;

    const nameInput = document.getElementById("booking-name");
    const emailInput = document.getElementById("booking-email");
    const slotSelect = document.getElementById("booking-slot");
    const programSelect = document.getElementById("booking-program");
    const passSelect = document.getElementById("booking-pass");
    const slotBanner = document.getElementById("slot-banner");
    const resetBtn = document.getElementById("booking-reset");

    const nameError = document.getElementById("booking-name-error");
    const emailError = document.getElementById("booking-email-error");
    const slotError = document.getElementById("booking-slot-error");

    const summaryName = document.getElementById("summary-name");
    const summarySlot = document.getElementById("summary-slot");
    const summaryProgram = document.getElementById("summary-program");
    const summaryPass = document.getElementById("summary-pass");
    const summaryEmail = document.getElementById("summary-email");

    // Pre-select ?slot= and optional ?program= query parameters
    const params = new URLSearchParams(window.location.search);
    const requestedSlot = (params.get("slot") || "").trim().toLowerCase();
    const requestedProgram = (params.get("program") || "").trim().toLowerCase();

    if (requestedSlot && Object.prototype.hasOwnProperty.call(SLOT_LABELS, requestedSlot)) {
      slotSelect.value = requestedSlot;
      if (slotBanner) {
        slotBanner.textContent = `Pre-selected window: ${SLOT_LABELS[requestedSlot]}`;
        slotBanner.hidden = false;
      }
    }

    if (
      requestedProgram &&
      Object.prototype.hasOwnProperty.call(PROGRAM_LABELS, requestedProgram) &&
      programSelect
    ) {
      programSelect.value = requestedProgram;
    }

    function setFieldError(input, errorEl, message) {
      if (message) {
        input.setAttribute("aria-invalid", "true");
        errorEl.textContent = message;
      } else {
        input.removeAttribute("aria-invalid");
        errorEl.textContent = "";
      }
    }

    function validateName() {
      const val = nameInput.value.trim();
      if (!val) {
        setFieldError(nameInput, nameError, "Please enter your name.");
        return false;
      }
      setFieldError(nameInput, nameError, "");
      return true;
    }

    function validateEmail() {
      const val = emailInput.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!val) {
        setFieldError(emailInput, emailError, "Please enter your email address.");
        return false;
      }
      if (!emailPattern.test(val)) {
        setFieldError(emailInput, emailError, "Please enter a valid email address.");
        return false;
      }
      setFieldError(emailInput, emailError, "");
      return true;
    }

    function validateSlot() {
      if (!slotSelect.value) {
        setFieldError(slotSelect, slotError, "Please choose a preferred time window.");
        return false;
      }
      setFieldError(slotSelect, slotError, "");
      return true;
    }

    nameInput.addEventListener("blur", validateName);
    emailInput.addEventListener("blur", validateEmail);
    slotSelect.addEventListener("change", () => {
      validateSlot();
      if (slotBanner) {
        const label = SLOT_LABELS[slotSelect.value];
        if (label) {
          slotBanner.textContent = `Selected window: ${label}`;
          slotBanner.hidden = false;
        } else {
          slotBanner.hidden = true;
        }
      }
    });

    nameInput.addEventListener("input", () => {
      if (nameInput.getAttribute("aria-invalid") === "true") validateName();
    });

    emailInput.addEventListener("input", () => {
      if (emailInput.getAttribute("aria-invalid") === "true") validateEmail();
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const okName = validateName();
      const okEmail = validateEmail();
      const okSlot = validateSlot();

      if (!okName) {
        nameInput.focus();
        return;
      }
      if (!okEmail) {
        emailInput.focus();
        return;
      }
      if (!okSlot) {
        slotSelect.focus();
        return;
      }

      summaryName.textContent = nameInput.value.trim();
      summaryEmail.textContent = emailInput.value.trim();
      summarySlot.textContent = SLOT_LABELS[slotSelect.value] || slotSelect.value;
      summaryProgram.textContent = PROGRAM_LABELS[programSelect.value] || "Any discipline";
      summaryPass.textContent = PASS_LABELS[passSelect.value] || passSelect.value;

      form.hidden = true;
      confirmation.hidden = false;
      confirmation.focus();
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        form.reset();
        if (requestedSlot && Object.prototype.hasOwnProperty.call(SLOT_LABELS, requestedSlot)) {
          slotSelect.value = requestedSlot;
          if (slotBanner) {
            slotBanner.textContent = `Pre-selected window: ${SLOT_LABELS[requestedSlot]}`;
            slotBanner.hidden = false;
          }
        } else if (slotBanner) {
          slotBanner.hidden = true;
        }
        setFieldError(nameInput, nameError, "");
        setFieldError(emailInput, emailError, "");
        setFieldError(slotSelect, slotError, "");
        confirmation.hidden = true;
        form.hidden = false;
        nameInput.focus();
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initMobileDrawer();
    initQuickSlotSelector();
    initProgramFilters();
    initBookingForm();
  });
})();
