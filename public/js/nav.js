/**
 * nav.js
 * Sticky nav, burger menu, active link highlighting
 */
(function () {
  'use strict';

  const nav    = document.getElementById('nav');
  const burger = document.getElementById('burger');
  const menu   = document.getElementById('navMenu');

  /* Solid background on scroll + hero overlay darkening */
  const heroOverlay = document.getElementById('heroOverlay');
  const heroSection = document.getElementById('home');

  window.addEventListener('scroll', () => {
    const y = window.scrollY;

    if (nav) nav.classList.toggle('solid', y > 50);

    if (heroOverlay && heroSection) {
      const progress = Math.min(y / (heroSection.offsetHeight * 0.75), 1);
      heroOverlay.style.opacity = (progress * 0.92).toFixed(3);
    }
  }, { passive: true });

  /* Burger toggle */
  if (burger && menu) {
    burger.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(open));
    });
    menu.querySelectorAll('a').forEach(a =>
      a.addEventListener('click', () => menu.classList.remove('open'))
    );
  }

  /* Active nav link via IntersectionObserver */
  if (menu) {
    const anchors = menu.querySelectorAll('a[href^="#"]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          anchors.forEach(a => a.classList.remove('on'));
          const match = menu.querySelector(`a[href="#${entry.target.id}"]`);
          if (match) match.classList.add('on');
        }
      });
    }, { rootMargin: '-30% 0px -65% 0px' });

    document.querySelectorAll('section[id]').forEach(s => observer.observe(s));
  }
})();
