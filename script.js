const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-menu a');
const revealItems = document.querySelectorAll('.reveal');
const testimonialCards = document.querySelectorAll('.testimonial-card');
const prevBtn = document.querySelector('.slider-btn.prev');
const nextBtn = document.querySelector('.slider-btn.next');
const form = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
const yearNode = document.getElementById('currentYear');
const nextUrlInput = document.getElementById('nextUrl');

if (yearNode) {
  yearNode.textContent = new Date().getFullYear();
}

if (nextUrlInput) {
  const basePath = window.location.pathname.replace(/[^/]*$/, '');
  nextUrlInput.value = `${window.location.origin}${basePath}gracias.html`;
}

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isExpanded));
    mobileMenu.hidden = isExpanded;
    mobileMenu.classList.toggle('is-open');
  });

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileMenu.hidden = true;
      mobileMenu.classList.remove('is-open');
    });
  });
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealItems.forEach((item) => revealObserver.observe(item));

let currentSlide = 0;
let slideInterval;

function showSlide(index) {
  if (!testimonialCards.length) return;

  testimonialCards.forEach((card, i) => {
    card.classList.toggle('active', i === index);
  });
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % testimonialCards.length;
  showSlide(currentSlide);
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + testimonialCards.length) % testimonialCards.length;
  showSlide(currentSlide);
}

if (testimonialCards.length) {
  showSlide(currentSlide);
  slideInterval = setInterval(nextSlide, 5000);
}

if (nextBtn) {
  nextBtn.addEventListener('click', () => {
    nextSlide();
    clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, 5000);
  });
}

if (prevBtn) {
  prevBtn.addEventListener('click', () => {
    prevSlide();
    clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, 5000);
  });
}

if (form) {
  form.addEventListener('submit', (event) => {
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;

    requiredFields.forEach((field) => {
      if (!field.value.trim()) {
        isValid = false;
        field.focus();
      }
    });

    if (!isValid) {
      event.preventDefault();
      if (formStatus) {
        formStatus.textContent = 'Por favor completa todos los campos obligatorios.';
        formStatus.style.color = '#b91c1c';
      }
      return;
    }

    if (formStatus) {
      formStatus.textContent = 'Enviando solicitud...';
      formStatus.style.color = '#166534';
    }
  });
}
