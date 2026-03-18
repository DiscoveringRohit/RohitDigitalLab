/* ═══════════════════════════════════════════════════════
   SCRIPT — Monotone Professional Portfolio
   Rohit Kumar
   ═══════════════════════════════════════════════════════ */

(function () {
  'use strict';

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  /* ═══════════════════════════════════════════════════
     1. PRELOADER
     ═══════════════════════════════════════════════════ */
  window.addEventListener('load', () => {
    const preloader = $('#preloader');
    setTimeout(() => preloader.classList.add('hidden'), 500);
    setTimeout(() => { preloader.style.display = 'none'; }, 1100);
  });

  /* ═══════════════════════════════════════════════════
     2. CURSOR GLOW — Subtle mouse follower
     ═══════════════════════════════════════════════════ */
  const cursorGlow = $('#cursorGlow');
  if (cursorGlow && window.matchMedia('(pointer: fine)').matches) {
    let mx = -500, my = -500;
    let cx = -500, cy = -500;

    document.addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
    });

    (function animateCursor() {
      cx += (mx - cx) * 0.08;
      cy += (my - cy) * 0.08;
      cursorGlow.style.left = cx + 'px';
      cursorGlow.style.top = cy + 'px';
      requestAnimationFrame(animateCursor);
    })();
  }

  /* ═══════════════════════════════════════════════════
     3. NAVBAR — Scroll & Active Section
     ═══════════════════════════════════════════════════ */
  const navbar = $('#navbar');
  const sections = $$('section[id]');
  const navLinks = $$('.nav-link');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);

    let currentId = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      if (window.scrollY >= top) currentId = sec.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.dataset.section === currentId);
    });
  }, { passive: true });

  /* ═══════════════════════════════════════════════════
     4. MOBILE MENU
     ═══════════════════════════════════════════════════ */
  const hamburger = $('#hamburger');
  const navLinksContainer = $('#navLinks');

  if (hamburger && navLinksContainer) {
    hamburger.addEventListener('click', () => {
      const isOpen = hamburger.classList.toggle('open');
      navLinksContainer.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', isOpen);
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinksContainer.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ═══════════════════════════════════════════════════
     5. SMOOTH SCROLL
     ═══════════════════════════════════════════════════ */
  $$('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = $(anchor.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ═══════════════════════════════════════════════════
     6. SCROLL REVEAL — IntersectionObserver
     ═══════════════════════════════════════════════════ */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

  $$('.reveal').forEach(el => revealObserver.observe(el));

  /* ═══════════════════════════════════════════════════
     7. COUNTER ANIMATION
     ═══════════════════════════════════════════════════ */
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target, 10);
        let current = 0;
        const step = Math.ceil(target / 40);
        const interval = setInterval(() => {
          current += step;
          if (current >= target) { current = target; clearInterval(interval); }
          el.textContent = current;
        }, 35);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  $$('.stat-number').forEach(el => counterObserver.observe(el));

  /* ═══════════════════════════════════════════════════
     8. CONTACT FORM — Validation
     ═══════════════════════════════════════════════════ */
  const form = $('#contactForm');
  if (form) {
    const nameInput = $('#name');
    const emailInput = $('#email');
    const messageInput = $('#message');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      if (nameInput.value.trim().length < 2) {
        nameInput.classList.add('error');
        valid = false;
      } else { nameInput.classList.remove('error'); }

      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRe.test(emailInput.value.trim())) {
        emailInput.classList.add('error');
        valid = false;
      } else { emailInput.classList.remove('error'); }

      if (messageInput.value.trim().length < 10) {
        messageInput.classList.add('error');
        valid = false;
      } else { messageInput.classList.remove('error'); }

      if (!valid) return;

      const btn = $('#submitBtn');
      btn.classList.add('loading');
      btn.disabled = true;

      setTimeout(() => {
        btn.classList.remove('loading');
        btn.disabled = false;
        form.reset();
        $('#formSuccess').classList.add('show');
        setTimeout(() => $('#formSuccess').classList.remove('show'), 4000);
      }, 1200);
    });

    [nameInput, emailInput, messageInput].forEach(input => {
      input.addEventListener('input', () => input.classList.remove('error'));
    });
  }

  /* ═══════════════════════════════════════════════════
     9. PROJECT ROWS — Hover effect
     ═══════════════════════════════════════════════════ */
  $$('.project-row').forEach(row => {
    row.addEventListener('mouseenter', () => {
      row.style.paddingLeft = '12px';
    });
    row.addEventListener('mouseleave', () => {
      row.style.paddingLeft = '0';
    });
  });

  /* ═══════════════════════════════════════════════════
     10. HERO PARALLAX
     ═══════════════════════════════════════════════════ */
  const portraitWrapper = $('.hero-portrait-wrapper');
  const cardTL = $('.card-tl');
  const cardTR = $('.card-tr');
  const cardBL = $('.card-bl');
  const cardBR = $('.card-br');
  
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    
    // Only animate if near the top
    if (scrollY > 1200) return;
    
    // Zoom portrait slightly
    if (portraitWrapper) {
      const zoom = 1 + (scrollY * 0.0003);
      portraitWrapper.style.transform = `scale(${zoom})`;
    }
    
    // Move cards outward — Check window width so they only parallax on Desktop
    if (window.innerWidth > 900) {
      if (cardTL) cardTL.style.transform = `translate(${-scrollY * 0.15}px, ${-scrollY * 0.1}px) rotate(var(--rot, 0deg))`;
      if (cardTR) cardTR.style.transform = `translate(${scrollY * 0.15}px, ${-scrollY * 0.1}px) rotate(var(--rot, 0deg))`;
      if (cardBL) cardBL.style.transform = `translate(${-scrollY * 0.15}px, ${scrollY * 0.1}px) rotate(var(--rot, 0deg))`;
      if (cardBR) cardBR.style.transform = `translate(${scrollY * 0.15}px, ${scrollY * 0.1}px) rotate(var(--rot, 0deg))`;
    } else {
      // Disable transform on mobile so they stack cleanly based on CSS
      if (cardTL) cardTL.style.transform = 'translate(0, 0) rotate(var(--rot, 0deg))';
      if (cardTR) cardTR.style.transform = 'translate(0, 0) rotate(var(--rot, 0deg))';
      if (cardBL) cardBL.style.transform = 'translate(0, 0) rotate(var(--rot, 0deg))';
      if (cardBR) cardBR.style.transform = 'translate(0, 0) rotate(var(--rot, 0deg))';
    }
  }, { passive: true });

  /* ═══════════════════════════════════════════════════════
     COHORT SECTION SCRIPTS
     ═══════════════════════════════════════════════════════ */
  function cohortCreateParticles() {
      const container = document.getElementById('cohort-particles');
      if (!container) return;
      const particleCount = 30;

      for (let i = 0; i < particleCount; i++) {
          const particle = document.createElement('div');
          particle.className = 'cohort-particle';
          particle.style.left = Math.random() * 100 + '%';
          particle.style.top = Math.random() * 100 + '%';
          particle.style.animationDelay = Math.random() * 3 + 's';
          particle.style.animationDuration = (Math.random() * 2 + 2) + 's';
          container.appendChild(particle);
      }
  }

  // Initialize particles
  cohortCreateParticles();

  // Add subtle mouse tracking for card depth
  const cohortCards = document.querySelectorAll('.cohort-media-card');
  
  cohortCards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          
          const rotateX = (y - rect.height / 2) * 0.02;
          const rotateY = (rect.width / 2 - x) * 0.02;
          
          card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
      });

      card.addEventListener('mouseleave', () => {
          card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
      });
  });

  /* ═══════════════════════════════════════════════════════
     TIMELINE OBSERVER
     ═══════════════════════════════════════════════════════ */
  const timelineObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
          if (entry.isIntersecting) {
              entry.target.classList.add('visible');
          }
      });
  }, { threshold: 0.25, rootMargin: '0px 0px -50px 0px' });

  $$('.project-item-anim .project-item').forEach(item => {
      timelineObserver.observe(item);
  });

})();
