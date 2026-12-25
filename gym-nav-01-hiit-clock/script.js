(() => {
  const ledDisplay = document.getElementById('ledDisplay');
  const navItems = Array.from(document.querySelectorAll('.nav-item'));
  const ctrlButtons = Array.from(document.querySelectorAll('.ctrl-btn'));
  const modeKnob = document.getElementById('modeKnob');
  const activeSectionLabel = document.getElementById('activeSectionLabel');
  const activeSectionDesc = document.getElementById('activeSectionDesc');

  /* Authentic slanted polygonal 7-segment coordinates (viewBox 0 0 60 100) */
  const SEG_PATHS = {
    a: 'M15 6 L47 6 L42 14 L20 14 Z',
    b: 'M49 8 L55 13 L51 45 L45 48 L41 42 L44 16 Z',
    c: 'M45 52 L50 55 L46 87 L39 92 L36 84 L40 58 Z',
    d: 'M10 94 L38 94 L35 86 L15 86 Z',
    e: 'M8 55 L14 52 L17 58 L13 84 L5 89 Z',
    f: 'M13 10 L20 16 L17 42 L11 48 L7 45 L11 13 Z',
    g: 'M14 49 L20 45 L42 45 L45 49 L40 54 L18 54 Z',
  };

  const DIGIT_MAP = {
    '0': ['a', 'b', 'c', 'd', 'e', 'f'],
    '1': ['b', 'c'],
    '2': ['a', 'b', 'g', 'e', 'd'],
    '3': ['a', 'b', 'g', 'c', 'd'],
    '4': ['f', 'g', 'b', 'c'],
    '5': ['a', 'f', 'g', 'c', 'd'],
    '6': ['a', 'f', 'g', 'c', 'd', 'e'],
    '7': ['a', 'b', 'c'],
    '8': ['a', 'b', 'c', 'd', 'e', 'f', 'g'],
    '9': ['a', 'b', 'c', 'd', 'f', 'g'],
    ' ': [],
  };

  function createDigitSVG() {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 60 100');
    svg.setAttribute('class', 'led-digit');
    Object.entries(SEG_PATHS).forEach(([key, d]) => {
      const path = document.createElementNS(ns, 'path');
      path.setAttribute('d', d);
      path.setAttribute('class', 'seg');
      path.dataset.seg = key;
      svg.appendChild(path);
    });
    return svg;
  }

  function createColonSVG() {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 18 100');
    svg.setAttribute('class', 'led-colon');
    [32, 68].forEach((cy) => {
      const dot = document.createElementNS(ns, 'polygon');
      dot.setAttribute('points', `6,${cy - 6} 14,${cy - 6} 12,${cy + 6} 4,${cy + 6}`);
      dot.setAttribute('class', 'seg');
      dot.dataset.seg = 'colon';
      svg.appendChild(dot);
    });
    return svg;
  }

  /* Build 3 groups of 4 digits (MM:SS) */
  const groups = [];
  for (let g = 0; g < 3; g += 1) {
    const groupEl = document.createElement('div');
    groupEl.className = 'led-group';
    const digits = [];
    for (let d = 0; d < 4; d += 1) {
      if (d === 2) {
        const colon = createColonSVG();
        groupEl.appendChild(colon);
      }
      const digitSvg = createDigitSVG();
      groupEl.appendChild(digitSvg);
      digits.push(digitSvg);
    }
    ledDisplay.appendChild(groupEl);
    groups.push({ el: groupEl, digits, colon: groupEl.querySelector('.led-colon') });
  }

  function setDigit(svg, char, state) {
    const active = DIGIT_MAP[char] || [];
    svg.querySelectorAll('.seg').forEach((seg) => {
      seg.classList.remove('is-lit', 'is-dim', 'is-amber');
      if (active.includes(seg.dataset.seg)) {
        if (state === 'lit') seg.classList.add('is-lit');
        else if (state === 'dim') seg.classList.add('is-dim');
        else if (state === 'amber') seg.classList.add('is-amber');
      }
    });
  }

  function setColon(colonSvg, state) {
    colonSvg.querySelectorAll('.seg').forEach((seg) => {
      seg.classList.remove('is-lit', 'is-dim', 'is-amber');
      if (state === 'lit') seg.classList.add('is-lit');
      else if (state === 'dim') seg.classList.add('is-dim');
    });
  }

  /* Exact pixel-inspired default pose matching card_01.png */
  function renderReferencePose() {
    /* Group 1: dim left pair "00", lit colon, lit right pair "00" (partial) */
    setDigit(groups[0].digits[0], '0', 'dim');
    setDigit(groups[0].digits[1], '0', 'dim');
    setColon(groups[0].colon, 'lit');
    setDigit(groups[0].digits[2], '0', 'dim');
    setDigit(groups[0].digits[3], '0', 'lit');

    /* Group 2: dim "8" ghost, bright "0:00" */
    setDigit(groups[1].digits[0], '8', 'dim');
    setDigit(groups[1].digits[1], '0', 'lit');
    setColon(groups[1].colon, 'lit');
    setDigit(groups[1].digits[2], '0', 'lit');
    setDigit(groups[1].digits[3], '0', 'lit');

    /* Group 3: dim "88" left, bright ":00" right */
    setDigit(groups[2].digits[0], '8', 'dim');
    setDigit(groups[2].digits[1], '8', 'dim');
    setColon(groups[2].colon, 'lit');
    setDigit(groups[2].digits[2], '0', 'lit');
    setDigit(groups[2].digits[3], '0', 'lit');
  }

  function formatTwo(n) {
    return String(n).padStart(2, '0');
  }

  function renderClockMode() {
    const now = new Date();
    const hh = formatTwo(now.getHours());
    const mm = formatTwo(now.getMinutes());
    const ss = formatTwo(now.getSeconds());
    const blink = now.getSeconds() % 2 === 0 ? 'lit' : 'dim';

    /* Group 1: Hours | Group 2: Minutes | Group 3: Seconds */
    groups[0].digits.forEach((d, i) => setDigit(d, [' ', ' ', hh[0], hh[1]][i], i >= 2 ? 'lit' : 'off'));
    setColon(groups[0].colon, blink);
    groups[1].digits.forEach((d, i) => setDigit(d, [' ', ' ', mm[0], mm[1]][i], i >= 2 ? 'lit' : 'off'));
    setColon(groups[1].colon, blink);
    groups[2].digits.forEach((d, i) => setDigit(d, [' ', ' ', ss[0], ss[1]][i], i >= 2 ? 'lit' : 'off'));
    setColon(groups[2].colon, 'dim');
  }

  /* Live HIIT Tabata demo: 20s Work / 10s Rest, 8 Rounds */
  let round = 1;
  let phase = 'work';
  let secondsLeft = 20;

  function renderHiitMode() {
    const s = formatTwo(secondsLeft);
    const r = formatTwo(round);
    const total = '08';
    const isWork = phase === 'work';

    /* Group 1: Round 01:08 */
    setDigit(groups[0].digits[0], r[0], 'dim');
    setDigit(groups[0].digits[1], r[1], 'lit');
    setColon(groups[0].colon, 'dim');
    setDigit(groups[0].digits[2], total[0], 'dim');
    setDigit(groups[0].digits[3], total[1], 'lit');

    /* Group 2: Active countdown 00:20 */
    setDigit(groups[1].digits[0], '0', 'dim');
    setDigit(groups[1].digits[1], '0', 'dim');
    setColon(groups[1].colon, 'lit');
    setDigit(groups[1].digits[2], s[0], isWork ? 'lit' : 'amber');
    setDigit(groups[1].digits[3], s[1], isWork ? 'lit' : 'amber');

    /* Group 3: Work (20) / Rest (10) preset */
    const preset = isWork ? '0020' : '0010';
    setDigit(groups[2].digits[0], preset[0], 'dim');
    setDigit(groups[2].digits[1], preset[1], 'dim');
    setColon(groups[2].colon, 'dim');
    setDigit(groups[2].digits[2], preset[2], isWork ? 'lit' : 'amber');
    setDigit(groups[2].digits[3], preset[3], isWork ? 'lit' : 'amber');
  }

  const MODES = ['reference', 'hiit', 'clock'];
  let currentMode = 'reference';
  let timerId = null;

  function setMode(mode) {
    currentMode = mode;
    clearInterval(timerId);
    timerId = null;

    ctrlButtons.forEach((btn) => {
      const active = btn.dataset.mode === mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (mode === 'reference') {
      renderReferencePose();
    } else if (mode === 'clock') {
      renderClockMode();
      timerId = setInterval(renderClockMode, 1000);
    } else if (mode === 'hiit') {
      round = 1;
      phase = 'work';
      secondsLeft = 20;
      renderHiitMode();
      timerId = setInterval(() => {
        secondsLeft -= 1;
        if (secondsLeft < 0) {
          if (phase === 'work') {
            phase = 'rest';
            secondsLeft = 10;
          } else {
            phase = 'work';
            secondsLeft = 20;
            round = round >= 8 ? 1 : round + 1;
          }
        }
        renderHiitMode();
      }, 1000);
    }
  }

  ctrlButtons.forEach((btn) => {
    btn.addEventListener('click', () => setMode(btn.dataset.mode));
  });

  modeKnob.addEventListener('click', () => {
    const nextIdx = (MODES.indexOf(currentMode) + 1) % MODES.length;
    setMode(MODES[nextIdx]);
  });

  /* Navigation Active State + Subtle Group Highlight */
  function activateNav(target) {
    const groupIdx = Number(target.dataset.group);
    navItems.forEach((item) => {
      const active = item === target;
      item.classList.toggle('is-active', active);
      if (active) item.setAttribute('aria-current', 'page');
      else item.removeAttribute('aria-current');
    });
    groups.forEach((g, idx) => {
      g.el.classList.toggle('is-focus-group', idx === groupIdx);
    });
    activeSectionLabel.textContent = target.dataset.label;
    activeSectionDesc.textContent = target.dataset.desc;
  }

  navItems.forEach((item) => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      activateNav(item);
    });
  });

  /* Initial render */
  groups[0].el.classList.add('is-focus-group');
  renderReferencePose();
})();
