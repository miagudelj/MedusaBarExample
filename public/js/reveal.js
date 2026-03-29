/**
 * reveal.js
 * Scroll-triggered fade-in via IntersectionObserver
 */
(function () {
  'use strict';

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -44px 0px' });

  document.querySelectorAll('.rv').forEach(el => observer.observe(el));
})();
