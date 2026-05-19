// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
});

// Mobile menu toggle
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

// Close mobile menu on link click
document.querySelectorAll('.nav-menu a').forEach(link => {
  link.addEventListener('click', () => navMenu.classList.remove('active'));
});

// Smooth scroll for anchor links (offset for fixed navbar)
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const targetId = link.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.pageYOffset - 70;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// Intersection Observer for fade-in animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

// Apply to common content blocks
document.querySelectorAll('.section-header, .product-card, .benefit, .testi-card, .batik-card, .gallery-item, .contact-card').forEach(el => {
  el.classList.add('fade-in');
  observer.observe(el);
});

// Counter animation for hero stats
const counters = document.querySelectorAll('.hs-num');
const animateCounter = (el) => {
  const text = el.textContent;
  const match = text.match(/([\d.]+)(.*)/);
  if (!match) return;
  const target = parseFloat(match[1]);
  const suffix = match[2] || '';
  const duration = 1500;
  const start = performance.now();
  const animate = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = (target * eased).toFixed(target < 100 ? 0 : 0);
    el.textContent = current + suffix;
    if (progress < 1) requestAnimationFrame(animate);
    else el.textContent = match[1] + suffix;
  };
  requestAnimationFrame(animate);
};

const heroObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      counters.forEach(animateCounter);
      heroObserver.disconnect();
    }
  });
}, { threshold: 0.3 });

if (counters.length > 0) heroObserver.observe(counters[0].closest('.hero-stats'));

console.log('🎨 Batik Jaksolo — siap melayani');
