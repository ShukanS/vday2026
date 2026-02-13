/* ============================================
   VALENTINE'S DAY 2026 — Interactions
   ============================================ */

// ---- Floating Hearts Canvas ----
(function () {
    const canvas = document.getElementById('hearts-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let W, H;
    const hearts = [];
    const HEART_COUNT = 18;

    function resize() {
        W = canvas.width = window.innerWidth;
        H = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    function createHeart() {
        return {
            x: Math.random() * W,
            y: H + 20 + Math.random() * 40,
            size: 6 + Math.random() * 12,
            speed: 0.3 + Math.random() * 0.6,
            drift: (Math.random() - 0.5) * 0.4,
            opacity: 0.08 + Math.random() * 0.18,
            rotation: Math.random() * Math.PI * 2,
            rotSpeed: (Math.random() - 0.5) * 0.01
        };
    }

    for (let i = 0; i < HEART_COUNT; i++) {
        const h = createHeart();
        h.y = Math.random() * H; // spread initial positions
        hearts.push(h);
    }

    function drawHeart(x, y, size, rotation, opacity) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rotation);
        ctx.globalAlpha = opacity;
        ctx.beginPath();
        const s = size;
        ctx.moveTo(0, -s * 0.4);
        ctx.bezierCurveTo(-s * 0.5, -s, -s, -s * 0.4, 0, s * 0.5);
        ctx.bezierCurveTo(s, -s * 0.4, s * 0.5, -s, 0, -s * 0.4);
        ctx.fillStyle = '#e63946';
        ctx.fill();
        ctx.restore();
    }

    function animate() {
        ctx.clearRect(0, 0, W, H);
        hearts.forEach(h => {
            h.y -= h.speed;
            h.x += h.drift;
            h.rotation += h.rotSpeed;
            if (h.y < -30) {
                h.y = H + 20;
                h.x = Math.random() * W;
            }
            drawHeart(h.x, h.y, h.size, h.rotation, h.opacity);
        });
        requestAnimationFrame(animate);
    }
    animate();
})();

// ---- Scroll Reveal ----
(function () {
    const revealEls = document.querySelectorAll('.reveal-up');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                // stagger children within the same parent
                const siblings = Array.from(entry.target.parentElement.querySelectorAll('.reveal-up'));
                const idx = siblings.indexOf(entry.target);
                entry.target.style.transitionDelay = `${idx * 0.1}s`;
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px'
    });

    revealEls.forEach(el => observer.observe(el));
})();

// ---- Parallax hero fade on scroll ----
(function () {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    function onScroll() {
        const scrollY = window.scrollY;
        const vh = window.innerHeight;
        if (scrollY < vh) {
            const progress = scrollY / vh;
            hero.style.opacity = 1 - progress * 0.7;
            hero.style.transform = `translateY(${progress * 30}px)`;
        }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
})();

// ---- Subtle tap feedback on mobile ----
(function () {
    if (!('ontouchstart' in window)) return;
    document.querySelectorAll('.chapter-details, .chapter-note').forEach(el => {
        el.addEventListener('touchstart', () => {
            el.style.transform = 'scale(0.98)';
            el.style.transition = 'transform 0.15s ease';
        });
        el.addEventListener('touchend', () => {
            el.style.transform = 'scale(1)';
        });
    });
})();
