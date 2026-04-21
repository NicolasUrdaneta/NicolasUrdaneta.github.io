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
  const abstract = btn.previousElementSibling;
  if (!abstract) return;

  abstract.classList.toggle('show');
  const isOpen = abstract.classList.contains('show');
  btn.textContent = isOpen ? 'Hide abstract' : 'Show abstract';
  btn.classList.toggle('is-open', isOpen);
  btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
}

/* TRIANGLE TO DISPLAY MORE CONTENT */
function readMoreTriangle(container) {
  const text = container.querySelector('.hidden-text');
  const triangle = container.querySelector('.triangle-button');

  if (event.target.closest('.hidden-text')) {
    event.stopPropagation();
    return;
  }

  if (text.style.display === 'none' || text.style.display === '') {
    text.style.display = 'block';
    triangle.classList.add('down');
    triangle.classList.add('gray');
  } else {
    text.style.display = 'none';
    triangle.classList.remove('down');
    triangle.classList.remove('gray');
  }
}

