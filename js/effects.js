
// effects.js - simple scroll effect (fade-in)
document.addEventListener('scroll', () => {
  document.querySelectorAll('[data-reveal]').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < innerHeight - 80) el.style.transition='opacity .7s, transform .7s', el.style.opacity=1, el.style.transform='none';
  });
});
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-reveal]').forEach(el => { el.style.opacity=.01; el.style.transform='translateY(10px)'; });
});
