/* ==========================================================================
   BLOCK 24 — Vanilla ES6 Interactions
   Modules:
     1. Accessible Mobile Navigation Drawer (Escape closes + restores focus)
     2. Interactive Plate Weight Calculator (index.html)
     3. Timetable Filter & Live Reserve Summary (programs.html)
     4. Warehouse Booking Form + Receipt Confirmation (visit.html)
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "block24_selected_blocks_v1";

  /* ------------------------------------------------------------------------
     1. MOBILE DRAWER
     ------------------------------------------------------------------------ */
  function initMobileDrawer() {
    const toggle = document.querySelector("[data-nav-toggle]");
    const drawer = document.querySelector("[data-mobile-drawer]");
    if (!toggle || !drawer) return;

    function setOpen(isOpen, restoreFocus) {
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.textContent = isOpen ? "CLOSE [X]" : "MENU [=]";
      drawer.classList.toggle("is-open", isOpen);
      drawer.setAttribute("aria-hidden", String(!isOpen));

      if (!isOpen && restoreFocus) {
        toggle.focus();
      }
    }

    toggle.addEventListener("click", function () {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      setOpen(!expanded, false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false, true);
      }
    });

    document.addEventListener("click", function (event) {
      if (toggle.getAttribute("aria-expanded") !== "true") return;
      if (!drawer.contains(event.target) && !toggle.contains(event.target)) {
        setOpen(false, false);
      }
    });

    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false, false);
      });
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 768 && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false, false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. PLATE WEIGHT CALCULATOR (index.html)
     ------------------------------------------------------------------------ */
  function initPlateCalculator() {
    const root = document.querySelector("[data-plate-calc]");
    if (!root) return;

    const input = root.querySelector("[data-calc-input]");
    const minusBtn = root.querySelector("[data-calc-step='-5']");
    const plusBtn = root.querySelector("[data-calc-step='5']");
    const collarToggle = root.querySelector("[data-calc-collars]");
    const presetButtons = Array.from(root.querySelectorAll("[data-calc-preset]"));
    const stackEl = root.querySelector("[data-plate-stack]");
    const perSideEl = root.querySelector("[data-readout-perside]");
    const totalEl = root.querySelector("[data-readout-total]");
    const barEl = root.querySelector("[data-readout-bar]");
    const noteEl = root.querySelector("[data-calc-note]");

    const PLATES = [
      { weight: 25, cls: "plate--25", label: "25" },
      { weight: 20, cls: "plate--20", label: "20" },
      { weight: 15, cls: "plate--15", label: "15" },
      { weight: 10, cls: "plate--10", label: "10" },
      { weight: 5, cls: "plate--5", label: "5" },
      { weight: 2.5, cls: "plate--2-5", label: "2.5" },
      { weight: 1.25, cls: "plate--1-25", label: "1.25" }
    ];

    const BAR_WEIGHT = 20;
    const COLLAR_PAIR = 5; // 2.5kg competition collars each side

    function clampWeight(raw) {
      const n = Number(raw);
      if (!Number.isFinite(n)) return 140;
      return Math.max(20, Math.min(400, n));
    }

    function calculatePlates(targetKg, useCollars) {
      const tare = BAR_WEIGHT + (useCollars ? COLLAR_PAIR : 0);
      if (targetKg < tare) {
        return {
          plates: [],
          achieved: tare,
          diff: +(targetKg - tare).toFixed(2),
          tare: tare,
          underTare: true
        };
      }

      const rawPerSide = (targetKg - tare) / 2;
      // Round to nearest 1.25kg per side (2.5kg total increment)
      let remaining = Math.round(rawPerSide / 1.25) * 1.25;
      const chosen = [];

      PLATES.forEach(function (plate) {
        while (remaining + 0.0001 >= plate.weight) {
          chosen.push(plate);
          remaining = +(remaining - plate.weight).toFixed(3);
        }
      });

      const perSideTotal = chosen.reduce(function (sum, p) {
        return sum + p.weight;
      }, 0);
      const achieved = +(tare + perSideTotal * 2).toFixed(2);

      return {
        plates: chosen,
        achieved: achieved,
        diff: +(targetKg - achieved).toFixed(2),
        tare: tare,
        underTare: false
      };
    }

    function summarizePlates(plates) {
      if (!plates.length) return "EMPTY SLEEVE";
      const counts = new Map();
      plates.forEach(function (p) {
        counts.set(p.label, (counts.get(p.label) || 0) + 1);
      });
      const parts = [];
      counts.forEach(function (count, label) {
        parts.push(count + "x" + label + "KG");
      });
      return parts.join(" + ");
    }

    function render(rawTarget) {
      const target = clampWeight(rawTarget);
      const useCollars = Boolean(collarToggle && collarToggle.checked);
      const result = calculatePlates(target, useCollars);

      input.value = String(target);
      const lb = (result.achieved * 2.20462).toFixed(1);

      barEl.textContent = useCollars ? "20KG + 5KG COLLARS" : "20KG BAR ONLY";
      totalEl.textContent = result.achieved + " KG (" + lb + " LB)";
      perSideEl.textContent = summarizePlates(result.plates);

      presetButtons.forEach(function (btn) {
        const isMatch = Number(btn.getAttribute("data-calc-preset")) === target;
        btn.classList.toggle("is-active", isMatch);
        btn.setAttribute("aria-pressed", String(isMatch));
      });

      stackEl.textContent = "";
      if (!result.plates.length) {
        const empty = document.createElement("span");
        empty.className = "plate-empty-msg";
        empty.textContent = "BAR ONLY";
        stackEl.appendChild(empty);
      } else {
        const maxVisual = 9;
        const visible = result.plates.slice(0, maxVisual);
        visible.forEach(function (plate) {
          const el = document.createElement("span");
          el.className = "plate " + plate.cls;
          el.textContent = plate.label;
          el.setAttribute("aria-label", plate.label + " kg plate");
          stackEl.appendChild(el);
        });
        if (result.plates.length > maxVisual) {
          const more = document.createElement("span");
          more.className = "plate-empty-msg";
          more.textContent = "+" + (result.plates.length - maxVisual);
          stackEl.appendChild(more);
        }
      }

      if (useCollars) {
        const col = document.createElement("span");
        col.className = "plate plate--collar";
        col.textContent = "C";
        col.setAttribute("aria-label", "2.5 kg competition collar");
        stackEl.appendChild(col);
      }

      if (result.underTare) {
        noteEl.hidden = false;
        noteEl.textContent = "MINIMUM LOAD WITH COLLARS IS " + result.tare + "KG.";
      } else if (Math.abs(result.diff) > 0.01) {
        noteEl.hidden = false;
        noteEl.textContent = "ROUNDED TO NEAREST 2.5KG STEP (" + result.achieved + "KG ACTUAL).";
      } else {
        noteEl.hidden = true;
        noteEl.textContent = "";
      }
    }

    input.addEventListener("input", function () {
      if (input.value === "") return;
      render(input.value);
    });

    input.addEventListener("blur", function () {
      render(input.value || 20);
    });

    if (minusBtn) {
      minusBtn.addEventListener("click", function () {
        render(clampWeight(input.value) - 5);
      });
    }

    if (plusBtn) {
      plusBtn.addEventListener("click", function () {
        render(clampWeight(input.value) + 5);
      });
    }

    if (collarToggle) {
      collarToggle.addEventListener("change", function () {
        render(input.value);
      });
    }

    presetButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        render(btn.getAttribute("data-calc-preset"));
      });
    });

    render(input.value || 140);
  }

  /* ------------------------------------------------------------------------
     3. TIMETABLE FILTER & LIVE RESERVE SUMMARY (programs.html)
     ------------------------------------------------------------------------ */
  function readSavedBlocks() {
    try {
      const raw = window.sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (_err) {
      return [];
    }
  }

  function writeSavedBlocks(ids) {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    } catch (_err) {
      // Storage unavailable; keep in-memory state only.
    }
  }

  function initTimetable() {
    const table = document.querySelector("[data-timetable]");
    if (!table) return;

    const filterButtons = Array.from(document.querySelectorAll("[data-filter-btn]"));
    const rows = Array.from(table.querySelectorAll("tbody tr[data-block-id]"));
    const countEl = document.querySelector("[data-summary-count]");
    const listEl = document.querySelector("[data-summary-list]");
    const clearBtn = document.querySelector("[data-summary-clear]");
    const confirmLink = document.querySelector("[data-summary-confirm]");

    const selected = new Set(readSavedBlocks());

    function getRowLabel(row) {
      const time = row.getAttribute("data-block-time") || "";
      const name = row.getAttribute("data-block-name") || "";
      return (time + " " + name).trim();
    }

    function syncRowState() {
      const labels = [];
      const ids = [];

      rows.forEach(function (row) {
        const id = row.getAttribute("data-block-id");
        const btn = row.querySelector("[data-reserve-btn]");
        const active = selected.has(id);

        row.classList.toggle("is-selected", active);
        if (btn) {
          btn.classList.toggle("is-selected", active);
          btn.setAttribute("aria-pressed", String(active));
          btn.textContent = active ? "SELECTED" : "RESERVE";
        }

        if (active) {
          ids.push(id);
          labels.push(getRowLabel(row));
        }
      });

      writeSavedBlocks(ids);

      const total = ids.length;
      if (countEl) {
        countEl.textContent = total + (total === 1 ? " BLOCK SELECTED" : " BLOCKS SELECTED");
      }

      if (listEl) {
        listEl.textContent = total > 0 ? labels.join(" / ") : "NO BLOCKS RESERVED YET. CLICK RESERVE TO ADD.";
      }

      if (clearBtn) {
        clearBtn.disabled = total === 0;
      }

      if (confirmLink) {
        if (total > 0) {
          const encoded = encodeURIComponent(labels.join(", "));
          confirmLink.setAttribute("href", "visit.html?blocks=" + encoded + "#booking-form");
        } else {
          confirmLink.setAttribute("href", "visit.html#booking-form");
        }
      }
    }

    function applyFilter(category) {
      filterButtons.forEach(function (btn) {
        const active = btn.getAttribute("data-filter-btn") === category;
        btn.setAttribute("aria-pressed", String(active));
      });

      rows.forEach(function (row) {
        const cat = row.getAttribute("data-category");
        row.hidden = category !== "all" && cat !== category;
      });
    }

    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyFilter(btn.getAttribute("data-filter-btn"));
      });
    });

    rows.forEach(function (row) {
      const id = row.getAttribute("data-block-id");
      const btn = row.querySelector("[data-reserve-btn]");
      if (!btn) return;
      btn.addEventListener("click", function () {
        if (selected.has(id)) {
          selected.delete(id);
        } else {
          selected.add(id);
        }
        syncRowState();
      });
    });

    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        selected.clear();
        syncRowState();
      });
    }

    applyFilter("all");
    syncRowState();
  }

  /* ------------------------------------------------------------------------
     4. WAREHOUSE BOOKING FORM & RECEIPT (visit.html)
     ------------------------------------------------------------------------ */
  function initBookingForm() {
    const form = document.querySelector("[data-booking-form]");
    const receipt = document.querySelector("[data-receipt]");
    if (!form || !receipt) return;

    const nameInput = form.querySelector("#visitor-name");
    const emailInput = form.querySelector("#visitor-email");
    const passSelect = form.querySelector("#pass-tier");
    const dateInput = form.querySelector("#visit-date");
    const notesInput = form.querySelector("#visit-notes");
    const banner = form.querySelector("[data-blocks-banner]");
    const resetBtn = receipt.querySelector("[data-receipt-reset]");

    // Set default date to today
    if (dateInput && !dateInput.value) {
      const today = new Date();
      const yyyy = today.getFullYear();
      const mm = String(today.getMonth() + 1).padStart(2, "0");
      const dd = String(today.getDate()).padStart(2, "0");
      dateInput.value = yyyy + "-" + mm + "-" + dd;
    }

    // Read reserved blocks from URL query parameter if present
    const params = new URLSearchParams(window.location.search);
    const blocksParam = params.get("blocks");
    if (blocksParam && notesInput) {
      notesInput.value = "Reserved blocks: " + blocksParam;
      if (banner) {
        banner.hidden = false;
        banner.textContent = "CARRIED FROM TIMETABLE: " + blocksParam;
      }
    }

    function setError(input, message) {
      const errEl = form.querySelector("[data-error-for='" + input.id + "']");
      if (message) {
        input.setAttribute("aria-invalid", "true");
        if (errEl) {
          errEl.textContent = message;
          errEl.hidden = false;
        }
      } else {
        input.removeAttribute("aria-invalid");
        if (errEl) {
          errEl.textContent = "";
          errEl.hidden = true;
        }
      }
    }

    function validate() {
      let valid = true;
      let firstInvalid = null;

      if (!nameInput.value.trim() || nameInput.value.trim().length < 2) {
        setError(nameInput, "ENTER YOUR FULL NAME.");
        valid = false;
        firstInvalid = firstInvalid || nameInput;
      } else {
        setError(nameInput, "");
      }

      const emailVal = emailInput.value.trim();
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);
      if (!emailOk) {
        setError(emailInput, "ENTER A VALID EMAIL ADDRESS.");
        valid = false;
        firstInvalid = firstInvalid || emailInput;
      } else {
        setError(emailInput, "");
      }

      if (!dateInput.value) {
        setError(dateInput, "SELECT AN ENTRY DATE.");
        valid = false;
        firstInvalid = firstInvalid || dateInput;
      } else {
        setError(dateInput, "");
      }

      if (firstInvalid) {
        firstInvalid.focus();
      }
      return valid;
    }

    function randomCode() {
      return String(Math.floor(1000 + Math.random() * 9000));
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!validate()) return;

      const selectedOption = passSelect.options[passSelect.selectedIndex];
      const receiptId = "B24-" + randomCode();
      const doorCode = randomCode() + "#";
      const timestamp = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

      receipt.querySelector("[data-receipt-id]").textContent = receiptId;
      receipt.querySelector("[data-receipt-name]").textContent = nameInput.value.trim().toUpperCase();
      receipt.querySelector("[data-receipt-email]").textContent = emailInput.value.trim();
      receipt.querySelector("[data-receipt-tier]").textContent = selectedOption.textContent.trim().toUpperCase();
      receipt.querySelector("[data-receipt-date]").textContent = dateInput.value + " (" + timestamp + ")";
      receipt.querySelector("[data-receipt-notes]").textContent = notesInput.value.trim() || "NONE";
      receipt.querySelector("[data-receipt-code]").textContent = "DEMO KEYPAD PIN: " + doorCode + " — BAY 24 STEEL DOOR";

      form.hidden = true;
      receipt.hidden = false;
      receipt.focus();
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        receipt.hidden = true;
        form.hidden = false;
        nameInput.focus();
      });
    }

    [nameInput, emailInput, dateInput].forEach(function (field) {
      field.addEventListener("input", function () {
        if (field.getAttribute("aria-invalid") === "true") {
          setError(field, "");
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     BOOT
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", function () {
    initMobileDrawer();
    initPlateCalculator();
    initTimetable();
    initBookingForm();
  });
})();
