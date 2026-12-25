/* ==========================================================================
   TEMPO — Kinetic Typography Interactions (Vanilla ES6, zero deps)
   ========================================================================== */

(() => {
  "use strict";

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const prefersReducedMotion = () => reducedMotionQuery.matches;

  /* ------------------------------------------------------------------------
     1. Accessible Mobile Drawer
     ------------------------------------------------------------------------ */
  function initMobileDrawer() {
    const toggleBtn = document.querySelector("[data-drawer-toggle]");
    const drawer = document.querySelector("[data-drawer]");
    const closeBtn = document.querySelector("[data-drawer-close]");
    const backdrop = document.querySelector("[data-drawer-backdrop]");

    if (!toggleBtn || !drawer || !closeBtn || !backdrop) return;

    let lastTrigger = null;

    function openDrawer() {
      lastTrigger = document.activeElement;
      drawer.classList.add("is-open");
      backdrop.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      toggleBtn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    }

    function closeDrawer(restoreFocus = true) {
      if (!drawer.classList.contains("is-open")) return;
      drawer.classList.remove("is-open");
      backdrop.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      toggleBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
      if (restoreFocus && lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
    }

    toggleBtn.addEventListener("click", () => {
      const expanded = toggleBtn.getAttribute("aria-expanded") === "true";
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
      if (event.key === "Escape" && drawer.classList.contains("is-open")) {
        event.preventDefault();
        closeDrawer(true);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 768 && drawer.classList.contains("is-open")) {
        closeDrawer(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. BPM / Tempo Slider (controls pulse + ticker rhythm via CSS vars)
     ------------------------------------------------------------------------ */
  function initBpmControl() {
    const slider = document.querySelector("[data-bpm-slider]");
    const valueEl = document.querySelector("[data-bpm-value]");
    const zoneEl = document.querySelector("[data-bpm-zone]");
    const root = document.documentElement;

    if (!slider) return;

    function getZone(bpm) {
      if (bpm < 100) return "Flow Zone";
      if (bpm < 140) return "Threshold";
      return "Peak Sprint";
    }

    function applyBpm(raw) {
      const bpm = Math.max(60, Math.min(180, Number(raw) || 128));
      const beatSeconds = 60 / bpm;
      // Scale marquee duration inversely with BPM (60 BPM -> 28s, 180 BPM -> 9.3s)
      const marqueeSeconds = Math.max(8, Math.min(30, 1680 / bpm));

      root.style.setProperty("--bpm", String(bpm));
      root.style.setProperty("--beat-duration", `${beatSeconds.toFixed(3)}s`);
      root.style.setProperty("--marquee-duration", `${marqueeSeconds.toFixed(2)}s`);

      if (valueEl) valueEl.textContent = String(bpm);
      if (zoneEl) zoneEl.textContent = getZone(bpm);
    }

    applyBpm(slider.value);
    slider.addEventListener("input", () => applyBpm(slider.value));
  }

  /* ------------------------------------------------------------------------
     3. rAF-Smoothed Kinetic Word Parallax & Scroll Offset (index.html)
     ------------------------------------------------------------------------ */
  function initKineticStage() {
    const lines = Array.from(document.querySelectorAll("[data-kinetic-dir]"));
    if (lines.length === 0) return;

    let targetPointerX = 0;
    let targetPointerY = 0;
    let currentPointerX = 0;
    let currentPointerY = 0;
    let targetScrollY = window.scrollY;
    let currentScrollY = window.scrollY;
    let rafId = null;

    function clamp(value, min, max) {
      return Math.max(min, Math.min(max, value));
    }

    function resetTransforms() {
      lines.forEach((line) => {
        line.style.transform = "";
      });
    }

    function renderFrame() {
      if (prefersReducedMotion()) {
        resetTransforms();
        rafId = null;
        return;
      }

      const ease = 0.09;
      currentPointerX += (targetPointerX - currentPointerX) * ease;
      currentPointerY += (targetPointerY - currentPointerY) * ease;
      currentScrollY += (targetScrollY - currentScrollY) * ease;

      const maxShift = window.innerWidth < 640 ? 8 : 22;
      const scrollFactor = Math.min(1, currentScrollY / 600);

      lines.forEach((line) => {
        const dir = Number(line.getAttribute("data-kinetic-dir")) || 1;
        const shiftX = clamp(
          currentPointerX * maxShift * dir + scrollFactor * maxShift * 0.9 * dir,
          -maxShift * 1.4,
          maxShift * 1.4
        );
        const shiftY = clamp(currentPointerY * 6 * Math.abs(dir), -8, 8);
        line.style.transform = `translate3d(${shiftX.toFixed(2)}px, ${shiftY.toFixed(2)}px, 0)`;
      });

      const stillMoving =
        Math.abs(targetPointerX - currentPointerX) > 0.002 ||
        Math.abs(targetPointerY - currentPointerY) > 0.002 ||
        Math.abs(targetScrollY - currentScrollY) > 0.3;

      if (stillMoving) {
        rafId = window.requestAnimationFrame(renderFrame);
      } else {
        rafId = null;
      }
    }

    function schedule() {
      if (prefersReducedMotion()) return;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    }

    window.addEventListener(
      "pointermove",
      (event) => {
        if (event.pointerType === "touch") return;
        const nx = (event.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
        const ny = (event.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
        targetPointerX = clamp(nx, -1, 1);
        targetPointerY = clamp(ny, -1, 1);
        schedule();
      },
      { passive: true }
    );

    window.addEventListener(
      "scroll",
      () => {
        targetScrollY = window.scrollY;
        schedule();
      },
      { passive: true }
    );

    reducedMotionQuery.addEventListener("change", () => {
      if (prefersReducedMotion()) {
        resetTransforms();
      } else {
        schedule();
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Outline-to-Fill Scroll Progress (programs.html)
     ------------------------------------------------------------------------ */
  function initOutlineFillHeader() {
    const target = document.querySelector("[data-outline-fill]");
    if (!target) return;

    function updateFill() {
      if (prefersReducedMotion()) {
        target.style.setProperty("--fill-progress", "1");
        return;
      }
      const rect = target.getBoundingClientRect();
      const viewportH = Math.max(window.innerHeight, 1);
      // Starts partially filled on load, fills smoothly to 100% as user scrolls
      const progress = Math.max(0.28, Math.min(1, 0.38 + (window.scrollY / Math.max(rect.height + viewportH * 0.25, 220))));
      target.style.setProperty("--fill-progress", progress.toFixed(3));
    }

    updateFill();
    window.addEventListener("scroll", updateFill, { passive: true });
    window.addEventListener("resize", updateFill, { passive: true });
    reducedMotionQuery.addEventListener("change", updateFill);
  }

  /* ------------------------------------------------------------------------
     5. CSS Grid-Template-Rows Accordion Index (programs.html)
     ------------------------------------------------------------------------ */
  function initAccordions() {
    const triggers = Array.from(document.querySelectorAll("[data-accordion-trigger]"));
    if (triggers.length === 0) return;

    function setExpanded(trigger, expanded) {
      const panelId = trigger.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;
      trigger.setAttribute("aria-expanded", String(expanded));
      if (panel) {
        panel.classList.toggle("is-open", expanded);
        panel.setAttribute("aria-hidden", String(!expanded));
      }
    }

    triggers.forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const isOpen = trigger.getAttribute("aria-expanded") === "true";
        // Close others for crisp focus
        triggers.forEach((other) => {
          if (other !== trigger) setExpanded(other, false);
        });
        setExpanded(trigger, !isOpen);
      });
    });

    // Open matching hash anchor if linked from home formats list
    const hash = window.location.hash.replace("#", "");
    if (hash) {
      const targetTrigger = triggers.find((t) => t.getAttribute("data-program-slug") === hash);
      if (targetTrigger) {
        triggers.forEach((other) => setExpanded(other, other === targetTrigger));
      }
    }
  }

  /* ------------------------------------------------------------------------
     6. Booking Form Validation & Live Confirmation (visit.html)
     ------------------------------------------------------------------------ */
  function initBookingForm() {
    const form = document.querySelector("[data-booking-form]");
    const confirmation = document.querySelector("[data-confirmation]");
    const confirmDetail = document.querySelector("[data-confirm-detail]");
    const confirmRef = document.querySelector("[data-confirm-ref]");

    if (!form || !confirmation || !confirmDetail || !confirmRef) return;

    // Pre-select program from ?program= query param if present
    const params = new URLSearchParams(window.location.search);
    const programParam = params.get("program");
    const programSelect = form.querySelector("#booking-program");
    if (programParam && programSelect) {
      const match = Array.from(programSelect.options).find(
        (opt) => opt.value.toLowerCase() === programParam.toLowerCase()
      );
      if (match) {
        programSelect.value = match.value;
      }
    }

    function setError(input, errorId, message) {
      const errorEl = document.getElementById(errorId);
      if (message) {
        input.setAttribute("aria-invalid", "true");
        if (errorEl) errorEl.textContent = message;
        return false;
      }
      input.removeAttribute("aria-invalid");
      if (errorEl) errorEl.textContent = "";
      return true;
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const nameInput = form.querySelector("#booking-name");
      const emailInput = form.querySelector("#booking-email");
      const slotSelect = form.querySelector("#booking-slot");

      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);

      const validName = setError(
        nameInput,
        "error-name",
        nameVal.length < 2 ? "Enter your full name to reserve a spot." : ""
      );
      const validEmail = setError(
        emailInput,
        "error-email",
        !emailOk ? "Enter a valid email address for check-in confirmation." : ""
      );

      if (!validName) {
        nameInput.focus();
        return;
      }
      if (!validEmail) {
        emailInput.focus();
        return;
      }

      const programLabel = programSelect ? programSelect.options[programSelect.selectedIndex].text : "Sprint Lab";
      const slotLabel = slotSelect ? slotSelect.options[slotSelect.selectedIndex].text : "06:30 Morning";
      const refCode = `TMP-${String(Math.floor(1000 + Math.random() * 9000))}`;

      confirmDetail.textContent = `${nameVal}, your spot for ${programLabel} at ${slotLabel} is reserved. Confirmation sent to ${emailVal}.`;
      confirmRef.textContent = `Check-in code: ${refCode}`;
      confirmation.hidden = false;
      confirmation.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "nearest" });
      form.reset();
    });
  }

  initMobileDrawer();
  initBpmControl();
  initKineticStage();
  initOutlineFillHeader();
  initAccordions();
  initBookingForm();
})();
