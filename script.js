// ==========================================
// 1. MOBILE MENU
// ==========================================
const burger = document.getElementById('burger');
const links = document.getElementById('links');

burger.addEventListener('click', () => {
  const isOpen = links.classList.toggle('open');
  burger.setAttribute('aria-expanded', isOpen);
  burger.innerHTML = isOpen ? '&#10005;' : '&#9776;';
});

// Link par click karte hi menu band ho jaye
links.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    links.classList.remove('open');
    burger.setAttribute('aria-expanded', false);
    burger.innerHTML = '&#9776;';
  });
});

// ==========================================
// 2. SCROLL: header shadow + back-to-top button
// ==========================================
const header = document.getElementById('header');
const toTop = document.getElementById('to-top');

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 10);
  toTop.classList.toggle('show', window.scrollY > 500);
});

toTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ==========================================
// 3. ACTIVE NAV LINK (jo section dikh raha hai wo highlight)
// ==========================================
const navLinks = document.querySelectorAll('.links a');
const sectionIds = ['gallery', 'about', 'products', 'how'];

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((a) => {
          a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
        });
      }
    });
  },
  { rootMargin: '-40% 0px -50% 0px' }
);

sectionIds.forEach((id) => {
  const section = document.getElementById(id);
  if (section) sectionObserver.observe(section);
});

// ==========================================
// 4. SCROLL REVEAL (cards halke se upar aate hain)
// ==========================================
const revealItems = document.querySelectorAll('.title, .grid3 > *, .feat, .beauty-grid > *');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealItems.forEach((item) => {
  // Jo cheez pehle se screen par dikh rahi hai, usse animate mat karo
  if (item.getBoundingClientRect().top < window.innerHeight) return;

  item.classList.add('reveal');
  revealObserver.observe(item);
});

// ==========================================
// 5. MAILING LIST FORM
// ==========================================
const form = document.getElementById('mail-form');
const emailInput = document.getElementById('email');
const message = document.getElementById('form-msg');

form.addEventListener('submit', (event) => {
  event.preventDefault(); // page reload na ho

  const email = emailInput.value.trim();
  const looksValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!looksValid) {
    emailInput.classList.add('error');
    message.className = 'form-msg bad';
    message.textContent = 'Please enter a valid email address.';
    return;
  }

  emailInput.classList.remove('error');
  message.className = 'form-msg ok';
  message.textContent = 'Thanks for subscribing!';
  form.reset();
});