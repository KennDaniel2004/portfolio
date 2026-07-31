// ============================================================
// Kenn Daniel De Los Santos — Portfolio
// Vanilla JS: navbar scroll state, mobile menu, smooth scroll,
// scroll-reveal animations, contact form handling
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------- Smooth scroll for all nav buttons/links ---------------- */
  function scrollToTarget(selector) {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }

  document.querySelectorAll('[data-target]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-target');
      closeMobileMenu();
      scrollToTarget(target);
    });
  });

  /* ---------------- Navbar scroll state ---------------- */
  const navbar = document.getElementById('navbar');
  const navbarInner = document.getElementById('navbarInner');

  function handleScroll() {
    const scrolled = window.scrollY > 40;
    navbar.classList.toggle('scrolled', scrolled);
    navbarInner.classList.toggle('scrolled', scrolled);
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ---------------- Logo click -> scroll to top ---------------- */
  const logoLink = document.getElementById('logoLink');
  if (logoLink) {
    logoLink.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------------- Mobile menu ---------------- */
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileOverlay = document.getElementById('mobileOverlay');
  const iconMenu = document.getElementById('iconMenu');
  const iconClose = document.getElementById('iconClose');
  let menuOpen = false;

  function openMobileMenu() {
    menuOpen = true;
    mobileOverlay.classList.add('open');
    iconMenu.style.display = 'none';
    iconClose.style.display = 'block';
  }

  function closeMobileMenu() {
    menuOpen = false;
    mobileOverlay.classList.remove('open');
    iconMenu.style.display = 'block';
    iconClose.style.display = 'none';
  }

  hamburgerBtn.addEventListener('click', () => {
    menuOpen ? closeMobileMenu() : openMobileMenu();
  });

  mobileOverlay.addEventListener('click', (e) => {
    if (e.target === mobileOverlay) closeMobileMenu();
  });

  /* ---------------- Scroll-reveal animation (IntersectionObserver) ---------------- */
  const revealElements = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
  );

  revealElements.forEach((el) => observer.observe(el));

  /* ---------------- Contact form ---------------- */
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Backend integration point — connect to an email service or form
      // handler (e.g. Formspree, EmailJS, or your own API endpoint) here.

      contactForm.style.display = 'none';
      formSuccess.classList.add('visible');

      setTimeout(() => {
        formSuccess.classList.remove('visible');
        contactForm.style.display = '';
        contactForm.reset();
      }, 4000);
    });
  }

});