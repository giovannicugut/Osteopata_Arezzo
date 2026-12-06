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

// ---------- modulo «Prenota un appuntamento»: apre WhatsApp con il messaggio già scritto ----------
// Niente server: i dati non vengono salvati, li manda la persona da WhatsApp.
const modulo = document.getElementById('modulo');
if (modulo) {
  const NUMERO = '393249512234';
  const errore = modulo.querySelector('.modulo-errore');
  modulo.addEventListener('input', e => e.target.closest('.campo')?.classList.remove('errore'));
  modulo.addEventListener('submit', e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(modulo));
    for (const k in d) if (typeof d[k] === 'string') d[k] = d[k].trim();
    const mancano = [];
    if (!d.nome) mancano.push('nome');
    if (!/\d{6,}/.test((d.telefono || '').replace(/[\s.\-()+]/g, ''))) mancano.push('telefono');
    if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) mancano.push('email');
    modulo.querySelectorAll('.campo').forEach(c => c.classList.toggle('errore', mancano.includes(c.querySelector('input,textarea').name)));
    let msg = '';
    if (mancano.length) msg = 'Controlla i campi evidenziati: ' + mancano.join(', ') + '.';
    else if (!d.privacy) msg = "Per inviare serve accettare l'informativa privacy.";
    errore.hidden = !msg; errore.textContent = msg;
    if (msg) { (modulo.querySelector('.campo.errore input') || modulo.querySelector('[name=privacy]')).focus(); return; }
    const righe = ["Buongiorno Dottoressa, vorrei prenotare un appuntamento.", "", "Nome: " + d.nome, "Telefono: " + d.telefono];
    if (d.email) righe.push("Email: " + d.email);
    if (d.messaggio) righe.push("", d.messaggio);
    const testo = righe.join("\n");
    window.open('https://wa.me/' + NUMERO + '?text=' + encodeURIComponent(testo), '_blank', 'noopener');
  });
}

// ---------- pulsante «torna su»: compare dopo il video (o dopo 600px nelle pagine senza video) ----------
const tornaSu = document.querySelector('.torna-su');
if (tornaSu) {
  const storiaVideo = document.querySelector('.storia');
  const ridotto = matchMedia('(prefers-reduced-motion: reduce)');
  const aggiornaSu = () => tornaSu.classList.toggle('su', storiaVideo ? storiaVideo.getBoundingClientRect().bottom < 90 : scrollY > 600);
  addEventListener('scroll', aggiornaSu, {passive: true}); aggiornaSu();
  tornaSu.addEventListener('click', () => scrollTo({top: 0, behavior: ridotto.matches ? 'auto' : 'smooth'}));
}

// ---------- «Chi sono»: il testo si scrive da solo quando il blocco entra nello schermo ----------
// Il testo intero resta nella pagina (per Google e lettori di schermo); l'effetto è solo visivo.
const daScrivere = [...document.querySelectorAll(".chisono .scrive")];
if (daScrivere.length) {
  const blocco = daScrivere[0].closest(".chisono");
  const fermo = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (fermo) blocco.classList.add("finita");
  else {
    blocco.classList.add("con-scrittura");
    // ogni paragrafo: testo vero per Google, copia invisibile che tiene il posto, copia che si scrive sopra
    const pezzi = daScrivere.map(p => {
      const testo = p.textContent.trim();
      p.classList.add("attiva"); p.textContent = "";
      const vero = Object.assign(document.createElement("span"), {className: "vh", textContent: testo});
      const fantasma = Object.assign(document.createElement("span"), {className: "fantasma", textContent: testo});
      const scritto = Object.assign(document.createElement("span"), {className: "scritto"});
      fantasma.setAttribute("aria-hidden", "true"); scritto.setAttribute("aria-hidden", "true");
      p.append(vero, fantasma, scritto);
      return {p, testo, scritto};
    });
    const scrivi = (n = 0, i = 0) => {
      const {p, testo, scritto} = pezzi[n];
      p.classList.add("in-corso");
      scritto.textContent = testo.slice(0, i);
      if (i >= testo.length) {
        p.classList.remove("in-corso"); p.classList.add("finita");
        if (n + 1 < pezzi.length) setTimeout(() => scrivi(n + 1, 0), 200);
        else blocco.classList.add("finita");
        return;
      }
      // due lettere alla volta; pause brevi su punti e virgole
      const c = testo[i - 1];
      setTimeout(() => scrivi(n, Math.min(i + 2, testo.length)), /[.:]/.test(c) ? 130 : c === "," ? 50 : 12);
    };
    new IntersectionObserver((voci, oss) => {
      if (voci.some(v => v.isIntersecting)) { oss.disconnect(); setTimeout(scrivi, 350); }
    }, {threshold: .45}).observe(pezzi[0].p);
  }
}
