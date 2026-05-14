// Navigation
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');
const navMenu = document.getElementById('nav-menu');
if (navToggle) navToggle.addEventListener('click', () => navMenu.classList.add('show'));
if (navClose) navClose.addEventListener('click', () => navMenu.classList.remove('show'));
document.querySelectorAll('.nav__link').forEach(l => l.addEventListener('click', () => navMenu.classList.remove('show')));

// Header scroll
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 80) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
});

// Back to top
const backToTop = document.getElementById('back-to-top');
window.addEventListener('scroll', () => {
    if (window.scrollY > 400) backToTop.classList.add('visible');
    else backToTop.classList.remove('visible');
});
if (backToTop) backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Counter animation
function animateCounters() {
    document.querySelectorAll('.stat__number[data-target]').forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        const timer = setInterval(() => {
            current += step;
            if (current >= target) { current = target; clearInterval(timer); }
            counter.textContent = Math.floor(current) + (target === 98 ? '%' : '+');
        }, 16);
    });
}

const statsEl = document.querySelector('.stats__grid');
if (statsEl) {
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => { if (entry.isIntersecting) { animateCounters(); obs.unobserve(entry.target); } });
    }, { threshold: 0.5 });
    obs.observe(statsEl);
}

// Testimonials slider
const testimonials = document.querySelectorAll('.testimonial__card');
const dots = document.querySelectorAll('.dot');
let current = 0;

function showSlide(i) {
    testimonials.forEach(t => t.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    if (testimonials[i]) testimonials[i].classList.add('active');
    if (dots[i]) dots[i].classList.add('active');
    current = i;
}
dots.forEach(d => d.addEventListener('click', () => showSlide(parseInt(d.dataset.index))));
if (testimonials.length > 0) setInterval(() => showSlide((current + 1) % testimonials.length), 5000);

// Forms
const inscriptionForm = document.getElementById('inscription-form');
if (inscriptionForm) {
    inscriptionForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Pré-inscription envoyée avec succès ! Nous vous contacterons sous 48h.');
        inscriptionForm.reset();
    });
}

const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Message envoyé ! Nous vous répondrons rapidement.');
        contactForm.reset();
    });
}

// Toast
function showToast(message) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
    document.body.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 100);
    setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 300); }, 4000);
}

// Scroll animations
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.style.opacity = '1'; entry.target.style.transform = 'translateY(0)'; }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.programme__card, .why-us__card, .facility__card, .club__card, .fee__card, .news__card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});
