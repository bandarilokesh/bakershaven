/* ═══════════════════════════════════════════════════════
   THE BAKER'S HAVEN — Premium JavaScript
   Features: GSAP Scroll Animations, Tilt, Slider,
             Particles, Counter, Menu Filter, Navbar
═══════════════════════════════════════════════════════ */

'use strict';

/* ─── Register GSAP Plugins ─── */
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/* ═══════════════════════════════
   1. NAVBAR — Scroll behaviour
═══════════════════════════════ */
(function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobLinks   = document.querySelectorAll('.mob-link, .mob-cta');

  // Scroll-based class toggle
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });

  // Hamburger toggle
  function closeMobile() {
    mobileMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.querySelectorAll('span').forEach((s, i) => {
      s.style.transform = '';
      s.style.opacity   = '';
    });
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
    const spans = hamburger.querySelectorAll('span');
    if (isOpen) {
      spans[0].style.transform = 'translateY(7px) rotate(45deg)';
      spans[1].style.opacity   = '0';
      spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });

  mobLinks.forEach(l => l.addEventListener('click', closeMobile));
})();


/* ═══════════════════════════════
   2. SMOOTH SCROLL for nav links
═══════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 80;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});


/* ═══════════════════════════════
   3. HERO PARTICLES
═══════════════════════════════ */
(function initParticles() {
  function createParticleField(containerId, count) {
    const container = document.getElementById(containerId);
    if (!container) return;

    for (let i = 0; i < count; i++) {
      const p      = document.createElement('div');
      p.className  = 'particle';
      const size   = Math.random() * 5 + 3;
      const x      = Math.random() * 100;
      const delay  = Math.random() * 8;
      const dur    = Math.random() * 8 + 6;
      const bottom = Math.random() * 60;

      p.style.cssText = `
        left: ${x}%;
        bottom: ${bottom}%;
        width: ${size}px;
        height: ${size}px;
        animation-duration: ${dur}s;
        animation-delay: ${delay}s;
        opacity: 0;
      `;
      container.appendChild(p);
    }
  }

  createParticleField('particles',     30);
})();


/* ═══════════════════════════════
   4. FLOATING FOOD — Mouse tilt
═══════════════════════════════ */
(function initFloatingTilt() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  const foodElements = hero.querySelectorAll('.floating-food');

  hero.addEventListener('mousemove', throttle((e) => {
    const { left, top, width, height } = hero.getBoundingClientRect();
    const cx = (e.clientX - left - width  / 2) / (width  / 2);
    const cy = (e.clientY - top  - height / 2) / (height / 2);

    foodElements.forEach((el, i) => {
      const depth  = (i % 3 + 1) * 0.5;
      const moveX  = cx * 18 * depth;
      const moveY  = cy * 12 * depth;
      el.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });
  }, 16));

  hero.addEventListener('mouseleave', () => {
    foodElements.forEach(el => {
      el.style.transform = '';
    });
  });
})();


/* ═══════════════════════════════
   5. SCROLL REVEAL — IntersectionObserver
═══════════════════════════════ */
(function initScrollReveal() {
  // Mark elements for reveal
  const toReveal = [
    '.highlights .section-tag',
    '.highlights .section-title',
    '.highlights .section-sub',
    '.about .section-tag',
    '.about .section-title',
    '.about-badge-float',
    '.about-badge-float-2',
    '.about-quote',
    '.about-body',
    '.about-pills',
    '.menu .section-tag',
    '.menu .section-title',
    '.menu .section-sub',
    '.testimonials .section-tag',
    '.testimonials .section-title',
    '.why-us .section-tag',
    '.why-us .section-title',
    '.why-card',
    '.gallery .section-tag',
    '.gallery .section-title',
    '.gallery-item',
    '.contact .section-tag',
    '.contact .section-title',
    '.contact-card',
    '.map-container'
  ];

  toReveal.forEach(sel => {
    document.querySelectorAll(sel).forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = (i * 60) + 'ms';
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();


/* ═══════════════════════════════
   6. HIGHLIGHT CARDS — Staggered reveal
═══════════════════════════════ */
(function initHighlightCards() {
  const cards = document.querySelectorAll('.highlight-card');
  if (!cards.length) return;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const card   = entry.target;
        const delay  = parseInt(card.dataset.delay || 0);
        setTimeout(() => {
          card.style.transition = 'opacity .6s ease, transform .6s cubic-bezier(0.34,1.56,0.64,1)';
          card.style.opacity    = '1';
          card.style.transform  = 'translateY(0) scale(1)';
        }, delay);
        obs.unobserve(card);
      }
    });
  }, { threshold: 0.1 });

  cards.forEach(card => {
    card.style.opacity   = '0';
    card.style.transform = 'translateY(40px) scale(0.97)';
    obs.observe(card);
  });
})();


/* ═══════════════════════════════
   7. ANIMATED COUNTERS
═══════════════════════════════ */
(function initCounters() {
  const counters = document.querySelectorAll('.stat-num');
  if (!counters.length) return;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el     = entry.target;
      const target = parseFloat(el.dataset.target);
      const isDecimal = target < 10;
      let start = 0;
      const duration = 1800;
      const startTime = performance.now();

      function update(now) {
        const elapsed  = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const ease     = 1 - Math.pow(1 - progress, 4);
        const current  = start + (target - start) * ease;
        el.textContent = isDecimal ? current.toFixed(1) : Math.round(current).toLocaleString();
        if (progress < 1) requestAnimationFrame(update);
      }

      requestAnimationFrame(update);
      obs.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(el => obs.observe(el));
})();


/* ═══════════════════════════════
   8. MENU FILTER TABS
═══════════════════════════════ */
(function initMenuFilter() {
  const tabs  = document.querySelectorAll('.tab');
  const cards = document.querySelectorAll('.menu-card');
  if (!tabs.length || !cards.length) return;

  function filterMenu(cat) {
    cards.forEach((card, i) => {
      const match = card.dataset.cat === cat;
      if (match) {
        card.classList.remove('hidden');
        card.style.opacity   = '0';
        card.style.transform = 'translateY(20px) scale(0.97)';
        setTimeout(() => {
          card.style.transition = 'opacity .4s ease, transform .4s cubic-bezier(0.34,1.56,0.64,1)';
          card.style.opacity    = '1';
          card.style.transform  = 'translateY(0) scale(1)';
        }, i * 50);
      } else {
        card.classList.add('hidden');
      }
    });
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      filterMenu(tab.dataset.cat);
    });
  });

  // init with first tab
  filterMenu('cakes');
})();


/* ═══════════════════════════════
   9. TESTIMONIAL SLIDER
═══════════════════════════════ */
(function initSlider() {
  const track   = document.getElementById('testimonial-track');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  const dots    = document.querySelectorAll('.dot');
  if (!track || !prevBtn || !nextBtn) return;

  const cards      = track.querySelectorAll('.testimonial-card');
  const totalCards = cards.length;
  let current      = 0;
  let perView      = getPerView();
  let maxIndex     = totalCards - perView;
  let autoInterval;

  function getPerView() {
    if (window.innerWidth < 768)  return 1;
    if (window.innerWidth < 1100) return 2;
    return 3;
  }

  function getSlideOffset() {
    // Calculate card width + gap
    const card = cards[0];
    if (!card) return 0;
    const gap  = 24;
    return (card.offsetWidth + gap) * current;
  }

  function updateSlider() {
    perView  = getPerView();
    maxIndex = Math.max(0, totalCards - perView);
    current  = Math.min(current, maxIndex);

    const offset = getSlideOffset();
    track.style.transform = `translateX(-${offset}px)`;

    dots.forEach((d, i) => d.classList.toggle('active', i === current));
    prevBtn.style.opacity       = current === 0        ? '.4' : '1';
    prevBtn.style.pointerEvents = current === 0        ? 'none' : 'auto';
    nextBtn.style.opacity       = current >= maxIndex  ? '.4' : '1';
    nextBtn.style.pointerEvents = current >= maxIndex  ? 'none' : 'auto';
  }

  function goTo(index) {
    current = Math.max(0, Math.min(index, maxIndex));
    updateSlider();
  }

  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));
  dots.forEach((d, i) => d.addEventListener('click', () => goTo(i)));

  // Auto-advance
  function startAuto() {
    autoInterval = setInterval(() => {
      if (current >= maxIndex) goTo(0);
      else goTo(current + 1);
    }, 4500);
  }

  function stopAuto() { clearInterval(autoInterval); }

  track.addEventListener('mouseenter', stopAuto);
  track.addEventListener('mouseleave', startAuto);

  startAuto();
  updateSlider();
  window.addEventListener('resize', debounce(updateSlider, 200));

  // Touch/Swipe support
  let touchStartX = 0;
  track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend',   e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) goTo(current + 1);
      else          goTo(current - 1);
    }
  }, { passive: true });
})();


/* ═══════════════════════════════
   10. 3D TILT on Gallery Cards
═══════════════════════════════ */
(function initTilt() {
  const items = document.querySelectorAll('[data-tilt]');
  items.forEach(item => {
    item.addEventListener('mousemove', (e) => {
      const { left, top, width, height } = item.getBoundingClientRect();
      const x = (e.clientX - left - width  / 2) / (width  / 2);
      const y = (e.clientY - top  - height / 2) / (height / 2);
      item.style.transform = `
        perspective(800px)
        rotateY(${x * 8}deg)
        rotateX(${-y * 8}deg)
        scale(1.02)
      `;
      item.style.transition = 'transform .1s ease';
    });

    item.addEventListener('mouseleave', () => {
      item.style.transform  = 'perspective(800px) rotateY(0) rotateX(0) scale(1)';
      item.style.transition = 'transform .5s cubic-bezier(0.23,1,0.32,1)';
    });
  });
})();


/* ═══════════════════════════════
   11. GSAP Scroll Animations (enhanced)
═══════════════════════════════ */
(function initGSAP() {
  if (typeof gsap === 'undefined') return;

  // Hero visual
  gsap.from('.hero-visual', {
    opacity: 0,
    x: 60,
    duration: 1.2,
    delay: 0.5,
    ease: 'power3.out'
  });

  // Plate ring spin entry
  gsap.from('.plate-ring', {
    opacity: 0,
    scale: 0.5,
    duration: 1.5,
    delay: 0.8,
    ease: 'elastic.out(1, 0.5)'
  });

  // Section heading split text animation
  const headings = document.querySelectorAll('.section-title');
  headings.forEach(h => {
    gsap.from(h, {
      scrollTrigger: {
        trigger: h,
        start: 'top 85%',
      },
      opacity: 0,
      y: 40,
      duration: .8,
      ease: 'power3.out'
    });
  });

  // Menu cards
  gsap.utils.toArray('.menu-card:not(.hidden)').forEach((card, i) => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: 'top 90%',
      },
      opacity: 0,
      y: 30,
      scale: 0.97,
      duration: .6,
      delay: (i % 3) * 0.1,
      ease: 'power2.out'
    });
  });

  // Why cards
  gsap.utils.toArray('.why-card').forEach((card, i) => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: 'top 92%',
      },
      opacity: 0,
      y: 30,
      duration: .5,
      delay: (i % 4) * 0.08,
      ease: 'power2.out'
    });
  });

  // Gallery grid
  gsap.utils.toArray('.gallery-item').forEach((item, i) => {
    gsap.from(item, {
      scrollTrigger: {
        trigger: item,
        start: 'top 90%',
      },
      opacity: 0,
      scale: 0.92,
      duration: .6,
      delay: (i % 4) * 0.07,
      ease: 'power3.out'
    });
  });

  // About image
  gsap.from('.about-img-wrap', {
    scrollTrigger: { trigger: '.about-visual', start: 'top 80%' },
    opacity: 0,
    x: -50,
    duration: 1,
    ease: 'power3.out'
  });

  // About content
  gsap.from('.about-content > *', {
    scrollTrigger: { trigger: '.about-content', start: 'top 80%' },
    opacity: 0,
    x: 40,
    duration: .7,
    stagger: .12,
    ease: 'power3.out'
  });

  // Contact cards
  gsap.utils.toArray('.contact-card').forEach((card, i) => {
    gsap.from(card, {
      scrollTrigger: { trigger: card, start: 'top 90%' },
      opacity: 0,
      x: -30,
      duration: .5,
      delay: i * 0.1,
      ease: 'power2.out'
    });
  });

  // Parallax on hero bg
  gsap.to('.hero-bg-overlay', {
    scrollTrigger: {
      trigger: '.hero',
      scrub: 1,
    },
    yPercent: 30,
    ease: 'none'
  });
})();


/* ═══════════════════════════════
   12. BUTTON RIPPLE EFFECT
═══════════════════════════════ */
document.querySelectorAll('.btn-primary, .btn-secondary, .menu-order-btn').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const ripple    = document.createElement('span');
    const rect      = this.getBoundingClientRect();
    const size      = Math.max(rect.width, rect.height) * 1.5;
    const x         = e.clientX - rect.left - size / 2;
    const y         = e.clientY - rect.top  - size / 2;

    ripple.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      border-radius: 50%;
      background: rgba(255,255,255,0.25);
      left: ${x}px;
      top: ${y}px;
      transform: scale(0);
      animation: rippleEffect .6s ease-out forwards;
      pointer-events: none;
    `;

    if (!this.style.position || this.style.position === 'static') {
      this.style.position = 'relative';
    }
    this.style.overflow = 'hidden';
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 700);
  });
});

// Add ripple keyframes dynamically
const styleEl = document.createElement('style');
styleEl.textContent = `
  @keyframes rippleEffect {
    to { transform: scale(1); opacity: 0; }
  }
`;
document.head.appendChild(styleEl);


/* ═══════════════════════════════
   13. ACTIVE NAV HIGHLIGHT on scroll
═══════════════════════════════ */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.style.color = '';
          if (link.getAttribute('href') === '#' + entry.target.id) {
            link.style.color = 'var(--gold-lt)';
          }
        });
      }
    });
  }, { rootMargin: '-40% 0% -55% 0%' });

  sections.forEach(s => obs.observe(s));
})();


/* ═══════════════════════════════
   14. "OPEN STATUS" Live clock
═══════════════════════════════ */
(function initOpenStatus() {
  const badge = document.querySelector('.hero-badge');
  if (!badge) return;

  function checkStatus() {
    const now  = new Date();
    // IST offset
    const ist  = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
    const h    = ist.getHours();
    const m    = ist.getMinutes();
    const mins = h * 60 + m;
    // Open: treat midnight as 0, close at 23:30 (1410)
    const isOpen = mins < 1410; // before 11:30 PM
    const dot  = badge.querySelector('.badge-dot');

    if (!isOpen) {
      badge.style.background    = 'rgba(255,60,60,.08)';
      badge.style.borderColor   = 'rgba(255,60,60,.2)';
      badge.style.color         = '#ff8080';
      if (dot) dot.style.background = '#ff6060';
      badge.childNodes[2].textContent = ' Closed · Opens Tomorrow';
    }
  }

  checkStatus();
})();


/* ═══════════════════════════════
   15. GALLERY pulse on load
═══════════════════════════════ */
(function initGalleryPulse() {
  document.querySelectorAll('.emoji-gallery').forEach((el, i) => {
    el.style.animation = `none`;
    setTimeout(() => {
      el.style.transition = `transform .5s cubic-bezier(0.34,1.56,0.64,1)`;
    }, i * 80);
  });
})();


/* ═══════════════════════════════
   UTILS
═══════════════════════════════ */
function throttle(fn, limit) {
  let lastCall = 0;
  return function(...args) {
    const now = Date.now();
    if (now - lastCall < limit) return;
    lastCall = now;
    return fn.apply(this, args);
  };
}

function debounce(fn, delay) {
  let timer;
  return function(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}


/* ═══════════════════════════════
   INIT LOG
═══════════════════════════════ */
console.log(
  '%c🥐 The Baker\'s Haven%c\nFreshly Baked Happiness, Served All Day',
  'color: #E8B45A; font-size: 20px; font-weight: bold; font-family: serif;',
  'color: #D98E3A; font-size: 12px;'
);
