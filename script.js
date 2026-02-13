// Smooth reveal animation on scroll
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all reveal elements
document.addEventListener('DOMContentLoaded', () => {
    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => {
        observer.observe(el);
    });
    
    // Add a slight stagger delay for visual effect
    revealElements.forEach((el, index) => {
        el.style.transitionDelay = `${index * 0.1}s`;
    });
});

// Optional: Add parallax effect to hero on scroll
let lastScroll = 0;
const hero = document.querySelector('.hero');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll <= window.innerHeight) {
        const opacity = 1 - (currentScroll / window.innerHeight) * 0.5;
        const scale = 1 - (currentScroll / window.innerHeight) * 0.1;
        
        if (hero) {
            hero.style.opacity = Math.max(0.5, opacity);
            hero.style.transform = `scale(${Math.max(0.9, scale)})`;
        }
    }
    
    lastScroll = currentScroll;
});

// Add touch-friendly interactions
document.querySelectorAll('.event-card').forEach(card => {
    card.addEventListener('touchstart', function() {
        this.style.transform = 'scale(0.98)';
    });
    
    card.addEventListener('touchend', function() {
        this.style.transform = '';
    });
});
