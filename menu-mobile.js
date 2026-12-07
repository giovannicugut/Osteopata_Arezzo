// Menu su smartphone (7/12): apre e chiude la tendina del pulsante ☰.
(() => {
  const header = document.querySelector('header'), btn = header && header.querySelector('.menu-apri');
  if (!btn) return;
  const chiudi = () => { header.classList.remove('menu-aperto'); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-label', 'Apri il menu'); };
  btn.addEventListener('click', () => {
    const apri = !header.classList.contains('menu-aperto');
    header.classList.toggle('menu-aperto', apri);
    btn.setAttribute('aria-expanded', String(apri));
    btn.setAttribute('aria-label', apri ? 'Chiudi il menu' : 'Apri il menu');
  });
  header.querySelectorAll('nav a').forEach(a => a.addEventListener('click', chiudi));
  document.addEventListener('click', e => { if (!header.contains(e.target)) chiudi(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') chiudi(); });
  addEventListener('scroll', () => { if (header.classList.contains('menu-aperto')) chiudi(); }, {passive: true});
})();
