document.addEventListener('DOMContentLoaded', () => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reducedMotion) {
    return;
  }

  const groups = [
    { selector: '.hero-content > *', base: 0, step: 90 },
    { selector: '.hero-visual', base: 180, step: 0 },
    { selector: '.trusted p, .trusted .logo-placeholder', base: 0, step: 70 },
    { selector: '.services-grid .service-card', base: 0, step: 90 },
    { selector: '.stats-band .stat-item', base: 0, step: 90 },
    { selector: '.industries-section .industry-visual', base: 0, step: 0 },
    { selector: '.industries-section .section-label, .industries-section .section-title, .industries-section .title-rule, .industries-section .industry-item, .industries-section .btn-outline', base: 80, step: 70 },
    { selector: '.cta-band > *', base: 0, step: 110 },
    { selector: '.insights-grid .insight-card', base: 0, step: 110 },
    { selector: 'footer .footer-item', base: 0, step: 90 },
    { selector: '.about-hero > *, .about-visual', base: 0, step: 90 },
    { selector: '.values-grid .value-item', base: 0, step: 90 },
    { selector: '.approach-section > *, .approach-list li', base: 0, step: 80 },
    { selector: '.leadership-grid .leader-card', base: 0, step: 90 },
    { selector: '.services-hero > *', base: 0, step: 20 },
    { selector: '.service-row-content > *, .service-row-visual, .service-features li', base: 0, step: 15 },
    { selector: '.careers-hero > *', base: 0, step: 90 },
    { selector: '.why-grid .why-card', base: 0, step: 90 },
    { selector: '.openings-list .job-card', base: 0, step: 90 },
    { selector: '.contact-hero > *', base: 0, step: 90 },
    { selector: '.contact-form-side > *, .contact-info-item, .question-item', base: 0, step: 70 },
    { selector: '.insights-hero > *', base: 0, step: 90 },
    { selector: '.insights-filters .filter-btn', base: 0, step: 60 },
    { selector: '.featured-article, .sidebar-article, .insight-card', base: 0, step: 90 }
  ];

  const items = [];

  groups.forEach(({ selector, base, step }) => {
    document.querySelectorAll(selector).forEach((node, index) => {
      node.classList.add('stagger-item');
      node.style.setProperty('--stagger-delay', `${base + index * step}ms`);
      items.push(node);
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          return;
        }

        entry.target.classList.remove('is-visible');
      });
    },
    {
      threshold: 0.18,
      rootMargin: '0px 0px -8% 0px'
    }
  );

  items.forEach((item) => observer.observe(item));

  const floatingItems = document.querySelectorAll('.depth-float');

  floatingItems.forEach((item) => {
    const strength = Number(item.dataset.depthStrength || 8);

    item.addEventListener('pointermove', (event) => {
      const rect = item.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;

      item.style.setProperty('--depth-x', `${px * strength}deg`);
      item.style.setProperty('--depth-y', `${py * -strength}deg`);
      item.style.setProperty('--depth-lift', '6px');
      item.style.setProperty('--depth-shift', '10px');
    });

    item.addEventListener('pointerleave', () => {
      item.style.setProperty('--depth-x', '0deg');
      item.style.setProperty('--depth-y', '0deg');
      item.style.setProperty('--depth-lift', '0px');
      item.style.setProperty('--depth-shift', '0px');
    });
  });

  const openingsSection = document.querySelector('.openings-section');

  if (openingsSection) {
    const jobCards = openingsSection.querySelectorAll('.job-card');
    const strength = 12;

    openingsSection.addEventListener('pointermove', (event) => {
      const rect = openingsSection.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;

      jobCards.forEach((card) => {
        card.style.setProperty('--depth-x', `${px * strength}deg`);
        card.style.setProperty('--depth-y', `${py * -strength}deg`);
        card.style.setProperty('--depth-lift', '8px');
        card.style.setProperty('--depth-shift', '10px');
      });
    });

    openingsSection.addEventListener('pointerleave', () => {
      jobCards.forEach((card) => {
        card.style.setProperty('--depth-x', '0deg');
        card.style.setProperty('--depth-y', '0deg');
        card.style.setProperty('--depth-lift', '0px');
        card.style.setProperty('--depth-shift', '0px');
      });
    });
  }

  const heroVisual = document.querySelector('.hero-visual');
  const industryVisual = document.querySelector('.industry-visual');
  const ctaBand = document.querySelector('.cta-band');

  const updateDepthScroll = () => {
    const scrollY = window.scrollY;

    if (heroVisual) {
      heroVisual.style.setProperty('--depth-lift', `${Math.min(scrollY * 0.025, 8)}px`);
      heroVisual.style.setProperty('--hero-image-offset', `${Math.min(scrollY * 0.035, 14)}px`);
      heroVisual.style.setProperty('--hero-image-scale', `${1.015 + Math.min(scrollY * 0.00008, 0.02)}`);
    }

    if (industryVisual) {
      const offset = Math.min(Math.max((scrollY - 260) * 0.02, 0), 10);
      industryVisual.style.setProperty('--depth-lift', `${offset}px`);
    }

    if (ctaBand) {
      const offset = Math.min(Math.max((scrollY - 760) * 0.018, 0), 8);
      ctaBand.style.setProperty('--depth-lift', `${offset}px`);
    }
  };

  updateDepthScroll();
  window.addEventListener('scroll', updateDepthScroll, { passive: true });
});
