// ============================
// MOBILE NAV TOGGLE
// ============================
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');
  navToggle.classList.toggle('active');
});

// Close mobile menu when a nav link is clicked
document.querySelectorAll('.navbar__links a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
    navToggle.classList.remove('active');
  });
});

// ============================
// TESTIMONIAL SLIDER
// ============================
const testimonialCards = document.querySelectorAll('.testimonial-card');
const dotsContainer = document.getElementById('testimonialDots');
let currentTestimonial = 0;
let testimonialInterval;

// Build dots dynamically based on number of testimonial cards
testimonialCards.forEach((_, index) => {
  const dot = document.createElement('span');
  dot.classList.add('dot');
  if (index === 0) dot.classList.add('active');
  dot.addEventListener('click', () => {
    goToTestimonial(index);
    resetAutoSlide();
  });
  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.dot');

function goToTestimonial(index) {
  testimonialCards[currentTestimonial].classList.remove('active');
  dots[currentTestimonial].classList.remove('active');

  currentTestimonial = index;

  testimonialCards[currentTestimonial].classList.add('active');
  dots[currentTestimonial].classList.add('active');
}

function nextTestimonial() {
  const nextIndex = (currentTestimonial + 1) % testimonialCards.length;
  goToTestimonial(nextIndex);
}

function startAutoSlide() {
  testimonialInterval = setInterval(nextTestimonial, 5000);
}

function resetAutoSlide() {
  clearInterval(testimonialInterval);
  startAutoSlide();
}

startAutoSlide();

// ============================
// NAVBAR SHADOW ON SCROLL
// ============================
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 10) {
    navbar.style.boxShadow = '0 4px 24px rgba(0, 0, 0, 0.1)';
  } else {
    navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.05)';
  }
});

// ============================
// SCROLL REVEAL ANIMATION
// ============================
const revealElements = document.querySelectorAll(
  '.service-card, .work-card, .why-us__content, .why-us__visual'
);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  revealObserver.observe(el);
});