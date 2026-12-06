// Script comune a tutte le pagine.
// ---------- sezioni: comparsa delicata ----------
const osserva = new IntersectionObserver(voci => {
  for (const v of voci) if (v.isIntersecting) { v.target.classList.add('vista'); osserva.unobserve(v.target); }
}, {rootMargin: '0px 0px -8% 0px'});
document.querySelectorAll('.appare').forEach(el => osserva.observe(el));

// ?verifica nell'indirizzo evidenzia i dati da confermare con la Dottoressa
if (location.search.includes('verifica')) document.body.classList.add('verifica');

// pagine senza video: intestazione piena e barra contatti visibili dopo un po' di scorrimento
if (!document.querySelector('.storia')) {
  const header = document.querySelector('header'), barra = document.querySelector('.barra');
  if (header) header.classList.add('pieno');
  const aggiorna = () => { if (barra) barra.classList.toggle('su', scrollY > 200); };
  addEventListener('scroll', aggiorna, {passive: true}); aggiorna();
}
