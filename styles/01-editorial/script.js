/* ==========================================================================
   Mercer Athletic Club — 01 Editorial ("Living Magazine")
   Vanilla ES6 Interactions:
   1. Accessible mobile drawer (Escape closes + restores focus)
   2. Hairline rule reveal (scaleX) via IntersectionObserver
   3. Training Anthology category filter tabs (ARIA tablist + keyboard support)
   4. Visit Mercer trial inquiry form validation + aria-live confirmation
   ========================================================================== */

(() => {
  "use strict";

  document.documentElement.classList.add("js");

  const prefersReducedMotion = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
    : false;

  /* ------------------------------------------------------------------------
     1. Accessible Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const initDrawer = () => {
    const toggleBtn = document.querySelector("[data-drawer-toggle]");
    const drawer = document.getElementById("mobile-drawer");
    const backdrop = document.querySelector("[data-drawer-backdrop]");
    if (!toggleBtn || !drawer || !backdrop) return;

    const closeBtn = drawer.querySelector("[data-drawer-close]");
    const drawerLinks = drawer.querySelectorAll("a");
    let lastFocused = null;

    const getFocusable = () =>
      Array.from(
        drawer.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );

    const openDrawer = () => {
      lastFocused = document.activeElement instanceof HTMLElement
        ? document.activeElement
        : toggleBtn;

      drawer.hidden = false;
      backdrop.hidden = false;
      drawer.setAttribute("aria-hidden", "false");
      toggleBtn.setAttribute("aria-expanded", "true");

      requestAnimationFrame(() => {
        drawer.classList.add("is-open");
        backdrop.classList.add("is-open");
        document.body.style.overflow = "hidden";
        if (closeBtn instanceof HTMLElement) {
          closeBtn.focus();
        }
      });
    };

    const closeDrawer = (restoreFocus = true) => {
      if (!drawer.classList.contains("is-open") && drawer.hidden) return;

      drawer.classList.remove("is-open");
      backdrop.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      toggleBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";

      const finishHide = () => {
        if (!drawer.classList.contains("is-open")) {
          drawer.hidden = true;
          backdrop.hidden = true;
        }
      };

      if (prefersReducedMotion) {
        finishHide();
      } else {
        window.setTimeout(finishHide, 300);
      }

      if (restoreFocus && lastFocused instanceof HTMLElement) {
        lastFocused.focus();
      }
    };

    toggleBtn.addEventListener("click", () => {
      const expanded = toggleBtn.getAttribute("aria-expanded") === "true";
      if (expanded) {
        closeDrawer(true);
      } else {
        openDrawer();
      }
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", () => closeDrawer(true));
    }

    backdrop.addEventListener("click", () => closeDrawer(true));

    drawerLinks.forEach((link) => {
      link.addEventListener("click", () => closeDrawer(false));
    });

    document.addEventListener("keydown", (event) => {
      if (!drawer.classList.contains("is-open")) return;

      if (event.key === "Escape") {
        event.preventDefault();
        closeDrawer(true);
        return;
      }

      if (event.key === "Tab") {
        const focusable = getFocusable();
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  };

  /* ------------------------------------------------------------------------
     2. Hairline Rule Reveal on Section Entry
     ------------------------------------------------------------------------ */
  const initRuleReveals = () => {
    const rules = document.querySelectorAll(".rule-line[data-reveal]");
    if (rules.length === 0) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      rules.forEach((rule) => rule.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    rules.forEach((rule) => observer.observe(rule));
  };

  /* ------------------------------------------------------------------------
     3. Training Anthology Filter Tabs (programs.html)
     ------------------------------------------------------------------------ */
  const initProgramFilters = () => {
    const tablist = document.querySelector('[role="tablist"][data-filter-tabs]');
    if (!tablist) return;

    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
    const spreads = Array.from(document.querySelectorAll("[data-category]"));
    const countOutput = document.querySelector("[data-filter-count]");

    const applyFilter = (category) => {
      let visibleCount = 0;

      spreads.forEach((spread) => {
        const match =
          category === "all" || spread.getAttribute("data-category") === category;
        spread.hidden = !match;
        if (match) visibleCount += 1;
      });

      tabs.forEach((tab) => {
        const isActive = tab.getAttribute("data-filter") === category;
        tab.setAttribute("aria-selected", String(isActive));
        tab.setAttribute("tabindex", isActive ? "0" : "-1");
      });

      if (countOutput) {
        const noun = visibleCount === 1 ? "discipline" : "disciplines";
        countOutput.textContent = `Showing ${visibleCount} ${noun}`;
      }
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => {
        const filter = tab.getAttribute("data-filter") || "all";
        applyFilter(filter);
      });

      tab.addEventListener("keydown", (event) => {
        let nextIndex = null;
        if (event.key === "ArrowRight") {
          nextIndex = (index + 1) % tabs.length;
        } else if (event.key === "ArrowLeft") {
          nextIndex = (index - 1 + tabs.length) % tabs.length;
        } else if (event.key === "Home") {
          nextIndex = 0;
        } else if (event.key === "End") {
          nextIndex = tabs.length - 1;
        }

        if (nextIndex !== null) {
          event.preventDefault();
          const nextTab = tabs[nextIndex];
          nextTab.focus();
          applyFilter(nextTab.getAttribute("data-filter") || "all");
        }
      });
    });

    // If arriving with a hash anchor, ensure its spread is visible
    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target && target.hasAttribute("data-category")) {
        applyFilter("all");
      }
    }
  };

  /* ------------------------------------------------------------------------
     4. Accessible Trial Inquiry Form Validation (visit.html)
     ------------------------------------------------------------------------ */
  const initInquiryForm = () => {
    const form = document.getElementById("trial-form");
    if (!form) return;

    const confirmation = document.getElementById("form-confirmation");
    const confirmationText = document.getElementById("form-confirmation-text");

    const fields = {
      name: {
        input: form.elements.namedItem("fullName"),
        error: document.getElementById("error-name"),
        validate: (val) =>
          val.trim().length >= 2 ? "" : "Enter your full name (at least 2 characters).",
      },
      email: {
        input: form.elements.namedItem("email"),
        error: document.getElementById("error-email"),
        validate: (val) => {
          const trimmed = val.trim();
          if (!trimmed) return "Enter an email address so the desk can reply.";
          const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          return pattern.test(trimmed)
            ? ""
            : "Enter a valid email address (for example, alex@domain.example).";
        },
      },
      discipline: {
        input: form.elements.namedItem("discipline"),
        error: document.getElementById("error-discipline"),
        validate: (val) =>
          val ? "" : "Choose a primary discipline for your visit.",
      },
      slot: {
        input: form.elements.namedItem("timeSlot"),
        error: document.getElementById("error-slot"),
        validate: (val) => (val ? "" : "Select a preferred time window."),
      },
    };

    const setFieldError = (field, message) => {
      if (!(field.input instanceof HTMLElement)) return;
      field.input.setAttribute("aria-invalid", message ? "true" : "false");
      if (field.error) {
        field.error.textContent = message;
      }
    };

    Object.values(fields).forEach((field) => {
      if (!(field.input instanceof HTMLElement)) return;
      field.input.addEventListener("blur", () => {
        setFieldError(field, field.validate(field.input.value));
      });
      field.input.addEventListener("input", () => {
        if (field.input.getAttribute("aria-invalid") === "true") {
          setFieldError(field, field.validate(field.input.value));
        }
      });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      let firstInvalid = null;

      Object.values(fields).forEach((field) => {
        if (!(field.input instanceof HTMLElement)) return;
        const message = field.validate(field.input.value);
        setFieldError(field, message);
        if (message && !firstInvalid) {
          firstInvalid = field.input;
        }
      });

      if (firstInvalid) {
        if (confirmation) confirmation.hidden = true;
        firstInvalid.focus();
        return;
      }

      const nameVal = fields.name.input.value.trim();
      const emailVal = fields.email.input.value.trim();
      const disciplineLabel =
        fields.discipline.input.options[fields.discipline.input.selectedIndex]
          ?.text || fields.discipline.input.value;
      const slotLabel =
        fields.slot.input.options[fields.slot.input.selectedIndex]?.text ||
        fields.slot.input.value;

      if (confirmation && confirmationText) {
        confirmationText.textContent = `Thank you, ${nameVal}. Your trial inquiry for ${disciplineLabel} (${slotLabel}) has been recorded locally for preview. The front desk responds to ${emailVal} within one business day.`;
        confirmation.hidden = false;
        confirmation.focus();
      }

      form.reset();
      Object.values(fields).forEach((field) => setFieldError(field, ""));
    });
  };

  initDrawer();
  initRuleReveals();
  initProgramFilters();
  initInquiryForm();
})();
