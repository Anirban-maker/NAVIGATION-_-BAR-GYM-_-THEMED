const hamburgerBtn = document.getElementById('hamburgerBtn');
const mobileDrawer = document.getElementById('mobileDrawer');
const navLinks = document.querySelectorAll('.nav-link, .mobile-link');

hamburgerBtn.addEventListener('click', () => {
  const isOpen = hamburgerBtn.classList.toggle('is-open');
  mobileDrawer.classList.toggle('is-open', isOpen);
  hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
  mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.forEach((item) => item.classList.remove('active'));
    link.classList.add('active');

    if (mobileDrawer.classList.contains('is-open')) {
      hamburgerBtn.classList.remove('is-open');
      mobileDrawer.classList.remove('is-open');
      hamburgerBtn.setAttribute('aria-expanded', 'false');
      mobileDrawer.setAttribute('aria-hidden', 'true');
    }
  });
});
