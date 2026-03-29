/**
 * form.js
 * Reservation form submit handler
 */
(function () {
  'use strict';

  const form = document.getElementById('resForm');
  const btn  = document.getElementById('resBtn');
  if (!form || !btn) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    btn.textContent    = '✓ Anfrage gesendet!';
    btn.style.background   = 'var(--gold-dark)';
    btn.style.borderColor  = 'var(--gold)';
    btn.style.color        = 'var(--gold-light)';
    btn.disabled = true;

    setTimeout(() => {
      btn.textContent   = 'Anfrage senden';
      btn.style.background  = '';
      btn.style.borderColor = '';
      btn.style.color       = '';
      btn.disabled = false;
    }, 4000);
  });
})();
