const programsBtn = document.getElementById('programsBtn');
const programsMenu = document.getElementById('programsMenu');
const voltHamburger = document.getElementById('voltHamburger');
const voltMobilePanel = document.getElementById('voltMobilePanel');

programsBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  const isOpen = programsMenu.classList.toggle('is-open');
  programsBtn.setAttribute('aria-expanded', String(isOpen));
});

document.addEventListener('click', (e) => {
  if (!programsMenu.contains(e.target) && e.target !== programsBtn) {
    programsMenu.classList.remove('is-open');
    programsBtn.setAttribute('aria-expanded', 'false');
  }
});

voltHamburger.addEventListener('click', () => {
  const isOpen = voltMobilePanel.classList.toggle('is-open');
  voltHamburger.setAttribute('aria-expanded', String(isOpen));
  voltMobilePanel.setAttribute('aria-hidden', String(!isOpen));
});
