const hudToggle = document.getElementById('hudToggle');
const hudDrawer = document.getElementById('hudDrawer');
const links = document.querySelectorAll('.hud-link, .hud-drawer-link');

hudToggle.addEventListener('click', () => {
  const isOpen = hudDrawer.classList.toggle('is-open');
  hudToggle.setAttribute('aria-expanded', String(isOpen));
  hudDrawer.setAttribute('aria-hidden', String(!isOpen));
});

links.forEach((link) => {
  link.addEventListener('click', () => {
    links.forEach((l) => l.classList.remove('active'));
    link.classList.add('active');
    if (hudDrawer.classList.contains('is-open')) {
      hudDrawer.classList.remove('is-open');
      hudToggle.setAttribute('aria-expanded', 'false');
      hudDrawer.setAttribute('aria-hidden', 'true');
    }
  });
});
