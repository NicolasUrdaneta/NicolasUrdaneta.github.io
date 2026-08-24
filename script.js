/* TRANSITIONS */
if (typeof Swup !== 'undefined') {
  const swup = new Swup();
}

/* NAVIGATION MENU */
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

function mobileMenu() {
  if (!hamburger || !navMenu) return;
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('active');
  hamburger.setAttribute('aria-expanded', hamburger.classList.contains('active') ? 'true' : 'false');
}

if (hamburger) {
  hamburger.addEventListener('click', mobileMenu);
}

const navLink = document.querySelectorAll('.nav-link');
navLink.forEach((n) => n.addEventListener('click', closeMenu));

function closeMenu() {
  if (!hamburger || !navMenu) return;
  hamburger.classList.remove('active');
  navMenu.classList.remove('active');
  hamburger.setAttribute('aria-expanded', 'false');
}

/* READ MORE */
function readMore(btn) {
  const entry = btn.closest('.research-entry');
  const content = entry ? entry.querySelector('.content') : btn.previousElementSibling;
  if (!content) return;

  content.classList.toggle('show');
  const isOpen = content.classList.contains('show');
  const label = btn.dataset.label || 'abstract';
  btn.textContent = isOpen ? `Hide ${label}` : `Show ${label}`;
  btn.classList.toggle('is-open', isOpen);
  btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
}

